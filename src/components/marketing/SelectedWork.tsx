import { WorkGrid } from "@/components/marketing/WorkGrid";
import { Marquee } from "@/components/motion/Marquee";
import { caseStudies } from "@/lib/case-studies";

export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-24 bg-paper">
      <div className="brut-border-b bg-ink text-paper">
        <Marquee durationSeconds={30} reverse className="py-3">
          <span className="mx-6 display text-2xl">Selected Projects</span>
          <span className="mx-6 text-flare">✳</span>
          <span className="mx-6 display text-2xl text-flare">Product Engineering</span>
          <span className="mx-6 text-flare">✳</span>
        </Marquee>
      </div>
      <div className="mx-auto flex max-w-[1600px] flex-col gap-5 px-4 py-10 sm:px-6 md:py-14 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            (03) Projects / {String(caseStudies.length).padStart(2, "0")} selected
          </p>
          <h2 className="mt-4 display text-[clamp(3rem,9vw,8rem)] leading-[0.86]">
            Selected<br />projects<span className="text-flare">.</span>
          </h2>
        </div>
        <p className="max-w-xl font-mono text-xs font-bold uppercase leading-relaxed tracking-[0.1em] text-muted-foreground lg:text-right">
          Digital products and platforms across mobility, commerce, public services, media and SaaS.
        </p>
      </div>
      <WorkGrid />
    </section>
  );
}
