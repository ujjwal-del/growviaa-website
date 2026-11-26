import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentUser, hasValidSameOrigin } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/database";
import { readJsonBody } from "@/lib/server/http";

export const runtime = "nodejs";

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

  const parsed = await readJsonBody(request, 4_096);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Request is too large." : "Enter valid milestone details." },
      { status: parsed.reason === "too_large" ? 413 : 400 },
    );
  }
  const body = parsed.value;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Enter valid milestone details." }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  if (
    typeof input.title !== "string" ||
    input.title.trim().length < 2 ||
    input.title.trim().length > 160 ||
    (input.details !== undefined &&
      (typeof input.details !== "string" || input.details.length > 2_000)) ||
    (input.dueDate !== undefined &&
      input.dueDate !== "" &&
      (typeof input.dueDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate)))
  ) {
    return NextResponse.json({ error: "Check the required milestone details." }, { status: 400 });
  }

  const { id: projectId } = await params;
  const database = getDatabase();
  if (!database.prepare("SELECT id FROM projects WHERE id = ?").get(projectId)) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  const id = randomUUID();
  const now = new Date().toISOString();
  database.exec("BEGIN IMMEDIATE;");
  try {
    database.prepare(`
      INSERT INTO project_milestones (id, project_id, title, details, due_date, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 'PENDING', ?, ?)
    `).run(
      id,
      projectId,
      input.title.trim(),
      typeof input.details === "string" && input.details.trim() ? input.details.trim() : null,
      typeof input.dueDate === "string" && input.dueDate ? input.dueDate : null,
      now,
      now,
    );
    database.prepare(`
      INSERT INTO audit_events (id, actor_id, action, entity_type, entity_id, details_json, created_at)
      VALUES (?, ?, 'PROJECT_MILESTONE_CREATED', 'PROJECT_MILESTONE', ?, ?, ?)
    `).run(randomUUID(), user.id, id, JSON.stringify({ projectId }), now);
    database.exec("COMMIT;");
  } catch (error) {
    database.exec("ROLLBACK;");
    throw error;
  }

  return NextResponse.json({ id }, { status: 201 });
}
