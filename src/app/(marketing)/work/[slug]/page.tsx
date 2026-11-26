import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/MediaFrame";
import { caseStudies, getAdjacentCaseStudy, getCaseStudy } from "@/lib/case-studies";
import { getDatabase } from "@/lib/server/database";

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

type ProjectPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) {
    const row = getDatabase().prepare(`
      SELECT title, one_liner FROM portfolio_projects
      WHERE slug = ? AND published = 1
    `).get(slug) as { title: string; one_liner: string } | undefined;
    return row ? { title: row.title, description: row.one_liner } : {};
  }
  return { title: project.title, description: project.oneLiner };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) {
    const row = getDatabase().prepare(`
      SELECT slug, client, title, one_liner, project_type, hero_image, hero_tone,
        stack_json, live_url, app_store_url, play_store_url, status
      FROM portfolio_projects
      WHERE slug = ? AND published = 1
    `).get(slug) as {
      slug: string;
      client: string;
      title: string;
      one_liner: string;
      project_type: string;
      hero_image: string;
      hero_tone: string;
      stack_json: string;
      live_url: string | null;
      app_store_url: string | null;
      play_store_url: string | null;
      status: string | null;
    } | undefined;
    if (!row) notFound();
    const stack = JSON.parse(row.stack_json) as string[];
    return (
      <main className="mx-auto w-full max-w-[1600px] px-4 pb-16 pt-36 sm:px-6 md:pb-24 lg:px-8 lg:pt-28">
        <Link href="/work" className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] underline decoration-flare decoration-2 underline-offset-4">
          <span aria-hidden>←</span> All projects
        </Link>
        <header className="mt-7 border-y-2 border-ink py-7 sm:py-10">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{row.client}</p>
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] lg:items-end">
            <h1 className="display break-words text-[clamp(2.6rem,8vw,8rem)] leading-[0.9] [overflow-wrap:anywhere]">{row.title}<span className="text-flare">.</span></h1>
            <p className="max-w-[56ch] font-mono text-xs uppercase leading-relaxed tracking-wide sm:text-sm">{row.one_liner}</p>
          </div>
        </header>
        <div className="mt-5 overflow-hidden border-2 border-ink sm:mt-7">
          <MediaFrame tone={row.hero_tone as "mono" | "warm" | "cool" | "flare"} imageSrc={row.hero_image} imageAlt={`${row.client} project image`} aspect="aspect-[16/9]" className="w-full bg-ink" fit="cover" label={row.client} attribution={false} reveal />
        </div>
        <section className="mt-7 grid gap-6 border-y-2 border-ink py-6 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-10">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Project overview</p>
            <h2 className="mt-3 display text-3xl leading-none">Built for use.</h2>
          </div>
          <div>
            <p className="font-mono text-xs uppercase leading-relaxed tracking-wide sm:text-sm">{row.one_liner}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {stack.map((technology) => <span key={technology} className="border border-ink px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-wider">{technology}</span>)}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {row.live_url && <a href={row.live_url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border-2 border-ink bg-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-paper">Visit project ↗</a>}
              {row.app_store_url && <a href={row.app_store_url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider">App Store ↗</a>}
              {row.play_store_url && <a href={row.play_store_url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider">Google Play ↗</a>}
            </div>
          </div>
        </section>
        <div className="mt-12 flex flex-col gap-5 border-2 border-ink bg-flare p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <p className="max-w-2xl display text-2xl leading-tight sm:text-3xl">Have a product in mind?</p>
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center border-2 border-ink bg-ink px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper">Start a conversation ↗</Link>
        </div>
      </main>
    );
  }

  const index = caseStudies.findIndex((item) => item.slug === project.slug);
  const nextProject = getAdjacentCaseStudy(project.slug);

  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 pb-16 pt-36 sm:px-6 md:pb-24 lg:px-8 lg:pt-28">
      <Link
        href="/work"
        className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] underline decoration-flare decoration-2 underline-offset-4"
      >
        <span aria-hidden>←</span> All projects
      </Link>

      <header className="mt-7 border-y-2 border-ink py-7 sm:py-10 md:mt-9 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
            {String(index + 1).padStart(2, "0")} / {project.client}
          </p>
          {project.status && (
            <span className="border border-ink px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-wider">
              {project.status}
            </span>
          )}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] lg:items-end">
          <h1 className="display break-words text-[clamp(2.6rem,8vw,8rem)] leading-[0.9] [overflow-wrap:anywhere]">
            {project.title}<span className="text-flare">.</span>
          </h1>
          <div className="lg:pb-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">
              {project.projectType}
            </p>
            <p className="mt-3 max-w-[56ch] font-mono text-xs uppercase leading-relaxed tracking-wide sm:text-sm">
              {project.oneLiner}
            </p>
          </div>
        </div>
      </header>

      <div className="mt-5 overflow-hidden border-2 border-ink sm:mt-7">
        <MediaFrame
          tone={project.heroTone}
          imageSrc={project.heroImage}
          imageAlt={`${project.client} project artwork`}
          priority={Boolean(project.screenshots?.length)}
          aspect={
            project.screenshotLayout === "landscape"
              ? "aspect-[16/9]"
              : project.screenshots?.length
                ? "aspect-[9/16] sm:aspect-[4/3] lg:aspect-[16/9]"
                : "aspect-[16/9]"
          }
          className={
            project.screenshotLayout === "landscape"
              ? "w-full bg-[#0d0d0d]"
              : project.screenshots?.length
                ? "w-full bg-[#d6e45a]"
                : "w-full bg-ink"
          }
          fit={project.screenshots?.length && project.screenshotLayout !== "landscape" ? "contain" : "cover"}
          label={project.client}
          attribution={false}
          reveal
        />
      </div>

      <section className="mt-7 grid gap-6 border-y-2 border-ink py-6 sm:mt-9 sm:py-8 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-10">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Project overview
          </p>
          <h2 className="mt-3 display text-3xl leading-none sm:text-4xl">Built for use.</h2>
        </div>
        <div>
          <p className="max-w-[65ch] font-mono text-xs uppercase leading-relaxed tracking-wide sm:text-sm">
            {project.oneLiner}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <span
                key={technology}
                className="border border-ink px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-wider"
              >
                {technology}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center border-2 border-ink bg-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-paper transition-colors hover:bg-flare hover:text-flare-foreground"
              >
                Visit project ↗
              </a>
            )}
            {project.links.preview && (
              <a
                href={project.links.preview}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
              >
                Vercel preview ↗
              </a>
            )}
            {project.links.admin && (
              <a
                href={project.links.admin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
              >
                Admin panel ↗
              </a>
            )}
            {project.links.customerBot && (
              <a
                href={project.links.customerBot}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
              >
                Customer bot ↗
              </a>
            )}
            {project.links.appStore && (
              <a
                href={project.links.appStore}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
              >
                App Store ↗
              </a>
            )}
            {project.links.playStore && (
              <a
                href={project.links.playStore}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
              >
                Google Play ↗
              </a>
            )}
          </div>
        </div>
      </section>

      {project.screenshots?.length ? (
        <section className="mt-12 sm:mt-16" aria-labelledby="project-screens-heading">
          <div className="mb-5 flex flex-col gap-3 border-b-2 border-ink pb-5 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Inside the app
              </p>
              <h2 id="project-screens-heading" className="mt-2 display text-3xl leading-none sm:text-5xl">
                {project.screenshotHeading ?? "Explore the app."}
              </h2>
            </div>
            <p className="max-w-md font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
              {project.screenshotIntro ?? "Selected screens from the mobile app."}
            </p>
          </div>
          <div
            className={
              project.screenshotLayout === "landscape"
                ? "grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2"
                : "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
            }
          >
            {project.screenshots.map((screenshot, screenshotIndex) => (
              <figure
                key={screenshot.src}
                className={`overflow-hidden border-2 border-ink ${
                  project.screenshotLayout === "landscape" ? "bg-[#0d0d0d]" : "bg-[#f3f5e9]"
                }`}
              >
                <div className={`relative ${project.screenshotLayout === "landscape" ? "aspect-[16/9]" : "aspect-[380/677]"}`}>
                  <Image
                    src={screenshot.src}
                    alt={screenshot.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className={`border-t-2 border-ink px-3 py-3 font-mono text-[9px] font-bold uppercase tracking-wider sm:px-4 sm:text-[10px] ${
                  project.screenshotLayout === "landscape" ? "bg-paper" : ""
                }`}>
                  {String(screenshotIndex + 1).padStart(2, "0")} / {screenshot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {nextProject && (
        <div className="mt-8 flex justify-end">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex min-h-14 flex-col items-end justify-center gap-1 border-b-2 border-ink py-2 text-right"
          >
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Next project
            </span>
            <span className="display text-xl transition-colors group-hover:text-flare sm:text-2xl">
              {nextProject.client} <span aria-hidden>↗</span>
            </span>
          </Link>
        </div>
      )}

      <div className="mt-12 flex flex-col gap-5 border-2 border-ink bg-flare p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <p className="max-w-2xl display text-2xl leading-tight sm:text-3xl">
          Have a product in mind?
        </p>
        <Link
          href="/contact"
          className="inline-flex min-h-12 shrink-0 items-center justify-center border-2 border-ink bg-ink px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          Start a conversation ↗
        </Link>
      </div>
    </main>
  );
}
