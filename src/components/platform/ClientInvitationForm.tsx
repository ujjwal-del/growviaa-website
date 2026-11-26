"use client";

import { useState } from "react";

const FIELD_CLASS = "min-h-11 w-full border-2 border-ink bg-paper px-3 py-2 font-mono text-xs";

export function ClientInvitationForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setError(null);
    setInviteUrl(null);
    setCopied(false);
    const formData = new FormData(form);
    try {
      const response = await fetch("/api/admin/client-invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          company: formData.get("company"),
          phone: formData.get("phone"),
          country: formData.get("country"),
        }),
      });
      const result = (await response.json()) as { acceptUrl?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not create an invitation.");
      if (!result.acceptUrl) throw new Error("The invitation was created without a link.");
      setInviteUrl(result.acceptUrl);
      form.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not create an invitation.");
    } finally {
      setPending(false);
    }
  }

  async function copyLink() {
    if (!inviteUrl) return;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setError(null);
    } catch {
      setError("Copy was blocked by the browser. Select and copy the invitation link.");
    }
  }

  return (
    <form onSubmit={submit} className="brut-border bg-paper p-5 md:p-7">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Client email" name="email" type="email" autoComplete="email" />
        <Field label="Company" name="company" autoComplete="organization" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        <Field label="Country" name="country" autoComplete="country-name" />
      </div>
      {error && <p role="alert" className="mt-4 font-mono text-xs font-bold uppercase text-red-700">{error}</p>}
      {inviteUrl && (
        <div className="mt-5 border-2 border-ink bg-ink p-4 text-paper">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-flare">One-time invitation / expires in 72 hours</p>
          <p className="mt-2 break-all font-mono text-xs">{inviteUrl}</p>
          <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed text-paper/70">Share this link with the client using a secure channel. It is not emailed automatically.</p>
          <button type="button" onClick={() => void copyLink()} className="mt-4 border-2 border-paper px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-paper hover:text-ink">
            {copied ? "Copied" : "Copy invitation link"}
          </button>
        </div>
      )}
      <button type="submit" disabled={pending} className="mt-5 min-h-11 brut-border bg-flare px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper disabled:opacity-60">
        {pending ? "Creating…" : "Create client invitation"} ↗
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", autoComplete }: { label: string; name: string; type?: string; autoComplete?: string }) {
  return (
    <label className="flex flex-col gap-2 font-mono text-[10px] font-bold uppercase tracking-widest">
      {label}
      <input name={name} type={type} autoComplete={autoComplete} required className={FIELD_CLASS} />
    </label>
  );
}
