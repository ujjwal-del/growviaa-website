import { randomInt, createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/server/database";
import { readJsonBody } from "@/lib/server/http";
import { hasValidSameOrigin } from "@/lib/server/auth";
import { sendEmail } from "@/lib/server/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }
  const parsed = await readJsonBody(request, 2_000);
  if (!parsed.ok) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  const input = parsed.value as { email?: unknown };
  if (typeof input.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }

  const email = input.email.trim().toLowerCase();
  const database = getDatabase();
  const user = database.prepare("SELECT id FROM users WHERE email = ? COLLATE NOCASE AND status = 'ACTIVE'").get(email);
  if (!user) {
    return NextResponse.json({ message: "If an active account exists for this email, a login code has been sent." });
  }

  const code = String(randomInt(100000, 1000000));
  const codeHash = createHash("sha256").update(code).digest("hex");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 10 * 60 * 1000).toISOString();
  database.exec("BEGIN IMMEDIATE;");
  try {
    database.prepare("UPDATE login_otps SET used_at = ? WHERE email = ? COLLATE NOCASE AND used_at IS NULL").run(now.toISOString(), email);
    database.prepare(`
      INSERT INTO login_otps (id, email, code_hash, expires_at, attempts, created_at)
      VALUES (?, ?, ?, ?, 0, ?)
    `).run(randomUUID(), email, codeHash, expiresAt, now.toISOString());
    database.exec("COMMIT;");
  } catch (error) {
    database.exec("ROLLBACK;");
    throw error;
  }

  const delivery = await sendEmail({
    to: email,
    subject: "Your BONDTECH login code",
    text: `Your BONDTECH login code is ${code}. It expires in 10 minutes. If you did not request this code, ignore this email.`,
  });
  if (!delivery.sent) {
    return NextResponse.json({ error: delivery.reason ?? "Email delivery is not configured." }, { status: 503 });
  }
  return NextResponse.json({ message: "If an active account exists for this email, a login code has been sent." });
}
