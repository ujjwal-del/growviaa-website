import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BONDTECH Tools",
  description: "A growing collection of working BONDTECH business and development utilities.",
};

export default function ToolsPage() {
  const tools = [
    ["PDF Processing", "Merge PDF files or create a simple PDF document.", "/tools/pdf", "01"],
    ["Image Processing", "Resize, convert and compress uploaded images.", "/tools/image", "02"],
    ["Writing & Research", "Clean, summarize and structure text locally.", "/tools/writing", "03"],
    ["Business Calculator", "Margin, markup and break-even calculations.", "/tools/calculator", "04"],
    ["Student Productivity", "Track GPA, study time and assignment planning.", "/tools/student", "05"],
    ["Developer Utilities", "Format JSON, encode Base64 and inspect text.", "/tools/developer", "06"],
    ["Document Generation", "Generate a polished .docx document from a heading and content.", "/tools/document", "07"],
    ["QR Code Generator", "Create downloadable QR codes for links and text.", "/tools/qr", "08"],
  ];
  return (
    <main className="mx-auto max-w-[1600px] px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(BONDTECH / Tools)</p>
      <h1 className="mt-4 display text-[clamp(3rem,9vw,8rem)] leading-[0.86]">Practical<br />tools<span className="text-flare">.</span></h1>
      <div className="mt-10 grid border-y-2 border-ink sm:grid-cols-2">
        {tools.map(([title, description, href, index]) => (
          <Link key={href} href={href} className="block min-h-52 border-b-2 border-ink p-5 transition-colors hover:bg-flare sm:border-r-2 sm:p-8">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{index} / Working tool</p>
            <h2 className="mt-10 display text-3xl leading-none sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-md font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">{description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
