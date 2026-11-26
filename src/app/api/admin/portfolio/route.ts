import { randomUUID } from "node:crypto";
import { extname, join } from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { getCurrentUser, hasValidSameOrigin } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/database";

export const runtime = "nodejs";

const ADMIN_ROLES = new Set(["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"]);

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export async function GET(request: Request) {
  if (!hasValidSameOrigin(request)) return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });
  const rows = getDatabase().prepare(`
    SELECT id, slug, client, title, one_liner, project_type, hero_image, categories_json,
      stack_json, live_url, app_store_url, play_store_url, status, published, sort_order
    FROM portfolio_projects
    ORDER BY sort_order, created_at
  `).all() as Record<string, string | number | null>[];
  return NextResponse.json({
    projects: rows.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      client: String(row.client),
      title: String(row.title),
      oneLiner: String(row.one_liner),
      projectType: String(row.project_type),
      heroImage: String(row.hero_image),
      categories: JSON.parse(String(row.categories_json)),
      stack: JSON.parse(String(row.stack_json)),
      liveUrl: row.live_url ? String(row.live_url) : "",
      appStoreUrl: row.app_store_url ? String(row.app_store_url) : "",
      playStoreUrl: row.play_store_url ? String(row.play_store_url) : "",
      status: row.status ? String(row.status) : "",
      published: Number(row.published) === 1,
      sortOrder: Number(row.sort_order),
    })),
  });
}

export async function POST(request: Request) {
  if (!hasValidSameOrigin(request)) return NextResponse.json({ error: "Request could not be accepted." }, { status: 403 });
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.has(user.role)) return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });

  const form = await request.formData();
  const client = String(form.get("client") ?? "").trim();
  const title = String(form.get("title") ?? "").trim();
  const oneLiner = String(form.get("oneLiner") ?? "").trim();
  const projectType = String(form.get("projectType") ?? "").trim();
  const categories = String(form.get("categories") ?? "").split(",").map((value) => value.trim()).filter(Boolean);
  const stack = String(form.get("stack") ?? "").split(",").map((value) => value.trim()).filter(Boolean);
  const liveUrl = String(form.get("liveUrl") ?? "").trim();
  const appStoreUrl = String(form.get("appStoreUrl") ?? "").trim();
  const playStoreUrl = String(form.get("playStoreUrl") ?? "").trim();
  const status = String(form.get("status") ?? "").trim();

  if (client.length < 2 || title.length < 2 || oneLiner.length < 10 || projectType.length < 2) {
    return NextResponse.json({ error: "Complete the required project details." }, { status: 400 });
  }
  const slug = slugify(String(form.get("slug") ?? "") || `${client}-${title}`);
  if (!slug) return NextResponse.json({ error: "Enter a valid project slug." }, { status: 400 });

  const image = form.get("image");
  let heroImage = String(form.get("heroImage") ?? "").trim();
  if (image instanceof File && image.size > 0) {
    if (!["image/jpeg", "image/png", "image/webp", "image/svg+xml"].includes(image.type)) {
      return NextResponse.json({ error: "Upload a JPG, PNG, WebP or SVG image." }, { status: 400 });
    }
    if (image.size > 8 * 1024 * 1024) {
      return NextResponse.json({ error: "The image must be 8 MB or smaller." }, { status: 413 });
    }
    const extension = extname(image.name).toLowerCase() || (
      image.type === "image/png" ? ".png" :
      image.type === "image/webp" ? ".webp" :
      image.type === "image/svg+xml" ? ".svg" : ".jpg"
    );
    const directory = join(process.cwd(), "public", "uploads", "portfolio");
    await mkdir(directory, { recursive: true });
    const filename = `${randomUUID()}${extension}`;
    await writeFile(join(directory, filename), Buffer.from(await image.arrayBuffer()));
    heroImage = `/uploads/portfolio/${filename}`;
  }
  if (!heroImage) heroImage = "/projects/gym-management-system.svg";

  const database = getDatabase();
  const now = new Date().toISOString();
  const id = randomUUID();
  const maxOrder = database.prepare("SELECT COALESCE(MAX(sort_order), -1) AS value FROM portfolio_projects").get() as { value: number };

  try {
    database.prepare(`
      INSERT INTO portfolio_projects (
        id, slug, client, title, one_liner, project_type, hero_image, hero_tone,
        categories_json, stack_json, live_url, app_store_url, play_store_url,
        status, published, sort_order, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'mono', ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
    `).run(
      id, slug, client, title, oneLiner, projectType, heroImage,
      JSON.stringify(categories), JSON.stringify(stack),
      liveUrl || null, appStoreUrl || null, playStoreUrl || null,
      status || null, maxOrder.value + 1, now, now,
    );
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE")) {
      return NextResponse.json({ error: "A project with that slug already exists." }, { status: 409 });
    }
    throw error;
  }

  database.prepare(`
    INSERT INTO audit_events (id, actor_id, action, entity_type, entity_id, details_json, created_at)
    VALUES (?, ?, 'PORTFOLIO_PROJECT_CREATED', 'PORTFOLIO_PROJECT', ?, ?, ?)
  `).run(randomUUID(), user.id, id, JSON.stringify({ slug, title }), now);

  return NextResponse.json({ id, slug, heroImage }, { status: 201 });
}
