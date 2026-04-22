import { neon } from '@neondatabase/serverless';

const sql = neon("postgresql://neondb_owner:npg_pTYOqHJU1m0a@ep-twilight-fog-ainezc87-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require");

async function main() {
  // Add default_project_id column to users table
  await sql`
    ALTER TABLE users
    ADD COLUMN IF NOT EXISTS default_project_id TEXT
    REFERENCES projects(id) ON DELETE SET NULL
  `;
  console.log("✅ Added default_project_id column to users table");

  // Verify
  const cols = await sql`
    SELECT column_name, data_type, is_nullable
    FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'default_project_id'
  `;
  console.table(cols);
}

main().catch(console.error);
