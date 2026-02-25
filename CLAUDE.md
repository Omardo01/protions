# Protions

Plataforma de gestión de proyectos, estudios y tareas. UI en español.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (via `@tailwindcss/postcss`) — sin component libraries (no Shadcn, MUI, etc.)
- **Framer Motion** para animaciones
- **@dnd-kit** para drag & drop en el Kanban
- **Lucide React** para iconos
- **clsx** + **tailwind-merge** para clases condicionales (`cn()` en `src/lib/utils.ts`)
- **html-to-image** + **jspdf** — exportar apuntes como PNG/PDF

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx                    # Root layout con ThemeProvider + DarkModeProvider
│   ├── page.tsx                      # Landing page (composición de componentes de landing/)
│   ├── globals.css                   # Tailwind v4 + CSS variables (light/dark) + clases custom
│   ├── app/page.tsx                  # Dashboard (renderiza AppShell)
│   ├── admin/page.tsx                # Panel de administración
│   ├── funcionalidades/page.tsx      # Página de funcionalidades (usa MarketingHeader + FeatureRow)
│   └── documentacion/page.tsx        # Documentación (usa MarketingHeader + DocRenderer)
├── components/
│   ├── app/                          # Componentes del dashboard
│   │   ├── app-shell.tsx             # Contenedor principal, maneja estado global y vistas
│   │   ├── sidebar.tsx               # Sidebar colapsable (importa sub-componentes de sidebar/)
│   │   ├── sidebar/
│   │   │   ├── settings-panel.tsx    # Panel de configuración (Claro/Oscuro/Sistema)
│   │   │   ├── sidebar-link.tsx      # Botón de nav reutilizable con icono y badge
│   │   │   └── collapsed-icon-btn.tsx # Botón icónico con tooltip para sidebar colapsado
│   │   ├── topbar.tsx                # Barra superior con búsqueda, dark-aware
│   │   ├── dashboard-view.tsx        # Vista analytics (85% scale) — estadísticas y resumen
│   │   ├── table-view.tsx            # Vista de tabla con sorting/filtros
│   │   ├── calendar-view.tsx         # Calendario semanal (importa sub-componentes de calendar/)
│   │   ├── calendar/
│   │   │   ├── calendar-helpers.ts   # Constantes, tipos y utilidades del calendario
│   │   │   ├── task-card.tsx         # Tarjeta de tarea del panel izquierdo
│   │   │   └── event-card.tsx        # Tarjeta de evento del panel izquierdo
│   │   ├── schedule-view.tsx         # Horario semanal por materias
│   │   ├── notes-view.tsx            # Vista de apuntes (importa sub-componentes de notes/)
│   │   ├── notes/
│   │   │   ├── note-helpers.ts       # CATEGORY_ICONS y formatDate
│   │   │   ├── note-editor.tsx       # Modal de crear/editar nota
│   │   │   └── note-card.tsx         # Tarjeta preview de nota
│   │   ├── note-export.tsx           # Modal de exportación PNG/PDF con 4 temas visuales
│   │   ├── note-attachments.tsx      # Componente de adjuntos de notas
│   │   ├── note-templates.tsx        # Plantillas de notas
│   │   ├── profile-view.tsx          # Vista de perfil de usuario
│   │   ├── study-mode.tsx            # Widget flotante Pomodoro con anillo animado SVG
│   │   ├── new-project-dialog.tsx    # Crear proyecto (emoji picker + nombre)
│   │   ├── new-task-dialog.tsx       # Crear tarea (prioridad, asignado, fecha, columna)
│   │   ├── new-event-dialog.tsx      # Crear evento de calendario
│   │   ├── new-schedule-block-dialog.tsx # Crear bloque de horario
│   │   └── kanban/
│   │       ├── kanban-board.tsx       # Board DnD principal
│   │       ├── kanban-column.tsx      # Columna del Kanban (dark-aware)
│   │       ├── kanban-card.tsx        # Tarjeta de tarea (dark-aware)
│   │       ├── kanban-card-overlay.tsx # Overlay durante drag
│   │       ├── task-dialog.tsx        # Diálogo de tarea v1
│   │       └── task-dialog-v2.tsx     # Diálogo de tarea v2 (swipeable)
│   ├── admin/                        # Componentes del panel de administración
│   │   ├── admin-shell.tsx           # Shell del admin
│   │   ├── admin-sidebar.tsx         # Sidebar del admin
│   │   ├── admin-topbar.tsx          # Topbar del admin
│   │   └── admin-dashboard-view.tsx  # Dashboard del admin
│   ├── auth/
│   │   └── auth-modal.tsx            # Modal de autenticación
│   ├── landing/                      # Componentes de la landing page (/)
│   │   ├── landing-data.ts           # Datos estáticos (NAV_ITEMS, features, moreFeatures, etc.)
│   │   ├── header.tsx                # Header sticky con nav, dark toggle, botón "Entrar"
│   │   ├── hero.tsx                  # Hero con 4 cards flotantes premium + preview Kanban central
│   │   ├── feature-card.tsx          # FeaturesSection: 2 filas (visual + texto) con mini-UI mockups
│   │   ├── more-features.tsx         # MoreFeatures: grid 6 cards con mini-UI específicas por feature
│   │   ├── cta-section.tsx           # Sección CTA con dos botones
│   │   ├── footer.tsx                # Footer con logo, links, copyright
│   │   ├── pricing-section.tsx       # PricingSection (disponible, no renderizada aún)
│   │   ├── docs-section.tsx          # DocsSection (disponible, no renderizada aún)
│   │   └── faq-section.tsx           # FAQSection (disponible, no renderizada aún)
│   ├── docs/                         # Componentes de la página de documentación
│   │   ├── doc-data.ts               # sidebarSections, DocBlock type, docBlocks (contenido)
│   │   └── doc-renderer.tsx          # DocRenderer (renderiza bloques tipados)
│   ├── funcionalidades/              # Componentes de la página de funcionalidades
│   │   ├── features-data.ts          # categories, FeatureItem type, features (12 funciones)
│   │   └── feature-row.tsx           # FeatureRow (fila alterna texto/visual)
│   ├── shared/                       # Componentes compartidos entre páginas
│   │   └── marketing-header.tsx      # Header reutilizable para funcionalidades y documentación
│   ├── theme/
│   │   ├── theme-provider.tsx        # React Context para color de acento (Ocean)
│   │   ├── dark-mode-provider.tsx    # React Context para dark mode (localStorage + prefers-color-scheme)
│   │   ├── color-toggle.tsx          # Selector de tema
│   │   └── user-provider.tsx         # Context de usuario
│   └── magicui/
│       └── blur-fade.tsx             # Componente de animación
└── lib/
    ├── theme.ts            # Definición de temas (solo "Ocean", #427EC7)
    ├── sample-data.ts      # Datos mock: proyectos, tareas, eventos, horario, apuntes
    ├── admin-data.ts       # Datos mock del panel de administración
    ├── types.ts            # Tipos compartidos
    └── utils.ts            # cn() utility
```

## Rutas

- `/` — Landing page (marketing)
- `/app` — Dashboard con todas las vistas
- `/funcionalidades` — Página de funcionalidades con filtros por categoría y filas alternas
- `/documentacion` — Documentación con sidebar navegable, búsqueda, TOC y artículos de uso

## Landing page (`page.tsx`)

### Navegación

```ts
const NAV_ITEMS = [
  { label: "Funcionalidades", href: "/funcionalidades" },
  { label: "Documentación",   href: "/documentacion" },
];
```

El botón de acción del header dice **"Entrar"** (no "Login").

### Secciones

1. **Header** — sticky con blur, logo, nav central tipo pill, toggle dark mode, botón "Entrar"
2. **Hero** — título grande, glow radial, botón "Empezar Ahora", preview Kanban central, 4 cards flotantes premium (solo desktop)
3. **LogoBar** — logos de empresas ficticias con gradiente accent
4. **FeaturesSection** (`id="funcionalidades"`) — header con badge "Cómo funciona" + 2 filas alternas (visual + texto) con mini-UI mockups
5. **MoreFeatures** — header con badge "Funcionalidades" + grid 3 cols con 6 cards, cada una con mini-UI mockup específico y badge numerado
6. **CTASection** — card centrada con dos botones + trust badges
7. **Footer** — logo, "Powered by Tecnolutions", links del nav + Privacidad

### Hero — Cards flotantes (desktop only)

4 cards flotantes con mini-UI alrededor del preview central:

| Card | Posición | Contenido |
|---|---|---|
| **StatsCard** | top-left | "850+" con icono TrendingUp, badge "+12.5%", mini sparkline de barras |
| **MeetingCard** | top-right | "Reunión de equipo" con icono Calendar, badge "En vivo" (pulse), avatars + pill "7 personas" |
| **SummaryCard** | bottom-left | "Resumen semanal" con icono Sparkles, 3 barras de progreso (azul/morado/verde) |
| **GreetingCard** | bottom-right | "Hola, María" con avatar gradient + status online, botón "Iniciar" Pomodoro |

Preview central: mini Kanban con barra estilo browser (logo color + título), 3 columnas con contadores.

### FeaturesSection — Filas visuales

2 filas alternas con animación `whileInView`:

- **Row 1**: VisualKanban (izquierda) + texto (derecha) — Mini-UI con "Mis Proyectos" (barras progreso) + card flotante "24 tareas" + badge "3 proyectos activos"
- **Row 2**: texto (izquierda) + VisualNotes (derecha) — Mini-UI con "Mis Apuntes" (lista categorizada) + card flotante "Sesión Pomodoro" (timer 18:43) + badge "Sesión activa"

Contenedores visuales: `rounded-[24px]`, fondo `linear-gradient(180deg, #f6f8fc, #f0f3fa)` en light, `radial-gradient` sutil en dark.

### MoreFeatures — 6 cards con mini-UI

Cada card tiene: area de ilustración (h-240px) con mini-UI mockup + badge numerado (1-6) + título + descripción.

| # | Feature | Mini-UI |
|---|---|---|
| 1 | Vistas Kanban | Mini tablero con 3 columnas (Backlog/Activo/Hecho) + badge "24 tareas activas" |
| 2 | Planes de estudio | Barras de progreso por materia (Cálculo/Programación/Física) + badge "Promedio: 8.7" |
| 3 | Gestión de tareas | Checklist con prioridades por color + badge "75% Completado" |
| 4 | Recursos y materiales | Grid de archivos (FIG/XLS/PDF/ZIP) + badge "2.4 GB" |
| 5 | Multi-ámbito | Selector de workspace (Académico/Profesional/Personal) |
| 6 | Colaboración en equipo | Lista equipo con status online + badge "3 mensajes" |

### Dark mode en landing

Estilo de cards compartido: `bg: dark ? "#1a1c28" : "#ffffff"`, `border: dark ? "rgba(255,255,255,0.08)" : "#e4e8ef"`.

- `FeaturesSection` dark: `bg-[#0e0f13]`, cards visuales con `radial-gradient` sutil
- `MoreFeatures` dark: `bg-[#0e0f13]`, illustration area con `radial-gradient(ellipse, ${t.primary}08, transparent)`
- `CTASection` dark: `bg-[#0e0f13]` + radial-gradient accent
- `Footer` dark: `bg-[#0e0f13] border-white/8`

## Página de Funcionalidades (`/funcionalidades`)

- **Hero** con badge "Funcionalidades" y título
- **Barra de filtros sticky** (bajo header) con categorías: Todas, Proyectos, Estudio, Productividad, Colaboración
- **12 funciones** en filas tipo `FeatureRow` que alternan texto izquierda/derecha (`index % 2`)
- Cada `FeatureRow`: chip de tagline, título, descripción, lista de highlights con `<Zap>`, tarjeta visual animada con gradiente del `accent`
- **CTA** al final con link a `/documentacion`

## Página de Documentación (`/documentacion`)

Layout de 3 columnas (lg+):

- **Sidebar izquierdo** (260px sticky): búsqueda filtrable, 5 secciones con ícono, nav con botones activos estilo `backgroundColor: t.primary`
- **Contenido central**: título, `DocRenderer` (bloques tipados), nav Anterior/Siguiente
- **TOC derecho** (xl+, 208px sticky): headings del artículo activo + widget "¿Tienes dudas?"

### Secciones de la documentación

| Sección | Artículos |
|---|---|
| Primeros pasos | ¿Qué es Protions?, Inicio rápido, Cómo moverse por la app |
| Proyectos y tareas | Crear un proyecto, Tablero Kanban, Crear y editar tareas, Vista de tabla |
| Apuntes | Crear apuntes, Categorías y etiquetas, Exportar notas |
| Productividad | Temporizador Pomodoro, Calendario de eventos, Horario semanal |
| Tu cuenta | Modo oscuro, Gestionar tu cuenta |

### Tipos de bloque (`DocBlock`)

```ts
type DocBlock =
  | { type: "text";    content: string }
  | { type: "heading"; content: string }
  | { type: "steps";   items: string[] }
  | { type: "tip";     content: string }     // verde, CheckCircle2
  | { type: "warning"; content: string }     // ámbar, AlertCircle
  | { type: "grid";    items: { icon: string; title: string; desc: string }[] }
```

**Regla de contenido**: la documentación solo tiene guías de uso en lenguaje natural. Sin especificaciones técnicas, endpoints, código ni menciones de APIs.

## Vistas del Dashboard

`app-shell.tsx` maneja `activeView: "kanban" | "dashboard" | "table" | "calendar" | "schedule" | "notes"`:

- **Kanban** — Board con columnas (Backlog, Por hacer, En progreso, Hecho) y drag & drop
- **Dashboard** — Analytics: estadísticas, conteo por estado, tareas recientes. Se renderiza al **85% scale** (CSS transform)
- **Tabla** — Vista tabular con sorting por columna, filtros de prioridad/estado. Toggle Kanban/Tabla en topbar
- **Calendario** — Panel izquierdo: tarjetas de tareas agrupadas por semana. Panel derecho: mini calendario mensual + próximas tareas
- **Horario** — Vista de bloques de clases/materias por día. En móvil: horario primero, luego semana y materias
- **Apuntes** — Grid de notas con CRUD, búsqueda, filtro por categoría, notas fijadas, exportación PNG/PDF

## Componentes flotantes globales

- **StudyMode** (`study-mode.tsx`) — Widget Pomodoro flotante en esquina inferior derecha. Disponible en todas las vistas. 3 presets (25/45/90 min), anillo SVG animado con gradiente y glow, barra de progreso con spark, pill minimizable, auto-switch trabajo/descanso

## Sidebar (`sidebar.tsx`)

### Props relevantes

```ts
onGoHome?: () => void     // "Inicio" → primer proyecto + vista kanban
onViewChange?: (view) => void
```

### Comportamiento

- **Logo "Protions"** → `<Link href="/">` (landing)
- **"Inicio"** → llama `onGoHome` (definido en app-shell: setActiveProjectId(projects[0].id) + setActiveView("kanban"))
- **Colapsado (52px)**: muestra `CollapsedIconBtn` para Dashboard, Calendario, Horario, Ajustes + botón expandir + avatar
- **`SettingsPanel`**: `position: absolute`. Expandido → `bottom-full left-3 right-3 mb-2`. Colapsado → `bottom-0 left-full ml-2 w-56`
- **`CollapsedIconBtn`**: botón icónico con tooltip `left-full` al hover

## Dark Mode

Arquitectura de dark mode basada en CSS custom properties + clase `dark` en `<html>`:

- **`DarkModeProvider`** (`dark-mode-provider.tsx`) — Contexto con `dark: boolean`, `toggle()`, `set(v)`
- **`useDarkMode()`** — Hook para leer/controlar el modo oscuro desde cualquier componente
- **Panel de Configuración** en sidebar (ícono ⚙️): selector Claro/Oscuro/Sistema. Funciona tanto expandido como colapsado
- CSS variables definidas en `:root` (light) y `.dark` (dark) en `globals.css`
- Todos los componentes usan `useDarkMode()` + ternarios `dark ? "..." : "..."`

### CSS variables principales

| Variable | Light | Dark |
|---|---|---|
| `--background` | `#ffffff` | `#0e0f13` |
| `--surface` | `#ffffff` | `#161820` |
| `--card-bg` | `#ffffff` | `#1c1e28` |
| `--sidebar-bg` | `rgba(250,250,250,0.9)` | `rgba(17,18,24,0.95)` |
| `--topbar-bg` | `rgba(255,255,255,0.85)` | `rgba(14,15,19,0.85)` |

## Diálogos

- **Nuevo proyecto** — Grid de emojis inline + nombre. Crea proyecto con columnas por defecto
- **Nueva tarea** — Título, descripción, prioridad (pill buttons), asignado, fecha, columna
- **Nuevo evento** — Para la vista de Calendario
- **Nuevo bloque** — Para la vista de Horario

## Apuntes (`notes-view.tsx`)

- **`NoteEditor`** — Modal para crear/editar. Selector de categoría (íconos), título, materia, contenido textarea, tags (Enter/coma), dots de color, pin toggle. En dark: `bg-[#1c1e28]` siempre (override del `note.color`)
- **`NoteCard`** — Preview de 180 chars, pill de categoría, materia, tags (máx 3), fecha, menú ⋯ (Anclar / Exportar / Eliminar). En dark: `bg-[#1c1e28]` + `borderLeft: 3px solid ${color || catConfig.color}`
- **Secciones** — Fijados (top) + Otros. Grid 1→2→3→4 cols
- **Exportar** — `note-export.tsx`: 4 temas (Claro/Oscuro/Papel/Océano), PNG a 3× resolución, PDF A4

## Categorías de apuntes

`NoteCategory`: `"clase" | "personal" | "idea" | "resumen" | "tarea" | "otro"`
Cada categoría tiene: label, emoji, color, bg — definidos en `NOTE_CATEGORIES`

## Tema de color

Un solo tema activo: **Ocean** (`#427EC7`). Definido en `src/lib/theme.ts`.
Hook: `useTheme()` → objeto `ContrastTheme` con: primary, primaryHover, primaryShadow, logoBg, heroIconBg, featureAccents, featureGradients, iconHoverBg, iconHoverText.
Se aplica inline: `style={{ backgroundColor: t.primary }}`

**Importante**: `featureGradients` son clases Tailwind con colores claros (ej. `from-[#dce8f5]`). En dark mode NO usarlas — usar `radial-gradient` inline con `t.featureAccents[i]`.

## Clases CSS custom (`globals.css`)

- `.clean-card` — Tarjeta con borde sutil. Usa CSS vars → funciona en light y dark
- `.clean-sidebar` — Sidebar con `var(--sidebar-bg)` y borde
- `.clean-topbar` — Topbar con backdrop blur y `var(--topbar-bg)`
- `.app-gradient-bg` — Gradiente de fondo Ocean (versión dark automática via `.dark .app-gradient-bg`)

## Estado

- **React Context**: `ThemeProvider` (color) + `DarkModeProvider` (dark mode)
- **useState/useMemo** en `app-shell.tsx`: proyectos, proyecto activo, sidebar, menú móvil, búsqueda, vista activa, todos los diálogos, eventos, horario, notas
- Sin state management externo (no Redux, no Zustand)

## Modelos de datos (`sample-data.ts`)

- `Task`: id, title, description, priority (`urgent|high|medium|low`), assignee, dueDate, columnId
- `Column`: id, title, color
- `Project`: id, name, emoji, columns, tasks
- `CalendarEvent`: id, title, date, time, color, description
- `ScheduleBlock`: id, subject, day, startTime, endTime, color, room, teacher
- `Note`: id, title, content, category, subject?, tags, color, pinned, createdAt, updatedAt
- **Mock**: 3 proyectos, 15 tareas, eventos de calendario, bloques de horario, 6 apuntes

## Responsive

- Sidebar: colapsable a 52px en desktop, drawer en móvil (overlay con `z-50`)
- Vistas con paneles (Calendario, Horario): `flex-col lg:flex-row`, `order-` para reordenar en móvil
- Horario móvil: horario primero (`order-1`), semana + materias debajo (`order-2`)
- Topbar: título + search expandible en móvil; breadcrumb + search en desktop

## Convenciones

- Todo el copy de UI está en **español**
- Componentes client-side: todos usan `"use client"`
- Path alias: `@/*` apunta a `./src/*`
- Fuentes: Geist Sans y Geist Mono (via `next/font`)
- Dark mode: leer con `const { dark } = useDarkMode()` y usar `cn(dark ? "..." : "...")`
- **Nunca usar clases Tailwind `dark:`** — todo el dark mode se hace con la clase CSS `.dark` + CSS vars + el hook `useDarkMode()`
- Datos mock en `sample-data.ts` — sin backend aún
- Páginas de marketing (`/`, `/funcionalidades`, `/documentacion`): incluyen su propio header con botón dark mode toggle y botón "Entrar" / "Probar gratis"
- **Cards de landing**: usan `useCardStyles()` hook local con colores compartidos (`panelBg`, `panelBorder`, `panelShadow`, `textP`, `textS`). Fondo de illustration area: `linear-gradient(180deg, #f6f8fc, #f0f3fa)` en light, `radial-gradient` sutil accent en dark. Cards internas: `rounded-2xl`, sombras con profundidad, elementos flotantes secundarios para crear depth
- **Secciones de landing**: header con badge pill (ej. "Funcionalidades", "Cómo funciona") + título con palabra accent + subtítulo descriptivo

## Comandos

```bash
npm run dev      # Dev server en localhost:3000
npm run build    # Build de producción
npm run start    # Servir producción
npm run lint     # ESLint
npx tsc --noEmit # Type-check sin compilar
```
