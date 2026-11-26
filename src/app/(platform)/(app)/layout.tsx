import { AppShell } from "@/components/platform/AppShell";
import { getCurrentUser } from "@/lib/server/auth";
import { redirect } from "next/navigation";

export default async function PlatformAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return <AppShell user={user}>{children}</AppShell>;
}
