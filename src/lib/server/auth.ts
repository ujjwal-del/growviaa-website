import "server-only";

import { randomBytes, randomUUID, scrypt, scryptSync, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { getDatabase } from "@/lib/server/database";

const scryptAsync = promisify(scrypt);
const SESSION_COOKIE = "bontech_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const DUMMY_HASH = scryptSync("invalid-login", "bontech-auth-dummy-salt", 64).toString("hex");

export type AuthUser = {
  id: string;
  email: string;
  role: string;
};

type UserRow = AuthUser & { password_hash: string; status: string };

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const key = (await scryptAsync(password, salt, 64)) as Buffer;
  return `scrypt$${salt}$${key.toString("hex")}`;
}

async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const [scheme, salt, storedKey] = storedHash.split("$");
  if (scheme !== "scrypt" || !salt || !/^[a-f0-9]{128}$/i.test(storedKey ?? "")) return false;
  const candidate = (await scryptAsync(password, salt, 64)) as Buffer;
  return timingSafeEqual(candidate, Buffer.from(storedKey, "hex"));
}

export async function authenticate(email: string, password: string): Promise<AuthUser | null> {
  const database = getDatabase();
  const user = database.prepare(`
    SELECT id, email, password_hash, role, status
    FROM users
    WHERE email = ? COLLATE NOCASE
  `).get(email.trim()) as UserRow | undefined;

  const passwordValid = await verifyPassword(
    password,
    user?.password_hash ?? `scrypt$bontech-auth-dummy-salt$${DUMMY_HASH}`,
  );
  if (!user || user.status !== "ACTIVE" || !passwordValid) return null;

  return { id: user.id, email: user.email, role: user.role };
}

export function createSession(userId: string): string {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS).toISOString();
  const database = getDatabase();
  database.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(now.toISOString());
  database.prepare(`
    INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(randomUUID(), userId, tokenHash, expiresAt, now.toISOString());
  return token;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !/^[A-Za-z0-9_-]{40,60}$/.test(token)) return null;

  const tokenHash = createHash("sha256").update(token).digest("hex");
  const row = getDatabase().prepare(`
    SELECT users.id, users.email, users.role
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ?
      AND sessions.expires_at > ?
      AND users.status = 'ACTIVE'
  `).get(tokenHash, new Date().toISOString()) as AuthUser | undefined;
  return row ? { id: row.id, email: row.email, role: row.role } : null;
}

export async function revokeSession(token: string): Promise<void> {
  const tokenHash = createHash("sha256").update(token).digest("hex");
  getDatabase().prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash);
}

export function sessionCookieName() {
  return SESSION_COOKIE;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  };
}

export function hasValidSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
