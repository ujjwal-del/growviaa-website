import { FadeIn } from "@/components/motion/FadeIn";
import { DragCarousel } from "@/components/motion/DragCarousel";

const PROOF = ["Software Engineering", "Business Strategy", "Financial Analysis", "AI & Machine Learning", "Cloud Infrastructure", "Product Design", "Quality Assurance", "SaaS"];

export function ClientProof() {
  return (
    <section className="bg-paper">
      <div className="flex items-center justify-between px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(06) Our approach</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Built around business outcomes</p>
      </div>
      <div className="brut-border-t brut-border-b px-4 py-16 md:px-8 md:py-24">
        <FadeIn>
          <blockquote className="max-w-6xl display text-[clamp(1.9rem,5vw,4.7rem)] leading-[0.96]">
            Better decisions. Stronger software. More resilient <span className="bg-flare px-2 text-flare-foreground">business systems.</span>
          </blockquote>
        </FadeIn>
      </div>
      <FadeIn>
        <DragCarousel className="px-4 py-8 md:px-8">
          {[...PROOF, ...PROOF].map((item, i) => (
            <span key={`${item}-${i}`} className="flex h-20 shrink-0 select-none items-center brut-border bg-paper px-10 font-mono text-sm font-bold uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper">{item}</span>
          ))}
        </DragCarousel>
      </FadeIn>
    </section>
  );
}
