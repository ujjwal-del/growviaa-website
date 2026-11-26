# BONDTECH Technology & Business Consulting Platform

## Current implementation

- Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, GSAP and reduced-motion-aware
  interactions.
- BONDTECH public positioning: "Technology. Intelligence. Business Growth."
- Public service catalogue has nine categories based on the 63 services supplied by the user.
  The requested 90+ count cannot be reached without additional authoritative offerings.
- Contact and consultation forms validate and save enquiries in local SQLite, returning unique
  references. Consultation submissions are requests, not confirmed appointments.
- Local authentication uses scrypt password hashes, HTTP-only cookies, expiring database sessions,
  and protected platform routes. `npm run admin:create` bootstraps the first local administrator.
- Admin users can review enquiries and update statuses; changes are stored with audit events.
- Admin users can create 72-hour, single-use client invitations. Clients set their own passwords;
  invitations must be shared manually because email delivery is not configured.
- Admin users can create projects and milestones. Client project and milestone views are backed by
  SQLite and restricted to the signed-in client.
- Project and milestone views read persistent database records, with client queries restricted to
  that client's account.
- The portfolio has eight restored project entries with responsive filters, detail pages, bundled
  artwork, available live links, and no unsupported outcome metrics.
- The site runs locally at `http://localhost:3001`; no changes are uploaded to GitHub.

## Remaining work

- Add password reset and invitation revocation.
- Build workflows for converting accepted enquiries into client accounts and projects, assigning
  team members, managing milestone status, and recording approvals.
- Implement authenticated project updates/messages, support tickets, and notifications.
- Add secure document storage, quotations, invoices, payment integration, and email delivery.
- Replace local SQLite with a managed production database and configure deployment/operations.
- Obtain the remaining authoritative service descriptions needed for 90+ total offerings.
- Replace portfolio illustrations with approved product screenshots when those files are available.
- Add visual regression coverage for the landing hero, project grid, and project detail pages.

## Product constraints

- Keep all work local unless the user explicitly authorizes a remote deployment or repository.
- Do not use credentials or production integrations from sibling projects.
- Do not claim regulated financial qualifications.
- Do not publish unverified client names, project contributions, screenshots, or metrics.
- Keep any future database, email, payment, and storage integration explicitly configured and
  documented; local SQLite is for development only.
