import Link from "next/link";
import { getCurrentUser } from "@/lib/server/auth";
import { getVisibleProjects } from "@/lib/server/project-data";
import { getDatabase } from "@/lib/server/database";
import { CreateProjectForm } from "@/components/platform/CreateProjectForm";
import { redirect } from "next/navigation";

type ClientOption = { id: string; company: string; email: string };

export default async function ProjectsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const projects = getVisibleProjects(user);
  const isAdmin = ["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"].includes(user.role);
  const clients = !isAdmin
    ? []
    : (getDatabase().prepare(`
        SELECT c.id, COALESCE(c.company, 'Company not set') AS company, u.email
        FROM clients c
        JOIN users u ON u.id = c.user_id
        ORDER BY c.company, u.email
      `).all() as unknown as ClientOption[]).map((client) => ({
        id: client.id,
        company: client.company,
        email: client.email,
      }));

  return (
    <div>
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
        (Projects)
      </p>
      <h1 className="mt-3 display text-[clamp(2.5rem,6vw,4.5rem)] leading-none">
        Projects<span className="text-flare">.</span>
      </h1>
      {isAdmin && (
        <section className="mt-10">
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest">→ Create a project</h2>
          <CreateProjectForm clients={clients} />
        </section>
      )}
      {projects.length ? (
        <ul className="mt-10 brut-border bg-paper">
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
      ) : (
        <p className="mt-10 brut-border bg-paper p-6 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
          No projects have been assigned to this account yet.
        </p>
      )}
    </div>
  );
}
