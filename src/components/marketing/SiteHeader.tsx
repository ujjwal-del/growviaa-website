"use client";

import Link from "next/link";
import { Magnetic } from "@/components/motion/Magnetic";
import { Logo } from "@/components/Logo";

const NAV_LINKS = [
  { href: "/work", label: "Work", index: "01" },
  { href: "/#capabilities", label: "Capabilities", index: "02" },
  { href: "/#founder", label: "Founder", index: "03" },
  { href: "/#contact", label: "Contact", index: "04" },
];

const whatsapp = "https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%27d%20like%20to%20discuss%20a%20project.";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
      {/* Desktop */}
      <div className="hidden h-14 items-stretch md:flex">
        <Logo className="border-r-2 border-ink px-4 lg:px-6" />
        <div className="hidden items-center border-l-2 border-ink px-5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground lg:flex">
          [ Tech Partner — Worldwide ]
        </div>
        <nav className="ml-auto flex min-w-0 items-stretch overflow-x-auto">
          {NAV_LINKS.map((link) => (
            <Magnetic key={link.href} strength={0.3} className="flex shrink-0">
              <Link href={link.href} className="group flex items-center gap-2 border-l-2 border-ink px-4 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors hover:bg-flare hover:text-flare-foreground lg:px-5 lg:text-[11px]">
                <span className="text-muted-foreground group-hover:text-flare-foreground">{link.index}</span>
                {link.label}
              </Link>
            </Magnetic>
          ))}
        </nav>
        <a href="https://instagram.com/growviaaofficail" target="_blank" rel="noreferrer" aria-label="Growviaa Instagram" className="flex shrink-0 items-center border-l-2 border-ink px-3 font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-ink hover:text-paper">Instagram ↗</a>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="flex shrink-0 items-center bg-flare px-4 font-mono text-[10px] font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper">WhatsApp ↗</a>
      </div>

      {/* Mobile: intentionally split into two clean rows so nothing overlaps. */}
      <div className="md:hidden">
        <div className="flex h-14 items-stretch border-b-2 border-ink">
          <Logo className="min-w-0 flex-1 px-3" />
          <a href="https://instagram.com/growviaaofficail" target="_blank" rel="noreferrer" aria-label="Growviaa Instagram" className="flex shrink-0 items-center border-l-2 border-ink px-3 font-mono text-[9px] font-bold uppercase tracking-widest">IG ↗</a>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="flex shrink-0 items-center bg-flare px-3 font-mono text-[9px] font-bold uppercase tracking-widest text-flare-foreground">WhatsApp ↗</a>
        </div>
        <nav aria-label="Mobile navigation" className="flex h-11 w-full items-stretch overflow-x-auto overscroll-x-contain bg-paper scrollbar-none">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="flex shrink-0 items-center gap-1.5 border-r-2 border-ink px-3 font-mono text-[9px] font-bold uppercase tracking-[0.12em] last:border-r-0">
              <span className="text-muted-foreground">{link.index}</span>{link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
