import { neon } from '@neondatabase/serverless';

const sql = neon("postgresql://neondb_owner:npg_pTYOqHJU1m0a@ep-twilight-fog-ainezc87-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require");

async function main() {
  console.log("=== PROJECTS ===");
  const projects = await sql`SELECT id, user_id, name, emoji FROM projects ORDER BY created_at`;
  console.table(projects);

  console.log("\n=== COLUMNS ===");
  const columns = await sql`SELECT id, project_id, title, color, position FROM columns ORDER BY project_id, position`;
  console.table(columns);

  console.log("\n=== TASKS ===");
  const tasks = await sql`SELECT id, project_id, column_id, title, priority FROM tasks ORDER BY project_id, column_id`;
  console.table(tasks);

  // Cross-check: for each task, verify its column_id belongs to its project
  console.log("\n=== ORPHAN CHECK: tasks whose column_id is NOT in their project's columns ===");
  const orphans = await sql`
    SELECT t.id AS task_id, t.title, t.project_id, t.column_id,
           p.name AS project_name
    FROM tasks t
    JOIN projects p ON p.id = t.project_id
    WHERE t.column_id NOT IN (
      SELECT c.id FROM columns c WHERE c.project_id = t.project_id
    )
  `;
  if (orphans.length === 0) {
    console.log("No orphan tasks found — all column_ids are valid.");
  } else {
    console.log("FOUND ORPHAN TASKS:");
    console.table(orphans);
  }
}

main().catch(console.error);
