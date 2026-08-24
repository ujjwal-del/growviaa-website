import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CursorProvider } from "@/components/motion/CursorProvider";
import { PromoPopup } from "@/components/marketing/PromoPopup";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CursorProvider>
      <SmoothScrollProvider>
        <SiteHeader />
        <main className="flex-1">{children}</main><a href="https://wa.me/917307809132?text=Hi%20Growviaa%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" aria-label="Contact Growviaa on WhatsApp" className="fixed bottom-4 right-4 z-[60] border-2 border-ink bg-flare px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-flare-foreground shadow-[4px_4px_0_#111] hover:-translate-y-1 md:bottom-6 md:right-6">WhatsApp ↗</a>
        <PromoPopup /><SiteFooter />
      </SmoothScrollProvider>
    </CursorProvider>
  );
}
