import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BONDTECH Portal",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return children;
}
