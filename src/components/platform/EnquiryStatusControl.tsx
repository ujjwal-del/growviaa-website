"use client";

import { useState } from "react";

const STATUSES = [
  "ENQUIRY_RECEIVED",
  "UNDER_REVIEW",
  "REJECTED",
];

export function EnquiryStatusControl({ id, status: initialStatus }: { id: string; status: string }) {
  const [status, setStatus] = useState(initialStatus);
  const [error, setError] = useState<string | null>(null);

  async function updateStatus(nextStatus: string) {
    const previousStatus = status;
    setStatus(nextStatus);
    setError(null);
    try {
      const response = await fetch(`/api/admin/enquiries/${id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        throw new Error(result.error ?? "Could not update enquiry status.");
      }
    } catch (updateError) {
      setStatus(previousStatus);
      setError(updateError instanceof Error ? updateError.message : "Could not update enquiry status.");
    }
  }

  return (
    <div className="w-full max-w-64">
      <label className="flex flex-col gap-2 font-mono text-[10px] font-bold uppercase tracking-widest">
        Enquiry status
        <select
          value={status}
          onChange={(event) => void updateStatus(event.target.value)}
          className="min-h-11 border-2 border-ink bg-paper px-3 font-mono text-[10px] font-bold uppercase"
        >
          {STATUSES.map((item) => <option key={item} value={item}>{item.replaceAll("_", " ")}</option>)}
        </select>
      </label>
      {error && <p role="alert" className="mt-2 font-mono text-[10px] font-bold uppercase text-red-700">{error}</p>}
    </div>
  );
}
