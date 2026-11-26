"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Invitation = { email: string; company: string; expiresAt: string };

export function AcceptClientInvitation({ token }: { token: string }) {
  const router = useRouter();
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(() =>
    token ? null : "This invitation link is invalid or incomplete.",
  );

  useEffect(() => {
    const controller = new AbortController();
    if (!token) return () => controller.abort();

    fetch(`/api/client-invitations?token=${encodeURIComponent(token)}`, { signal: controller.signal })
      .then(async (response) => {
        const result = (await response.json()) as Invitation & { error?: string };
        if (!response.ok) throw new Error(result.error ?? "This invitation is invalid or has expired.");
        setInvitation(result);
      })
      .catch((loadError: unknown) => {
        if (loadError instanceof Error && loadError.name !== "AbortError") {
          setError(loadError.message);
        }
      });

    return () => controller.abort();
  }, [token]);

  async function accept(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirmation) {
      setError("The passwords do not match.");
      return;
    }
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/client-invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, fullName, password }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not create your account.");
      router.replace("/dashboard");
      router.refresh();
    } catch (acceptError) {
      setError(acceptError instanceof Error ? acceptError.message : "Could not create your account.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper p-6 dot-grid">
      <div className="w-full max-w-xl brut-border brut-shadow bg-paper p-7 md:p-10">
        <Link href="/" className="display text-xl">BONDTECH</Link>
        <p className="mt-10 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Client access / Invitation</p>
        <h1 className="mt-3 display text-[clamp(2.5rem,7vw,4rem)] leading-none">Set up your<br />account<span className="text-flare">.</span></h1>
        {invitation ? (
          <>
            <p className="mt-5 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
              Invitation for {invitation.company}. Set a password to access your BONDTECH client portal.
            </p>
            <form onSubmit={accept} className="mt-8 flex flex-col gap-4">
              <Field label="Email">
                <input value={invitation.email} readOnly className="min-h-12 border-2 border-ink bg-paper px-3 font-mono text-sm" />
              </Field>
              <Field label="Your name">
                <input value={fullName} onChange={(event) => setFullName(event.target.value)} minLength={2} maxLength={120} required autoComplete="name" className="min-h-12 border-2 border-ink bg-paper px-3 font-mono text-sm" />
              </Field>
              <Field label="Password (12 characters minimum)">
                <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={12} maxLength={256} required autoComplete="new-password" className="min-h-12 border-2 border-ink bg-paper px-3 font-mono text-sm" />
              </Field>
              <Field label="Confirm password">
                <input type="password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} minLength={12} maxLength={256} required autoComplete="new-password" className="min-h-12 border-2 border-ink bg-paper px-3 font-mono text-sm" />
              </Field>
              {error && <p role="alert" className="bg-flare px-3 py-2 font-mono text-xs font-bold uppercase">{error}</p>}
              <button type="submit" disabled={pending} className="min-h-12 brut-border bg-flare px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper disabled:opacity-60">
                {pending ? "Creating account…" : "Create account"} ↗
              </button>
            </form>
          </>
        ) : (
          <p role={error ? "alert" : "status"} className="mt-5 font-mono text-xs font-bold uppercase leading-relaxed">{error ?? "Checking invitation…"}</p>
        )}
        <Link href="/" className="mt-8 inline-block font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-flare">← Back to BONDTECH</Link>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2 font-mono text-[10px] font-bold uppercase tracking-widest">
      {label}
      {children}
    </label>
  );
}
