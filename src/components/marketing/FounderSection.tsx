import { FadeIn } from "@/components/motion/FadeIn";

export function FounderSection() {
  return (
    <section id="about" className="bg-paper">
      <div className="flex items-center justify-between px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(07) About BONDTECH</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Technology with business context</p>
      </div>
      <div className="grid grid-cols-1 border-t-2 border-ink md:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-[58vh] overflow-hidden border-b-2 border-ink bg-ink text-paper md:border-b-0 md:border-r-2">
          <div className="absolute inset-0 opacity-30 dot-grid" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="select-none text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.45em] text-flare">Technology / Intelligence / Business</div>
              <div className="display mt-6 text-[clamp(4rem,13vw,12rem)] leading-[0.78]">BONDTECH</div>
              <div className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">BONDTECH</div>
            </div>
          </div>
          <div className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">BONDTECH / Technology & Advisory</div>
        </div>
        <div className="flex flex-col justify-between gap-14 p-6 md:p-10 lg:p-14">
          <FadeIn>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(07.01) Our point of view</p>
            <h2 className="mt-5 display text-[clamp(2.5rem,6vw,6rem)] leading-[0.88]">Build with<br /><span className="text-flare">clarity.</span></h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">
              BONDTECH brings technology development and business consulting together. We help organizations make sound plans, engineer products with strong foundations, improve financial visibility and modernize the systems that support day-to-day work.
            </p>
            <div className="mt-10 grid grid-cols-2 border-t-2 border-ink pt-5">
              <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Focus</p><p className="mt-2 font-mono text-sm font-bold uppercase">Technology + Advisory</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Approach</p><p className="mt-2 font-mono text-sm font-bold uppercase">Plan / Build / Improve</p></div>
            </div>
            <a href="/contact" className="mt-8 inline-flex w-fit brut-border bg-ink px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-paper hover:bg-flare hover:text-flare-foreground">Discuss a project ↗</a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
