// scripts/alter-users.mjs
// Agrega las columnas de roles, plan y Stripe a la tabla users existente.
// Usa ADD COLUMN IF NOT EXISTS — idempotente, se puede correr varias veces sin error.
// Uso: node scripts/alter-users.mjs

import { Pool } from "@neondatabase/serverless";
import { config } from "dotenv";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: join(__dirname, "../.env.local") });

const DATABASE_URL = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("❌ DATABASE_URL no está definida en .env.local");
  process.exit(1);
}

const pool = new Pool({ connectionString: DATABASE_URL });
const client = await pool.connect();

console.log("🔄 Aplicando ALTER TABLE users...");

try {
  await client.query(`
    ALTER TABLE users
      ADD COLUMN IF NOT EXISTS role                    TEXT NOT NULL DEFAULT 'user',
      ADD COLUMN IF NOT EXISTS plan                    TEXT NOT NULL DEFAULT 'free',
      ADD COLUMN IF NOT EXISTS stripe_customer_id      TEXT,
      ADD COLUMN IF NOT EXISTS stripe_subscription_id  TEXT,
      ADD COLUMN IF NOT EXISTS subscription_status     TEXT DEFAULT 'active',
      ADD COLUMN IF NOT EXISTS subscription_period_end TIMESTAMPTZ;
  `);

  // Agregar constraints CHECK solo si no existen aún
  await client.query(`
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'users_role_check' AND conrelid = 'users'::regclass
      ) THEN
        ALTER TABLE users
          ADD CONSTRAINT users_role_check CHECK (role IN ('user', 'admin'));
      END IF;

      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'users_plan_check' AND conrelid = 'users'::regclass
      ) THEN
        ALTER TABLE users
          ADD CONSTRAINT users_plan_check CHECK (plan IN ('free', 'pro', 'team'));
      END IF;
    END
    $$;
  `);

  console.log("✅ Columnas agregadas correctamente:");
  console.log("   • role (default: 'user')");
  console.log("   • plan (default: 'free')");
  console.log("   • stripe_customer_id");
  console.log("   • stripe_subscription_id");
  console.log("   • subscription_status");
  console.log("   • subscription_period_end");
  console.log("");
  console.log("💡 Para dar rol admin a tu usuario, corre en Neon SQL Editor:");
  console.log("   UPDATE users SET role = 'admin' WHERE email = 'tu@email.com';");
} catch (err) {
  console.error("❌ Error:", err.message);
  process.exit(1);
} finally {
  client.release();
  await pool.end();
}
