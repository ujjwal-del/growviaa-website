import { NextResponse } from "next/server";
import { getCurrentUser, hasValidSameOrigin } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/database";
import { sendEmail } from "@/lib/server/email";
import { readJsonBody } from "@/lib/server/http";

export const runtime = "nodejs";

const ADMIN_ROLES = new Set(["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"]);
const MAX_BODY_BYTES = 12_000;

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: RouteContext) {
  if (!hasValidSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) {
    return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  }

  const parsed = await readJsonBody(request, MAX_BODY_BYTES);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Message is too large." : "Enter a valid email message." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }

  const input = parsed.value;
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return NextResponse.json({ error: "Enter a valid email message." }, { status: 400 });
  }

  const { subject, message } = input as Record<string, unknown>;
  if (
    typeof subject !== "string" ||
    subject.trim().length < 1 ||
    subject.trim().length > 180 ||
    typeof message !== "string" ||
    message.trim().length < 1 ||
    message.trim().length > 8_000
  ) {
    return NextResponse.json({ error: "Add a subject and message within the allowed length." }, { status: 400 });
  }

  const { id } = await params;
  const enquiry = getDatabase()
    .prepare("SELECT email FROM enquiries WHERE id = ?")
    .get(id) as { email: string } | undefined;
  if (!enquiry) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  const delivery = await sendEmail({
    to: enquiry.email,
    subject: subject.trim(),
    text: message.trim(),
  });
  if (!delivery.sent) {
    return NextResponse.json(
      { error: delivery.reason ?? "Email could not be sent." },
      { status: 503 },
    );
  }

  return NextResponse.json({ sent: true });
}
