import { createHash, randomBytes, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentUser, hasValidSameOrigin } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/database";
import { readJsonBody } from "@/lib/server/http";
import { sendEmail } from "@/lib/server/email";

export const runtime = "nodejs";

const ADMIN_ROLES = new Set(["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"]);

export async function GET() {
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  const rows = getDatabase().prepare(`
    SELECT id, email, company, phone, country, expires_at, created_at, redeemed_at
    FROM client_invitations
    ORDER BY created_at DESC
    LIMIT 100
  `).all() as Record<string, string | null>[];
  return NextResponse.json({
    invitations: rows.map((row) => ({
      id: row.id,
      email: row.email,
      company: row.company,
      phone: row.phone,
      country: row.country,
      expiresAt: row.expires_at,
      createdAt: row.created_at,
      redeemedAt: row.redeemed_at,
    })),
  });
}

export async function POST(request: Request) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  const parsed = await readJsonBody(request, 4_096);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Request is too large." : "Enter valid client details." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.value;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Enter valid client details." }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  if (
    typeof input.email !== "string" ||
    input.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email) ||
    typeof input.company !== "string" ||
    input.company.trim().length < 1 ||
    input.company.trim().length > 160 ||
    typeof input.phone !== "string" ||
    input.phone.trim().length < 7 ||
    input.phone.trim().length > 32 ||
    typeof input.country !== "string" ||
    input.country.trim().length < 2 ||
    input.country.trim().length > 100
  ) {
    return NextResponse.json({ error: "Check the required client details." }, { status: 400 });
  }

  const database = getDatabase();
  const email = input.email.trim().toLowerCase();
  const existingUser = database.prepare("SELECT id FROM users WHERE email = ? COLLATE NOCASE").get(email);
  if (existingUser) return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });

  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const id = randomUUID();
  const now = new Date();
  const createdAt = now.toISOString();
  const expiresAt = new Date(now.getTime() + 72 * 60 * 60 * 1000).toISOString();

  database.exec("BEGIN IMMEDIATE;");
  try {
    if (database.prepare("SELECT id FROM users WHERE email = ? COLLATE NOCASE").get(email)) {
      database.exec("ROLLBACK;");
      return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });
    }
    database.prepare(`
      UPDATE client_invitations
      SET expires_at = ?
      WHERE email = ? COLLATE NOCASE AND redeemed_at IS NULL AND expires_at > ?
    `).run(createdAt, email, createdAt);
    database.prepare(`
      INSERT INTO client_invitations (
        id, token_hash, email, company, phone, country, expires_at, created_by, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      tokenHash,
      email,
      input.company.trim(),
      input.phone.trim(),
      input.country.trim(),
      expiresAt,
      user.id,
      createdAt,
    );
    database.prepare(`
      INSERT INTO audit_events (id, actor_id, action, entity_type, entity_id, details_json, created_at)
      VALUES (?, ?, 'CLIENT_INVITATION_CREATED', 'CLIENT_INVITATION', ?, ?, ?)
    `).run(randomUUID(), user.id, id, JSON.stringify({ email }), createdAt);
    database.exec("COMMIT;");
  } catch (error) {
    database.exec("ROLLBACK;");
    throw error;
  }

  const acceptUrl = new URL(`/accept-invitation?token=${encodeURIComponent(token)}`, request.url).toString();
  await sendEmail({
    to: email,
    subject: "Your BONDTECH client portal invitation",
    text: `Your BONDTECH client account invitation is ready.\n\nOpen this secure link within 72 hours: ${acceptUrl}\n\nThe link is single-use and expires automatically.`,
  });
  const adminEmail = process.env.BONDTECH_ADMIN_EMAIL?.trim();
  if (adminEmail && adminEmail !== email) {
    await sendEmail({
      to: adminEmail,
      subject: `BONDTECH client invitation sent — ${email}`,
      text: `A 72-hour client invitation was created for ${email} (${input.company.trim()}).\n\nThe secure invitation link was generated for manual delivery.`,
    });
  }
  return NextResponse.json(
    { id, email, expiresAt, acceptUrl },
    { status: 201 },
  );
}
