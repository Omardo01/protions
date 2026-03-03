// scripts/migrate.mjs
// Uso: npm run db:migrate
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { Pool } from "@neondatabase/serverless";
import { config } from "dotenv";

const __dirname = dirname(fileURLToPath(import.meta.url));

config({ path: join(__dirname, "../.env.local") });

const DATABASE_URL = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("❌ DATABASE_URL no está definida en .env.local");
  process.exit(1);
}

const pool = new Pool({ connectionString: DATABASE_URL });
const schema = readFileSync(join(__dirname, "../src/lib/schema.sql"), "utf-8");

console.log("🔄 Aplicando schema en Neon...");

const client = await pool.connect();
try {
  await client.query(schema);
  console.log("✅ Schema aplicado correctamente.");
  console.log("📋 Tablas creadas: users, projects, columns, tasks, calendar_events, schedule_blocks, notes");
} catch (err) {
  console.error("❌ Error al aplicar schema:", err.message);
  process.exit(1);
} finally {
  client.release();
  await pool.end();
}
