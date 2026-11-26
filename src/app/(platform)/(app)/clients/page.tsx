import { redirect } from "next/navigation";
import { ClientInvitationForm } from "@/components/platform/ClientInvitationForm";
import { getCurrentUser } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/database";

type ClientRow = {
  client_reference: string;
  full_name: string | null;
  email: string;
  company: string | null;
  registered_at: string;
};

type InvitationRow = {
  email: string;
  company: string;
  created_at: string;
  expires_at: string;
  redeemed_at: string | null;
};

export default async function ClientsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!["SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER"].includes(user.role)) redirect("/dashboard");

  const database = getDatabase();
  const clients = database.prepare(`
    SELECT c.client_reference, c.full_name, c.company, u.email, c.registered_at
    FROM clients c
    JOIN users u ON u.id = c.user_id
    ORDER BY c.registered_at DESC
  `).all() as unknown as ClientRow[];
  const invitations = database.prepare(`
    SELECT email, company, created_at, expires_at, redeemed_at
    FROM client_invitations
    ORDER BY created_at DESC
    LIMIT 100
  `).all() as unknown as InvitationRow[];

  return (
    <div>
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(Clients)</p>
      <h1 className="mt-3 display text-[clamp(2.5rem,6vw,4.5rem)] leading-none">
        Client access<span className="text-flare">.</span>
      </h1>
      <p className="mt-4 max-w-2xl font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
        Create a single-use invitation. The client sets their own password; the invitation link is displayed once and must be shared separately.
      </p>

      <section className="mt-10">
        <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest">→ Invite a client</h2>
        <ClientInvitationForm />
      </section>

      <section className="mt-14">
        <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest">→ Client accounts</h2>
        {clients.length ? (
          <ul className="brut-border bg-paper">
            {clients.map((client, index) => (
              <li key={client.client_reference} className={`p-5 ${index < clients.length - 1 ? "border-b-2 border-ink" : ""}`}>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{client.client_reference} / {client.registered_at.slice(0, 10)}</p>
                <p className="mt-2 display text-2xl">{client.company || "Company not set"}</p>
                <p className="mt-1 font-mono text-xs uppercase">{client.full_name || client.email} / {client.email}</p>
              </li>
            ))}
          </ul>
        ) : <p className="brut-border bg-paper p-5 font-mono text-xs uppercase tracking-wide text-muted-foreground">No client accounts yet.</p>}
      </section>

      <section className="mt-14">
        <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest">→ Recent invitations</h2>
        {invitations.length ? (
          <ul className="brut-border bg-paper">
            {invitations.map((invite, index) => {
              const status = invite.redeemed_at
                ? "Used"
                : invite.expires_at <= new Date().toISOString()
                  ? "Expired"
                  : "Waiting for signup";
              return (
                <li key={`${invite.email}-${invite.created_at}`} className={`flex flex-wrap items-center justify-between gap-3 p-4 font-mono text-[10px] font-bold uppercase tracking-wide ${index < invitations.length - 1 ? "border-b-2 border-ink" : ""}`}>
                  <span>{invite.company} / {invite.email}</span>
                  <span>{status} / {invite.expires_at.slice(0, 10)}</span>
                </li>
              );
            })}
          </ul>
        ) : <p className="brut-border bg-paper p-5 font-mono text-xs uppercase tracking-wide text-muted-foreground">No invitations created yet.</p>}
      </section>
    </div>
  );
}
