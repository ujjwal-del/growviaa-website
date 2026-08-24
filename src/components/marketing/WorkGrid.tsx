"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MediaFrame } from "@/components/MediaFrame";
import { FadeIn } from "@/components/motion/FadeIn";
import { useCursor } from "@/components/motion/CursorProvider";
import { cn } from "@/lib/utils";
import { caseStudies, type ProjectCategory } from "@/lib/case-studies";

const ALL = "All";
const CATEGORIES: (typeof ALL | ProjectCategory)[] = [ALL, "Mobile", "Web", "SaaS", "E-Commerce", "Utilities", "Fintech"];

export function WorkGrid() {
  const [active, setActive] = useState<string>(ALL);
  const { setLabel } = useCursor();
  const visible = useMemo(() => caseStudies.filter((c) => active === ALL || c.categories.includes(active as ProjectCategory)), [active]);

  return (
    <div>
      <div className="flex flex-wrap brut-border-t brut-border-b">
        {CATEGORIES.map((tag) => (
          <button key={tag} type="button" onClick={() => setActive(tag)} className={cn("border-r-2 border-ink px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest transition-colors md:px-5", active === tag ? "bg-flare text-flare-foreground" : "bg-paper hover:bg-ink hover:text-paper")}>{tag}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        {visible.map((project, i) => (
          <FadeIn key={project.slug} delay={(i % 4) * 0.05} className={cn("brut-border-b", project.featured ? "md:col-span-2" : "md:col-span-1", !project.featured && i % 2 === 0 && "md:border-r-2 md:border-ink")}>
            <article className="group/card">
              <Link href={`/work/${project.slug}`} onMouseEnter={() => setLabel("Case study")} onMouseLeave={() => setLabel(null)} className="block">
                <MediaFrame tone={project.heroTone} imageSrc={project.heroImage} imageAlt={`${project.client} — Growviaa case study`} aspect="aspect-[16/9]" className="w-full bg-ink" fit="contain" label={project.client} attribution={false} reveal />
                <div className="min-w-0 border-t-2 border-ink p-4 md:p-6">
                  <div className="flex min-w-0 items-start justify-between gap-4">
                    <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{project.client} / {project.year}</p>{project.status === "Ongoing" && <span className="brut-border bg-flare px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-flare-foreground">Ongoing</span>}</div><h3 className="mt-2 max-w-full break-words display text-[clamp(1.7rem,3vw,3.3rem)] leading-[.9] [overflow-wrap:anywhere]">{project.title}</h3></div>
                    <span className="font-mono text-sm font-bold text-flare">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-4 max-w-3xl font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">{project.oneLiner}</p>
                </div>
              </Link>
              <div className="flex min-w-0 flex-wrap items-center gap-2 border-t-2 border-ink p-4 md:px-6">
                {project.stack.map((tech) => <span key={tech} className="brut-border bg-paper px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest">{tech}</span>)}
                <Link href={`/work/${project.slug}`} className="brut-border px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper">Details ↗</Link><span className="hidden sm:block sm:flex-1" />
                {project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer" className="brut-border bg-ink px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-paper transition-colors hover:bg-flare hover:text-flare-foreground">Live ↗</a>}
                {project.links.appStore && <a href={project.links.appStore} target="_blank" rel="noreferrer" className="brut-border px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper">App Store ↗</a>}
                {project.links.playStore && <a href={project.links.playStore} target="_blank" rel="noreferrer" className="brut-border px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper">Play ↗</a>}
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
