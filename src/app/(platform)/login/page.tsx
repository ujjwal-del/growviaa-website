"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogoMark } from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [method, setMethod] = useState<"password" | "otp">("password");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Sign-in failed.");
      router.replace("/dashboard");
      router.refresh();
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : "Sign-in failed.");
    } finally {
      setPending(false);
    }
  }

  async function requestOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not send a login code.");
      setOtpSent(true);
    } catch (otpError) {
      setError(otpError instanceof Error ? otpError.message : "Could not send a login code.");
    } finally {
      setPending(false);
    }
  }

  async function verifyOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: otpCode }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not verify the login code.");
      router.replace("/dashboard");
      router.refresh();
    } catch (otpError) {
      setError(otpError instanceof Error ? otpError.message : "Could not verify the login code.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper p-4 dot-grid sm:p-6">
      <div className="w-full max-w-md border-2 border-ink bg-paper p-5 shadow-[6px_6px_0_#111] sm:p-8 md:p-10">
        <Link href="/" className="group/logo flex items-center gap-3">
          <LogoMark />
          <span className="display text-xl">BONDTECH</span>
        </Link>
        <h1 className="mt-8 display text-[clamp(2.2rem,12vw,4rem)] leading-none sm:mt-10">
          Client<br />Sign In<span className="text-flare">.</span>
        </h1>
        <p className="mt-4 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
          Sign in with an account provisioned by your BONDTECH administrator.
        </p>

        <div className="mt-7 grid grid-cols-2 border-2 border-ink" aria-label="Sign-in method">
          <button
            type="button"
            onClick={() => { setMethod("password"); setError(null); }}
            className={`min-h-11 font-mono text-[10px] font-bold uppercase tracking-widest ${method === "password" ? "bg-flare text-flare-foreground" : "hover:bg-ink hover:text-paper"}`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => { setMethod("otp"); setError(null); }}
            className={`min-h-11 border-l-2 border-ink font-mono text-[10px] font-bold uppercase tracking-widest ${method === "otp" ? "bg-flare text-flare-foreground" : "hover:bg-ink hover:text-paper"}`}
          >
            Email OTP
          </button>
        </div>

        {method === "password" ? (
          <form className="mt-6 flex flex-col gap-4" onSubmit={signIn}>
            <EmailField email={email} setEmail={setEmail} />
            <div className="flex flex-col gap-2">
              <Label htmlFor="password" className="font-mono text-[11px] font-bold uppercase tracking-widest">Password</Label>
              <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" className="h-12 border-2 border-ink font-mono" />
            </div>
            {error && <p role="alert" className="bg-flare px-3 py-2 font-mono text-xs font-bold uppercase">{error}</p>}
            <Button type="submit" disabled={pending} className="mt-2 h-12 border-2 border-ink bg-flare font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper">
              {pending ? "Signing in…" : "Sign in →"}
            </Button>
          </form>
        ) : (
          <div className="mt-6">
            {!otpSent ? (
              <form className="flex flex-col gap-4" onSubmit={requestOtp}>
                <EmailField email={email} setEmail={setEmail} />
                {error && <p role="alert" className="bg-flare px-3 py-2 font-mono text-xs font-bold uppercase">{error}</p>}
                <Button type="submit" disabled={pending} className="mt-2 h-12 border-2 border-ink bg-flare font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper">
                  {pending ? "Sending…" : "Send login code ↗"}
                </Button>
              </form>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={verifyOtp}>
                <p className="border-2 border-ink bg-paper p-3 font-mono text-xs uppercase leading-relaxed tracking-wide">A 6-digit code was sent to <strong>{email}</strong>.</p>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="otp" className="font-mono text-[11px] font-bold uppercase tracking-widest">Login code</Label>
                  <Input id="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otpCode} onChange={(event) => setOtpCode(event.target.value.replace(/[^0-9]/g, ""))} required className="h-12 border-2 border-ink text-center font-mono text-lg tracking-[0.35em]" />
                </div>
                {error && <p role="alert" className="bg-flare px-3 py-2 font-mono text-xs font-bold uppercase">{error}</p>}
                <Button type="submit" disabled={pending || otpCode.length !== 6} className="mt-2 h-12 border-2 border-ink bg-flare font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper">
                  {pending ? "Verifying…" : "Verify & sign in →"}
                </Button>
                <button type="button" onClick={() => { setOtpSent(false); setOtpCode(""); setError(null); }} className="font-mono text-[10px] font-bold uppercase tracking-widest underline underline-offset-4">Use a different email</button>
              </form>
            )}
          </div>
        )}

        <Link href="/" className="mt-8 inline-block font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-flare">← Back to site</Link>
      </div>
    </div>
  );
}

function EmailField({ email, setEmail }: { email: string; setEmail: (value: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="email" className="font-mono text-[11px] font-bold uppercase tracking-widest">Email</Label>
      <Input id="email" type="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required className="h-12 border-2 border-ink font-mono" />
    </div>
  );
}
