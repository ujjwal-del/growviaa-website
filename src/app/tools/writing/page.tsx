"use client";

import { useState } from "react";
import Link from "next/link";

export default function WritingToolPage() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("clean");
  const result = text
    ? mode === "summary"
      ? text.trim().split(/[.!?]+/).filter((sentence) => sentence.trim()).slice(0, 3).join(". ").trim() + "."
      : text.replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").trim()
    : "";

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <Link href="/tools" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">← BONDTECH Tools</Link>
      <h1 className="mt-5 display text-[clamp(2.8rem,8vw,6rem)] leading-[0.88]">Writing &<br />Research.</h1>
      <p className="mt-4 max-w-xl font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">Local text cleanup and extractive summary. No text is sent to an AI API.</p>
      <div className="mt-8 grid gap-5 border-y-2 border-ink py-6 md:grid-cols-2">
        <textarea value={text} onChange={(event) => setText(event.target.value)} rows={14} placeholder="Paste text..." className="border-2 border-ink bg-paper px-4 py-3 font-mono text-sm" />
        <div className="grid content-start gap-4">
          <div className="grid grid-cols-2 border-2 border-ink">
            {["clean", "summary"].map((item) => <button key={item} type="button" onClick={() => setMode(item)} className={`min-h-11 font-mono text-[10px] font-bold uppercase ${mode === item ? "bg-flare" : "hover:bg-ink hover:text-paper"}`}>{item}</button>)}
          </div>
          <textarea readOnly value={result} rows={12} className="border-2 border-ink bg-ink px-4 py-3 font-mono text-sm text-paper" />
          <button type="button" onClick={() => navigator.clipboard.writeText(result)} disabled={!result} className="min-h-11 border-2 border-ink bg-flare px-4 py-2 font-mono text-[10px] font-bold uppercase">Copy result</button>
        </div>
      </div>
    </main>
  );
}
