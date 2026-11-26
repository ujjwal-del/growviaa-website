import type { Metadata } from "next";
import { ProjectEnquiryForm } from "@/components/marketing/ProjectEnquiryForm";

export const metadata: Metadata = {
  title: "Request a Consultation",
  description: "Request a BONDTECH project consultation and share your preferred time.",
};

export default function ConsultationPage() {
  return (
    <div className="bg-paper px-4 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">BONDTECH / Consultation</p>
      <h1 className="mt-5 max-w-5xl display text-[clamp(3rem,10vw,9rem)] leading-[.84]">
        Request a<br /><span className="text-flare">consultation.</span>
      </h1>
      <p className="mt-7 max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">
        Share your requirements and a preferred time window. This form records a request; it does not reserve a calendar slot. BONDTECH will confirm a time separately.
      </p>
      <div className="mt-10 max-w-4xl">
        <ProjectEnquiryForm consultation />
      </div>
    </div>
  );
}
