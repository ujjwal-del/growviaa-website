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
    const lines = root.querySelectorAll<HTMLElement>("[data-hero-line]");
    const meta = root.querySelectorAll<HTMLElement>("[data-hero-meta]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const tl = gsap.timeline({ delay: 0.35 });
    tl.set(lines, { clipPath: "inset(0 0 100% 0)", yPercent: 12 })
      .to(lines, { clipPath: "inset(0 0 0% 0)", yPercent: 0, duration: 0.9, ease: EASE.slam, stagger: 0.1 })
      .from(meta, { opacity: 0, y: 10, duration: 0.5, stagger: 0.06, ease: EASE.out }, "-=0.5");
    const st = ScrollTrigger.create({ trigger: root, start: "top top", end: "bottom top", scrub: true, onUpdate: (self) => gsap.set("[data-hero-type]", { yPercent: self.progress * 16 }) });
    return () => { tl.kill(); st.kill(); };
  }, []);

  return (
    <section ref={rootRef} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-paper pt-0 text-ink">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.12]" aria-hidden />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <SceneGate><HalftoneField /></SceneGate>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_0%,rgba(233,230,220,0.25)_45%,rgba(233,230,220,0.9)_100%)]" aria-hidden />
      <div className="pointer-events-none absolute left-4 top-20 z-10 font-mono text-[11px] font-bold uppercase tracking-widest md:left-8" data-hero-meta>
        (01 / Growviaa)<br />Tech Partner / India + Worldwide
      </div>
      <div className="pointer-events-none absolute right-4 top-20 z-10 text-right font-mono text-[11px] font-bold uppercase tracking-widest md:right-8" data-hero-meta>
        FULL-STACK / MOBILE / SAAS<br />ENGINEERING / PRODUCT
      </div>

      <div data-hero-type className="relative z-10 w-full px-4 pb-8 md:px-8">
        <p data-hero-meta className="mb-5 font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Your technology partner for digital products.
        </p>
        <h1 className="display text-[clamp(3rem,11vw,11rem)] text-foreground">
          <span className="block overflow-hidden"><span data-hero-line className="block">EN ROUTE</span></span>
          <span className="block overflow-hidden"><span data-hero-line className="block">TO <span className="bg-flare px-2 text-flare-foreground">SUCCESS.</span></span></span>
          <span className="block overflow-hidden"><span data-hero-line className="block">WITH GROWVIAA</span></span>
        </h1>
        <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p data-hero-meta className="max-w-xl font-mono text-xs font-bold uppercase leading-relaxed tracking-widest text-muted-foreground md:text-sm">
            We architect, build and scale custom web platforms, mobile ecosystems, enterprise SaaS and utility software for startups and scaling businesses.
          </p>
          <div className="flex flex-wrap gap-3">
            <Magnetic strength={0.35}>
              <a href="#work" className="inline-flex items-center gap-4 brut-border bg-ink px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-paper transition-colors hover:bg-flare hover:text-flare-foreground">Explore our work <span aria-hidden>↓</span></a>
            </Magnetic>
            <Magnetic strength={0.35}>
              <a href="https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%27d%20like%20to%20discuss%20a%20development%20project." target="_blank" rel="noreferrer" className="inline-flex items-center gap-4 brut-border bg-flare px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground transition-colors hover:bg-ink hover:text-paper">Talk to us on WhatsApp ↗</a>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative z-10 brut-border-t bg-ink text-paper">
        <Marquee durationSeconds={24} className="py-3">
          {['Full-Stack Engineering', 'Mobile Ecosystems', 'SaaS', 'E-Commerce', 'Cloud Utilities', 'Product Engineering'].map((item) => (
            <span key={item} className="mx-6 font-mono text-sm font-bold uppercase tracking-widest">{item} <span className="ml-6 text-flare">✳</span></span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
