import { FadeIn } from "@/components/motion/FadeIn";

const PRACTICES = [
  { title: "Technology", text: "Software products, applications, APIs and the infrastructure behind them." },
  { title: "Business", text: "Strategy, operating models and process decisions shaped around real constraints." },
  { title: "Financial visibility", text: "Planning, forecasting and reporting systems grounded in stated assumptions." },
];

export function PracticeConnections() {
  return (
    <section className="bg-paper">
      <div className="flex items-center justify-between px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(07) Connected practices</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Technology / business / finance</p>
      </div>
      <div className="grid grid-cols-1 border-t-2 border-ink md:grid-cols-3">
        {PRACTICES.map((practice, index) => (
          <FadeIn key={practice.title} delay={index * 0.04}>
            <article className="h-full border-b-2 border-ink p-5 md:border-b-0 md:border-r-2 md:p-8 last:md:border-r-0">
              <span className="font-mono text-xs text-flare">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="mt-12 display text-3xl leading-none md:text-4xl">{practice.title}</h2>
              <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-widest text-muted-foreground">{practice.text}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
