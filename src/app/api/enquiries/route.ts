import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getDatabase, nextReference } from "@/lib/server/database";
import { readJsonBody } from "@/lib/server/http";
import { SERVICE_GROUPS } from "@/lib/service-catalog";
import { sendEmail } from "@/lib/server/email";

export const runtime = "nodejs";

type EnquiryInput = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  services: string[];
  budgetCurrency: string;
  budgetRange: string;
  timeline: string;
  description: string;
  preferredConsultationAt?: string;
  consultationRequested?: boolean;
  website?: string;
};

const requests = new Map<string, { count: number; resetsAt: number }>();
const ALLOWED_SERVICES = new Set(SERVICE_GROUPS.map((service) => service.id));
const MAX_BODY_BYTES = 16_000;

function isText(value: unknown, min: number, max: number): value is string {
  return typeof value === "string" && value.trim().length >= min && value.trim().length <= max;
}

function validateInput(value: unknown): value is EnquiryInput {
  if (!value || typeof value !== "object") return false;
  const input = value as Record<string, unknown>;

  return (
    isText(input.fullName, 2, 120) &&
    isText(input.email, 5, 254) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email) &&
    isText(input.phone, 7, 32) &&
    isText(input.company, 1, 160) &&
    isText(input.country, 2, 100) &&
    Array.isArray(input.services) &&
    input.services.length > 0 &&
    input.services.length <= SERVICE_GROUPS.length &&
    input.services.every((service) => typeof service === "string" && ALLOWED_SERVICES.has(service)) &&
    ["INR", "USD", "EUR", "GBP", "OTHER"].includes(String(input.budgetCurrency)) &&
    isText(input.budgetRange, 1, 80) &&
    isText(input.timeline, 1, 80) &&
    isText(input.description, 10, 8_000) &&
    (input.preferredConsultationAt === undefined ||
      input.preferredConsultationAt === "" ||
      isText(input.preferredConsultationAt, 1, 160)) &&
    (input.consultationRequested === undefined || typeof input.consultationRequested === "boolean") &&
    (input.website === undefined || typeof input.website === "string")
  );
}

function consumeRateLimit(key: string) {
  const now = Date.now();
  for (const [trackedKey, limit] of requests) {
    if (limit.resetsAt <= now) requests.delete(trackedKey);
  }
  const current = requests.get(key);
  if (!current || current.resetsAt <= now) {
    if (requests.size >= 5_000) return false;
    requests.set(key, { count: 1, resetsAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (current.count >= 8) return false;
  current.count += 1;
  return true;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const rateLimitKey = forwardedFor?.split(",")[0]?.trim() || "local";
  if (!consumeRateLimit(rateLimitKey)) {
    return NextResponse.json(
      { error: "Too many enquiries. Please try again later." },
      { status: 429, headers: { "Retry-After": "900" } },
    );
  }

  const parsed = await readJsonBody(request, MAX_BODY_BYTES);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Enquiry is too large." : "Submit a valid enquiry." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.value;

  if (!validateInput(body)) {
    return NextResponse.json({ error: "Check the required enquiry fields and try again." }, { status: 400 });
  }

  if (body.website?.trim()) {
    return NextResponse.json({ error: "Enquiry could not be accepted." }, { status: 400 });
  }

  const database = getDatabase();
  const now = new Date().toISOString();
  const id = randomUUID();
  const reference = nextReference("enquiry", "EN");
  const consultationRequested = body.consultationRequested === true;

  database.prepare(`
    INSERT INTO enquiries (
      id, reference, full_name, email, phone, company, country, services_json,
      budget_range, timeline, description, preferred_consultation_at,
      status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ENQUIRY_RECEIVED', ?, ?)
  `).run(
    id,
    reference,
    body.fullName.trim(),
    body.email.trim().toLowerCase(),
    body.phone.trim(),
    body.company.trim(),
    body.country.trim(),
    JSON.stringify(body.services),
    `${body.budgetCurrency} ${body.budgetRange.trim()}`,
    body.timeline.trim(),
    body.description.trim(),
    consultationRequested ? body.preferredConsultationAt?.trim() ?? null : null,
    now,
    now,
  );

  await sendEmail({
    to: body.email.trim().toLowerCase(),
    subject: `BONDTECH enquiry received — ${reference}`,
    text: `Thank you, ${body.fullName.trim()}.\n\nYour BONDTECH enquiry has been received with reference ${reference}. We will review it and contact you about the next step.\n\nBONDTECH — Technology. Intelligence. Business Growth.`,
  });
  const adminEmail = process.env.BONDTECH_ADMIN_EMAIL?.trim();
  if (adminEmail) {
    await sendEmail({
      to: adminEmail,
      subject: `New BONDTECH enquiry — ${reference}`,
      text: `A new project enquiry was received.\n\nReference: ${reference}\nName: ${body.fullName.trim()}\nEmail: ${body.email.trim().toLowerCase()}\nPhone: ${body.phone.trim()}\nCompany: ${body.company.trim()}\nCountry: ${body.country.trim()}\nServices: ${body.services.join(", ")}\nBudget: ${body.budgetCurrency} ${body.budgetRange.trim()}\nTimeline: ${body.timeline.trim()}\n\nRequirements:\n${body.description.trim()}`,
    });
  }

  return NextResponse.json(
    {
      reference,
      status: "ENQUIRY_RECEIVED",
      message: consultationRequested
        ? "Your consultation request has been received. The time is not confirmed until BONDTECH contacts you."
        : "Your enquiry has been received.",
    },
    { status: 201 },
  );
}
