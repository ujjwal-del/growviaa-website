"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MediaFrame } from "@/components/MediaFrame";
import { FadeIn } from "@/components/motion/FadeIn";
import { useCursor } from "@/components/motion/CursorProvider";
import { cn } from "@/lib/utils";
import { caseStudies, type ProjectCategory } from "@/lib/case-studies";

const ALL = "All";
const CATEGORIES: (typeof ALL | ProjectCategory)[] = [
  ALL,
  "Mobile",
  "Web",
  "SaaS",
  "E-Commerce",
  "Utilities",
  "Fintech",
  "Finance",
];

export function WorkGrid() {
  const [active, setActive] = useState<string>(ALL);
  const [projects, setProjects] = useState(caseStudies);
  const { setLabel } = useCursor();
  useEffect(() => {
    fetch("/api/public/portfolio")
      .then((response) => response.ok ? response.json() : null)
      .then((data: { projects?: typeof caseStudies; hiddenSlugs?: string[] } | null) => {
        if (data?.projects) {
          const hiddenSlugs = new Set(data.hiddenSlugs ?? []);
          const projectsBySlug = new Map(
            data.projects.map((project) => [project.slug, project] as const),
          );
          const builtInProjects = caseStudies.flatMap((project) => {
            if (hiddenSlugs.has(project.slug)) return [];
            const publishedProject = projectsBySlug.get(project.slug);
            return [{ ...publishedProject, ...project }];
          });
          const additionalProjects = data.projects.filter(
            (project) => !caseStudies.some((builtIn) => builtIn.slug === project.slug),
          );
          setProjects([...builtInProjects, ...additionalProjects]);
        }
      })
      .catch(() => undefined);
  }, []);
  const visible = useMemo(
    () => projects.filter((project) => active === ALL || project.categories.includes(active as ProjectCategory)),
    [active, projects],
  );

  return (
    <div className="mx-auto w-full max-w-[1600px] px-4 pb-14 sm:px-6 md:pb-20 lg:px-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Filter projects
        </p>
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
          {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} projects
        </p>
      </div>
      <div aria-label="Filter projects by type" className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={cn(
              "min-h-11 border-2 border-ink px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors sm:px-4",
              active === category
                ? "bg-flare text-flare-foreground"
                : "bg-paper hover:bg-ink hover:text-paper",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
        {visible.map((project, index) => (
          <FadeIn key={project.slug} delay={(index % 4) * 0.05} className="min-w-0">
            <article
              data-project-card
              className="flex h-full min-w-0 flex-col overflow-hidden border-2 border-ink bg-paper"
            >
              <Link
                href={`/work/${project.slug}`}
                onMouseEnter={() => setLabel("View project")}
                onMouseLeave={() => setLabel(null)}
                aria-label={`View ${project.client} project`}
                className="group/image block overflow-hidden border-b-2 border-ink"
              >
                <MediaFrame
                  tone={project.heroTone}
                  imageSrc={project.heroImage}
                  imageAlt={`${project.client} project artwork`}
                  aspect="aspect-[16/9]"
                  className="w-full bg-ink transition-transform duration-500 group-hover/image:scale-[1.015]"
                  fit="cover"
                  label={project.client}
                  attribution={false}
                  reveal
                />
              </Link>

              <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
                <div className="flex min-w-0 items-start justify-between gap-4">
                  <p className="min-w-0 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground sm:text-[11px]">
                    {String(index + 1).padStart(2, "0")} / {project.projectType}
                  </p>
                  {project.status && (
                    <span className="shrink-0 border border-ink px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider">
                      {project.status}
                    </span>
                  )}
                </div>
                <h2 className="mt-4 display break-words text-[clamp(1.7rem,3vw,3rem)] leading-[0.94] [overflow-wrap:anywhere]">
                  {project.title}
                </h2>
                <p className="mt-4 max-w-[58ch] flex-1 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
                  {project.oneLiner}
                </p>
                <div className="mt-5 flex flex-wrap gap-2" aria-label="Project technologies">
                  {project.stack.slice(0, 3).map((technology) => (
                    <span
                      key={technology}
                      className="border border-ink/60 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink p-4 sm:px-5">
                <div className="flex flex-wrap gap-2">
                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="bg-secondary px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                <div className="ml-auto flex flex-wrap items-center gap-2">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-10 border-2 border-ink bg-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider text-paper transition-colors hover:bg-flare hover:text-flare-foreground"
                    >
                      Live ↗
                    </a>
                  )}
                  {project.links.preview && (
                    <a
                      href={project.links.preview}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-10 border-2 border-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
                    >
                      Preview ↗
                    </a>
                  )}
                  {project.links.admin && (
                    <a
                      href={project.links.admin}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-10 border-2 border-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
                    >
                      Admin panel ↗
                    </a>
                  )}
                  {project.links.customerBot && (
                    <a
                      href={project.links.customerBot}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-10 border-2 border-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
                    >
                      Customer bot ↗
                    </a>
                  )}
                  <Link
                    href={`/work/${project.slug}`}
                    className="min-h-10 border-2 border-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
                  >
                    Project ↗
                  </Link>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
