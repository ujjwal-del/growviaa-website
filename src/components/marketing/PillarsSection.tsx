import { FadeIn } from "@/components/motion/FadeIn";

const PILLARS = [
  { number: "01", label: "Web", description: "High-performance platforms, portals and responsive digital products." },
  { number: "02", label: "Mobile", description: "Flutter, React Native and native Android ecosystems built for real operations." },
  { number: "03", label: "SaaS", description: "From architecture to admin, APIs, billing and the systems behind scale." },
  { number: "04", label: "Growth", description: "Commerce, automation and product engineering that turns software into leverage." },
];

export function PillarsSection() {
  return (
    <section id="capabilities" className="bg-paper">
      <div className="flex items-end justify-between px-4 py-8 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(02) What we build</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Capabilities</p>
      </div>
      <div className="brut-border-t">
        {PILLARS.map((pillar) => (
          <FadeIn key={pillar.number}>
            <div className="group brut-border-b relative overflow-hidden">
              <div className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-flare transition-transform duration-500 ease-[var(--ease-slam)] group-hover:scale-x-100" />
              <div className="relative flex flex-col gap-3 px-4 py-8 md:grid md:grid-cols-[8rem_1fr_28rem] md:items-center md:gap-8 md:px-8 md:py-10">
                <span className="font-mono text-sm font-bold">{pillar.number}</span>
                <h3 className="display text-[clamp(2.5rem,7vw,6rem)] leading-none">{pillar.label}</h3>
                <p className="font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground group-hover:text-ink md:text-right">{pillar.description}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
