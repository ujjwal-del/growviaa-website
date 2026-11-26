import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--font-grotesk", subsets: ["latin"], axes: ["wdth"] });
const spaceMono = Space_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  applicationName: "BONDTECH",
  title: { default: "BONDTECH — Technology. Intelligence. Business Growth.", template: "%s — BONDTECH" },
  description: "BONDTECH helps organizations plan intelligently, develop powerful software products, modernize operations, understand financial performance, and build scalable technology infrastructure.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001"),
  icons: {
    icon: [
      { url: "/bondtech-icon.svg", type: "image/svg+xml" },
    ],
    apple: "/bondtech-icon.svg",
  },
  openGraph: {
    type: "website",
    title: "BONDTECH — Technology. Intelligence. Business Growth.",
    description: "Technology engineering and business consulting for software products, operations and financial clarity.",
    images: [{ url: "/bondtech-social.svg", width: 1200, height: 630, alt: "BONDTECH" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BONDTECH — Technology. Intelligence. Business Growth.",
    description: "Technology engineering and business consulting for software products, operations and financial clarity.",
    images: ["/bondtech-social.svg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${archivo.variable} ${spaceMono.variable} h-full antialiased`}><body className="flex min-h-full flex-col bg-background text-foreground">{children}</body></html>;
}
