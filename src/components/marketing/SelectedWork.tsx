import { WorkGrid } from "@/components/marketing/WorkGrid";
import { Marquee } from "@/components/motion/Marquee";

export function SelectedWork() {
  return (
    <section id="work" className="bg-paper">
      <div className="brut-border-b bg-ink text-paper">
        <Marquee durationSeconds={30} reverse className="py-3">
          <span className="mx-6 display text-2xl">Selected Work</span><span className="mx-6 text-flare">✳</span><span className="mx-6 display text-2xl text-flare">2025 — 2026</span><span className="mx-6 text-flare">✳</span>
        </Marquee>
      </div>
      <div className="px-4 py-8 md:px-8 md:py-10"><div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(03) Case studies</p><h2 className="mt-3 display text-[clamp(3rem,9vw,9rem)] leading-[0.82]">Built<br />for <span className="text-flare">impact.</span></h2></div><p className="max-w-md font-mono text-xs font-bold uppercase leading-relaxed tracking-widest text-muted-foreground">Filter the portfolio by product type. Every card carries the actual delivery stack and live destination.</p></div></div>
      <WorkGrid />
    </section>
  );
}
