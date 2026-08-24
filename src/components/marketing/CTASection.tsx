import { Magnetic } from "@/components/motion/Magnetic";

export function CTASection() {
  return (
    <section id="contact" className="on-dark bg-ink text-paper">
      <div className="flex items-center justify-between border-b-2 border-paper/20 px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(08) Start</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Build your next project</p>
      </div>
      <div className="grid min-h-[68vh] grid-cols-1 items-center px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[1.25fr_.75fr] lg:gap-12">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-flare">Growviaa / Technology Partner</p>
          <h2 className="mt-5 display text-[clamp(3.2rem,10vw,10rem)] leading-[0.82]">Want us as<br />your <span className="text-flare">tech partner?</span></h2>
        </div>
        <div className="lg:pt-16">
          <p className="max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">Tell us what you are building. From development to dedicated engineering teams, Growviaa can take the product from idea to production and beyond.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Magnetic strength={0.5}><a href="https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%27d%20like%20to%20discuss%20a%20development%20project." target="_blank" rel="noreferrer" className="inline-flex items-center gap-4 brut-border border-paper bg-flare px-7 py-5 font-mono text-sm font-bold uppercase tracking-widest text-flare-foreground transition-transform hover:-translate-y-1">Talk on WhatsApp <span aria-hidden>↗</span></a></Magnetic>
            <a href="mailto:ujjwalraghuvanshi22@gmail.com" className="inline-flex items-center brut-border border-paper px-5 py-4 font-mono text-xs font-bold uppercase tracking-widest hover:bg-paper hover:text-ink">Email Ujjwal ↗</a>
          </div>
          <p className="mt-7 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">ujjwalraghuvanshi22@gmail.com · +91 7307809132</p>
        </div>
      </div>
    </section>
  );
}
