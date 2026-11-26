"use client";

import { useState } from "react";
import Link from "next/link";
import { PDFDocument, StandardFonts } from "pdf-lib";

export default function PdfToolPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [text, setText] = useState("BONDTECH document");
  const [pending, setPending] = useState(false);

  async function merge() {
    if (!files.length) return;
    setPending(true);
    const output = await PDFDocument.create();
    for (const file of files) {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const pages = await output.copyPages(source, source.getPageIndices());
      pages.forEach((page) => output.addPage(page));
    }
    const bytes = await output.save();
    download(bytes, "bondtech-merged.pdf");
    setPending(false);
  }

  async function createPdf() {
    setPending(true);
    const output = await PDFDocument.create();
    const page = output.addPage([595, 842]);
    const font = await output.embedFont(StandardFonts.Helvetica);
    page.drawText(text.slice(0, 2000), { x: 50, y: 780, size: 12, font, maxWidth: 495, lineHeight: 18 });
    const bytes = await output.save();
    download(bytes, "bondtech-document.pdf");
    setPending(false);
  }

  function download(bytes: Uint8Array, filename: string) {
    const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <Link href="/tools" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">← BONDTECH Tools</Link>
      <h1 className="mt-5 display text-[clamp(2.8rem,8vw,6rem)] leading-[0.88]">PDF<br />Processing.</h1>
      <div className="mt-10 grid gap-6 border-y-2 border-ink py-6 md:grid-cols-2">
        <div className="grid content-start gap-4">
          <p className="font-mono text-xs font-bold uppercase">Merge PDF files</p>
          <input type="file" accept="application/pdf" multiple onChange={(event) => setFiles(Array.from(event.target.files ?? []))} className="border-2 border-ink p-3" />
          <button type="button" onClick={merge} disabled={!files.length || pending} className="min-h-11 w-fit border-2 border-ink bg-flare px-5 py-3 font-mono text-[10px] font-bold uppercase">Merge PDFs</button>
        </div>
        <div className="grid content-start gap-4 border-t-2 border-ink pt-6 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
          <p className="font-mono text-xs font-bold uppercase">Create simple PDF</p>
          <textarea rows={8} value={text} onChange={(event) => setText(event.target.value)} className="border-2 border-ink bg-paper px-3 py-3 font-mono text-sm" />
          <button type="button" onClick={createPdf} disabled={pending} className="min-h-11 w-fit border-2 border-ink bg-flare px-5 py-3 font-mono text-[10px] font-bold uppercase">Create PDF</button>
        </div>
      </div>
    </main>
  );
}
