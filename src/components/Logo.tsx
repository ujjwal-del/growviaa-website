import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("logo-mark relative block h-7 w-7 shrink-0 overflow-hidden", className)}>
      <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-flare transition-transform duration-300 ease-[var(--ease-slam)] group-hover/logo:scale-y-100" />
      <svg viewBox="0 0 64 64" className="relative h-full w-full" role="img" aria-label="BONDTECH">
        <rect x="3" y="3" width="58" height="58" fill="none" stroke="currentColor" strokeWidth="5" />
        <path
          d="M15 14H31C42 14 48 20 48 28C48 34 45 37 40 39C47 41 51 45 51 52C51 61 44 63 32 63H15V14ZM24 22V34H31C36 34 39 32 39 28C39 24 36 22 31 22H24ZM24 43V55H33C39 55 42 53 42 49C42 45 39 43 33 43H24Z"
          fill="currentColor"
          fillRule="evenodd"
        />
        <rect x="2" y="2" width="60" height="7" fill="#c8ff00" />
      </svg>
      <span aria-hidden className="logo-scan pointer-events-none absolute inset-x-0 h-[2px] bg-flare" />
    </span>
  );
}

export function Logo({ href = "/", showWordmark = true, className }: { href?: string; showWordmark?: boolean; className?: string }) {
  return (
    <Link href={href} aria-label="BONDTECH — home" className={cn("group/logo flex items-center gap-0", className)}>
      <LogoMark />
      {showWordmark && <span className="font-display text-lg font-extrabold uppercase leading-none tracking-tight">BONDTECH</span>}
    </Link>
  );
}
