import { Magnetic } from "@/components/motion/Magnetic";

export function CTASection() {
  return (
    <section id="contact" className="on-dark bg-ink text-paper">
      <div className="flex items-center justify-between border-b-2 border-paper/20 px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(10) Contact</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Start a conversation</p>
      </div>
      <div className="grid min-h-[68vh] grid-cols-1 items-center px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[1.25fr_.75fr] lg:gap-12">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-flare">BONDTECH / Technology & Business Consulting</p>
          <h2 className="mt-5 display text-[clamp(3.2rem,10vw,10rem)] leading-[0.82]">Plan clearly.<br />Build what<br /><span className="text-flare">comes next.</span></h2>
        </div>
        <div className="lg:pt-16">
          <p className="max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">Tell us where your organization is headed. We can help shape the plan, engineer the product, improve financial visibility or modernize the systems behind your operations.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Magnetic strength={0.5}><a href="/contact" className="inline-flex items-center gap-4 brut-border border-paper bg-flare px-7 py-5 font-mono text-sm font-bold uppercase tracking-widest text-flare-foreground transition-transform hover:-translate-y-1">Start a project enquiry <span aria-hidden>↗</span></a></Magnetic>
            <a href="/consultation" className="inline-flex items-center brut-border border-paper px-5 py-4 font-mono text-xs font-bold uppercase tracking-widest hover:bg-paper hover:text-ink">Request a consultation ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
