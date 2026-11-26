"use client";

import { useState } from "react";
import { SERVICE_GROUPS } from "@/lib/service-catalog";

const FIELD_CLASS = "min-h-12 w-full border-2 border-ink bg-paper px-3 py-3 font-mono text-sm";

export function ProjectEnquiryForm({ consultation = false }: { consultation?: boolean }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function submit(formData: FormData) {
    setPending(true);
    setError(null);
    setReference(null);
    setMessage(null);

    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      company: String(formData.get("company") ?? ""),
      country: String(formData.get("country") ?? ""),
      services: formData.getAll("services").map(String),
      budgetCurrency: String(formData.get("budgetCurrency") ?? ""),
      budgetRange: String(formData.get("budgetRange") ?? ""),
      timeline: String(formData.get("timeline") ?? ""),
      description: String(formData.get("description") ?? ""),
      preferredConsultationAt: String(formData.get("preferredConsultationAt") ?? ""),
      consultationRequested: consultation,
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { reference?: string; message?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Your enquiry could not be submitted.");
      setReference(result.reference ?? null);
      setMessage(result.message ?? "Your enquiry has been received.");
      setSubmitted(true);
      (document.getElementById("project-enquiry-form") as HTMLFormElement | null)?.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Your enquiry could not be submitted.");
    } finally {
      setPending(false);
    }
  }

  return (
    submitted ? (
      <div role="status" className="brut-border bg-ink p-6 text-paper md:p-10">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-flare">Thank you</p>
        <h2 className="mt-5 display text-[clamp(2.5rem,7vw,5rem)] leading-[0.88]">Your request is with us.</h2>
        <p className="mt-5 max-w-xl font-mono text-xs uppercase leading-relaxed tracking-wide text-paper/70">{message}</p>
        {reference && <p className="mt-5 font-mono text-sm font-bold text-flare">Reference: {reference}</p>}
        <button type="button" onClick={() => setSubmitted(false)} className="mt-8 min-h-11 border-2 border-paper px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-flare hover:text-ink">Submit another request</button>
      </div>
    ) : (
    <form
      id="project-enquiry-form"
      action={submit}
      className="brut-border bg-paper p-5 md:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" name="fullName" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" required />
        <Field label="Company" name="company" autoComplete="organization" required />
        <Field label="Country" name="country" autoComplete="country-name" required />
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-2 font-mono text-[11px] font-bold uppercase tracking-widest">
            Budget currency
            <select name="budgetCurrency" className={FIELD_CLASS} required defaultValue="">
              <option value="" disabled>Select a currency</option>
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="OTHER">Other</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 font-mono text-[11px] font-bold uppercase tracking-widest">
            Budget range
            <select name="budgetRange" className={FIELD_CLASS} required defaultValue="">
              <option value="" disabled>Select a range</option>
              <option value="Not set">Not set yet</option>
              <option value="Under 5,000">Under 5,000</option>
              <option value="5,000–25,000">5,000–25,000</option>
              <option value="25,000–100,000">25,000–100,000</option>
              <option value="Over 100,000">Over 100,000</option>
            </select>
          </label>
        </div>
        <label className="flex flex-col gap-2 font-mono text-[11px] font-bold uppercase tracking-widest">
          Timeline
          <select name="timeline" className={FIELD_CLASS} required defaultValue="">
            <option value="" disabled>Select a timeline</option>
            <option value="As soon as practical">As soon as practical</option>
            <option value="Within 1 month">Within 1 month</option>
            <option value="1–3 months">1–3 months</option>
            <option value="3+ months">3+ months</option>
            <option value="Not set">Not set yet</option>
          </select>
        </label>
      </div>

      <fieldset className="mt-7 border-t-2 border-ink pt-5">
        <legend className="px-2 font-mono text-[11px] font-bold uppercase tracking-widest">
          Services — select one or more
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {SERVICE_GROUPS.map((service) => (
            <label key={service.id} className="flex min-h-11 items-center gap-3 border border-ink/30 px-3 py-2 font-mono text-xs font-bold uppercase">
              <input type="checkbox" name="services" value={service.id} className="h-4 w-4 accent-flare" />
              {service.title}
            </label>
          ))}
        </div>
      </fieldset>

      {consultation && (
        <label className="mt-6 flex flex-col gap-2 font-mono text-[11px] font-bold uppercase tracking-widest">
          Preferred consultation time
          <input name="preferredConsultationAt" className={FIELD_CLASS} placeholder="Include your timezone" />
          <span className="font-normal normal-case tracking-normal text-muted-foreground">
            This is a request only; the time is not confirmed until BONDTECH replies.
          </span>
        </label>
      )}

      <label className="mt-6 flex flex-col gap-2 font-mono text-[11px] font-bold uppercase tracking-widest">
        Project requirements
        <textarea
          name="description"
          rows={6}
          minLength={10}
          maxLength={8000}
          required
          className={FIELD_CLASS}
          placeholder="Describe the business problem, the people affected, and what a useful outcome would look like."
        />
      </label>

      <label aria-hidden="true" className="hidden">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      {error && <p role="alert" className="mt-5 bg-flare px-4 py-3 font-mono text-xs font-bold uppercase">{error}</p>}
      {reference && (
        <div role="status" className="mt-5 border-2 border-ink bg-ink p-4 text-paper">
          <p className="font-mono text-xs font-bold uppercase tracking-widest">{message}</p>
          <p className="mt-2 font-mono text-sm font-bold text-flare">Reference: {reference}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-7 min-h-12 brut-border bg-flare px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Submitting…" : consultation ? "Request consultation" : "Submit enquiry"} <span aria-hidden>↗</span>
      </button>
    </form>
    )
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2 font-mono text-[11px] font-bold uppercase tracking-widest">
      {label}
      <input name={name} type={type} autoComplete={autoComplete} required={required} className={FIELD_CLASS} />
    </label>
  );
}
