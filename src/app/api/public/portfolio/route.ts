import { NextResponse } from "next/server";
import { caseStudies } from "@/lib/case-studies";
import { getDatabase } from "@/lib/server/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const database = getDatabase();
  const rows = database.prepare(`
    SELECT slug, client, title, one_liner, project_type, hero_image, hero_tone,
      categories_json, stack_json, live_url, app_store_url, play_store_url, status,
      sort_order
    FROM portfolio_projects
    WHERE published = 1
    ORDER BY sort_order, created_at
  `).all() as Record<string, string | number | null>[];
  const hiddenRows = database.prepare(`
    SELECT slug FROM portfolio_projects
    WHERE published = 0 AND slug IN (${caseStudies.map(() => "?").join(", ")})
  `).all(...caseStudies.map((project) => project.slug)) as { slug: string }[];

  return NextResponse.json({
    hiddenSlugs: hiddenRows.map((row) => row.slug),
    projects: rows.map((row) => ({
      slug: String(row.slug),
      client: String(row.client),
      title: String(row.title),
      oneLiner: String(row.one_liner),
      projectType: String(row.project_type),
      heroTone: String(row.hero_tone),
      heroImage: String(row.hero_image),
      categories: JSON.parse(String(row.categories_json)),
      stack: JSON.parse(String(row.stack_json)),
      links: {
        live: row.live_url ? String(row.live_url) : undefined,
        appStore: row.app_store_url ? String(row.app_store_url) : undefined,
        playStore: row.play_store_url ? String(row.play_store_url) : undefined,
      },
      status: row.status ? String(row.status) : undefined,
    })),
  });
}
