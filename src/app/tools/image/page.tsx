"use client";

import { useState } from "react";
import Link from "next/link";

export default function ImageToolPage() {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = useState("1200");
  const [format, setFormat] = useState("webp");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string|null>(null);

  async function processImage() {
    if (!file) return;
    setPending(true);
    setError(null);
    const form = new FormData();
    form.set("image", file);
    form.set("width", width);
    form.set("format", format);
    try {
      const response = await fetch("/api/tools/image", { method: "POST", body: form });
      if (!response.ok) {
        const result = await response.json() as { error?: string };
        throw new Error(result.error ?? "Could not process image.");
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `bondtech-resized.${format === "jpeg" ? "jpg" : format}`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (processError) {
      setError(processError instanceof Error ? processError.message : "Could not process image.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <Link href="/tools" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">← BONDTECH Tools</Link>
      <h1 className="mt-5 display text-[clamp(2.8rem,8vw,6rem)] leading-[0.88]">Image<br />Processing.</h1>
      <div className="mt-10 grid gap-5 border-y-2 border-ink py-6 md:grid-cols-2">
        <label className="grid content-start gap-2 font-mono text-[10px] font-bold uppercase">Upload JPG, PNG or WebP<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setFile(event.target.files?.[0] ?? null)} className="border-2 border-ink p-3" /></label>
        <div className="grid content-start gap-4 border-t-2 border-ink pt-6 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
          <label className="grid gap-2 font-mono text-[10px] font-bold uppercase">Output width (pixels)<input type="number" min="64" max="6000" value={width} onChange={(event) => setWidth(event.target.value)} className="h-12 border-2 border-ink bg-paper px-3 text-sm" /></label>
          <label className="grid gap-2 font-mono text-[10px] font-bold uppercase">Output format<select value={format} onChange={(event) => setFormat(event.target.value)} className="h-12 border-2 border-ink bg-paper px-3 text-sm"><option value="webp">WebP</option><option value="jpeg">JPEG</option><option value="png">PNG</option></select></label>
          {error && <p role="alert" className="border-2 border-ink bg-flare p-3 font-mono text-xs font-bold uppercase">{error}</p>}
          <button type="button" onClick={processImage} disabled={!file || pending} className="min-h-11 w-fit border-2 border-ink bg-flare px-5 py-3 font-mono text-[10px] font-bold uppercase">{pending ? "Processing…" : "Resize & download"}</button>
        </div>
      </div>
    </main>
  );
}
