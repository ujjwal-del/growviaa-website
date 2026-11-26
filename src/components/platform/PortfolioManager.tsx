"use client";

import { useEffect, useState } from "react";

type PortfolioRow = {
  id: string;
  slug: string;
  client: string;
  title: string;
  oneLiner: string;
  projectType: string;
  heroImage: string;
  categories: string[];
  stack: string[];
  liveUrl: string;
  appStoreUrl: string;
  playStoreUrl: string;
  status: string;
  published: boolean;
  sortOrder: number;
};

const FIELD = "min-h-11 w-full border-2 border-ink bg-paper px-3 py-2 font-mono text-xs";

export function PortfolioManager() {
  const [projects, setProjects] = useState<PortfolioRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function load() {
    setError(null);
    try {
      const response = await fetch("/api/admin/portfolio");
      const result = (await response.json()) as { projects?: PortfolioRow[]; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not load portfolio projects.");
      setProjects(result.projects ?? []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load portfolio projects.");
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setMessage(null);
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/admin/portfolio", {
        method: "POST",
        body: new FormData(form),
      });
      const result = (await response.json()) as { slug?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not publish the project.");
      setMessage(`Project published: ${result.slug}`);
      form.reset();
      await load();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not publish the project.");
    } finally {
      setPending(false);
    }
  }

  async function setPublished(project: PortfolioRow, published: boolean) {
    setError(null);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/portfolio/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not update project visibility.");
      setMessage(`${project.title} ${published ? "published" : "unpublished"}.`);
      await load();
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Could not update project.");
    }
  }

  async function remove(project: PortfolioRow) {
    if (!window.confirm(`Delete ${project.title}? This cannot be undone.`)) return;
    setError(null);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/portfolio/${project.id}`, { method: "DELETE" });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not delete project.");
      setMessage(`${project.title} deleted.`);
      await load();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete project.");
    }
  }

  return (
    <div>
      <section className="brut-border bg-paper p-5 md:p-7">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest">→ Add a portfolio project</h2>
        <form onSubmit={submit} className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="Client name"><input name="client" required className={FIELD} /></Field>
          <Field label="Project title"><input name="title" required className={FIELD} /></Field>
          <Field label="URL slug"><input name="slug" placeholder="optional-custom-slug" className={FIELD} /></Field>
          <Field label="Project type"><input name="projectType" required placeholder="Mobile / SaaS" className={FIELD} /></Field>
          <Field label="Short description"><textarea name="oneLiner" required minLength={10} rows={3} className={FIELD} /></Field>
          <Field label="Screenshot / cover image"><input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" className={FIELD} /></Field>
          <Field label="Categories (comma-separated)"><input name="categories" placeholder="Mobile, Web" className={FIELD} /></Field>
          <Field label="Technology stack (comma-separated)"><input name="stack" placeholder="React, Node.js" className={FIELD} /></Field>
          <Field label="Live URL"><input name="liveUrl" type="url" placeholder="https://" className={FIELD} /></Field>
          <Field label="App Store URL"><input name="appStoreUrl" type="url" placeholder="https://" className={FIELD} /></Field>
          <Field label="Google Play URL"><input name="playStoreUrl" type="url" placeholder="https://" className={FIELD} /></Field>
          <Field label="Status"><input name="status" placeholder="Live or In development" className={FIELD} /></Field>
          <button type="submit" disabled={pending} className="min-h-11 w-fit border-2 border-ink bg-flare px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper md:col-span-2">
            {pending ? "Publishing…" : "Publish project"} ↗
          </button>
        </form>
      </section>

      {error && <p role="alert" className="mt-5 border-2 border-ink bg-flare px-4 py-3 font-mono text-xs font-bold uppercase">{error}</p>}
      {message && <p role="status" className="mt-5 border-2 border-ink bg-ink px-4 py-3 font-mono text-xs font-bold uppercase text-paper">{message}</p>}

      <section className="mt-10">
        <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest">→ Portfolio projects ({projects.length})</h2>
        {projects.length === 0 ? (
          <p className="brut-border bg-paper p-5 font-mono text-xs uppercase text-muted-foreground">No portfolio projects found.</p>
        ) : (
          <ul className="brut-border bg-paper">
            {projects.map((project, index) => (
              <li key={project.id} className={`grid gap-4 p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center ${index < projects.length - 1 ? "border-b-2 border-ink" : ""}`}>
                <div>
                  <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{project.slug} / {project.projectType}</p>
                  <p className="mt-1 display text-2xl">{project.title}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase text-muted-foreground">{project.client} / {project.published ? "Published" : "Hidden"}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => void setPublished(project, !project.published)} className="min-h-10 border-2 border-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest hover:bg-flare">
                    {project.published ? "Hide" : "Publish"}
                  </button>
                  <button type="button" onClick={() => void remove(project)} className="min-h-10 border-2 border-ink px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest hover:bg-ink hover:text-paper">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="flex flex-col gap-2 font-mono text-[10px] font-bold uppercase tracking-widest">{label}{children}</label>;
}
