import type { Metadata } from "next";
import { WorkGrid } from "@/components/marketing/WorkGrid";

export const metadata: Metadata = { title: "Work", description: "Growviaa case studies across mobile, web, SaaS, commerce and developer utilities." };

export default function WorkPage() {
  return <div><div className="flex items-end justify-between px-4 pb-8 pt-12 md:px-8 md:pt-20"><div><p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(Index / Work)</p><h1 className="mt-4 display text-[clamp(3rem,11vw,11rem)] leading-[0.85]">The<br />Work<span className="text-flare">.</span></h1></div><p className="hidden max-w-xs text-right font-mono text-xs font-bold uppercase leading-relaxed tracking-widest text-muted-foreground md:block">Digital products, platforms and systems engineered by Growviaa.</p></div><WorkGrid /></div>;
}
