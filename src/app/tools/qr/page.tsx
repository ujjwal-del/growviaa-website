"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";

export default function QrToolPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [value, setValue] = useState("https://bondtech.in");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, value || " ", { width: 320, margin: 2, color: { dark: "#0c0c0c", light: "#e9e6dc" } }).catch(() => setError("Could not generate the QR code."));
  }, [value]);

  function download() {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = "bondtech-qr.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <Link href="/tools" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">← BONDTECH Tools</Link>
      <h1 className="mt-5 display text-[clamp(2.8rem,8vw,6rem)] leading-[0.88]">QR Code<br />Generator.</h1>
      <div className="mt-10 grid gap-6 border-y-2 border-ink py-6 md:grid-cols-2">
        <label className="grid content-start gap-3 font-mono text-[10px] font-bold uppercase tracking-widest">
          Text or URL
          <textarea rows={6} value={value} onChange={(event) => setValue(event.target.value)} className="border-2 border-ink bg-paper px-3 py-3 text-sm" />
        </label>
        <div className="grid place-items-center border-t-2 border-ink pt-6 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
          <canvas ref={canvasRef} className="max-w-full border-2 border-ink" />
          {error && <p role="alert" className="mt-3 font-mono text-xs font-bold uppercase">{error}</p>}
          <button type="button" onClick={download} className="mt-5 min-h-11 border-2 border-ink bg-flare px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest">Download PNG</button>
        </div>
      </div>
    </main>
  );
}
