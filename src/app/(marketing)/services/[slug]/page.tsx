import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICE_GROUPS } from "@/lib/service-catalog";

type ServicePageProps = { params: Promise<{ slug: string }> };

const SERVICE_DETAILS: Record<string, { summary: string; problems: string[]; deliverables: string[] }> = {
  "website-web-development": {
    summary: "Plan and build responsive websites and web applications around the people and business workflows they need to serve.",
    problems: ["A website no longer reflects current services or information.", "Web workflows are fragmented across disconnected tools.", "Customers or staff struggle to complete important tasks online."],
    deliverables: ["Requirements and content structure", "Responsive web interface", "Integration and release plan"],
  },
  "mobile-application-development": {
    summary: "Shape mobile product experiences for organizations that need useful, reliable access to services and workflows on the move.",
    problems: ["Important workflows are difficult to use on mobile.", "Customers and teams rely on disconnected mobile experiences.", "A product needs a considered cross-platform delivery approach."],
    deliverables: ["Mobile product requirements", "Application experience and implementation", "Testing and release support"],
  },
  "software-saas-development": {
    summary: "Develop software products and SaaS systems that bring business workflows, users and operational data into a coherent product.",
    problems: ["Manual processes are difficult to scale.", "Existing tools do not support the organization's workflows.", "A software product needs a clear path from requirements to supported release."],
    deliverables: ["Product and technical requirements", "Application and data model", "Deployment and maintenance plan"],
  },
  "backend-technology": {
    summary: "Design and connect the application, API, database and infrastructure foundations behind dependable digital products.",
    problems: ["Applications exchange data through fragile or manual processes.", "Data structures no longer support evolving product needs.", "Teams need a clearer deployment and integration approach."],
    deliverables: ["API and integration design", "Data architecture", "Infrastructure and deployment guidance"],
  },
  "ai-automation": {
    summary: "Assess where automation or AI can responsibly reduce repetitive work and make useful information easier to act on.",
    problems: ["Repeated tasks consume staff time.", "Business information is difficult to organize or interpret.", "Automation ideas need practical scope and validation before implementation."],
    deliverables: ["Workflow and feasibility assessment", "Solution design and validation plan", "Implementation and evaluation support"],
  },
  "business-consulting": {
    summary: "Connect business goals to structured analysis, clear priorities and a practical plan for execution.",
    problems: ["Growth decisions lack a documented operating plan.", "Business models and processes need structured review.", "Teams need clearer priorities, responsibilities or performance measures."],
    deliverables: ["Discovery and stakeholder review", "Analysis and planning recommendations", "Prioritized implementation roadmap"],
  },
  "financial-consulting": {
    summary: "Build planning and reporting practices that help organizations understand budgets, cash flow, assumptions and operating scenarios.",
    problems: ["Budgets and cash-flow expectations are difficult to compare.", "Management reporting does not clearly explain operating performance.", "Teams need to test business scenarios using documented assumptions."],
    deliverables: ["Planning and reporting requirements", "Models or dashboards scoped to approved data", "Documented assumptions and handover"],
  },
  "ui-ux-product-design": {
    summary: "Turn product goals and user needs into coherent product flows, interface systems and engineering-ready specifications.",
    problems: ["Users struggle to understand key product tasks.", "Interfaces behave inconsistently across screens.", "Product teams need clearer design and engineering alignment."],
    deliverables: ["Product discovery and user-flow definition", "Interface and design-system specifications", "Prototype and implementation handover"],
  },
  "digital-transformation": {
    summary: "Plan and deliver technology changes that modernize systems, connect operations and improve how work moves through an organization.",
    problems: ["Legacy applications constrain essential workflows.", "Teams repeat work across disconnected systems.", "Cloud or modernization decisions need a phased approach."],
    deliverables: ["Current-state review", "Target-state and migration roadmap", "Integration, testing and change plan"],
  },
};

export function generateStaticParams() {
  return SERVICE_GROUPS.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_GROUPS.find((group) => group.id === slug);
  const details = SERVICE_DETAILS[slug];
  if (!service || !details) return {};
  return {
    title: service.title,
    description: details.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICE_GROUPS.find((group) => group.id === slug);
  const details = SERVICE_DETAILS[slug];
  if (!service || !details) notFound();

  return (
    <article className="bg-paper">
      <header className="px-4 pb-14 pt-28 md:px-8 md:pb-20 md:pt-36">
        <Link href="/services" className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-ink">
          BONDTECH / Services / All services
        </Link>
        <p className="mt-12 font-mono text-xs font-bold uppercase tracking-widest text-flare">Service {service.number}</p>
        <h1 className="mt-5 max-w-5xl display text-[clamp(3rem,9vw,9rem)] leading-[.84]">
          {service.title}<span className="text-flare">.</span>
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">{details.summary}</p>
          <Link href="/contact" className="inline-flex w-fit items-center gap-3 brut-border bg-flare px-5 py-4 font-mono text-xs font-bold uppercase tracking-widest text-flare-foreground hover:bg-ink hover:text-paper">
            Discuss a project <span aria-hidden>↗</span>
          </Link>
        </div>
      </header>

      <section className="grid border-y-2 border-ink md:grid-cols-2">
        <div className="border-b-2 border-ink p-5 md:border-b-0 md:border-r-2 md:p-8 lg:p-12">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(01) Problems we address</p>
          <ul className="mt-8 divide-y divide-ink/20 border-y border-ink/20">
            {details.problems.map((problem) => <li key={problem} className="py-4 font-mono text-sm uppercase leading-relaxed">{problem}</li>)}
          </ul>
        </div>
        <div className="p-5 md:p-8 lg:p-12">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(02) Services in this practice</p>
          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {service.services.map((item) => <li key={item} className="flex gap-3 font-mono text-xs font-bold uppercase leading-relaxed"><span className="text-flare" aria-hidden>✳</span>{item}</li>)}
          </ul>
          {service.note && <p className="mt-6 border-l-4 border-flare bg-ink p-4 font-mono text-xs uppercase leading-relaxed text-paper">{service.note}</p>}
        </div>
      </section>

      <section className="grid border-b-2 border-ink md:grid-cols-2">
        <div className="border-b-2 border-ink p-5 md:border-b-0 md:border-r-2 md:p-8 lg:p-12">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(03) Typical deliverables</p>
          <ul className="mt-8 space-y-4">
            {details.deliverables.map((item) => <li key={item} className="flex gap-3 font-mono text-sm font-bold uppercase"><span className="text-flare" aria-hidden>↗</span>{item}</li>)}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-10 p-5 md:p-8 lg:p-12">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(04) Related work</p>
            <p className="mt-5 max-w-xl display text-4xl leading-none">See the work in context.</p>
          </div>
          <Link href="/work" className="inline-flex w-fit items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">
            Explore projects <span aria-hidden>↗</span>
          </Link>
        </div>
      </section>

      <section className="px-5 py-12 md:px-8 md:py-20">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">(05) Next step</p>
        <h2 className="mt-5 max-w-5xl display text-[clamp(2.5rem,7vw,7rem)] leading-[.88]">Start with the problem you need to solve.</h2>
        <Link href="/contact" className="mt-8 inline-flex brut-border bg-ink px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-paper hover:bg-flare hover:text-flare-foreground">Start a project enquiry ↗</Link>
      </section>
    </article>
  );
}
