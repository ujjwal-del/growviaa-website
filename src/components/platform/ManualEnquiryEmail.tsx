"use client";

import { useState } from "react";

type ManualEnquiryEmailProps = {
  id: string;
  email: string;
  fullName: string;
  reference: string;
};

export function ManualEnquiryEmail({ id, email, fullName, reference }: ManualEnquiryEmailProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState(`BONDTECH follow-up — ${reference}`);
  const [message, setMessage] = useState(`Hi ${fullName},\n\nThank you for contacting BONDTECH about enquiry ${reference}.\n\n`);
  const [isSending, setIsSending] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setNotice(null);

    try {
      const response = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, message }),
      });
      const result = (await response.json()) as { error?: string; sent?: boolean };
      if (!response.ok || !result.sent) {
        throw new Error(result.error ?? "Email could not be sent.");
      }

      setNotice({ type: "success", text: `Email sent to ${email}.` });
    } catch (error) {
      setNotice({
        type: "error",
        text: error instanceof Error ? error.message : "Email could not be sent.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen((open) => !open);
          setNotice(null);
        }}
        className="min-h-10 border-2 border-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest hover:bg-flare"
      >
        {isOpen ? "Close email" : "Manual email"}
      </button>

      {isOpen && (
        <form onSubmit={sendMessage} className="mt-4 space-y-3 border-2 border-ink bg-paper p-4">
          <label className="block font-mono text-[10px] font-bold uppercase tracking-widest">
            To
            <input
              type="email"
              value={email}
              readOnly
              className="mt-2 min-h-10 w-full border-2 border-ink bg-white px-3 font-mono text-xs"
            />
          </label>
          <label className="block font-mono text-[10px] font-bold uppercase tracking-widest">
            Subject
            <input
              type="text"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              maxLength={180}
              required
              className="mt-2 min-h-10 w-full border-2 border-ink bg-white px-3 font-mono text-xs"
            />
          </label>
          <label className="block font-mono text-[10px] font-bold uppercase tracking-widest">
            Message
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={8_000}
              required
              rows={7}
              className="mt-2 w-full border-2 border-ink bg-white p-3 font-mono text-xs leading-relaxed"
            />
          </label>
          {notice && (
            <p
              role={notice.type === "error" ? "alert" : "status"}
              className={`font-mono text-[10px] font-bold uppercase ${notice.type === "error" ? "text-red-700" : "text-green-800"}`}
            >
              {notice.text}
            </p>
          )}
          <button
            type="submit"
            disabled={isSending}
            className="min-h-10 border-2 border-ink bg-ink px-4 py-2 font-mono text-[9px] font-bold uppercase tracking-widest text-paper hover:bg-flare hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? "Sending…" : "Send email"}
          </button>
        </form>
      )}
    </div>
  );
}
