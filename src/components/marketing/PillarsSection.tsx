import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";

const PILLARS = [
  { number: "01", label: "Technology & Software", description: "Custom software, mobile and web applications, SaaS, enterprise systems, AI and product engineering." },
  { number: "02", label: "Business Advisory", description: "Strategy, feasibility, business models, operating performance and expansion planning." },
  { number: "03", label: "Financial Consulting", description: "Planning, forecasting, cash flow and reporting systems grounded in clear operating data." },
  { number: "04", label: "Digital Transformation", description: "Modernize legacy systems, connect platforms and automate workflows with purpose." },
  { number: "05", label: "Product Design & Engineering", description: "Product strategy, UX, architecture, prototyping, quality assurance and ongoing maintenance." },
];

export function PillarsSection() {
  return (
    <section id="services" className="bg-paper">
      <div className="flex items-end justify-between px-4 py-8 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(02) What we do</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Five connected practices</p>
      </div>
      <div className="brut-border-t">
        {PILLARS.map((pillar) => (
          <FadeIn key={pillar.number}>
            <div className="group brut-border-b relative overflow-hidden">
              <div className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-flare transition-transform duration-500 ease-[var(--ease-slam)] group-hover:scale-x-100" />
              <div className="relative flex flex-col gap-3 px-4 py-8 md:grid md:grid-cols-[5rem_1fr_28rem] md:items-center md:gap-8 md:px-8 md:py-10">
                <span className="font-mono text-sm font-bold">{pillar.number}</span>
                <h3 className="display text-[clamp(2rem,5vw,4.5rem)] leading-none">{pillar.label}</h3>
                <p className="font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground group-hover:text-ink md:text-right">{pillar.description}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
      <div className="px-4 py-6 md:px-8">
        <Link href="/services" className="inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">Explore the complete service structure <span aria-hidden>↗</span></Link>
      </div>
    </section>
  );
}
