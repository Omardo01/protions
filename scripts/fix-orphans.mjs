import { neon } from '@neondatabase/serverless';

const sql = neon("postgresql://neondb_owner:npg_pTYOqHJU1m0a@ep-twilight-fog-ainezc87-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require");

async function main() {
  // Project "MCP de UIs" = 70218a27-868c-4eb4-a490-281131ab48d3
  const mcpProjectId = '70218a27-868c-4eb4-a490-281131ab48d3';

  // Get correct columns for MCP de UIs project
  const mcpColumns = await sql`
    SELECT id, title, position FROM columns
    WHERE project_id = ${mcpProjectId}
    ORDER BY position
  `;
  console.log("MCP de UIs columns:");
  console.table(mcpColumns);

  // Backlog column (position 0) for MCP de UIs
  const backlogCol = mcpColumns.find(c => c.title === 'Backlog');
  // Por hacer column (position 1) for MCP de UIs
  const porHacerCol = mcpColumns.find(c => c.title === 'Por hacer');

  // Fix task "Por hacer" -> should go to Backlog of MCP project
  // (task 99e12445... currently points to 692ab0b8... which is Polo's Backlog)
  await sql`
    UPDATE tasks SET column_id = ${backlogCol.id}
    WHERE id = '99e12445-89a5-49b5-bec9-f3663279032c'
  `;
  console.log(`Fixed "Por hacer" task -> moved to MCP Backlog (${backlogCol.id})`);

  // Fix task "Crear MCP de ui triped" -> should go to Por hacer of MCP project
  // (task cb4d9137... currently points to 05028af9... which is Polo's Por hacer)
  await sql`
    UPDATE tasks SET column_id = ${porHacerCol.id}
    WHERE id = 'cb4d9137-8d76-41e9-b304-43d3a4dc4092'
  `;
  console.log(`Fixed "Crear MCP de ui triped" task -> moved to MCP Por hacer (${porHacerCol.id})`);

  // Verify
  console.log("\n=== VERIFICATION ===");
  const orphans = await sql`
    SELECT t.id, t.title, t.project_id, t.column_id, p.name AS project_name
    FROM tasks t
    JOIN projects p ON p.id = t.project_id
    WHERE t.column_id NOT IN (
      SELECT c.id FROM columns c WHERE c.project_id = t.project_id
    )
  `;
  if (orphans.length === 0) {
    console.log("✅ No orphan tasks found — all tasks now point to their project's columns!");
  } else {
    console.log("❌ Still have orphans:");
    console.table(orphans);
  }
}

main().catch(console.error);
