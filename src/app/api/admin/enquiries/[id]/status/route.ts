import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentUser, hasValidSameOrigin } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/database";
import { readJsonBody } from "@/lib/server/http";

export const runtime = "nodejs";

const ALLOWED_STATUSES = new Set([
  "ENQUIRY_RECEIVED",
  "UNDER_REVIEW",
  "REJECTED",
]);
const ADMIN_ROLES = new Set(["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"]);

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: RouteContext) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  const parsed = await readJsonBody(request, 2_048);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Request is too large." : "Choose a valid enquiry status." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.value;
  if (!body || typeof body !== "object" || typeof (body as Record<string, unknown>).status !== "string") {
    return NextResponse.json({ error: "Choose a valid enquiry status." }, { status: 400 });
  }

  const status = (body as { status: string }).status;
  if (!ALLOWED_STATUSES.has(status)) {
    return NextResponse.json({ error: "Choose a valid enquiry status." }, { status: 400 });
  }

  const { id } = await params;
  const database = getDatabase();
  const now = new Date().toISOString();
  database.exec("BEGIN IMMEDIATE;");
  try {
    const result = database.prepare(`
      UPDATE enquiries
      SET status = ?, updated_at = ?
      WHERE id = ?
    `).run(status, now, id);

    if (result.changes === 0) {
      database.exec("ROLLBACK;");
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    database.prepare(`
      INSERT INTO audit_events (id, actor_id, action, entity_type, entity_id, details_json, created_at)
      VALUES (?, ?, 'ENQUIRY_STATUS_UPDATED', 'ENQUIRY', ?, ?, ?)
    `).run(randomUUID(), user.id, id, JSON.stringify({ status }), now);
    database.exec("COMMIT;");
  } catch (error) {
    database.exec("ROLLBACK;");
    throw error;
  }

  return NextResponse.json({ status });
}
