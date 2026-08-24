import type { CaseStudy } from "@/lib/case-studies";
import { FadeIn } from "@/components/motion/FadeIn";

export function ProjectDetailContent({ project }: { project: CaseStudy }) {
  return (
    <>
      <section className="grid grid-cols-1 border-t-2 border-ink bg-paper md:grid-cols-2">
        <div className="border-b-2 border-ink p-5 md:border-b-0 md:border-r-2 md:p-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(01) Overview</p>
          <h2 className="mt-5 display text-[clamp(2.5rem,5vw,5.5rem)] leading-[.88]">Built to<br/><span className="text-flare">work.</span></h2>
        </div>
        <div className="p-5 md:p-8 lg:p-12">
          <p className="font-mono text-sm uppercase leading-relaxed tracking-wide">{project.brief}</p>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Challenge</p><p className="mt-2 font-mono text-xs uppercase leading-relaxed">{project.challenge}</p></div>
            <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Solution</p><p className="mt-2 font-mono text-xs uppercase leading-relaxed">{project.solution}</p></div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="grid grid-cols-1 border-t-2 border-paper md:grid-cols-3">
          <div className="border-b-2 border-paper p-5 md:border-b-0 md:border-r-2 md:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(02) Scope</p>
            <p className="mt-6 display text-4xl leading-none">What Growviaa delivered.</p>
          </div>
          <div className="border-b-2 border-paper p-5 md:border-b-0 md:border-r-2 md:p-8">
            <ul className="space-y-4">{project.services.map((item) => <li key={item} className="flex gap-3 font-mono text-xs font-bold uppercase tracking-widest"><span className="text-flare">✳</span>{item}</li>)}</ul>
          </div>
          <div className="p-5 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Platforms</p>
            <ul className="mt-5 space-y-3">{project.platforms.map((item) => <li key={item} className="font-mono text-sm uppercase">{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="grid grid-cols-1 border-t-2 border-paper md:grid-cols-[.35fr_1fr_.55fr]">
          <div className="border-b-2 border-paper p-5 md:border-b-0 md:border-r-2 md:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest">(02.1) Stack</p>
          </div>
          <div className="border-b-2 border-paper p-5 md:border-b-0 md:border-r-2 md:p-8">
            <div className="flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="brut-border border-paper px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-widest">{item}</span>)}</div>
          </div>
          <div className="p-5 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Project links</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer" className="brut-border border-paper bg-paper px-3 py-2 font-mono text-[10px] font-bold uppercase text-ink hover:bg-flare">Live ↗</a>}
              {project.links.appStore && <a href={project.links.appStore} target="_blank" rel="noreferrer" className="brut-border border-paper px-3 py-2 font-mono text-[10px] font-bold uppercase hover:bg-paper hover:text-ink">App Store ↗</a>}
              {project.links.playStore && <a href={project.links.playStore} target="_blank" rel="noreferrer" className="brut-border border-paper px-3 py-2 font-mono text-[10px] font-bold uppercase hover:bg-paper hover:text-ink">Google Play ↗</a>}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="flex items-center justify-between border-t-2 border-ink px-5 py-5 md:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest">(03) Product highlights</p>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Engineering in detail</p>
        </div>
        <div className="grid grid-cols-1 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {project.highlights.map((item, i) => (
            <FadeIn key={item} delay={i * .05}>
              <div className="h-full border-b-2 border-ink p-5 sm:border-r-2 sm:p-7 lg:border-b-0">
                <span className="font-mono text-xs font-bold text-flare">{String(i + 1).padStart(2,"0")}</span>
                <p className="mt-12 display text-3xl leading-none">{item}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="border-t-2 border-ink px-5 py-12 md:px-8 md:py-20">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(04) Need something similar?</p>
          <h2 className="mt-5 max-w-5xl display text-[clamp(3rem,8vw,8rem)] leading-[.84]">Want us as<br/><span className="text-flare">your tech partner?</span></h2>
          <p className="mt-8 max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">From product development to dedicated engineering teams, Growviaa can design, build and scale your next digital system.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%27d%20like%20to%20discuss%20a%20development%20project." target="_blank" rel="noreferrer" className="brut-border bg-flare px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:-translate-y-1 transition-transform">WhatsApp Growviaa ↗</a>
            <a href="mailto:ujjwalraghuvanshi22@gmail.com" className="brut-border bg-ink px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-paper hover:bg-flare hover:text-flare-foreground">Email Ujjwal ↗</a>
          </div>
        </div>
      </section>
    </>
  );
}
