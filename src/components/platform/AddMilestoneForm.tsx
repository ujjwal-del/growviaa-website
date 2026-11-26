"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const FIELD_CLASS = "min-h-11 w-full border-2 border-ink bg-paper px-3 py-2 font-mono text-xs";

export function AddMilestoneForm({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/projects/${projectId}/milestones`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: data.get("title"),
          details: data.get("details"),
          dueDate: data.get("dueDate"),
        }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not add the milestone.");
      form.reset();
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not add the milestone.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 grid gap-4 border-2 border-ink bg-paper p-5 md:grid-cols-2">
      <p className="font-mono text-[10px] font-bold uppercase tracking-widest md:col-span-2">Add a milestone</p>
      <input name="title" placeholder="Milestone title" minLength={2} maxLength={160} required className={FIELD_CLASS} />
      <input name="dueDate" type="date" className={FIELD_CLASS} />
      <textarea name="details" placeholder="Details (optional)" maxLength={2000} rows={3} className={`${FIELD_CLASS} md:col-span-2`} />
      {error && <p role="alert" className="font-mono text-xs font-bold uppercase text-red-700 md:col-span-2">{error}</p>}
      <button type="submit" disabled={pending} className="min-h-11 w-fit brut-border bg-ink px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-paper hover:bg-flare hover:text-flare-foreground disabled:opacity-60">
        {pending ? "Saving…" : "Add milestone"} ↗
      </button>
    </form>
  );
}
