import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/server/auth";
import { PortfolioManager } from "@/components/platform/PortfolioManager";

export default async function PortfolioAdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"].includes(user.role)) redirect("/dashboard");

  return (
    <div>
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(Admin / Portfolio)</p>
      <h1 className="mt-3 display text-[clamp(2.5rem,6vw,4.5rem)] leading-none">
        Portfolio<span className="text-flare">.</span>
      </h1>
      <p className="mt-4 max-w-2xl font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
        Add verified projects, upload cover screenshots and publish or hide entries without editing source code.
      </p>
      <div className="mt-10">
        <PortfolioManager />
      </div>
    </div>
  );
}
