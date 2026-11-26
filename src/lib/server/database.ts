import "server-only";

import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";

const globalForDatabase = globalThis as typeof globalThis & {
  __bontechDatabase?: DatabaseSync;
};

const SCHEMA = `
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;

  CREATE TABLE IF NOT EXISTS id_sequences (
    entity TEXT NOT NULL,
    sequence_year INTEGER NOT NULL,
    value INTEGER NOT NULL CHECK (value >= 0),
    PRIMARY KEY (entity, sequence_year)
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN (
      'SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER', 'DEVELOPER',
      'FINANCE_MANAGER', 'SUPPORT_STAFF', 'CLIENT'
    )),
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'SUSPENDED')),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions(user_id);

  CREATE TABLE IF NOT EXISTS login_otps (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL COLLATE NOCASE,
    code_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    used_at TEXT,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS login_otps_email_idx ON login_otps(email);

  CREATE TABLE IF NOT EXISTS clients (
    id TEXT PRIMARY KEY,
    client_reference TEXT NOT NULL UNIQUE,
    user_id TEXT NOT NULL UNIQUE REFERENCES users(id),
    full_name TEXT,
    company TEXT,
    phone TEXT,
    country TEXT,
    billing_details TEXT,
    registered_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS client_invitations (
    id TEXT PRIMARY KEY,
    token_hash TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL COLLATE NOCASE,
    company TEXT NOT NULL,
    phone TEXT NOT NULL,
    country TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    created_by TEXT NOT NULL REFERENCES users(id),
    created_at TEXT NOT NULL,
    redeemed_at TEXT
  );
  CREATE INDEX IF NOT EXISTS client_invitations_email_idx ON client_invitations(email);

  CREATE TABLE IF NOT EXISTS enquiries (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE,
    phone TEXT NOT NULL,
    company TEXT NOT NULL,
    country TEXT NOT NULL,
    services_json TEXT NOT NULL,
    budget_range TEXT NOT NULL,
    timeline TEXT NOT NULL,
    description TEXT NOT NULL,
    preferred_consultation_at TEXT,
    status TEXT NOT NULL DEFAULT 'ENQUIRY_RECEIVED' CHECK (status IN (
      'ENQUIRY_RECEIVED', 'UNDER_REVIEW', 'CONSULTATION_SCHEDULED',
      'PROPOSAL_SENT', 'AWAITING_APPROVAL', 'REJECTED', 'CONVERTED'
    )),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS enquiries_status_created_idx ON enquiries(status, created_at);

  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    client_id TEXT NOT NULL REFERENCES clients(id),
    name TEXT NOT NULL,
    service_category TEXT NOT NULL,
    description TEXT NOT NULL,
    assigned_user_id TEXT REFERENCES users(id),
    start_date TEXT,
    expected_delivery_date TEXT,
    status TEXT NOT NULL DEFAULT 'PROJECT_APPROVED' CHECK (status IN (
      'ENQUIRY_RECEIVED', 'UNDER_REVIEW', 'CONSULTATION_SCHEDULED',
      'PROPOSAL_SENT', 'AWAITING_APPROVAL', 'PAYMENT_PENDING',
      'PROJECT_APPROVED', 'IN_PROGRESS', 'UNDER_TESTING',
      'AWAITING_CLIENT_REVIEW', 'REVISION_REQUESTED', 'COMPLETED',
      'ON_HOLD', 'CANCELLED'
    )),
    completion_percent INTEGER NOT NULL DEFAULT 0 CHECK (completion_percent BETWEEN 0 AND 100),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS projects_client_id_idx ON projects(client_id);

  CREATE TABLE IF NOT EXISTS portfolio_projects (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    client TEXT NOT NULL,
    title TEXT NOT NULL,
    one_liner TEXT NOT NULL,
    project_type TEXT NOT NULL,
    hero_image TEXT NOT NULL,
    hero_tone TEXT NOT NULL DEFAULT 'mono',
    categories_json TEXT NOT NULL DEFAULT '[]',
    stack_json TEXT NOT NULL DEFAULT '[]',
    live_url TEXT,
    app_store_url TEXT,
    play_store_url TEXT,
    status TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS project_milestones (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    details TEXT,
    due_date TEXT,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'IN_PROGRESS', 'COMPLETED')),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS project_updates (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    author_id TEXT NOT NULL REFERENCES users(id),
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS quotations (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    client_id TEXT NOT NULL REFERENCES clients(id),
    project_id TEXT REFERENCES projects(id),
    status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'SENT', 'ACCEPTED', 'REJECTED', 'EXPIRED')),
    currency TEXT NOT NULL,
    subtotal_minor INTEGER NOT NULL CHECK (subtotal_minor >= 0),
    tax_minor INTEGER NOT NULL DEFAULT 0 CHECK (tax_minor >= 0),
    discount_minor INTEGER NOT NULL DEFAULT 0 CHECK (discount_minor >= 0),
    total_minor INTEGER NOT NULL CHECK (total_minor >= 0),
    valid_until TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS invoices (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    client_id TEXT NOT NULL REFERENCES clients(id),
    project_id TEXT REFERENCES projects(id),
    quotation_id TEXT REFERENCES quotations(id),
    invoice_date TEXT NOT NULL,
    due_date TEXT NOT NULL,
    currency TEXT NOT NULL,
    subtotal_minor INTEGER NOT NULL CHECK (subtotal_minor >= 0),
    tax_minor INTEGER NOT NULL DEFAULT 0 CHECK (tax_minor >= 0),
    discount_minor INTEGER NOT NULL DEFAULT 0 CHECK (discount_minor >= 0),
    total_minor INTEGER NOT NULL CHECK (total_minor >= 0),
    status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'SENT', 'PARTIALLY_PAID', 'PAID', 'VOID', 'OVERDUE')),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS invoice_line_items (
    id TEXT PRIMARY KEY,
    invoice_id TEXT NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    quantity REAL NOT NULL CHECK (quantity > 0),
    unit_price_minor INTEGER NOT NULL CHECK (unit_price_minor >= 0)
  );

  CREATE TABLE IF NOT EXISTS payments (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    invoice_id TEXT NOT NULL REFERENCES invoices(id),
    amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
    currency TEXT NOT NULL,
    method TEXT NOT NULL,
    transaction_reference TEXT,
    status TEXT NOT NULL CHECK (status IN ('PENDING', 'CONFIRMED', 'FAILED', 'REFUNDED')),
    paid_at TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    client_id TEXT NOT NULL REFERENCES clients(id),
    project_id TEXT REFERENCES projects(id),
    uploaded_by TEXT NOT NULL REFERENCES users(id),
    category TEXT NOT NULL CHECK (category IN (
      'PROPOSAL', 'QUOTATION', 'AGREEMENT', 'INVOICE',
      'RECEIPT', 'DELIVERABLE', 'TECHNICAL'
    )),
    original_name TEXT NOT NULL,
    storage_key TEXT NOT NULL UNIQUE,
    mime_type TEXT NOT NULL,
    byte_size INTEGER NOT NULL CHECK (byte_size > 0),
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    author_id TEXT NOT NULL REFERENCES users(id),
    body TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS support_tickets (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    client_id TEXT NOT NULL REFERENCES clients(id),
    project_id TEXT REFERENCES projects(id),
    subject TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED')),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    read_at TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS audit_events (
    id TEXT PRIMARY KEY,
    actor_id TEXT REFERENCES users(id),
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    details_json TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL
  );
`;

function seedPortfolioProjects(database: DatabaseSync) {
  const seed = [
    ["hello-captain", "Hello Captain", "Mobility Platform", "A connected mobility product spanning customer, rider and merchant experiences.", "Mobile / Platform", "/projects/hello-captain.svg", '["Mobile","Web"]', '["Flutter","React Native","Java","Kotlin"]', "https://hellocaptain.in", "https://apps.apple.com/in/app/hello-captain/id6746385821", "https://play.google.com/store/apps/details?id=com.hellocaptain.customer", null],
    ["hello-captain-rider", "Hello Rider", "Hello Rider App", "A React-powered Hello Captain driver app for managing availability, active trips, order details, and ride history.", "Rider App / Mobility", "/projects/hello-captain-rider-dashboard.png", '["Mobile"]', '["React"]', null, null, "https://play.google.com/store/apps/details?id=com.hellocaptain.ridernew&pcampaignid=web_share", null],
    ["aone-investor-club", "AOne Investor Club", "Property Investment App", "A mobile property-investment experience for browsing listings, tracking a wallet, and reviewing investment details.", "Mobile / Property Investment", "/projects/aone-investor-club-properties.png", '["Mobile","Fintech"]', '["Flutter","PHP"]', "https://digitalstoreaone.com", null, "https://play.google.com/store/apps/details?id=com.aone.app&pcampaignid=web_share", null],
    ["hello-merchant", "Hello Merchant", "Hello Merchant", "A merchant-facing Hello Captain app for presenting service offerings, choosing pickup locations, and managing wallet and account tools.", "Merchant App / Services", "/projects/hello-merchant-home.png", '["Mobile"]', '[]', null, null, null, null],
    ["organic-hub", "Organic Hub", "Commerce Platform", "A commerce experience centered on discovering and purchasing organic products.", "Mobile / E-commerce", "/projects/organic-hub.svg", '["Mobile","E-Commerce"]', '["Flutter","E-commerce","Payments"]', "https://organichub.company", null, null, null],
    ["aurum", "Aurum", "Luxury D2C Storefront", "A direct-to-consumer storefront for fragrance discovery and online shopping.", "Web / E-commerce", "/projects/aurum.svg", '["Web","E-Commerce"]', '["React","Vite","E-commerce"]', "https://aurumofficial.in", null, null, null],
    ["yojana-connect-mitra", "YojanaMitra", "Scheme Eligibility Platform", "A rule-based scheme discovery website that helps people check eligibility, understand benefits, and reach official application portals.", "Government Benefits / Web App", "/projects/yojana-mitra-home.png", '["Web","SaaS"]', '["React","Vite"]', "https://yojanamitra.info", null, null, null],
    ["klmt-media", "KLMT Media", "Marketing Agency Website", "The KLMT Media agency website presenting creative, media, and marketing services alongside campaign and event work.", "Marketing Agency / Website", "/projects/klmt-media-home.png", '["Web"]', '["React","Vite","Responsive Web"]', "https://klmtmedia.in", null, null, null],
    ["aurumofficial-pdf-tools", "Growviaa", "PDF Toolkit", "A React-based browser workspace with 18 PDF tools for converting, compressing, editing, organizing, and protecting documents.", "Web / Utility", "/projects/pdf-toolkit-home.png", '["Web","Utilities"]', '["React"]', "https://aurum-pdf-toolkit.vercel.app/", null, null, null],
    ["gym-management-system", "Cuboid Fitness", "Gym Management SaaS", "An independent gym management SaaS pairing an operations dashboard for member management with a conversational customer registration assistant.", "Fitness Operations / SaaS", "/projects/cuboid-fitness-dashboard.png", '["SaaS","Utilities"]', '["React"]', null, null, null, null],
    ["cuboid-fitness-website", "Cuboid Fitness", "Cuboid Fitness Website", "A public gym website presenting training programs, exercise guidance, membership plans, and customer registration support.", "Fitness / Website", "/projects/cuboid-fitness-website-home.png", '["Web"]', '["React"]', "https://cuboid-fitness-website.vercel.app/", null, null, null],
    ["growviaa-tattoo", "Growviaa Tattoo", "Growviaa Tattoo Studio", "A bold studio website showcasing custom tattoo work, style collections, and an easy path to booking a personal consultation.", "Tattoo Studio / Website", "/projects/growviaa-tattoo-home.png", '["Web"]', '["React"]', "https://yoursdemo.vercel.app/", null, null, null],
    ["tixhab", "TixHab", "TixHab Booking Platform", "A React event marketplace for discovering concerts, comedy, sports, workshops, and cultural events, with ticket booking and organizer tools.", "Events / Booking Platform", "/projects/tixhab-home.png", '["Web","SaaS"]', '["React"]', "https://tixhab.com/", null, null, null],
    ["organic-hub-financial-strategy", "Organic Hub", "Organic Hub Financial Growth", "Led financial planning, KPI design, and performance tracking to support Organic Hub's growth to a one-million sales milestone.", "Financial Strategy / E-Commerce", "/projects/organic-hub-home.png", '["Finance"]', '[]', "https://organichub.company", null, "https://play.google.com/store/apps/details?id=com.arganicz.userapps&pcampaignid=web_share", null],
    ["hello-captain-financial-strategy", "Hello Captain", "Hello Captain Financial Operations", "End-to-end planning, cross-functional collaboration, KPI alignment, and financial management for a ride-hailing platform launched in Nepal.", "Financial Strategy / Mobility", "/projects/hello-captain-home.png", '["Finance"]', '[]', "https://hellocaptain.in", "https://apps.apple.com/in/app/hello-captain/id6746385821", "https://play.google.com/store/apps/details?id=com.hellocaptain.customer&pcampaignid=web_share", null],
  ] as const;
  const insert = database.prepare(`
    INSERT OR IGNORE INTO portfolio_projects (
      id, slug, client, title, one_liner, project_type, hero_image, hero_tone,
      categories_json, stack_json, live_url, app_store_url, play_store_url,
      status, published, sort_order, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'mono', ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
  `);
  database.exec("BEGIN;");
  try {
    seed.forEach((project, index) => {
      const now = new Date().toISOString();
      insert.run(
        `seed-${project[0]}`,
        project[0], project[1], project[2], project[3], project[4], project[5],
        project[6], project[7], project[8], project[9], project[10], project[11],
        index, now, now,
      );
    });
    database.exec("COMMIT;");
  } catch (error) {
    database.exec("ROLLBACK;");
    throw error;
  }
}

export function getDatabase(): DatabaseSync {
  if (globalForDatabase.__bontechDatabase) return globalForDatabase.__bontechDatabase;

  const databasePath =
    process.env.BONTECH_DB_PATH ??
    process.env.BONDTECH_DB_PATH ??
    join(process.cwd(), ".data", "bontech.sqlite");
  mkdirSync(dirname(databasePath), { recursive: true });

  const database = new DatabaseSync(databasePath);
  database.exec("PRAGMA journal_mode = WAL;");
  database.exec(SCHEMA);
  const clientColumns = database.prepare("PRAGMA table_info(clients)").all() as { name: string }[];
  if (!clientColumns.some((column) => column.name === "full_name")) {
    database.exec("ALTER TABLE clients ADD COLUMN full_name TEXT;");
  }
  seedPortfolioProjects(database);
  globalForDatabase.__bontechDatabase = database;
  return database;
}

export function nextReference(entity: string, prefix: string, now = new Date()): string {
  const database = getDatabase();
  const year = now.getUTCFullYear();

  database.exec("BEGIN IMMEDIATE;");
  try {
    const result = database.prepare(`
      INSERT INTO id_sequences (entity, sequence_year, value)
      VALUES (?, ?, 1)
      ON CONFLICT(entity, sequence_year)
      DO UPDATE SET value = value + 1
      RETURNING value
    `).get(entity, year);

    if (!result || typeof result.value !== "number") {
      throw new Error(`Could not allocate a ${entity} reference.`);
    }

    database.exec("COMMIT;");
    return `BON-${prefix}-${year}-${String(result.value).padStart(6, "0")}`;
  } catch (error) {
    database.exec("ROLLBACK;");
    throw error;
  }
}
