// data/postgres.ts
import dotenv from "dotenv";
import { Pool, QueryResult, QueryResultRow } from "pg";
import fs from "fs";
import path from "path";

dotenv.config({ path: ".env" });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined in .env");
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 20, // Increase connection pool size for better concurrency
  min: 5, // Keep minimum connections warm
  idleTimeoutMillis: 30000, // close idle clients after 30s
  connectionTimeoutMillis: 10000, // 10s connection timeout
});

pool.on("error", (err) => {
  console.error("⚠️ Unexpected PG client error, reconnecting...", err);
});

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: (string | number | boolean | null | Date)[]
): Promise<QueryResult<T>> {
  const start = Date.now();
  const res = await pool.query<T>(text, params);
  const duration = Date.now() - start;
  console.log("🧠 Executed query", { text: text.slice(0, 60), duration, rows: res.rowCount });
  return res;
}

// ✅ Helper: clear table safely
export async function clearTable(tableName: string) {
  await query(`TRUNCATE TABLE ${tableName} RESTART IDENTITY;`);
  console.log(`🗑️ Cleared table: ${tableName}`);
}

// -----------------------------
// Database initialization on startup
// Ensures tables/functions/indexes from `data/schema.sql` are created if missing.
// This is intentionally non-destructive: we skip any DROP TABLE statements
// in the shipped SQL to avoid accidentally dropping production data.
// You can disable this behavior by setting SKIP_DB_INIT=true in the environment.
// -----------------------------
const SKIP_DB_INIT = process.env.SKIP_DB_INIT === "true";
const schemaPath = path.join(process.cwd(), "data", "schema.sql");

async function initDbAtStartup() {
  if (SKIP_DB_INIT) {
    console.log("ℹ️ SKIP_DB_INIT=true — skipping DB initialization");
    return;
  }

  try {
    if (!fs.existsSync(schemaPath)) {
      console.warn(`⚠️ Schema file not found at ${schemaPath}; skipping DB init.`);
      return;
    }

    const raw = fs.readFileSync(schemaPath, "utf8");

    // Remove any DROP TABLE statements to make initialization non-destructive.
    // Keep other statements (CREATE TABLE IF NOT EXISTS, CREATE INDEX, triggers, functions).
    const safeSql = raw
      .split(/\r?\n/)
      .filter((line) => !/^\s*DROP\s+TABLE\s+/i.test(line))
      .join("\n");

    // Execute the (possibly multi-statement) SQL. Many statements in one query
    // are supported by node-postgres; if your PG client forbids it, this can be
    // changed to split-and-run with more careful parsing.
    await pool.query(safeSql);
    console.log("✅ Database schema ensured (non-destructive).");
  } catch (err) {
    console.error("❌ Failed to initialize DB schema:", err);
  }
}

// Start initialization but do not block module export. This runs once when the
// module is imported (e.g., when the server starts or when any API route uses DB).
initDbAtStartup();
