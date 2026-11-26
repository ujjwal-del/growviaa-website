import { NextResponse } from "next/server";
import {
  authenticate,
  createSession,
  hasValidSameOrigin,
  sessionCookieName,
  sessionCookieOptions,
} from "@/lib/server/auth";
import { readJsonBody } from "@/lib/server/http";

export const runtime = "nodejs";

const attempts = new Map<string, { count: number; resetsAt: number }>();

function isRateLimited(key: string) {
  const now = Date.now();
  for (const [trackedKey, limit] of attempts) {
    if (limit.resetsAt <= now) attempts.delete(trackedKey);
  }
  const current = attempts.get(key);
  if (!current || current.resetsAt <= now) {
    if (attempts.size >= 5_000) return true;
    attempts.set(key, { count: 1, resetsAt: now + 15 * 60 * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > 8;
}

export async function POST(request: Request) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Try again in 15 minutes." },
      { status: 429, headers: { "Retry-After": "900" } },
    );
  }

  const parsed = await readJsonBody(request, 4_096);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Request is too large." : "Enter your email and password." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.value;

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  if (
    typeof input.email !== "string" ||
    input.email.length > 254 ||
    typeof input.password !== "string" ||
    input.password.length < 1 ||
    input.password.length > 256
  ) {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }

  const user = await authenticate(input.email, input.password);
  if (!user) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }

  const response = NextResponse.json({ user: { email: user.email, role: user.role } });
  response.cookies.set(sessionCookieName(), createSession(user.id), sessionCookieOptions());
  return response;
}
