"use client";

import { useState } from "react";
import Link from "next/link";

export default function DeveloperToolPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function formatJson() {
    try {
      setOutput(JSON.stringify(JSON.parse(input), null, 2));
      setError(null);
    } catch {
      setError("Enter valid JSON.");
    }
  }
  function encodeBase64() {
    setOutput(btoa(unescape(encodeURIComponent(input))));
    setError(null);
  }
  function decodeBase64() {
    try {
      setOutput(decodeURIComponent(escape(atob(input))));
      setError(null);
    } catch {
      setError("Enter valid Base64.");
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <Link href="/tools" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">← BONDTECH Tools</Link>
      <h1 className="mt-5 display text-[clamp(2.8rem,8vw,6rem)] leading-[0.88]">Developer<br />Utilities.</h1>
      <div className="mt-10 grid gap-5 border-y-2 border-ink py-6">
        <textarea value={input} onChange={(event) => setInput(event.target.value)} rows={10} placeholder="Paste JSON or Base64..." className="border-2 border-ink bg-paper px-4 py-3 font-mono text-sm" />
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={formatJson} className="min-h-11 border-2 border-ink bg-flare px-4 py-2 font-mono text-[10px] font-bold uppercase">Format JSON</button>
          <button type="button" onClick={encodeBase64} className="min-h-11 border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase">Encode Base64</button>
          <button type="button" onClick={decodeBase64} className="min-h-11 border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase">Decode Base64</button>
        </div>
        {error && <p role="alert" className="border-2 border-ink bg-flare p-3 font-mono text-xs font-bold uppercase">{error}</p>}
        <pre className="min-h-40 overflow-auto border-2 border-ink bg-ink p-4 font-mono text-xs leading-relaxed text-paper">{output}</pre>
      </div>
    </main>
  );
}
