"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/work", label: "Projects" },
  { href: "/tools", label: "Tools" },
  { href: "/#industries", label: "Industries" },
  { href: "/#insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

const SERVICE_LINKS = [
  ["Software Development", "software-saas-development"],
  ["Mobile App Development", "mobile-application-development"],
  ["Web Development", "website-web-development"],
  ["AI & Automation", "ai-automation"],
  ["Business Consulting", "business-consulting"],
  ["Financial Consulting", "financial-consulting"],
  ["Digital Transformation", "digital-transformation"],
];

const DESKTOP_LINK_CLASS =
  "flex h-full shrink-0 items-center whitespace-nowrap border-l border-ink/25 px-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.09em] transition-colors hover:bg-flare hover:text-flare-foreground xl:px-3 xl:text-[10px]";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
      <div className="hidden h-14 min-w-0 items-stretch lg:flex">
        <Logo className="shrink-0 border-r-2 border-ink px-4 xl:px-5" />
        <nav
          aria-label="Main navigation"
          className="ml-auto flex min-w-0 items-stretch"
        >
          {NAV_LINKS.slice(0, 2).map((link) => (
            <Link key={link.href} href={link.href} className={DESKTOP_LINK_CLASS}>
              {link.label}
            </Link>
          ))}
          <details className="group relative flex shrink-0 border-l border-ink/25">
            <summary
              aria-label="Browse services"
              className="flex h-full cursor-pointer list-none items-center gap-2 whitespace-nowrap px-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.09em] transition-colors hover:bg-flare [&::-webkit-details-marker]:hidden xl:px-3 xl:text-[10px]"
            >
              Services <span aria-hidden className="text-[8px]">▼</span>
            </summary>
            <div className="absolute left-0 top-full z-50 max-h-[75svh] w-72 overflow-y-auto border-2 border-ink bg-paper p-2 shadow-[4px_4px_0_#111]">
              <Link
                href="/services"
                className="mb-1 block border-b border-ink/30 px-3 py-2.5 font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-flare"
              >
                All services ↗
              </Link>
              {SERVICE_LINKS.map(([label, slug]) => (
                <Link
                  key={slug}
                  href={`/services/${slug}`}
                  className="block px-3 py-2.5 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors hover:bg-flare"
                >
                  {label}
                </Link>
              ))}
            </div>
          </details>
          {NAV_LINKS.slice(2).map((link) => (
            <Link key={link.href} href={link.href} className={DESKTOP_LINK_CLASS}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="flex shrink-0 items-center border-l-2 border-ink bg-flare px-3 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-flare-foreground transition-colors hover:bg-ink hover:text-paper xl:px-4 xl:text-[10px]"
        >
          Start a project ↗
        </Link>
      </div>

      <div className="lg:hidden">
        <div className="flex h-14 items-stretch border-b-2 border-ink">
          <Logo className="min-w-0 flex-1 px-3" />
          <Link
            href="/contact"
            className="flex shrink-0 items-center border-l-2 border-ink bg-flare px-3 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-flare-foreground"
          >
            Start a project ↗
          </Link>
        </div>
        <details className="group relative border-b-2 border-ink bg-paper">
          <summary className="flex h-11 cursor-pointer list-none items-center justify-between px-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] [&::-webkit-details-marker]:hidden">
            Menu <span aria-hidden className="transition-transform group-open:rotate-180">↓</span>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full z-[60] grid grid-cols-2 border-x-2 border-b-2 border-ink bg-paper shadow-[4px_4px_0_#111]"
          >
            {[
              ...NAV_LINKS.slice(0, 2),
              { href: "/services", label: "Services" },
              ...NAV_LINKS.slice(2),
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center border-b border-r border-ink/30 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-flare"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
