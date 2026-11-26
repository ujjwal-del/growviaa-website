import type { Metadata } from "next";
import { AcceptClientInvitation } from "@/components/platform/AcceptClientInvitation";

export const metadata: Metadata = {
  title: "Accept Client Invitation",
  referrer: "no-referrer",
};

type AcceptInvitationPageProps = {
  searchParams: Promise<{ token?: string }>;
};

export default async function AcceptInvitationPage({ searchParams }: AcceptInvitationPageProps) {
  const { token = "" } = await searchParams;
  return <AcceptClientInvitation token={token} />;
}
