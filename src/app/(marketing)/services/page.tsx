import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_GROUPS } from "@/lib/service-catalog";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software engineering, business and financial consulting, digital transformation, and product design from BONDTECH.",
};

export default function ServicesPage() {
  return (
    <div>
      <header className="px-4 pb-10 pt-28 md:px-8 md:pb-16 md:pt-36">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
          BONDTECH / Services
        </p>
        <h1 className="mt-5 max-w-6xl display text-[clamp(3rem,10vw,10rem)] leading-[.82]">
          Technology.<br />
          <span className="text-flare">Intelligence.</span><br />
          Business growth.
        </h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">
            One connected set of practices for making better decisions, building
            dependable products and improving how organizations operate.
          </p>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-3 brut-border bg-ink px-5 py-4 font-mono text-xs font-bold uppercase tracking-widest text-paper hover:bg-flare hover:text-flare-foreground"
          >
            Start a brief <span aria-hidden>↗</span>
          </Link>
        </div>
      </header>

      <nav aria-label="Service categories" className="flex flex-wrap border-y-2 border-ink">
        {SERVICE_GROUPS.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="border-b border-r border-ink px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-flare"
          >
            {group.title}
          </a>
        ))}
      </nav>

      {SERVICE_GROUPS.map((group) => (
        <section
          key={group.id}
          id={group.id}
          className="scroll-mt-24 border-b-2 border-ink bg-paper"
        >
          <div className="grid grid-cols-1 md:grid-cols-[.8fr_1.2fr]">
            <div className="border-b-2 border-ink p-5 md:border-b-0 md:border-r-2 md:p-8 lg:p-12">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
                ({group.number}) BONDTECH practice
              </p>
              <h2 className="mt-8 display text-[clamp(2.5rem,5vw,5.5rem)] leading-[.88]">
                <Link href={`/services/${group.id}`} className="transition-colors hover:text-flare">
                  {group.title}<span className="text-flare">.</span>
                </Link>
              </h2>
            </div>
            <div className="p-5 md:p-8 lg:p-12">
              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {group.services.map((service) => (
                  <li
                    key={service}
                    className="flex gap-3 border-b border-ink/20 py-3 font-mono text-xs font-bold uppercase leading-relaxed tracking-wide"
                  >
                    <span className="text-flare" aria-hidden>✳</span>
                    {service}
                  </li>
                ))}
              </ul>
              {group.note && (
                <p className="mt-6 border-l-4 border-flare bg-ink p-4 font-mono text-xs uppercase leading-relaxed tracking-wide text-paper">
                  {group.note}
                </p>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
