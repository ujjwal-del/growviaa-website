import { FadeIn } from "@/components/motion/FadeIn";

const PARTNERS = ["Hello Captain","Organic Hub","Aurum","Yojana Connect Mitra","KLMT Media","Aurumofficial.shop","AOne Investor Club"];

export function PartnersSection(){
 return <section id="partners" className="bg-paper">
  <div className="flex items-center justify-between px-4 py-6 md:px-8">
   <p className="font-mono text-xs font-bold uppercase tracking-widest">(07) Partners & products</p>
   <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Selected relationships</p>
  </div>
  <div className="border-t-2 border-ink grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
   {PARTNERS.map((p,i)=><FadeIn key={p} delay={i*.04}><div className="border-b-2 border-ink p-5 sm:border-r-2 md:p-8"><span className="font-mono text-xs text-flare">{String(i+1).padStart(2,"0")}</span><p className="mt-12 display text-3xl md:text-4xl leading-none">{p}</p><p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Worked with / product ecosystem</p></div></FadeIn>)}
  </div>
 </section>
}
