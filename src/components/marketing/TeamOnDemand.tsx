const SERVICES = ["Custom software & SaaS","Mobile and web applications","Backend, APIs & integration","AI-enabled workflows","Cloud and modernization","Product quality & support"];
const INDUSTRY_VISUALS = [
  { title: "Commerce", detail: "Products / orders / operations", shape: "w-44 rotate-[-8deg] bg-flare" },
  { title: "Mobility", detail: "People / places / movement", shape: "w-52 rotate-[6deg] bg-paper" },
  { title: "Business systems", detail: "Information / decisions / action", shape: "w-40 rotate-[-4deg] bg-flare" },
];

export function TeamOnDemand() {
  return (
    <section id="team" className="bg-flare text-flare-foreground">
      <div id="industries" className="flex items-center justify-between border-b-2 border-ink px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(08) Industries</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest">Systems for real operations</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[1.15fr_.85fr]">
        <div className="relative min-h-[58vh] overflow-hidden border-b-2 border-ink md:min-h-[620px] md:border-b-0 md:border-r-2">
          <div className="absolute inset-0 bg-ink" />
          {INDUSTRY_VISUALS.map((visual, i) => (
            <div key={visual.title} aria-hidden="true" className={`team-visual team-visual-${i} absolute inset-0 flex flex-col justify-between bg-ink p-8 md:p-12`}>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-flare">BONDTECH / {visual.title}</span>
              <div className="flex items-center justify-center">
                <div className={`flex aspect-square items-center justify-center border-2 border-ink p-5 shadow-[10px_10px_0_#111] ${visual.shape}`}>
                  <div className="flex aspect-square w-full items-center justify-center border-2 border-ink bg-paper">
                    <span className="display text-center text-4xl leading-none text-ink md:text-6xl">Build<br />with<br />intent.</span>
                  </div>
                </div>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-paper/70">{visual.detail}</span>
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
          <div className="absolute left-5 top-5 z-10 border-2 border-paper bg-ink/75 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-paper backdrop-blur-sm">Industries / Digital operations</div>
          <div className="absolute bottom-6 left-5 right-5 z-10 md:bottom-10 md:left-8 md:right-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-flare">Sectors we support</p>
            <h2 className="mt-3 display text-[clamp(3rem,7vw,7rem)] leading-[.82] text-paper">Technology<br/>for complex<br/><span className="text-flare">operations.</span></h2>
            <p className="mt-6 max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-paper/70">Our technology and advisory services can support digital commerce, mobility, public services, financial technology and internal business operations—where dependable systems and clear decisions matter.</p>
            <Link href="/services" className="mt-7 inline-flex border-2 border-ink bg-flare px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:bg-paper hover:text-ink">Explore our services ↗</Link>
          </div>
        </div>
        <div className="p-5 md:p-8 lg:p-12">
          <p className="font-mono text-xs font-bold uppercase tracking-widest">Where our services fit</p>
          <ul className="mt-8 divide-y-2 divide-ink border-y-2 border-ink">
            {SERVICES.map((s,i)=><li key={s} className="flex items-center justify-between py-4 font-mono text-xs font-bold uppercase tracking-widest"><span>{s}</span><span>0{i+1}</span></li>)}
          </ul>
          <div className="mt-10 border-2 border-ink bg-ink p-5 text-paper">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-flare">One partner. One engineering lane.</p>
            <p className="mt-3 display text-3xl leading-none">Web + mobile + SaaS + backend.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
import Link from "next/link";
