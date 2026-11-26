const INSIGHTS = [
  {
    number: "01",
    title: "Modernization is a sequencing problem.",
    text: "A useful modernization roadmap starts with operational priorities and dependencies—not a technology shopping list.",
  },
  {
    number: "02",
    title: "Financial visibility should shape decisions.",
    text: "Clear assumptions, scenarios and reporting give teams a more grounded view of the choices ahead.",
  },
  {
    number: "03",
    title: "Automation earns its place by removing friction.",
    text: "The strongest workflow improvements begin with a real handoff or repeat task worth simplifying.",
  },
];

export function InsightsSection() {
  return (
    <section id="insights" className="scroll-mt-24 bg-paper">
      <div className="flex items-center justify-between px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(09) Insights</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">How we think about the work</p>
      </div>
      <div className="grid grid-cols-1 border-t-2 border-ink md:grid-cols-3">
        {INSIGHTS.map((insight) => (
          <article key={insight.number} className="border-b-2 border-ink p-5 md:border-b-0 md:border-r-2 md:p-8 last:md:border-r-0">
            <span className="font-mono text-xs font-bold text-flare">{insight.number}</span>
            <h2 className="mt-12 display text-[clamp(2rem,3vw,3rem)] leading-[.92]">{insight.title}</h2>
            <p className="mt-5 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">{insight.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
