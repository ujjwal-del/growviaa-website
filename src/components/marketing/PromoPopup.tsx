"use client";

import { useEffect, useState } from "react";

const OFFERS = [
  {
    kicker: "Launch offer / 01",
    title: "GYM MANAGEMENT SAAS",
    price: "₹500",
    copy: "A practical gym management SaaS for memberships, renewals, billing and daily operations. Ask us to build or deploy it for your gym.",
    href: "https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%27m%20interested%20in%20the%20Gym%20Management%20SaaS%20for%20%E2%82%B9500.",
  },
  {
    kicker: "Portfolio offer / 02",
    title: "PORTFOLIO WEBSITE",
    price: "₹2,000",
    copy: "A polished responsive portfolio website for founders, creators, professionals and small businesses — designed for phone, tablet and desktop.",
    href: "https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%27m%20interested%20in%20the%20Portfolio%20Website%20for%20%E2%82%B92%2C000.",
  },
  {
    kicker: "Aurum user benefit / 03",
    title: "AURUMOFFICIAL.SHOP",
    price: "FREE",
    copy: "FREE PDF CONVERTER SERVICE FOR USERS COMING FROM AURUMOFFICIAL.IN. MENTION AURUMOFFICIAL.IN ON WHATSAPP TO CLAIM IT.",
    href: "https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%27m%20an%20Aurumofficial.in%20user%20and%20I%27d%20like%20the%20free%20PDF%20service.",
  },
];

export function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Versioned key ensures an older dismissed popup cannot hide this corrected popup.
    const seen = sessionStorage.getItem("growviaa-promo-seen-v2");
    if (seen) return;
    const timer = window.setTimeout(() => setOpen(true), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % OFFERS.length), 5000);
    return () => window.clearInterval(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  if (!open) return null;
  const offer = OFFERS[active];

  const close = () => {
    sessionStorage.setItem("growviaa-promo-seen-v2", "1");
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink/75 p-3 backdrop-blur-sm sm:p-5" role="dialog" aria-modal="true" aria-label="Growviaa offers">
      <div className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-[920px] overflow-y-auto border-2 border-ink bg-paper text-ink shadow-[8px_8px_0_#111] sm:max-h-[calc(100dvh-2.5rem)] sm:shadow-[12px_12px_0_#111]">
        <button onClick={close} aria-label="Close offers" className="sticky right-0 top-0 z-30 float-right ml-3 border-l-2 border-b-2 border-ink bg-flare px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest sm:absolute sm:right-0 sm:top-0 sm:px-4 sm:py-3 sm:text-[10px]">Close ×</button>
        <div className="grid min-w-0 grid-cols-1 md:grid-cols-[.88fr_1.12fr]">
          <div className="min-w-0 bg-ink p-5 text-paper sm:p-7 md:min-h-[520px] md:p-9">
            <p className="max-w-[75%] font-mono text-[9px] font-bold uppercase tracking-widest text-flare sm:text-[10px]">Growviaa / Limited offer</p>
            <div className="mt-10 break-words display text-[clamp(3rem,11vw,6.8rem)] leading-[.78] sm:mt-12">BUILD.<br/><span className="text-flare">SHIP.</span><br/>GROW.</div>
            <p className="mt-8 font-mono text-[9px] uppercase tracking-widest text-muted-foreground sm:mt-10 sm:text-[10px]">En route to success.</p>
          </div>
          <div className="min-w-0 p-5 pt-14 sm:p-7 sm:pt-16 md:p-9 md:pt-16">
            <p className="max-w-[80%] font-mono text-[9px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[10px]">{offer.kicker}</p>
            <h3 className="mt-4 max-w-full break-words [overflow-wrap:anywhere] display text-[clamp(2.35rem,7vw,5.6rem)] leading-[.84]">{offer.title}</h3>
            <p className="mt-5 inline-block max-w-full bg-flare px-3 py-2 font-mono text-sm font-bold uppercase sm:text-base">{offer.price}</p>
            <p className="mt-5 max-w-2xl font-mono text-[10px] uppercase leading-[1.6] tracking-wide text-muted-foreground sm:mt-7 sm:text-xs">{offer.copy}</p>
            <a href={offer.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex max-w-full border-2 border-ink bg-ink px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-paper hover:bg-flare hover:text-ink sm:mt-8 sm:px-5 sm:py-4 sm:text-xs">Ask on WhatsApp ↗</a>
            <div className="mt-6 flex w-full gap-2 sm:mt-8">
              {OFFERS.map((item, i) => <button key={item.title} onClick={() => setActive(i)} aria-label={`Show ${item.title}`} className={`h-2 min-w-0 flex-1 border border-ink ${i === active ? "bg-flare" : "bg-paper"}`} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
