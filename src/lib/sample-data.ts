export type Priority = "urgent" | "high" | "medium" | "low";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  assignee: string;
  dueDate: string;
  columnId: string;
}

export interface Column {
  id: string;
  title: string;
  color: string;
}

export interface Project {
  id: string;
  name: string;
  emoji: string;
  columns: Column[];
  tasks: Task[];
}

export type EventCategory = "examen" | "entrega" | "reunion" | "estudio" | "personal" | "otro";

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time?: string;
  category: EventCategory;
  color: string;
}

export const EVENT_CATEGORIES: Record<EventCategory, { label: string; emoji: string; color: string; bg: string }> = {
  examen:   { label: "Examen",   emoji: "\u{1f4dd}", color: "#dc2626", bg: "#fef2f2" },
  entrega:  { label: "Entrega",  emoji: "\u{1f4e6}", color: "#ea580c", bg: "#fff7ed" },
  reunion:  { label: "Reuni\u00f3n",  emoji: "\u{1f465}", color: "#7c3aed", bg: "#f5f3ff" },
  estudio:  { label: "Estudio",  emoji: "\u{1f4da}", color: "#0891b2", bg: "#ecfeff" },
  personal: { label: "Personal", emoji: "\u{1f3e0}", color: "#059669", bg: "#ecfdf5" },
  otro:     { label: "Otro",     emoji: "\u{1f4cc}", color: "#6b7280", bg: "#f9fafb" },
};

export const sampleProjects: Project[] = [
  {
    id: "proj-1",
    name: "App Móvil v2",
    emoji: "📱",
    columns: [
      { id: "backlog", title: "Backlog", color: "#94a3b8" },
      { id: "todo", title: "Por hacer", color: "#818cf8" },
      { id: "in-progress", title: "En progreso", color: "#c084fc" },
      { id: "done", title: "Hecho", color: "#7ba8de" },
    ],
    tasks: [
      {
        id: "t1",
        title: "Diseñar onboarding",
        description: "Crear flujo de onboarding con 3 pantallas",
        priority: "high",
        assignee: "Ana",
        dueDate: "2026-02-20",
        columnId: "in-progress",
      },
      {
        id: "t2",
        title: "Integrar push notifications",
        description: "Configurar Firebase Cloud Messaging",
        priority: "urgent",
        assignee: "Carlos",
        dueDate: "2026-02-18",
        columnId: "todo",
      },
      {
        id: "t3",
        title: "Optimizar rendimiento lista",
        description: "Virtualizar lista de productos con FlashList",
        priority: "medium",
        assignee: "Ana",
        dueDate: "2026-02-25",
        columnId: "backlog",
      },
      {
        id: "t4",
        title: "Modo oscuro",
        description: "Implementar tema dark en toda la app",
        priority: "low",
        assignee: "Luis",
        dueDate: "2026-03-01",
        columnId: "backlog",
      },
      {
        id: "t5",
        title: "Auth con biometría",
        description: "Face ID / huella para login rápido",
        priority: "high",
        assignee: "Carlos",
        dueDate: "2026-02-22",
        columnId: "todo",
      },
      {
        id: "t6",
        title: "Migrar a React Navigation v7",
        description: "Actualizar navegación y tipado",
        priority: "medium",
        assignee: "Luis",
        dueDate: "2026-02-28",
        columnId: "done",
      },
    ],
  },
  {
    id: "proj-2",
    name: "Landing Protions",
    emoji: "🌐",
    columns: [
      { id: "backlog", title: "Backlog", color: "#94a3b8" },
      { id: "todo", title: "Por hacer", color: "#818cf8" },
      { id: "in-progress", title: "En progreso", color: "#c084fc" },
      { id: "done", title: "Hecho", color: "#7ba8de" },
    ],
    tasks: [
      {
        id: "t7",
        title: "SEO optimización",
        description: "Meta tags, Open Graph, sitemap",
        priority: "high",
        assignee: "María",
        dueDate: "2026-02-19",
        columnId: "in-progress",
      },
      {
        id: "t8",
        title: "Animaciones scroll",
        description: "Agregar animaciones de entrada con Framer Motion",
        priority: "medium",
        assignee: "Ana",
        dueDate: "2026-02-21",
        columnId: "done",
      },
      {
        id: "t9",
        title: "Sección de pricing",
        description: "Diseñar tabla de precios con 3 planes",
        priority: "urgent",
        assignee: "María",
        dueDate: "2026-02-17",
        columnId: "todo",
      },
      {
        id: "t10",
        title: "Blog integración",
        description: "MDX blog con Next.js",
        priority: "low",
        assignee: "Luis",
        dueDate: "2026-03-05",
        columnId: "backlog",
      },
    ],
  },
  {
    id: "proj-3",
    name: "API Backend",
    emoji: "⚙️",
    columns: [
      { id: "backlog", title: "Backlog", color: "#94a3b8" },
      { id: "todo", title: "Por hacer", color: "#818cf8" },
      { id: "in-progress", title: "En progreso", color: "#c084fc" },
      { id: "done", title: "Hecho", color: "#7ba8de" },
    ],
    tasks: [
      {
        id: "t11",
        title: "Rate limiting",
        description: "Implementar rate limiting con Redis",
        priority: "urgent",
        assignee: "Carlos",
        dueDate: "2026-02-16",
        columnId: "in-progress",
      },
      {
        id: "t12",
        title: "Endpoint de reportes",
        description: "GET /api/reports con filtros y paginación",
        priority: "high",
        assignee: "Carlos",
        dueDate: "2026-02-20",
        columnId: "todo",
      },
      {
        id: "t13",
        title: "Tests de integración",
        description: "Cubrir endpoints principales con tests",
        priority: "medium",
        assignee: "Luis",
        dueDate: "2026-02-24",
        columnId: "in-progress",
      },
      {
        id: "t14",
        title: "WebSocket para notificaciones",
        description: "Real-time events con Socket.io",
        priority: "high",
        assignee: "Ana",
        dueDate: "2026-02-26",
        columnId: "backlog",
      },
      {
        id: "t15",
        title: "Documentar API con Swagger",
        description: "OpenAPI spec para todos los endpoints",
        priority: "low",
        assignee: "María",
        dueDate: "2026-03-03",
        columnId: "backlog",
      },
    ],
  },
];

export const sampleEvents: CalendarEvent[] = [
  {
    id: "ev-1",
    title: "Examen de Algoritmos",
    description: "Parcial 2 - Grafos y programaci\u00f3n din\u00e1mica",
    date: "2026-02-19",
    time: "09:00",
    category: "examen",
    color: "#dc2626",
  },
  {
    id: "ev-2",
    title: "Entrega de proyecto final",
    description: "Documentaci\u00f3n y c\u00f3digo fuente en GitHub",
    date: "2026-02-22",
    category: "entrega",
    color: "#ea580c",
  },
  {
    id: "ev-3",
    title: "Reuni\u00f3n de equipo",
    description: "Revisi\u00f3n de sprint semanal",
    date: "2026-02-17",
    time: "14:30",
    category: "reunion",
    color: "#7c3aed",
  },
  {
    id: "ev-4",
    title: "Sesi\u00f3n de estudio - React 19",
    description: "Repasar server components y use hook",
    date: "2026-02-20",
    time: "16:00",
    category: "estudio",
    color: "#0891b2",
  },
  {
    id: "ev-5",
    title: "Cita m\u00e9dica",
    description: "Chequeo general",
    date: "2026-02-25",
    time: "10:00",
    category: "personal",
    color: "#059669",
  },
  {
    id: "ev-6",
    title: "Deadline beca",
    description: "Enviar solicitud de beca de investigaci\u00f3n",
    date: "2026-03-01",
    category: "otro",
    color: "#6b7280",
  },
];

// ── Schedule (Horario) ──

export type WeekDay = "lunes" | "martes" | "miercoles" | "jueves" | "viernes" | "sabado";

export interface ScheduleBlock {
  id: string;
  subject: string;
  professor: string;
  classroom: string;
  day: WeekDay;
  startTime: string;
  endTime: string;
  color: string;
}

export const WEEK_DAYS: { value: WeekDay; label: string; short: string }[] = [
  { value: "lunes",     label: "Lunes",      short: "Lun" },
  { value: "martes",    label: "Martes",     short: "Mar" },
  { value: "miercoles", label: "Mi\u00e9rcoles", short: "Mi\u00e9" },
  { value: "jueves",    label: "Jueves",     short: "Jue" },
  { value: "viernes",   label: "Viernes",    short: "Vie" },
  { value: "sabado",    label: "S\u00e1bado",     short: "S\u00e1b" },
];

export const SCHEDULE_COLORS: { value: string; label: string }[] = [
  { value: "#427EC7", label: "Azul" },
  { value: "#7c3aed", label: "Violeta" },
  { value: "#dc2626", label: "Rojo" },
  { value: "#ea580c", label: "Naranja" },
  { value: "#059669", label: "Verde" },
  { value: "#0891b2", label: "Cyan" },
  { value: "#ca8a04", label: "Amarillo" },
  { value: "#db2777", label: "Rosa" },
];

// ── Notes (Apuntes) ──

export type NoteCategory = "clase" | "personal" | "idea" | "resumen" | "tarea" | "otro";

export interface NoteImage {
  id: string;
  dataUrl: string;      // base64 data URL (sin backend por ahora)
  name: string;
  width?: number;
  height?: number;
}

export interface NoteLink {
  id: string;
  url: string;
  title?: string;
  description?: string;
  favicon?: string;     // URL del favicon
  image?: string;       // OG image URL
  domain?: string;      // dominio extraído
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: NoteCategory;
  subject?: string;   // materia relacionada (opcional)
  tags: string[];
  color: string;
  pinned: boolean;
  images?: NoteImage[];
  links?: NoteLink[];
  createdAt: string;  // ISO date string
  updatedAt: string;
}

export const NOTE_CATEGORIES: Record<NoteCategory, { label: string; emoji: string; color: string; bg: string }> = {
  clase:    { label: "Clase",    emoji: "📖", color: "#427EC7", bg: "#eff6ff" },
  personal: { label: "Personal", emoji: "✏️", color: "#059669", bg: "#ecfdf5" },
  idea:     { label: "Idea",     emoji: "💡", color: "#ca8a04", bg: "#fefce8" },
  resumen:  { label: "Resumen",  emoji: "📄", color: "#7c3aed", bg: "#f5f3ff" },
  tarea:    { label: "Tarea",    emoji: "✅", color: "#ea580c", bg: "#fff7ed" },
  otro:     { label: "Otro",     emoji: "📌", color: "#6b7280", bg: "#f9fafb" },
};

export const NOTE_COLORS = [
  "#ffffff",  // Blanco
  "#fefce8",  // Amarillo suave
  "#f0fdf4",  // Verde suave
  "#eff6ff",  // Azul suave
  "#fdf4ff",  // Violeta suave
  "#fff7ed",  // Naranja suave
  "#fdf2f8",  // Rosa suave
  "#f0fdfa",  // Cyan suave
];

export const sampleNotes: Note[] = [
  {
    id: "note-1",
    title: "Derivadas parciales — Cálculo II",
    content: "Una derivada parcial es la derivada de una función de varias variables respecto a una de ellas, manteniendo las demás constantes.\n\n∂f/∂x = límite cuando Δx→0 de [f(x+Δx, y) - f(x,y)] / Δx\n\n**Regla de la cadena multivariable:**\ndz/dt = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt)\n\nEjercicios pendientes: pág. 234 #1–15",
    category: "clase",
    subject: "Cálculo II",
    tags: ["derivadas", "parciales", "examen"],
    color: "#eff6ff",
    pinned: true,
    createdAt: "2026-02-10",
    updatedAt: "2026-02-15",
  },
  {
    id: "note-2",
    title: "Algoritmos de grafos — BFS y DFS",
    content: "**BFS (Búsqueda en Anchura)**\n- Usa una cola (queue)\n- Explora nodos por niveles\n- Complejidad: O(V + E)\n- Útil para encontrar el camino más corto en grafos no ponderados\n\n**DFS (Búsqueda en Profundidad)**\n- Usa una pila (stack) o recursión\n- Explora tan profundo como sea posible\n- Complejidad: O(V + E)\n- Útil para detectar ciclos y ordenamiento topológico",
    category: "resumen",
    subject: "Algoritmos y Estructuras",
    tags: ["grafos", "bfs", "dfs", "parcial"],
    color: "#f5f3ff",
    pinned: true,
    createdAt: "2026-02-12",
    updatedAt: "2026-02-16",
  },
  {
    id: "note-3",
    title: "Ideas para el proyecto final",
    content: "Posibles temas para el proyecto de POO:\n\n1. Sistema de gestión de biblioteca (Patrones: Factory, Observer)\n2. Simulador de banco con cuentas y transacciones (Herencia + Polimorfismo)\n3. Juego de cartas tipo UNO (Patrones: Strategy, Command)\n\nEl profesor dijo que valora más la aplicación de patrones de diseño que la complejidad del tema.",
    category: "idea",
    subject: "Programación Orientada a Objetos",
    tags: ["proyecto", "poo", "ideas"],
    color: "#fefce8",
    pinned: false,
    createdAt: "2026-02-13",
    updatedAt: "2026-02-13",
  },
  {
    id: "note-4",
    title: "Leyes de Newton — Física III",
    content: "**Primera Ley (Inercia):** Un objeto en reposo permanece en reposo, y un objeto en movimiento continúa en movimiento a velocidad constante, a menos que actúe sobre él una fuerza neta.\n\n**Segunda Ley:** F = m·a\nLa aceleración es proporcional a la fuerza neta e inversamente proporcional a la masa.\n\n**Tercera Ley:** Para cada acción hay una reacción igual y opuesta.\n\nNota: Revisar capítulo 5 para problemas de planos inclinados.",
    category: "clase",
    subject: "Física III",
    tags: ["newton", "leyes", "mecánica"],
    color: "#fff7ed",
    pinned: false,
    createdAt: "2026-02-08",
    updatedAt: "2026-02-14",
  },
  {
    id: "note-5",
    title: "Vocabulario técnico en inglés",
    content: "Palabras clave para el parcial de Inglés Técnico:\n\n- **throughput** — rendimiento / caudal\n- **latency** — latencia\n- **overhead** — sobrecarga / coste adicional\n- **scalability** — escalabilidad\n- **fault-tolerant** — tolerante a fallos\n- **middleware** — software intermediario\n- **abstraction** — abstracción\n- **encapsulation** — encapsulamiento\n\nLeer artículo: \"The Future of Cloud Computing\" para el martes.",
    category: "clase",
    subject: "Inglés Técnico",
    tags: ["inglés", "vocabulario", "parcial"],
    color: "#f0fdfa",
    pinned: false,
    createdAt: "2026-02-11",
    updatedAt: "2026-02-11",
  },
  {
    id: "note-6",
    title: "Plan de estudio — semana del examen",
    content: "Distribución de estudio para los exámenes de febrero:\n\nLunes: Cálculo II — derivadas e integrales dobles (3h)\nMartes: Algoritmos — grafos y programación dinámica (2h)\nMiércoles: Física III — leyes de movimiento (2h)\nJueves: Repaso general + ejercicios (4h)\nViernes: Descanso + lectura de apuntes (1h)\n\n⚠️ No olvidar traer calculadora científica el día del examen.",
    category: "personal",
    tags: ["estudio", "examen", "planificación"],
    color: "#f0fdf4",
    pinned: false,
    createdAt: "2026-02-14",
    updatedAt: "2026-02-16",
  },
];

export const sampleSchedule: ScheduleBlock[] = [
  {
    id: "sb-1",
    subject: "C\u00e1lculo II",
    professor: "Dr. Mart\u00ednez",
    classroom: "A-201",
    day: "lunes",
    startTime: "08:00",
    endTime: "09:30",
    color: "#427EC7",
  },
  {
    id: "sb-2",
    subject: "Algoritmos y Estructuras",
    professor: "Ing. Rodr\u00edguez",
    classroom: "Lab-3",
    day: "lunes",
    startTime: "10:00",
    endTime: "11:30",
    color: "#7c3aed",
  },
  {
    id: "sb-3",
    subject: "F\u00edsica III",
    professor: "Dra. L\u00f3pez",
    classroom: "B-105",
    day: "martes",
    startTime: "08:00",
    endTime: "09:30",
    color: "#dc2626",
  },
  {
    id: "sb-4",
    subject: "Programaci\u00f3n Orientada a Objetos",
    professor: "Ing. Garc\u00eda",
    classroom: "Lab-1",
    day: "martes",
    startTime: "14:00",
    endTime: "15:30",
    color: "#059669",
  },
  {
    id: "sb-5",
    subject: "C\u00e1lculo II",
    professor: "Dr. Mart\u00ednez",
    classroom: "A-201",
    day: "miercoles",
    startTime: "08:00",
    endTime: "09:30",
    color: "#427EC7",
  },
  {
    id: "sb-6",
    subject: "Ingl\u00e9s T\u00e9cnico",
    professor: "Lic. Thompson",
    classroom: "C-302",
    day: "miercoles",
    startTime: "11:00",
    endTime: "12:30",
    color: "#0891b2",
  },
  {
    id: "sb-7",
    subject: "Algoritmos y Estructuras",
    professor: "Ing. Rodr\u00edguez",
    classroom: "Lab-3",
    day: "jueves",
    startTime: "10:00",
    endTime: "11:30",
    color: "#7c3aed",
  },
  {
    id: "sb-8",
    subject: "Lab de Qu\u00edmica",
    professor: "Dr. Fern\u00e1ndez",
    classroom: "Lab-Q2",
    day: "jueves",
    startTime: "14:00",
    endTime: "16:00",
    color: "#ea580c",
  },
  {
    id: "sb-9",
    subject: "F\u00edsica III",
    professor: "Dra. L\u00f3pez",
    classroom: "B-105",
    day: "viernes",
    startTime: "08:00",
    endTime: "09:30",
    color: "#dc2626",
  },
  {
    id: "sb-10",
    subject: "Programaci\u00f3n Orientada a Objetos",
    professor: "Ing. Garc\u00eda",
    classroom: "Lab-1",
    day: "viernes",
    startTime: "14:00",
    endTime: "15:30",
    color: "#059669",
  },
];
