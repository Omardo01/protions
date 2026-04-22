/**
 * Capa de consultas a la base de datos.
 *
 * ── Uso actual ──────────────────────────────────────────────────────────────
 * USE_MOCK = true  →  devuelve los datos de ejemplo de sample-data.ts
 *
 * ── Para activar la BD real ─────────────────────────────────────────────────
 * 1. Asegúrate de que las tablas tengan datos (ejecuta seed o inserta manualmente)
 * 2. Cambia USE_MOCK = false
 * 3. Las funciones ya tienen la query lista — no hay más cambios necesarios
 *
 * Estas funciones se llaman desde Server Components / Route Handlers.
 * Nunca las importes en archivos con "use client".
 */

import { neon } from "@neondatabase/serverless";
import {
  sampleProjects,
  sampleEvents,
  sampleSchedule,
  sampleNotes,
  type Project,
  type CalendarEvent,
  type ScheduleBlock,
  type Note,
} from "@/lib/sample-data";

// ─── Control flag ────────────────────────────────────────────────────────────
// Cambiar a false cuando las tablas tengan datos reales del usuario.
const USE_MOCK = false;

function db() {
  return neon(process.env.DATABASE_URL!);
}

// ── SINCRONIZACIÓN DE USUARIO ────────────────────────────────────────────────
/**
 * Sincroniza el usuario autenticado (Neon Auth) con nuestra tabla `users`.
 * Neon Auth guarda los usuarios en `neon_auth.users_sync`; nosotros los
 * replicamos aquí para poder usar FKs normales.
 *
 * Se llama en cada carga de /app — es idempotente (ON CONFLICT DO NOTHING).
 */
export async function syncUser(userId: string): Promise<void> {
  if (!userId || USE_MOCK) return;

  const sql = db();

  // Leer datos reales desde neon_auth.user (nombre, email, imagen, rol)
  let name = "Usuario";
  let email = `${userId}@neon.local`;
  let avatarUrl: string | null = null;
  let role = "user";

  try {
    const [authRow] = await sql`
      SELECT name, email, image, role
      FROM neon_auth.users_sync
      WHERE id = ${userId}
      LIMIT 1
    `;
    if (authRow) {
      name      = (authRow.name  as string)  || name;
      email     = (authRow.email as string)  || email;
      avatarUrl = (authRow.image as string | null) ?? null;
      role      = (authRow.role  as string)  || role;
    }
  } catch {
    // neon_auth.users_sync no disponible — intentar con neon_auth.user
    try {
      const [authRow] = await sql`
        SELECT name, email, image, role
        FROM neon_auth.user
        WHERE id = ${userId}
        LIMIT 1
      `;
      if (authRow) {
        name      = (authRow.name  as string)  || name;
        email     = (authRow.email as string)  || email;
        avatarUrl = (authRow.image as string | null) ?? null;
        role      = (authRow.role  as string)  || role;
      }
    } catch {
      // Sin acceso a neon_auth — usamos placeholders
    }
  }

  // Upsert en public.users sincronizando nombre, email, avatar y rol
  try {
    await sql`
      INSERT INTO users (id, name, email, avatar_url, role)
      VALUES (${userId}, ${name}, ${email}, ${avatarUrl}, ${role})
      ON CONFLICT (id) DO UPDATE SET
        name       = EXCLUDED.name,
        email      = EXCLUDED.email,
        avatar_url = EXCLUDED.avatar_url,
        role       = EXCLUDED.role
    `;
  } catch (err) {
    console.error("[syncUser] No se pudo insertar el usuario:", err);
  }
}

// ── USUARIO ──────────────────────────────────────────────────────────────────

export async function getUserName(userId: string): Promise<string> {
  if (!userId || USE_MOCK) return "Usuario";

  const sql = db();
  try {
    const [row] = await sql`SELECT name FROM users WHERE id = ${userId} LIMIT 1`;
    return (row?.name as string) || "Usuario";
  } catch {
    return "Usuario";
  }
}

export async function getUserRole(userId: string): Promise<string> {
  if (!userId || USE_MOCK) return "user";

  const sql = db();
  try {
    const [row] = await sql`SELECT role FROM users WHERE id = ${userId} LIMIT 1`;
    return (row?.role as string) || "user";
  } catch {
    return "user";
  }
}

export async function getDefaultProjectId(userId: string): Promise<string | null> {
  if (!userId || USE_MOCK) return null;

  const sql = db();
  try {
    const [row] = await sql`SELECT default_project_id FROM users WHERE id = ${userId} LIMIT 1`;
    return (row?.default_project_id as string) || null;
  } catch {
    return null;
  }
}

// ── PROYECTOS + COLUMNAS + TAREAS ────────────────────────────────────────────

export async function getProjects(userId: string): Promise<Project[]> {
  if (USE_MOCK) return sampleProjects;

  const sql = db();
  const rows = await sql`
    SELECT
      p.id,
      p.name,
      p.emoji,
      COALESCE(
        (
          SELECT json_agg(
            jsonb_build_object('id', c.id, 'title', c.title, 'color', c.color)
            ORDER BY c.position
          )
          FROM columns c
          WHERE c.project_id = p.id
        ),
        '[]'
      ) AS columns,
      COALESCE(
        (
          SELECT json_agg(
            jsonb_build_object(
              'id',          t.id,
              'title',       t.title,
              'description', t.description,
              'priority',    t.priority,
              'assignee',    t.assignee,
              'dueDate',     to_char(t.due_date, 'YYYY-MM-DD'),
              'columnId',    t.column_id
            )
            ORDER BY t.position NULLS LAST, t.created_at
          )
          FROM tasks t
          WHERE t.project_id = p.id
        ),
        '[]'
      ) AS tasks
    FROM projects p
    WHERE p.user_id = ${userId}
    ORDER BY p.created_at
  `;

  return rows as unknown as Project[];
}

// ── EVENTOS DE CALENDARIO ────────────────────────────────────────────────────

export async function getEvents(userId: string): Promise<CalendarEvent[]> {
  if (USE_MOCK) return sampleEvents;

  const sql = db();
  const rows = await sql`
    SELECT
      id,
      title,
      description,
      to_char(date, 'YYYY-MM-DD') AS date,
      time,
      category,
      color
    FROM calendar_events
    WHERE user_id = ${userId}
    ORDER BY date, time NULLS LAST
  `;

  return rows as unknown as CalendarEvent[];
}

// ── HORARIO SEMANAL ──────────────────────────────────────────────────────────

export async function getSchedule(userId: string): Promise<ScheduleBlock[]> {
  if (USE_MOCK) return sampleSchedule;

  const sql = db();
  const rows = await sql`
    SELECT
      id,
      subject,
      professor,
      classroom,
      day,
      start_time AS "startTime",
      end_time   AS "endTime",
      color
    FROM schedule_blocks
    WHERE user_id = ${userId}
    ORDER BY
      CASE day
        WHEN 'lunes'     THEN 1
        WHEN 'martes'    THEN 2
        WHEN 'miercoles' THEN 3
        WHEN 'jueves'    THEN 4
        WHEN 'viernes'   THEN 5
        WHEN 'sabado'    THEN 6
      END,
      start_time
  `;

  return rows as unknown as ScheduleBlock[];
}

// ── APUNTES ──────────────────────────────────────────────────────────────────

export async function getNotes(userId: string): Promise<Note[]> {
  if (USE_MOCK) return sampleNotes;

  const sql = db();
  const rows = await sql`
    SELECT
      id,
      title,
      content,
      category,
      subject,
      tags,
      color,
      pinned,
      images,
      links,
      to_char(created_at, 'YYYY-MM-DD') AS "createdAt",
      to_char(updated_at, 'YYYY-MM-DD') AS "updatedAt"
    FROM notes
    WHERE user_id = ${userId}
    ORDER BY pinned DESC, updated_at DESC
  `;

  return rows as unknown as Note[];
}
