"use client";

import { useState } from "react";
import Link from "next/link";
import { Document, Packer, Paragraph, HeadingLevel, TextRun } from "docx";

export default function DocumentToolPage() {
  const [title, setTitle] = useState("BONDTECH Document");
  const [body, setBody] = useState("");
  const [pending, setPending] = useState(false);

  async function download() {
    setPending(true);
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ text: title, heading: HeadingLevel.TITLE }),
          ...body.split(/\n+/).filter(Boolean).map((line) => new Paragraph({ children: [new TextRun(line)] })),
        ],
      }],
    });
    const blob = await Packer.toBlob(doc);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "bondtech-document.docx";
    link.click();
    URL.revokeObjectURL(url);
    setPending(false);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <Link href="/tools" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">← BONDTECH Tools</Link>
      <h1 className="mt-5 display text-[clamp(2.8rem,8vw,6rem)] leading-[0.88]">Document<br />Generator.</h1>
      <div className="mt-10 grid gap-5 border-y-2 border-ink py-6">
        <label className="grid gap-2 font-mono text-[10px] font-bold uppercase">Document title<input value={title} onChange={(event) => setTitle(event.target.value)} className="h-12 border-2 border-ink bg-paper px-3 text-sm" /></label>
        <label className="grid gap-2 font-mono text-[10px] font-bold uppercase">Content<textarea value={body} onChange={(event) => setBody(event.target.value)} rows={12} className="border-2 border-ink bg-paper px-3 py-3 text-sm" /></label>
        <button type="button" onClick={download} disabled={!title || pending} className="min-h-11 w-fit border-2 border-ink bg-flare px-5 py-3 font-mono text-[10px] font-bold uppercase">{pending ? "Creating…" : "Download DOCX"}</button>
      </div>
    </main>
  );
}
