import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/server/auth";
import { getVisibleProject } from "@/lib/server/project-data";
import { AddMilestoneForm } from "@/components/platform/AddMilestoneForm";
import Link from "next/link";

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const { id } = await params;
  const project = getVisibleProject(user, id);
  if (!project) notFound();

  return (
    <div>
      <Link href="/projects" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare underline-offset-4">← All projects</Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{project.reference}</p>
          <h1 className="mt-2 display text-[clamp(2.25rem,5vw,3.75rem)] leading-none">
            {project.name}
          </h1>
        </div>
        <span className="border-2 border-ink bg-flare px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-widest">{project.status} / {project.completion_percent}%</span>
      </div>
      <p className="mt-4 max-w-2xl font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">{project.service_category}</p>

      <div className="mt-10 grid grid-cols-1 gap-8">
        <div>
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest">
            → Milestones
          </h2>
          {project.milestones.length ? <ul className="brut-border bg-paper">
            {project.milestones.map((m, i) => (
              <li
                key={m.id}
                className={`flex items-center justify-between gap-4 p-4 ${
                  i < project.milestones.length - 1 ? "border-b-2 border-ink" : ""
                }`}
              >
                <span className="flex items-center gap-3 font-mono text-sm uppercase tracking-wide">
                  <span
                    className={`h-3 w-3 ${m.status === "COMPLETED" ? "bg-flare" : "border-2 border-ink bg-paper"}`}
                    aria-hidden
                  />
                  <span className={m.status === "COMPLETED" ? "text-ink" : "text-muted-foreground"}>{m.title}</span>
                </span>
                <span className="font-mono text-xs font-bold text-muted-foreground">{m.due_date ?? "Date not set"}</span>
              </li>
            ))}
          </ul> : <p className="brut-border bg-paper p-5 font-mono text-xs uppercase tracking-wide text-muted-foreground">No milestones have been added to this project.</p>}
          {user.role !== "CLIENT" && <AddMilestoneForm projectId={project.id} />}
        </div>
      </div>
    </div>
  );
}
