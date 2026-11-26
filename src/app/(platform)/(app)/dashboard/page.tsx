import { getCurrentUser } from "@/lib/server/auth";
import { getVisibleProjects } from "@/lib/server/project-data";
import { getDatabase } from "@/lib/server/database";
import { isEmailConfigured } from "@/lib/server/email";
import { redirect } from "next/navigation";
import Link from "next/link";

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="brut-border bg-paper p-6">
      <p className="display text-[clamp(3rem,6vw,4.5rem)] leading-none text-flare">{value}</p>
      <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const projects = getVisibleProjects(user);
  const isClient = user.role === "CLIENT";
  const isAdmin = ["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"].includes(user.role);
  const database = getDatabase();
  const enquiryCount = isAdmin
    ? Number((database.prepare("SELECT COUNT(*) AS count FROM enquiries").get() as { count: number }).count)
    : 0;
  const reviewCount = isAdmin
    ? Number((database.prepare("SELECT COUNT(*) AS count FROM enquiries WHERE status IN ('ENQUIRY_RECEIVED', 'UNDER_REVIEW')").get() as { count: number }).count)
    : 0;
  const mailConfigured = isEmailConfigured();
  const upcoming = isClient
    ? database.prepare(`
        SELECT m.title, m.due_date, p.name AS project_name
        FROM project_milestones m
        JOIN projects p ON p.id = m.project_id
        JOIN clients c ON c.id = p.client_id
        WHERE c.user_id = ? AND m.status != 'COMPLETED' AND m.due_date IS NOT NULL
        ORDER BY m.due_date
        LIMIT 5
      `).all(user.id) as { title: string; due_date: string; project_name: string }[]
    : isAdmin
      ? database.prepare(`
        SELECT m.title, m.due_date, p.name AS project_name
        FROM project_milestones m
        JOIN projects p ON p.id = m.project_id
        WHERE m.status != 'COMPLETED' AND m.due_date IS NOT NULL
        ORDER BY m.due_date
        LIMIT 5
      `).all() as { title: string; due_date: string; project_name: string }[]
      : user.role === "DEVELOPER"
        ? database.prepare(`
            SELECT m.title, m.due_date, p.name AS project_name
            FROM project_milestones m
            JOIN projects p ON p.id = m.project_id
            WHERE p.assigned_user_id = ? AND m.status != 'COMPLETED' AND m.due_date IS NOT NULL
            ORDER BY m.due_date
            LIMIT 5
          `).all(user.id) as { title: string; due_date: string; project_name: string }[]
        : [];

  return (
    <div>
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
        (Dashboard)
      </p>
      <h1 className="mt-3 display text-[clamp(2.5rem,6vw,4.5rem)] leading-none">
        {isClient ? "Your projects" : "Operations"}<span className="text-flare">.</span>
      </h1>

      <div className={`mt-10 grid grid-cols-1 gap-4 ${isAdmin ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2"}`}>
        <SummaryStat label="Projects" value={String(projects.length).padStart(2, "0")} />
        {isAdmin && <SummaryStat label="Enquiries to review" value={String(reviewCount).padStart(2, "0")} />}
        {isAdmin && <SummaryStat label="Total enquiries" value={String(enquiryCount).padStart(2, "0")} />}
        {isAdmin && <SummaryStat label="Mail delivery" value={mailConfigured ? "ON" : "OFF"} />}
      </div>

      <div className="mt-14">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest">→ Projects</h2>
          {isAdmin && <Link href="/projects" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare underline-offset-4">Manage projects ↗</Link>}
        </div>
        {projects.length === 0 ? (
          <p className="brut-border bg-paper p-6 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
            No projects have been assigned to this account yet.
          </p>
        ) : (
          <ul className="brut-border bg-paper">
            {projects.map((project, index) => (
              <li key={project.id} className={index < projects.length - 1 ? "border-b-2 border-ink" : ""}>
                <Link href={`/projects/${project.id}`} className="flex flex-wrap items-center justify-between gap-4 p-5 hover:bg-flare">
                  <span>
                    <span className="block display text-2xl">{project.name}</span>
                    <span className="mt-1 block font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{project.reference} / {project.service_category}</span>
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest">{project.status} / {project.completion_percent}%</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-14">
        <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest">→ Upcoming milestones</h2>
        {upcoming.length ? <ul className="brut-border bg-paper">
          {upcoming.map((m, i) => (
            <li
              key={`${m.project_name}-${m.title}`}
              className={`flex items-center justify-between gap-4 p-4 font-mono text-sm ${
                i < upcoming.length - 1 ? "border-b-2 border-ink" : ""
              }`}
            >
              <span className="uppercase tracking-wide">
                {m.title} <span className="text-muted-foreground">— {m.project_name}</span>
              </span>
              <span className="shrink-0 font-bold">{m.due_date}</span>
            </li>
          ))}
        </ul> : <p className="brut-border bg-paper p-6 font-mono text-xs uppercase tracking-wide text-muted-foreground">No upcoming milestones.</p>}
      </div>
    </div>
  );
}
