import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { hashPassword, createSession, sessionCookieName, sessionCookieOptions, hasValidSameOrigin } from "@/lib/server/auth";
import { getDatabase, nextReference } from "@/lib/server/database";
import { readJsonBody } from "@/lib/server/http";

export const runtime = "nodejs";

function getInvitation(token: string) {
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return null;
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const row = getDatabase().prepare(`
    SELECT id, email, company, phone, country, expires_at, redeemed_at
    FROM client_invitations
    WHERE token_hash = ?
  `).get(tokenHash) as {
    id: string;
    email: string;
    company: string;
    phone: string;
    country: string;
    expires_at: string;
    redeemed_at: string | null;
  } | undefined;
  if (!row || row.redeemed_at || row.expires_at <= new Date().toISOString()) return null;
  return row;
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const invitation = getInvitation(token);
  if (!invitation) return NextResponse.json({ error: "This invitation is invalid or has expired." }, { status: 404 });
  return NextResponse.json({
    email: invitation.email,
    company: invitation.company,
    expiresAt: invitation.expires_at,
  });
}

export async function POST(request: Request) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }

  const parsed = await readJsonBody(request, 4_096);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Request is too large." : "Enter your name and a valid password." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.value;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Enter your name and a valid password." }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  if (
    typeof input.token !== "string" ||
    typeof input.fullName !== "string" ||
    input.fullName.trim().length < 2 ||
    input.fullName.trim().length > 120 ||
    typeof input.password !== "string" ||
    input.password.length < 12 ||
    input.password.length > 256
  ) {
    return NextResponse.json({ error: "Use a name and a password of at least 12 characters." }, { status: 400 });
  }

  const invitation = getInvitation(input.token);
  if (!invitation) return NextResponse.json({ error: "This invitation is invalid or has expired." }, { status: 404 });

  const database = getDatabase();
  const userId = randomUUID();
  const clientId = randomUUID();
  const clientReference = nextReference("client", "CL");
  const passwordHash = await hashPassword(input.password);
  const now = new Date().toISOString();

  database.exec("BEGIN IMMEDIATE;");
  try {
    const claimed = database.prepare(`
      UPDATE client_invitations
      SET redeemed_at = ?
      WHERE id = ? AND redeemed_at IS NULL AND expires_at > ?
    `).run(now, invitation.id, now);
    if (claimed.changes !== 1) {
      database.exec("ROLLBACK;");
      return NextResponse.json({ error: "This invitation has already been used or has expired." }, { status: 409 });
    }

    database.prepare(`
      INSERT INTO users (id, email, password_hash, role, status, created_at, updated_at)
      VALUES (?, ?, ?, 'CLIENT', 'ACTIVE', ?, ?)
    `).run(userId, invitation.email, passwordHash, now, now);
    database.prepare(`
      INSERT INTO clients (id, client_reference, user_id, full_name, company, phone, country, registered_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      clientId,
      clientReference,
      userId,
      input.fullName.trim(),
      invitation.company,
      invitation.phone,
      invitation.country,
      now,
    );
    database.prepare(`
      INSERT INTO audit_events (id, actor_id, action, entity_type, entity_id, details_json, created_at)
      VALUES (?, ?, 'CLIENT_ACCOUNT_CREATED', 'CLIENT', ?, ?, ?)
    `).run(randomUUID(), userId, clientId, JSON.stringify({ email: invitation.email }), now);
    database.exec("COMMIT;");
  } catch (error) {
    database.exec("ROLLBACK;");
    throw error;
  }

  const token = createSession(userId);
  const response = NextResponse.json({ status: "ACCOUNT_CREATED" }, { status: 201 });
  response.cookies.set(sessionCookieName(), token, sessionCookieOptions());
  return response;
}
