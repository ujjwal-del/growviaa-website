import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--font-grotesk", subsets: ["latin"], axes: ["wdth"] });
const spaceMono = Space_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: { default: "GROWVIAA — Technology Partner", template: "%s — GROWVIAA" },
  description: "Growviaa architects, builds and scales custom web platforms, mobile ecosystems, enterprise SaaS and utility software for startups and scaling businesses.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${archivo.variable} ${spaceMono.variable} h-full antialiased`}><body className="flex min-h-full flex-col bg-background text-foreground">{children}</body></html>;
}
