-- ============================================================
-- PROTIONS — Schema principal
-- ============================================================

-- Usuarios
-- (Neon Auth sincroniza automáticamente los usuarios aquí)
CREATE TABLE IF NOT EXISTS users (
  id                      TEXT PRIMARY KEY,
  name                    TEXT NOT NULL,
  email                   TEXT UNIQUE NOT NULL,
  avatar_url              TEXT,
  role                    TEXT NOT NULL DEFAULT 'user'
                          CHECK (role IN ('user', 'admin')),
  default_project_id      TEXT REFERENCES projects(id) ON DELETE SET NULL,
  plan                    TEXT NOT NULL DEFAULT 'free'
                          CHECK (plan IN ('free', 'pro', 'team')),
  stripe_customer_id      TEXT,
  stripe_subscription_id  TEXT,
  subscription_status     TEXT DEFAULT 'active',
  subscription_period_end TIMESTAMPTZ,
  created_at              TIMESTAMPTZ DEFAULT NOW()
);

-- Proyectos
CREATE TABLE IF NOT EXISTS projects (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  emoji       TEXT NOT NULL DEFAULT '📁',
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Columnas Kanban (pertenecen a un proyecto)
CREATE TABLE IF NOT EXISTS columns (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  project_id  TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  color       TEXT NOT NULL DEFAULT '#94a3b8',
  position    INTEGER NOT NULL DEFAULT 0
);

-- Tareas
CREATE TABLE IF NOT EXISTS tasks (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  project_id  TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  column_id   TEXT NOT NULL REFERENCES columns(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  priority    TEXT NOT NULL DEFAULT 'medium'
              CHECK (priority IN ('urgent', 'high', 'medium', 'low')),
  assignee    TEXT NOT NULL DEFAULT '',
  due_date    DATE,
  position    INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Eventos de calendario
CREATE TABLE IF NOT EXISTS calendar_events (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  date        DATE NOT NULL,
  time        TEXT,
  category    TEXT NOT NULL DEFAULT 'otro'
              CHECK (category IN ('examen','entrega','reunion','estudio','personal','otro')),
  color       TEXT NOT NULL DEFAULT '#6b7280',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Bloques de horario semanal
CREATE TABLE IF NOT EXISTS schedule_blocks (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject     TEXT NOT NULL,
  professor   TEXT NOT NULL DEFAULT '',
  classroom   TEXT NOT NULL DEFAULT '',
  day         TEXT NOT NULL
              CHECK (day IN ('lunes','martes','miercoles','jueves','viernes','sabado')),
  start_time  TEXT NOT NULL,
  end_time    TEXT NOT NULL,
  color       TEXT NOT NULL DEFAULT '#427EC7'
);

-- Apuntes / Notas
CREATE TABLE IF NOT EXISTS notes (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  content     TEXT NOT NULL DEFAULT '',
  category    TEXT NOT NULL DEFAULT 'otro'
              CHECK (category IN ('clase','personal','idea','resumen','tarea','otro')),
  subject     TEXT,
  tags        TEXT[]  NOT NULL DEFAULT '{}',
  color       TEXT    NOT NULL DEFAULT '#ffffff',
  pinned      BOOLEAN NOT NULL DEFAULT FALSE,
  images      JSONB   NOT NULL DEFAULT '[]',
  links       JSONB   NOT NULL DEFAULT '[]',
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ── Índices para consultas frecuentes ──────────────────────
CREATE INDEX IF NOT EXISTS idx_projects_user     ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_columns_project   ON columns(project_id);
CREATE INDEX IF NOT EXISTS idx_tasks_project     ON tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_tasks_column      ON tasks(column_id);
CREATE INDEX IF NOT EXISTS idx_events_user       ON calendar_events(user_id);
CREATE INDEX IF NOT EXISTS idx_events_date       ON calendar_events(date);
CREATE INDEX IF NOT EXISTS idx_schedule_user     ON schedule_blocks(user_id);
CREATE INDEX IF NOT EXISTS idx_notes_user        ON notes(user_id);
CREATE INDEX IF NOT EXISTS idx_notes_pinned      ON notes(user_id, pinned);
