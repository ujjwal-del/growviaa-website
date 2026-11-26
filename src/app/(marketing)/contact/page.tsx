import type { Metadata } from "next";
import { ProjectEnquiryForm } from "@/components/marketing/ProjectEnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send BONDTECH your project requirements or request a consultation.",
};

export default function ContactPage() {
  return (
    <div className="bg-paper px-4 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">BONDTECH / Contact</p>
      <h1 className="mt-5 max-w-5xl display text-[clamp(3rem,10vw,9rem)] leading-[.84]">
        Start with the<br /><span className="text-flare">real problem.</span>
      </h1>
      <p className="mt-7 max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">
        Share the context, services you need and the outcome you are working toward. We will create an enquiry reference so you can follow up on your submission.
      </p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[.65fr_1.35fr] lg:gap-16">
        <aside className="space-y-5 border-t-2 border-ink pt-5">
          <p className="font-mono text-xs font-bold uppercase tracking-widest">What happens next</p>
          <ol className="space-y-4 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
            <li>01 / Your enquiry is stored with a unique reference.</li>
            <li>02 / BONDTECH reviews the requirements.</li>
            <li>03 / A consultation time is arranged separately if needed.</li>
          </ol>
          <a href="https://wa.me/917307809132" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border-2 border-ink bg-[#25D366] px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-ink">WhatsApp / +91 73078 09132</a>
        </aside>
        <ProjectEnquiryForm />
      </div>
    </div>
  );
}
