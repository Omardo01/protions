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

  // Paso 1: si el usuario ya existe en nuestra tabla, no hacemos nada
  try {
    const [existing] = await sql`
      SELECT id FROM users WHERE id = ${userId} LIMIT 1
    `;
    if (existing) return;
  } catch {
    // Si falla la lectura, intentamos el upsert de todas formas
  }

  // Paso 2: intentar obtener nombre/email desde neon_auth.users_sync
  let name = "Usuario";
  let email = `${userId}@neon.local`;
  let avatarUrl: string | null = null;

  try {
    const [neonUser] = await sql`
      SELECT id, name, email, raw_json
      FROM neon_auth.users_sync
      WHERE id = ${userId}
      LIMIT 1
    `;

    if (neonUser) {
      name      = (neonUser.name as string)  || name;
      email     = (neonUser.email as string) || email;
      // raw_json contiene { picture, image, ... } según el proveedor OAuth
      const raw = (neonUser.raw_json as Record<string, unknown>) ?? {};
      avatarUrl = (raw.picture ?? raw.image ?? null) as string | null;
    }
  } catch (err) {
    console.error("[syncUser] No se pudo leer neon_auth.users_sync:", err);
    // Continuamos con los valores placeholder — es mejor tener el usuario
    // en la tabla con datos vacíos que fallar el FK por completo.
  }

  // Paso 3: insertar en nuestra tabla (ON CONFLICT DO NOTHING para ser seguro)
  try {
    await sql`
      INSERT INTO users (id, name, email, avatar_url)
      VALUES (${userId}, ${name}, ${email}, ${avatarUrl})
      ON CONFLICT (id) DO UPDATE SET
        name       = EXCLUDED.name,
        email      = EXCLUDED.email,
        avatar_url = EXCLUDED.avatar_url
    `;
  } catch (err) {
    console.error("[syncUser] No se pudo insertar el usuario:", err);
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
        json_agg(
          DISTINCT jsonb_build_object('id', c.id, 'title', c.title, 'color', c.color)
          ORDER BY (jsonb_build_object('id', c.id, 'title', c.title, 'color', c.color))
        ) FILTER (WHERE c.id IS NOT NULL),
        '[]'
      ) AS columns,
      COALESCE(
        json_agg(
          DISTINCT jsonb_build_object(
            'id',          t.id,
            'title',       t.title,
            'description', t.description,
            'priority',    t.priority,
            'assignee',    t.assignee,
            'dueDate',     to_char(t.due_date, 'YYYY-MM-DD'),
            'columnId',    t.column_id
          )
        ) FILTER (WHERE t.id IS NOT NULL),
        '[]'
      ) AS tasks
    FROM projects p
    LEFT JOIN columns c ON c.project_id = p.id
    LEFT JOIN tasks   t ON t.project_id = p.id
    WHERE p.user_id = ${userId}
    GROUP BY p.id, p.name, p.emoji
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
