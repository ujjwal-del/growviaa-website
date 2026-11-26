import { NextResponse } from "next/server";
import { getCurrentUser, hasValidSameOrigin } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/database";

export const runtime = "nodejs";
const ADMIN_ROLES = new Set(["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"]);

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!hasValidSameOrigin(request)) return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  const { id } = await params;
  const body = await request.json() as { published?: boolean };
  const result = getDatabase().prepare(`
    UPDATE portfolio_projects SET published = ?, updated_at = ? WHERE id = ?
  `).run(body.published ? 1 : 0, new Date().toISOString(), id);
  if (result.changes !== 1) return NextResponse.json({ error: "Project not found." }, { status: 404 });
  return NextResponse.json({ id, published: Boolean(body.published) });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!hasValidSameOrigin(request)) return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  const { id } = await params;
  const result = getDatabase().prepare("DELETE FROM portfolio_projects WHERE id = ?").run(id);
  if (result.changes !== 1) return NextResponse.json({ error: "Project not found." }, { status: 404 });
  return NextResponse.json({ id, deleted: true });
}
