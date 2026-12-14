#!/usr/bin/env node
/**
 * Safe Neon PostgreSQL development connectivity check & migration runner.
 * Reads DATABASE_URL from process.env or .env.local without logging credentials.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { neon } from "@neondatabase/serverless";

function readEnvLocalDatabaseUrl() {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return "";
  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*DATABASE_URL\s*=\s*(.+)\s*$/);
    if (match?.[1]) {
      return match[1].trim().replace(/^['"]|['"]$/g, "");
    }
  }
  return "";
}

function splitSqlStatements(sqlText) {
  return sqlText
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) =>
      s
        .split(/\r?\n/)
        .filter((line) => !line.trim().startsWith("--"))
        .join("\n")
        .trim()
    )
    .filter(Boolean);
}

async function main() {
  const databaseUrl =
    process.env.TEST_DATABASE_URL?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    readEnvLocalDatabaseUrl();

  if (!databaseUrl || databaseUrl.includes("USER:PASSWORD@HOST")) {
    console.error(
      "DATABASE_URL is missing or still a placeholder in .env.local. Paste the Neon development branch connection string into .env.local and try again."
    );
    process.exitCode = 1;
    return;
  }

  let parsedHost = "unknown";
  let parsedDb = "unknown";
  try {
    const parsed = new URL(databaseUrl);
    parsedHost = parsed.hostname;
    parsedDb = parsed.pathname.replace(/^\//, "");
  } catch {
    console.error("DATABASE_URL is not a valid PostgreSQL URI.");
    process.exitCode = 1;
    return;
  }

  const sql = neon(databaseUrl);

  const meta = await sql`
    SELECT
      current_database() AS db_name,
      current_user AS db_user,
      version() AS pg_version
  `;
  const row = meta[0];
  console.log("Connected to Neon PostgreSQL cleanly:");
  console.log(`- Endpoint host: ${parsedHost}`);
  console.log(`- Requested DB : ${parsedDb}`);
  console.log(`- Current DB   : ${row?.db_name}`);
  console.log(`- Role         : ${row?.db_user}`);
  console.log(
    `- PostgreSQL   : ${String(row?.pg_version ?? "").split(",")[0]}`
  );

  for (const migrationFile of [
    "db/migrations/001_create_enquiries.sql",
    "db/migrations/002_add_atomic_dedup_bucket.sql",
    "db/migrations/003_create_commerce_enquiries.sql",
  ]) {
    const fullPath = resolve(process.cwd(), migrationFile);
    const statements = splitSqlStatements(readFileSync(fullPath, "utf8"));
    for (const stmt of statements) {
      await sql.query(stmt, []);
    }
    console.log(`Applied ${migrationFile} (${statements.length} statements).`);
  }

  for (const tableName of ["enquiries", "commerce_enquiries"]) {
    const columns = await sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = ${tableName}
      ORDER BY ordinal_position
    `;
    const indexes = await sql`
      SELECT indexname
      FROM pg_indexes
      WHERE schemaname = 'public' AND tablename = ${tableName}
      ORDER BY indexname
    `;

    console.log(`Verified ${tableName} columns (${columns.length}):`);
    for (const col of columns) {
      console.log(`  - ${col.column_name} (${col.data_type})`);
    }
    console.log(`Verified ${tableName} indexes (${indexes.length}):`);
    for (const idx of indexes) {
      console.log(`  - ${idx.indexname}`);
    }
  }
}

main().catch((err) => {
  console.error("Development migration failed:", err?.message || "Unknown error");
  process.exitCode = 1;
});
