import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

const email = process.env.BONTECH_ADMIN_EMAIL?.trim();
const password = process.env.BONTECH_ADMIN_PASSWORD;

if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length < 12) {
  console.error("Set BONTECH_ADMIN_EMAIL and a BONTECH_ADMIN_PASSWORD of at least 12 characters.");
  process.exit(1);
}

const databasePath = process.env.BONTECH_DB_PATH ?? join(process.cwd(), ".data", "bontech.sqlite");
mkdirSync(dirname(resolve(databasePath)), { recursive: true });
const database = new DatabaseSync(databasePath);
database.exec(`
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
  )
`);

const now = new Date().toISOString();
const salt = randomBytes(16).toString("hex");
const passwordHash = `scrypt$${salt}$${scryptSync(password, salt, 64).toString("hex")}`;

try {
  database.prepare(`
    INSERT INTO users (id, email, password_hash, role, status, created_at, updated_at)
    VALUES (?, ?, ?, 'SUPER_ADMIN', 'ACTIVE', ?, ?)
  `).run(randomUUID(), email, passwordHash, now, now);
  console.log(`Created BONTECH super administrator: ${email}`);
} catch (error) {
  if (error instanceof Error && error.message.includes("UNIQUE constraint failed")) {
    console.error("An account with that email already exists.");
    process.exitCode = 1;
  } else {
    throw error;
  }
} finally {
  database.close();
}
