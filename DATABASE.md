# 🗄️ Protions — Diseño de Base de Datos

> Documento de arquitectura para la migración de datos mock a un backend real.
> Stack recomendado: **PostgreSQL** (datos relacionales) + **Redis** (sesiones/cache) + **Supabase** (BaaS con Auth, Storage y Realtime).

---

## 📐 Principios de diseño

- **Multi-usuario desde el día uno** — toda entidad pertenece a un `user_id`
- **Soft delete** — nunca borrar físicamente, usar `deleted_at`
- **Timestamps automáticos** — `created_at` y `updated_at` gestionados por la DB
- **UUIDs** — como primary keys (evita colisiones, permite generación offline)
- **Row Level Security (RLS)** en Supabase — cada usuario solo ve sus datos

---

## 🧩 Entidades y tablas

### 1. `users`
Gestionado por **Supabase Auth** (no se crea manualmente).

```sql
-- Extendemos el perfil de auth.users con datos de la app
CREATE TABLE profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  avatar_url  TEXT,
  plan        TEXT NOT NULL DEFAULT 'free',   -- 'free' | 'pro' | 'team'
  preferences JSONB DEFAULT '{}',             -- dark_mode, theme, etc.
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**`preferences` JSONB (ejemplo):**
```json
{
  "dark_mode": true,
  "accent_color": "#427EC7",
  "sidebar_collapsed": false,
  "default_view": "kanban"
}
```

---

### 2. `projects`

```sql
CREATE TABLE projects (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  emoji       TEXT NOT NULL DEFAULT '📁',
  description TEXT,
  color       TEXT,                            -- color de acento del proyecto
  is_archived BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order  INTEGER NOT NULL DEFAULT 0,      -- para reordenar en sidebar
  deleted_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_projects_user ON projects(user_id) WHERE deleted_at IS NULL;
```

---

### 3. `columns`
Las columnas del Kanban pertenecen a un proyecto.

```sql
CREATE TABLE columns (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  color       TEXT NOT NULL DEFAULT '#94a3b8',
  sort_order  INTEGER NOT NULL DEFAULT 0,      -- orden visual de columnas
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_columns_project ON columns(project_id);
```

**Columnas por defecto al crear proyecto:**
| sort_order | title | color |
|---|---|---|
| 0 | Backlog | `#94a3b8` |
| 1 | Por hacer | `#818cf8` |
| 2 | En progreso | `#c084fc` |
| 3 | Hecho | `#7ba8de` |

---

### 4. `tasks`

```sql
CREATE TABLE tasks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  column_id   UUID NOT NULL REFERENCES columns(id) ON DELETE SET NULL,
  user_id     UUID NOT NULL REFERENCES profiles(id),   -- creador
  assignee_id UUID REFERENCES profiles(id),            -- asignado (puede ser null)
  title       TEXT NOT NULL,
  description TEXT DEFAULT '',
  priority    TEXT NOT NULL DEFAULT 'medium'
                CHECK (priority IN ('urgent','high','medium','low')),
  due_date    DATE,
  sort_order  INTEGER NOT NULL DEFAULT 0,              -- posición dentro de columna
  completed_at TIMESTAMPTZ,                            -- cuando se movió a "done"
  deleted_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tasks_project   ON tasks(project_id)  WHERE deleted_at IS NULL;
CREATE INDEX idx_tasks_column    ON tasks(column_id)   WHERE deleted_at IS NULL;
CREATE INDEX idx_tasks_assignee  ON tasks(assignee_id) WHERE deleted_at IS NULL;
CREATE INDEX idx_tasks_due_date  ON tasks(due_date)    WHERE deleted_at IS NULL;
CREATE INDEX idx_tasks_priority  ON tasks(priority)    WHERE deleted_at IS NULL;
```

> **Nota:** `assignee` actualmente es solo un nombre string. Al migrar, se convierte en `assignee_id` (FK a profiles). Se puede guardar además un `assignee_name` para backward compat.

---

### 5. `task_tags` *(extensión futura)*

```sql
CREATE TABLE task_tags (
  task_id    UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  tag        TEXT NOT NULL,
  PRIMARY KEY (task_id, tag)
);
```

---

### 6. `calendar_events`

```sql
CREATE TABLE calendar_events (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT DEFAULT '',
  event_date  DATE NOT NULL,
  event_time  TIME,                            -- opcional
  category    TEXT NOT NULL DEFAULT 'otro'
                CHECK (category IN ('examen','entrega','reunion','estudio','personal','otro')),
  color       TEXT NOT NULL DEFAULT '#6b7280',
  is_all_day  BOOLEAN NOT NULL DEFAULT FALSE,
  recurrence  JSONB,                           -- para eventos recurrentes (futuro)
  deleted_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_events_user_date ON calendar_events(user_id, event_date)
  WHERE deleted_at IS NULL;
CREATE INDEX idx_events_category  ON calendar_events(user_id, category)
  WHERE deleted_at IS NULL;
```

---

### 7. `schedule_blocks`
Horario semanal recurrente (clases, materias).

```sql
CREATE TABLE schedule_blocks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  subject     TEXT NOT NULL,
  professor   TEXT DEFAULT '',
  classroom   TEXT DEFAULT '',
  day         TEXT NOT NULL
                CHECK (day IN ('lunes','martes','miercoles','jueves','viernes','sabado')),
  start_time  TIME NOT NULL,
  end_time    TIME NOT NULL,
  color       TEXT NOT NULL DEFAULT '#427EC7',
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,   -- para pausar sin borrar
  semester    TEXT,                            -- ej: "2026-1" (futuro: multi-semestre)
  deleted_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT schedule_time_valid CHECK (end_time > start_time)
);

CREATE INDEX idx_schedule_user_day ON schedule_blocks(user_id, day)
  WHERE deleted_at IS NULL;
```

---

### 8. `notes`

```sql
CREATE TABLE notes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  content     TEXT DEFAULT '',
  category    TEXT NOT NULL DEFAULT 'personal'
                CHECK (category IN ('clase','personal','idea','resumen','tarea','otro')),
  subject     TEXT,                            -- materia relacionada (opcional)
  color       TEXT NOT NULL DEFAULT '#ffffff',
  pinned      BOOLEAN NOT NULL DEFAULT FALSE,
  pinned_at   TIMESTAMPTZ,                     -- para ordenar fijadas por fecha de pin
  deleted_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notes_user     ON notes(user_id)             WHERE deleted_at IS NULL;
CREATE INDEX idx_notes_category ON notes(user_id, category)   WHERE deleted_at IS NULL;
CREATE INDEX idx_notes_pinned   ON notes(user_id, pinned)     WHERE deleted_at IS NULL;
-- Full-text search
CREATE INDEX idx_notes_fts ON notes
  USING GIN (to_tsvector('spanish', title || ' ' || COALESCE(content,'') || ' ' || COALESCE(subject,'')));
```

---

### 9. `note_tags`
Tags de apuntes (relación N:M normalizada).

```sql
CREATE TABLE note_tags (
  note_id    UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  tag        TEXT NOT NULL,
  PRIMARY KEY (note_id, tag)
);

CREATE INDEX idx_note_tags_tag ON note_tags(tag);  -- buscar por tag
```

---

### 10. `study_sessions`
Historial de sesiones Pomodoro del Modo Estudio.

```sql
CREATE TABLE study_sessions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  phase        TEXT NOT NULL CHECK (phase IN ('work','break')),
  duration_min INTEGER NOT NULL,               -- duración configurada (minutos)
  elapsed_sec  INTEGER NOT NULL DEFAULT 0,     -- segundos reales completados
  completed    BOOLEAN NOT NULL DEFAULT FALSE, -- si llegó al 100%
  started_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at     TIMESTAMPTZ,
  note_id      UUID REFERENCES notes(id),      -- apunte relacionado (opcional, futuro)
  project_id   UUID REFERENCES projects(id)    -- proyecto relacionado (opcional, futuro)
);

CREATE INDEX idx_study_user_date ON study_sessions(user_id, started_at DESC);
```

---

## 🔗 Diagrama de relaciones (ERD simplificado)

```
profiles
  │
  ├──< projects
  │      │
  │      ├──< columns
  │      │      │
  │      └──< tasks >──┤ (column_id → columns)
  │             │
  │             └──< task_tags
  │
  ├──< calendar_events
  │
  ├──< schedule_blocks
  │
  ├──< notes
  │      │
  │      └──< note_tags
  │
  └──< study_sessions
```

---

## 🔍 Consultas principales

### Kanban board
```sql
-- Todas las tareas del proyecto activo, agrupadas por columna
SELECT t.*, c.title AS column_title, c.color AS column_color
FROM tasks t
JOIN columns c ON t.column_id = c.id
WHERE t.project_id = $1
  AND t.deleted_at IS NULL
ORDER BY c.sort_order, t.sort_order;
```

### Tabla con filtros
```sql
SELECT t.*, c.title AS status
FROM tasks t
JOIN columns c ON t.column_id = c.id
WHERE t.project_id = $1
  AND t.deleted_at IS NULL
  AND ($2 = 'all' OR t.priority = $2)          -- filtro prioridad
  AND ($3 = 'all' OR t.column_id = $3::UUID)   -- filtro columna
ORDER BY
  CASE WHEN $4 = 'priority' THEN
    CASE t.priority WHEN 'urgent' THEN 0 WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END
  END,
  CASE WHEN $4 = 'due_date' THEN t.due_date END,
  CASE WHEN $4 = 'title'    THEN t.title    END;
```

### Dashboard stats
```sql
SELECT
  c.id              AS column_id,
  c.title           AS column_title,
  COUNT(t.id)       AS task_count
FROM columns c
LEFT JOIN tasks t ON t.column_id = c.id AND t.deleted_at IS NULL
WHERE c.project_id = $1
GROUP BY c.id, c.title, c.sort_order
ORDER BY c.sort_order;
```

### Apuntes con búsqueda full-text
```sql
SELECT n.*, ARRAY_AGG(nt.tag) AS tags
FROM notes n
LEFT JOIN note_tags nt ON nt.note_id = n.id
WHERE n.user_id = $1
  AND n.deleted_at IS NULL
  AND ($2 = 'all' OR n.category = $2)
  AND ($3 = '' OR to_tsvector('spanish', n.title || ' ' || n.content)
                    @@ plainto_tsquery('spanish', $3))
GROUP BY n.id
ORDER BY n.pinned DESC, n.updated_at DESC;
```

### Calendario mensual
```sql
SELECT *
FROM calendar_events
WHERE user_id = $1
  AND deleted_at IS NULL
  AND DATE_TRUNC('month', event_date) = DATE_TRUNC('month', $2::DATE)
ORDER BY event_date, event_time NULLS LAST;
```

### Horario semanal
```sql
SELECT *
FROM schedule_blocks
WHERE user_id = $1
  AND deleted_at IS NULL
  AND is_active = TRUE
ORDER BY
  CASE day
    WHEN 'lunes'     THEN 0
    WHEN 'martes'    THEN 1
    WHEN 'miercoles' THEN 2
    WHEN 'jueves'    THEN 3
    WHEN 'viernes'   THEN 4
    WHEN 'sabado'    THEN 5
  END,
  start_time;
```

### Estadísticas de estudio (últimos 30 días)
```sql
SELECT
  DATE(started_at)           AS day,
  COUNT(*) FILTER (WHERE phase = 'work' AND completed) AS sessions_done,
  SUM(elapsed_sec) / 60      AS total_minutes
FROM study_sessions
WHERE user_id = $1
  AND started_at >= NOW() - INTERVAL '30 days'
GROUP BY DATE(started_at)
ORDER BY day;
```

---

## ⚡ Estrategia de cache con Redis

| Clave | Contenido | TTL |
|---|---|---|
| `user:{id}:preferences` | JSONB de preferencias | 1 hora |
| `user:{id}:projects` | Lista de proyectos | 5 min |
| `user:{id}:schedule` | Bloques del horario | 1 hora |
| `session:{token}` | Datos de sesión activa | 24 horas |
| `study:{id}:timer` | Estado del timer Pomodoro | 5 min |

---

## 🔒 Row Level Security (Supabase RLS)

```sql
-- Ejemplo para notes (replicar en todas las tablas)
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can CRUD their own notes"
  ON notes
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());
```

---

## 🗺️ Roadmap de entidades futuras

| Entidad | Descripción | Prioridad |
|---|---|---|
| `teams` | Workspaces compartidos entre usuarios | 🔴 Alta |
| `project_members` | Invitar colaboradores a proyectos | 🔴 Alta |
| `task_comments` | Comentarios en tareas | 🟡 Media |
| `task_attachments` | Archivos adjuntos en tareas | 🟡 Media |
| `note_folders` | Carpetas para organizar apuntes | 🟡 Media |
| `habits` | Hábitos diarios con streak tracking | 🟢 Baja |
| `flashcards` | Tarjetas de estudio ligadas a apuntes | 🟢 Baja |
| `grade_tracker` | Registro de calificaciones por materia | 🟢 Baja |
| `notifications` | Centro de notificaciones in-app | 🟢 Baja |
| `activity_log` | Historial de acciones del usuario | 🟢 Baja |

---

## 🛠️ Stack de implementación recomendado

```
Backend:
├── Supabase (PostgreSQL + Auth + Storage + Realtime)
├── Redis (Upstash) — cache y timer state
└── Next.js API Routes o Supabase Edge Functions

ORM / Query Builder:
└── Drizzle ORM (type-safe, compatible con Supabase)

Storage (archivos adjuntos, exports):
└── Supabase Storage (S3-compatible)

Realtime (Kanban colaborativo):
└── Supabase Realtime (WebSocket sobre PostgreSQL)

Autenticación:
└── Supabase Auth (email/password, Google OAuth, Magic Link)
```

---

## 📝 Notas de migración desde sample-data

| Campo actual | Campo en DB | Cambio |
|---|---|---|
| `assignee: string` (nombre) | `assignee_id: UUID` + `assignee_name: string` | FK a `profiles` |
| `columnId: string` ("todo", "done") | `column_id: UUID` | UUID real |
| `tags: string[]` en Note | Tabla `note_tags` separada | Normalización |
| Tema en ThemeProvider | `profiles.preferences.accent_color` | Persistido en DB |
| Dark mode en DarkModeProvider | `profiles.preferences.dark_mode` | Persistido en DB |
| `sampleSchedule` array | Tabla `schedule_blocks` | Con `semester` field |
| Study sessions (solo estado local) | Tabla `study_sessions` | Historial persistido |
