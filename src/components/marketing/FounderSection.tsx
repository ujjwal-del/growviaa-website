import { FadeIn } from "@/components/motion/FadeIn";

export function FounderSection() {
  return (
    <section id="founder" className="bg-paper">
      <div className="flex items-center justify-between px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(07) Founder</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">The person behind Growviaa</p>
      </div>
      <div className="grid grid-cols-1 border-t-2 border-ink md:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-[58vh] overflow-hidden border-b-2 border-ink bg-ink text-paper md:border-b-0 md:border-r-2">
          <div className="absolute inset-0 opacity-30 dot-grid" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="select-none text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.45em] text-flare">Founder / Technology / Product</div>
              <div className="display mt-6 text-[clamp(4rem,13vw,12rem)] leading-[0.78]">UR</div>
              <div className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">Ujjwal Raghuvanshi</div>
            </div>
          </div>
          <div className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Growviaa / 2026</div>
        </div>
        <div className="flex flex-col justify-between gap-14 p-6 md:p-10 lg:p-14">
          <FadeIn>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(07.01) Founder note</p>
            <h2 className="mt-5 display text-[clamp(2.5rem,6vw,6rem)] leading-[0.88]">Build with<br /><span className="text-flare">clarity.</span></h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">
              Ujjwal Raghuvanshi leads Growviaa with a product-first engineering mindset — connecting business goals to practical architecture, polished interfaces and software that can keep evolving after launch.
            </p>
            <div className="mt-10 grid grid-cols-2 border-t-2 border-ink pt-5">
              <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Focus</p><p className="mt-2 font-mono text-sm font-bold uppercase">Product + Engineering</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Role</p><p className="mt-2 font-mono text-sm font-bold uppercase">Founder / Tech Partner</p></div>
            </div>
            <div className="mt-8 flex flex-col gap-2 sm:flex-row">
              <a href="mailto:ujjwalraghuvanshi22@gmail.com" className="brut-border bg-ink px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-paper hover:bg-flare hover:text-flare-foreground">ujjwalraghuvanshi22@gmail.com ↗</a>
              <a href="https://wa.me/917307809132?text=Hi%20Ujjwal%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" className="brut-border px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-flare">WhatsApp +91 7307809132 ↗</a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
