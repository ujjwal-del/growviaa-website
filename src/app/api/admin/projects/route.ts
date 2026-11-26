import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentUser, hasValidSameOrigin } from "@/lib/server/auth";
import { getDatabase, nextReference } from "@/lib/server/database";
import { SERVICE_GROUPS } from "@/lib/service-catalog";
import { readJsonBody } from "@/lib/server/http";
import { sendEmail } from "@/lib/server/email";

export const runtime = "nodejs";

const ADMIN_ROLES = new Set(["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"]);
const ALLOWED_CATEGORIES = new Set(SERVICE_GROUPS.map((service) => service.id));

export async function POST(request: Request) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  const parsed = await readJsonBody(request, 12_000);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Request is too large." : "Enter valid project details." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.value;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Enter valid project details." }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  if (
    typeof input.clientId !== "string" ||
    typeof input.name !== "string" ||
    input.name.trim().length < 2 ||
    input.name.trim().length > 160 ||
    typeof input.serviceCategory !== "string" ||
    !ALLOWED_CATEGORIES.has(input.serviceCategory) ||
    typeof input.description !== "string" ||
    input.description.trim().length < 10 ||
    input.description.trim().length > 8_000 ||
    (input.expectedDeliveryDate !== undefined &&
      input.expectedDeliveryDate !== "" &&
      (typeof input.expectedDeliveryDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(input.expectedDeliveryDate)))
  ) {
    return NextResponse.json({ error: "Check the required project details." }, { status: 400 });
  }

  const database = getDatabase();
  const client = database.prepare(`
    SELECT c.id, c.company, u.email
    FROM clients c
    JOIN users u ON u.id = c.user_id
    WHERE c.id = ?
  `).get(input.clientId) as { id: string; company: string | null; email: string } | undefined;
  if (!client) return NextResponse.json({ error: "Choose an existing client account." }, { status: 404 });

  const id = randomUUID();
  const reference = nextReference("project", "PR");
  const now = new Date().toISOString();
  database.exec("BEGIN IMMEDIATE;");
  try {
    database.prepare(`
      INSERT INTO projects (
        id, reference, client_id, name, service_category, description,
        expected_delivery_date, status, completion_percent, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'PROJECT_APPROVED', 0, ?, ?)
    `).run(
      id,
      reference,
      input.clientId,
      input.name.trim(),
      input.serviceCategory,
      input.description.trim(),
      typeof input.expectedDeliveryDate === "string" && input.expectedDeliveryDate
        ? input.expectedDeliveryDate
        : null,
      now,
      now,
    );
    database.prepare(`
      INSERT INTO audit_events (id, actor_id, action, entity_type, entity_id, details_json, created_at)
      VALUES (?, ?, 'PROJECT_CREATED', 'PROJECT', ?, ?, ?)
    `).run(randomUUID(), user.id, id, JSON.stringify({ reference, clientId: input.clientId }), now);
    database.exec("COMMIT;");
  } catch (error) {
    database.exec("ROLLBACK;");
    throw error;
  }

  await sendEmail({
    to: client.email,
    subject: `Project started — ${reference}`,
    text: `Thank you. Your BONDTECH project "${input.name.trim()}" has started.\n\nReference: ${reference}\nStatus: Project approved\n\nSign in to the client portal to review project details and milestones.`,
  });
  const adminEmail = process.env.BONDTECH_ADMIN_EMAIL?.trim();
  if (adminEmail && adminEmail !== client.email) {
    await sendEmail({
      to: adminEmail,
      subject: `BONDTECH project started — ${reference}`,
      text: `A project was started for ${client.company ?? "the client"}.\n\nProject: ${input.name.trim()}\nReference: ${reference}\nClient email: ${client.email}\nService: ${input.serviceCategory}`,
    });
  }

  return NextResponse.json({ id, reference }, { status: 201 });
}
