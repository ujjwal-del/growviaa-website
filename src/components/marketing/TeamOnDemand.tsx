const SERVICES = ["Startup MVP squads","Dedicated mobile engineers","Web + SaaS teams","Backend & API engineering","Product maintenance","Scale-up engineering"];
const TEAM_IMAGES = [
  { src: "https://www.illusion-factory.de/fileadmin/_processed_/e/1/csm_webentwicklung-hosting-wartung-9363_06f6712076.webp", alt: "Software engineering team working in a modern office" },
  { src: "https://cdn.dribbble.com/userupload/46043673/file/feb38b2dd987ef7a9698252c1447c6ce.png?resize=2400x1800&vertical=center", alt: "Ride-hailing mobile product interface visual" },
  { src: "https://cdn.dribbble.com/userupload/47163601/file/5fba138d81a6851689a571d1a79a11aa.png?resize=752x&vertical=center", alt: "Investment mobile product interface visual" },
];

export function TeamOnDemand() {
  return (
    <section id="team" className="bg-flare text-flare-foreground">
      <div className="flex items-center justify-between border-b-2 border-ink px-4 py-6 md:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">(06) Team on demand</p>
        <p className="font-mono text-xs font-bold uppercase tracking-widest">Need a team?</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[1.15fr_.85fr]">
        <div className="relative min-h-[58vh] overflow-hidden border-b-2 border-ink md:min-h-[620px] md:border-b-0 md:border-r-2">
          <div className="absolute inset-0 bg-ink" />
          {TEAM_IMAGES.map((image, i) => (
            <img key={image.src} src={image.src} alt={image.alt} className={`team-visual team-visual-${i} absolute inset-0 h-full w-full object-cover`} loading="lazy" />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
          <div className="absolute left-5 top-5 z-10 border-2 border-paper bg-ink/75 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-paper backdrop-blur-sm">Engineering team / product visuals</div>
          <div className="absolute bottom-6 left-5 right-5 z-10 md:bottom-10 md:left-8 md:right-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-flare">Growviaa team extension</p>
            <h2 className="mt-3 display text-[clamp(3rem,7vw,7rem)] leading-[.82] text-paper">Need a team<br/>to build it<br/><span className="text-flare">for you?</span></h2>
            <p className="mt-6 max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-paper/70">Plug Growviaa into your product team. Get product thinking, engineering and delivery without assembling five separate vendors.</p>
            <a href="https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%20need%20a%20development%20team." target="_blank" rel="noreferrer" className="mt-7 inline-flex border-2 border-ink bg-flare px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:bg-paper hover:text-ink">Build with our team ↗</a>
          </div>
        </div>
        <div className="p-5 md:p-8 lg:p-12">
          <p className="font-mono text-xs font-bold uppercase tracking-widest">What we can plug into</p>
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
