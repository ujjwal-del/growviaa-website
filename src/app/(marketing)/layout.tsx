import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CursorProvider } from "@/components/motion/CursorProvider";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CursorProvider>
      <SmoothScrollProvider>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <a href="https://wa.me/917307809132" target="_blank" rel="noreferrer" aria-label="Chat with BONDTECH on WhatsApp" className="fixed bottom-24 right-6 z-[60] hidden min-h-11 items-center justify-center border-2 border-ink bg-[#25D366] px-3 font-mono text-[9px] font-bold uppercase tracking-widest text-ink shadow-[4px_4px_0_#111] lg:flex">WhatsApp</a>
        <SiteFooter />
      </SmoothScrollProvider>
    </CursorProvider>
  );
}
