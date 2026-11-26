import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDatabase } from "@/lib/server/database";
import { readJsonBody } from "@/lib/server/http";
import { createSession, hasValidSameOrigin, sessionCookieName, sessionCookieOptions } from "@/lib/server/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }
  const parsed = await readJsonBody(request, 2_000);
  if (!parsed.ok) return NextResponse.json({ error: "Enter a valid email and code." }, { status: 400 });
  const input = parsed.value as { email?: unknown; code?: unknown };
  if (
    typeof input.email !== "string" ||
    typeof input.code !== "string" ||
    !/^[0-9]{6}$/.test(input.code)
  ) {
    return NextResponse.json({ error: "Enter a valid email and 6-digit code." }, { status: 400 });
  }

  const email = input.email.trim().toLowerCase();
  const database = getDatabase();
  const row = database.prepare(`
    SELECT id, code_hash, expires_at, attempts
    FROM login_otps
    WHERE email = ? COLLATE NOCASE AND used_at IS NULL
    ORDER BY created_at DESC
    LIMIT 1
  `).get(email) as { id: string; code_hash: string; expires_at: string; attempts: number } | undefined;

  if (!row || row.expires_at <= new Date().toISOString()) {
    return NextResponse.json({ error: "The login code is invalid or expired." }, { status: 401 });
  }
  if (row.attempts >= 5) {
    return NextResponse.json({ error: "Too many attempts. Request a new login code." }, { status: 429 });
  }

  const candidateHash = createHash("sha256").update(input.code).digest();
  const storedHash = Buffer.from(row.code_hash, "hex");
  const matches =
    candidateHash.length === storedHash.length &&
    timingSafeEqual(candidateHash, storedHash);
  if (!matches) {
    database.prepare("UPDATE login_otps SET attempts = attempts + 1 WHERE id = ?").run(row.id);
    return NextResponse.json({ error: "The login code is incorrect." }, { status: 401 });
  }

  const user = database.prepare(`
    SELECT id, email, role
    FROM users
    WHERE email = ? COLLATE NOCASE AND status = 'ACTIVE'
  `).get(email) as { id: string; email: string; role: string } | undefined;
  if (!user) return NextResponse.json({ error: "The login code is invalid or expired." }, { status: 401 });

  database.prepare("UPDATE login_otps SET used_at = ? WHERE id = ?").run(new Date().toISOString(), row.id);
  const token = createSession(user.id);
  const response = NextResponse.json({ user: { email: user.email, role: user.role } });
  (await cookies()).set(sessionCookieName(), token, sessionCookieOptions());
  return response;
}
