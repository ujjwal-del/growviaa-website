import type { Metadata } from "next";
import { WorkGrid } from "@/components/marketing/WorkGrid";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore BONDTECH's selected software, mobile, commerce, service-platform, media and SaaS projects.",
};

export default function WorkPage() {
  return (
    <main>
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-4 pb-8 pt-36 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8 lg:pt-28">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            (Portfolio / {String(caseStudies.length).padStart(2, "0")} projects)
          </p>
          <h1 className="mt-4 display text-[clamp(3.2rem,10vw,8rem)] leading-[0.86]">
            Project<br />portfolio<span className="text-flare">.</span>
          </h1>
        </div>
        <p className="max-w-md font-mono text-xs font-bold uppercase leading-relaxed tracking-[0.1em] text-muted-foreground md:text-right">
          Product work across mobile, web, commerce, public services, media and SaaS.
        </p>
      </div>
      <WorkGrid />
    </main>
  );
}
