"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/Logo";
import type { AuthUser } from "@/lib/server/auth";
import { useState } from "react";

const NAV = [
  { href: "/dashboard", label: "Dashboard", index: "01" },
  { href: "/projects", label: "Projects", index: "02" },
  { href: "/clients", label: "Clients", index: "03" },
  { href: "/briefs", label: "Enquiries", index: "04" },
  { href: "/admin/portfolio", label: "Portfolio", index: "05" },
];
const ADMIN_ROLES = new Set(["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"]);

export function AppShell({ children, user }: { children: React.ReactNode; user: AuthUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [signOutError, setSignOutError] = useState<string | null>(null);
  const nav = ADMIN_ROLES.has(user.role)
    ? NAV
    : NAV.filter((item) => item.href === "/dashboard" || item.href === "/projects");

  async function signOut() {
    setSignOutError(null);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("Could not sign out. Please try again.");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      setSignOutError(error instanceof Error ? error.message : "Could not sign out. Please try again.");
    }
  }

  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="hidden w-64 shrink-0 flex-col border-r-2 border-ink bg-paper md:flex">
        <Link href="/dashboard" className="group/logo flex h-16 items-center gap-3 border-b-2 border-ink px-6">
          <LogoMark />
          <span className="display text-lg">BONDTECH</span>
        </Link>
        <p className="border-b-2 border-ink px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          {ADMIN_ROLES.has(user.role) ? "BONDTECH Administration" : user.role === "CLIENT" ? "Client Portal" : "Project Workspace"}
        </p>
        <nav className="flex flex-1 flex-col">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 border-b-2 border-ink px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-colors",
                  active ? "bg-flare text-flare-foreground" : "hover:bg-ink hover:text-paper"
                )}
              >
                <span className={active ? "text-flare-foreground" : "text-muted-foreground"}>
                  {item.index}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t-2 border-ink p-4">
          {signOutError && <p role="alert" className="mb-3 font-mono text-[10px] font-bold uppercase text-red-700">{signOutError}</p>}
          <button
            type="button"
            onClick={signOut}
            className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-flare"
          >
            → Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b-2 border-ink bg-paper px-6">
          <Link href="/dashboard" className="display text-lg md:hidden">
            BONDTECH
          </Link>
          <nav className="flex gap-4 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] font-bold uppercase tracking-widest"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {user.email}
            </span>
            <div className="flex size-9 items-center justify-center bg-ink font-mono text-xs font-bold text-paper">
              {user.role.slice(0, 2)}
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
