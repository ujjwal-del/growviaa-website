import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { hasValidSameOrigin, revokeSession, sessionCookieName } from "@/lib/server/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName())?.value;
  if (token) await revokeSession(token);
  cookieStore.delete(sessionCookieName());
  return NextResponse.json({ ok: true });
}
