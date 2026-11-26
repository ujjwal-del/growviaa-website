"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE } from "@/lib/motion";
import { SceneGate } from "@/components/three/SceneGate";
import { Marquee } from "@/components/motion/Marquee";
import { Magnetic } from "@/components/motion/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const HalftoneField = dynamic(() => import("@/components/three/HalftoneField").then((m) => m.HalftoneField), { ssr: false });

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const heroType = root.querySelector<HTMLElement>("[data-hero-type]");
    if (!heroType) return;
    const lines = root.querySelectorAll<HTMLElement>("[data-hero-line]");
    const meta = root.querySelectorAll<HTMLElement>("[data-hero-meta]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const tl = gsap.timeline({ delay: 0.35 });
    tl.set(lines, { clipPath: "inset(0 0 100% 0)", yPercent: 12 })
      .to(lines, { clipPath: "inset(0 0 0% 0)", yPercent: 0, duration: 0.9, ease: EASE.slam, stagger: 0.1 })
      .from(meta, { opacity: 0, y: 10, duration: 0.5, stagger: 0.06, ease: EASE.out }, "-=0.5");
    const st = ScrollTrigger.create({ trigger: root, start: "top top", end: "bottom top", scrub: true, onUpdate: (self) => gsap.set(heroType, { yPercent: self.progress * 16 }) });
    return () => { tl.kill(); st.kill(); };
  }, []);

  return (
    <section ref={rootRef} className="relative flex flex-col justify-start overflow-hidden bg-paper text-ink lg:min-h-[100svh] lg:justify-end">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.12]" aria-hidden />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <SceneGate><HalftoneField /></SceneGate>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_0%,rgba(233,230,220,0.25)_45%,rgba(233,230,220,0.9)_100%)]" aria-hidden />
      <div className="pointer-events-none absolute left-4 top-[7.5rem] z-10 hidden font-mono text-[10px] font-bold uppercase tracking-widest lg:left-8 lg:top-20 lg:block lg:text-[11px]" data-hero-meta>
        (01 / BONDTECH)<br />Technology / Advisory / Engineering
      </div>
      <div className="pointer-events-none absolute right-4 top-[7.5rem] z-10 hidden text-right font-mono text-[10px] font-bold uppercase tracking-widest lg:right-8 lg:top-20 lg:block lg:text-[11px]" data-hero-meta>
        SOFTWARE / FINANCE / TRANSFORMATION<br />ENGINEERING / ADVISORY
      </div>

      <div data-hero-type className="relative z-10 w-full px-4 pb-6 md:px-8 md:pb-8">
        <p data-hero-meta className="mb-5 hidden font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground lg:block">
          Technology. Intelligence. Business Growth.
        </p>
        <h1 className="display max-w-full break-words text-[clamp(1.45rem,7.8vw,8.5rem)] text-foreground sm:text-[clamp(2.2rem,9.2vw,9rem)] lg:text-[clamp(2.2rem,8vw,7.5rem)]">
          <span className="block overflow-hidden"><span data-hero-line className="block">TECHNOLOGY.</span></span>
          <span className="block overflow-hidden"><span data-hero-line className="block">INTELLIGENCE.</span></span>
          <span className="block overflow-hidden"><span data-hero-line className="block lg:whitespace-nowrap">BUSINESS <span className="inline-block bg-flare px-[0.08em] text-flare-foreground">GROWTH.</span></span></span>
        </h1>
        <div className="mt-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <p data-hero-meta className="max-w-xl font-mono text-xs font-bold uppercase leading-relaxed tracking-widest text-muted-foreground md:text-sm">
            BONDTECH helps organizations plan intelligently, develop powerful software products, modernize operations, understand financial performance, and build scalable technology infrastructure.
          </p>
          <div className="flex flex-wrap gap-3">
            <Magnetic strength={0.35}>
              <a href="#services" className="inline-flex items-center gap-4 brut-border bg-ink px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-paper transition-colors hover:bg-flare hover:text-flare-foreground">Explore our services <span aria-hidden>↓</span></a>
            </Magnetic>
            <Magnetic strength={0.35}>
              <a href="/contact" className="inline-flex items-center gap-4 brut-border bg-flare px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground transition-colors hover:bg-ink hover:text-paper">Discuss a project ↗</a>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative z-10 brut-border-t bg-ink text-paper">
        <Marquee durationSeconds={24} className="py-3">
          {['Software Engineering', 'Business Consulting', 'Financial Planning', 'AI & Automation', 'Digital Transformation', 'Product Design'].map((item) => (
            <span key={item} className="mx-6 font-mono text-sm font-bold uppercase tracking-widest">{item} <span className="ml-6 text-flare">✳</span></span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
