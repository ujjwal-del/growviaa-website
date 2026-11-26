"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SERVICE_GROUPS } from "@/lib/service-catalog";

type ClientOption = { id: string; company: string; email: string };
const FIELD_CLASS = "min-h-11 w-full border-2 border-ink bg-paper px-3 py-2 font-mono text-xs";

export function CreateProjectForm({ clients }: { clients: ClientOption[] }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setPending(true);
    setError(null);
    setReference(null);
    try {
      const response = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: formData.get("clientId"),
          name: formData.get("name"),
          serviceCategory: formData.get("serviceCategory"),
          description: formData.get("description"),
          expectedDeliveryDate: formData.get("expectedDeliveryDate"),
        }),
      });
      const result = (await response.json()) as { reference?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not create the project.");
      if (!result.reference) throw new Error("The project was created without a reference.");
      setReference(result.reference);
      form.reset();
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not create the project.");
    } finally {
      setPending(false);
    }
  }

  if (clients.length === 0) {
    return <p className="brut-border bg-paper p-5 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">Create a client account before creating a project.</p>;
  }

  return (
    <form onSubmit={submit} className="grid gap-4 brut-border bg-paper p-5 md:grid-cols-2 md:p-7">
      <Field label="Client">
        <select name="clientId" required defaultValue="" className={FIELD_CLASS}>
          <option value="" disabled>Select a client</option>
          {clients.map((client) => <option key={client.id} value={client.id}>{client.company} / {client.email}</option>)}
        </select>
      </Field>
      <Field label="Project name">
        <input name="name" minLength={2} maxLength={160} required className={FIELD_CLASS} />
      </Field>
      <Field label="Service category">
        <select name="serviceCategory" required defaultValue="" className={FIELD_CLASS}>
          <option value="" disabled>Select a category</option>
          {SERVICE_GROUPS.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
        </select>
      </Field>
      <Field label="Expected delivery">
        <input name="expectedDeliveryDate" type="date" className={FIELD_CLASS} />
      </Field>
      <Field label="Project scope">
        <textarea name="description" rows={4} minLength={10} maxLength={8000} required className={FIELD_CLASS} />
      </Field>
      {error && <p role="alert" className="font-mono text-xs font-bold uppercase text-red-700 md:col-span-2">{error}</p>}
      {reference && <p role="status" className="font-mono text-xs font-bold uppercase text-flare-foreground md:col-span-2">Created: {reference}</p>}
      <button type="submit" disabled={pending} className="min-h-11 w-fit brut-border bg-flare px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper disabled:opacity-60 md:col-span-2">
        {pending ? "Creating…" : "Create project"} ↗
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="flex flex-col gap-2 font-mono text-[10px] font-bold uppercase tracking-widest">{label}{children}</label>;
}
