"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { neon } from "@neondatabase/serverless";
import type { Project, Task } from "@/lib/sample-data";
import { syncUser } from "@/lib/db/queries";

function db() {
  return neon(process.env.DATABASE_URL!);
}
async function getUserId(): Promise<string> {
  return (await headers()).get("x-user-id") ?? "";
}

// ── PROYECTOS ─────────────────────────────────────────────────────────────────

export async function createProject(data: {
  name: string;
  emoji: string;
}): Promise<Project> {
  const userId = await getUserId();
  // Garantiza que el usuario exista en nuestra tabla antes del INSERT
  // (necesario la primera vez que el usuario crea algo tras hacer login)
  await syncUser(userId);

  const sql = db();

  const [project] = await sql`
    INSERT INTO projects (user_id, name, emoji)
    VALUES (${userId}, ${data.name}, ${data.emoji})
    RETURNING id, name, emoji
  `;

  // Columnas Kanban por defecto
  const defaultColumns = [
    { title: "Backlog",      color: "#94a3b8", position: 0 },
    { title: "Por hacer",    color: "#818cf8", position: 1 },
    { title: "En progreso",  color: "#c084fc", position: 2 },
    { title: "Hecho",        color: "#7ba8de", position: 3 },
  ];

  const columns = await Promise.all(
    defaultColumns.map((col) =>
      sql`
        INSERT INTO columns (project_id, title, color, position)
        VALUES (${project.id}, ${col.title}, ${col.color}, ${col.position})
        RETURNING id, title, color
      `.then((r) => r[0] as { id: string; title: string; color: string })
    )
  );

  revalidatePath("/app");
  return {
    id: project.id as string,
    name: project.name as string,
    emoji: project.emoji as string,
    columns,
    tasks: [],
  };
}

export async function deleteProject(projectId: string): Promise<void> {
  const sql = db();
  await sql`DELETE FROM projects WHERE id = ${projectId}`;
  revalidatePath("/app");
}

export async function setDefaultProject(projectId: string | null): Promise<void> {
  const userId = await getUserId();
  if (!userId) return;
  const sql = db();
  await sql`
    UPDATE users
    SET default_project_id = ${projectId}
    WHERE id = ${userId}
  `;
  revalidatePath("/app");
}

// ── TAREAS ───────────────────────────────────────────────────────────────────

export async function createTask(
  projectId: string,
  data: Omit<Task, "id">
): Promise<Task> {
  const sql = db();
  const [task] = await sql`
    INSERT INTO tasks
      (project_id, column_id, title, description, priority, assignee, due_date)
    VALUES
      (${projectId}, ${data.columnId}, ${data.title}, ${data.description},
       ${data.priority}, ${data.assignee}, ${data.dueDate || null})
    RETURNING
      id, title, description, priority, assignee,
      to_char(due_date, 'YYYY-MM-DD') AS "dueDate",
      column_id AS "columnId"
  `;
  revalidatePath("/app");
  return task as unknown as Task;
}

export async function updateTaskColumn(
  taskId: string,
  columnId: string
): Promise<void> {
  const sql = db();
  await sql`
    UPDATE tasks
    SET column_id = ${columnId}, updated_at = NOW()
    WHERE id = ${taskId}
  `;
  revalidatePath("/app");
}

export async function updateTask(
  taskId: string,
  data: Partial<Omit<Task, "id" | "columnId">>
): Promise<void> {
  const sql = db();
  await sql`
    UPDATE tasks
    SET
      title       = COALESCE(${data.title       ?? null}, title),
      description = COALESCE(${data.description ?? null}, description),
      priority    = COALESCE(${data.priority    ?? null}, priority),
      assignee    = COALESCE(${data.assignee    ?? null}, assignee),
      due_date    = COALESCE(${data.dueDate     ?? null}::date, due_date),
      updated_at  = NOW()
    WHERE id = ${taskId}
  `;
  revalidatePath("/app");
}

export async function deleteTask(taskId: string): Promise<void> {
  const sql = db();
  await sql`DELETE FROM tasks WHERE id = ${taskId}`;
  revalidatePath("/app");
}

/**
 * Persiste el reorden/drag-and-drop completo de tareas de un proyecto.
 * Se llama con el array actualizado de tareas después de un drop.
 */
export async function syncTaskPositions(
  tasks: Array<{ id: string; columnId: string; position: number }>
): Promise<void> {
  const sql = db();
  await Promise.all(
    tasks.map((t) =>
      sql`
        UPDATE tasks
        SET column_id = ${t.columnId}, position = ${t.position}
        WHERE id = ${t.id}
      `
    )
  );
  revalidatePath("/app");
}
