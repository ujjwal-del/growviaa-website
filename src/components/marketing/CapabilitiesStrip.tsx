import { FadeIn } from "@/components/motion/FadeIn";

const STEPS = [
  { n: "01", label: "Understand", text: "Clarify the business context, goals and constraints." },
  { n: "02", label: "Plan", text: "Shape strategy, financial visibility and a practical roadmap." },
  { n: "03", label: "Engineer", text: "Design, integrate and deliver dependable technology." },
  { n: "04", label: "Improve", text: "Support adoption, performance and sustainable scale." },
];

export function CapabilitiesStrip() {
  return (
    <section className="on-dark bg-ink text-paper">
      <div className="flex items-center justify-between px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(05) How we work</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Technology and advisory, working together.</p>
      </div>
      <div className="grid grid-cols-1 border-t-2 border-paper md:grid-cols-4">
        {STEPS.map((step, i) => (
          <FadeIn key={step.n} delay={i * 0.08} className={i < STEPS.length - 1 ? "border-b-2 border-paper md:border-b-0 md:border-r-2" : ""}>
            <div className="group flex h-full flex-col justify-between gap-10 px-4 py-8 transition-colors hover:bg-flare hover:text-flare-foreground md:px-6 md:py-10">
              <span className="font-mono text-sm font-bold">{step.n}</span>
              <div><span className="display text-[clamp(2rem,4vw,3.5rem)] leading-none">{step.label}<span className="text-flare group-hover:text-flare-foreground">.</span></span><p className="mt-5 max-w-xs font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground group-hover:text-ink">{step.text}</p></div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
