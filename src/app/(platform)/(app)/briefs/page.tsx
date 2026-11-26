import { redirect } from "next/navigation";
import { EnquiryStatusControl } from "@/components/platform/EnquiryStatusControl";
import { getCurrentUser } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/database";

type EnquiryRow = {
  id: string;
  reference: string;
  full_name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  services_json: string;
  budget_range: string;
  timeline: string;
  description: string;
  preferred_consultation_at: string | null;
  status: string;
  created_at: string;
};

export default async function EnquiriesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"].includes(user.role)) redirect("/dashboard");

  const enquiries = getDatabase().prepare(`
    SELECT id, reference, full_name, email, phone, company, country, services_json,
      budget_range, timeline, description, preferred_consultation_at, status, created_at
    FROM enquiries
    ORDER BY created_at DESC
    LIMIT 200
  `).all() as unknown as EnquiryRow[];

  return (
    <div>
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(Enquiries)</p>
      <h1 className="mt-3 display text-[clamp(2.5rem,6vw,4.5rem)] leading-none">
        Incoming work<span className="text-flare">.</span>
      </h1>
      <p className="mt-4 max-w-2xl font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
        Enquiries submitted through the public contact form. Status changes are recorded in the local database.
      </p>

      {enquiries.length ? (
        <ul className="mt-10 space-y-4">
          {enquiries.map((enquiry) => {
            const services = JSON.parse(enquiry.services_json) as string[];
            const emailSubject = `BONDTECH follow-up — ${enquiry.reference}`;
            const emailBody = `Hi ${enquiry.full_name},\n\nThank you for contacting BONDTECH about enquiry ${enquiry.reference}.\n\n`;
            const emailLink = `mailto:${encodeURIComponent(enquiry.email)}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
            return (
              <li key={enquiry.id} className="brut-border bg-paper p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{enquiry.reference} / {new Date(enquiry.created_at).toLocaleString()}</p>
                    <h2 className="mt-2 display text-2xl">{enquiry.full_name}</h2>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wide">{enquiry.company} / {enquiry.email} / {enquiry.phone} / {enquiry.country}</p>
                    <p className="mt-3 font-mono text-[10px] font-bold uppercase leading-relaxed tracking-wide text-muted-foreground">{services.join(" / ")}</p>
                    <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{enquiry.budget_range} / {enquiry.timeline}</p>
                    <p className="mt-4 max-w-3xl whitespace-pre-wrap font-mono text-xs uppercase leading-relaxed">{enquiry.description}</p>
                    {enquiry.preferred_consultation_at && <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wide">Preferred consultation: {enquiry.preferred_consultation_at}</p>}
                    <div className="mt-5 flex flex-wrap gap-2">
                      <a href={emailLink} className="min-h-10 border-2 border-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest hover:bg-flare">Email lead</a>
                      <a href={`https://wa.me/${enquiry.phone.replace(/\D/g, "").replace(/^0/, "91")}?text=${encodeURIComponent(`Hello ${enquiry.full_name}, this is BONDTECH regarding enquiry ${enquiry.reference}.`)}`} target="_blank" rel="noreferrer" className="min-h-10 border-2 border-ink bg-[#25D366] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest text-ink">WhatsApp lead</a>
                    </div>
                  </div>
                  <EnquiryStatusControl id={enquiry.id} status={enquiry.status} />
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-10 brut-border bg-paper p-6 font-mono text-xs uppercase tracking-wide text-muted-foreground">No enquiries received yet.</p>
      )}
    </div>
  );
}
