import {
  Columns3,
  BookOpen,
  Clock,
  Users,
  Moon,
  Tag,
  Download,
  Search,
  CalendarDays,
  BarChart3,
  Timer,
  StickyNote,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import type { Home } from "lucide-react";

/* ─── Categorías de filtro ─── */

export const categories = [
  { id: "todas",          label: "Todas" },
  { id: "proyectos",     label: "Proyectos" },
  { id: "estudio",       label: "Estudio" },
  { id: "productividad", label: "Productividad" },
  { id: "colaboracion",  label: "Colaboración" },
  { id: "proximamente",  label: "Próximamente" },
];

/* ─── Feature type ─── */

export interface FeatureItem {
  icon: typeof Home;
  category: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  accent: string;
  coming?: boolean;
}

/* ─── Features ─── */

export const features: FeatureItem[] = [
  {
    icon: Columns3,
    category: "proyectos",
    title: "Tableros Kanban",
    tagline: "Gestión visual de tareas",
    description:
      "Arrastra y suelta tarjetas entre columnas personalizables. Backlog, En progreso, Hecho — o crea tus propias etapas. Cada tarjeta tiene prioridad, asignado, descripción y fecha límite.",
    highlights: ["Drag & drop fluido", "Columnas personalizables", "Prioridades: urgente, alta, media, baja", "Vista Kanban y Tabla"],
    accent: "#427EC7",
  },
  {
    icon: BarChart3,
    category: "proyectos",
    title: "Dashboard Analytics",
    tagline: "Tu productividad de un vistazo",
    description:
      "Panel centralizado con estadísticas en tiempo real: tareas completadas, en progreso y pendientes. Identifica cuellos de botella y mantén el ritmo del equipo.",
    highlights: ["Estadísticas por estado", "Tareas recientes", "Resumen por proyecto", "Vista compacta al 85%"],
    accent: "#8B5CF6",
  },
  {
    icon: CalendarDays,
    category: "proyectos",
    title: "Calendario de eventos",
    tagline: "Nunca pierdas una fecha importante",
    description:
      "Vista semanal de eventos con mini-calendario mensual. Crea eventos con color, hora y descripción. Visualiza tareas agrupadas por semana junto a tus próximos compromisos.",
    highlights: ["Vista semanal interactiva", "Mini calendario mensual", "Eventos con color", "Integración con tareas"],
    accent: "#F59E0B",
  },
  {
    icon: BookOpen,
    category: "estudio",
    title: "Planes de estudio",
    tagline: "Estructura tu aprendizaje",
    description:
      "Organiza tus materias, temas y recursos en un solo lugar. Lleva el seguimiento de tu progreso académico y ten siempre claro qué estudiar a continuación.",
    highlights: ["Organización por materia", "Seguimiento de progreso", "Integración con apuntes", "Recursos adjuntos"],
    accent: "#10B981",
  },
  {
    icon: Clock,
    category: "estudio",
    title: "Horario semanal",
    tagline: "Tu semana organizada en bloques",
    description:
      "Vista de bloques de clases por día con colores por materia. Incluye aula, profesor y horario. Diseñado para estudiantes que necesitan gestionar su carga académica.",
    highlights: ["Bloques visuales por día", "Color por materia", "Info de aula y profesor", "Vista responsiva en móvil"],
    accent: "#06B6D4",
  },
  {
    icon: StickyNote,
    category: "estudio",
    title: "Apuntes inteligentes",
    tagline: "Notas que se organizan solas",
    description:
      "Crea apuntes con categorías, etiquetas, color y pin. Busca instantáneamente entre todas tus notas. Fija las más importantes al tope para acceso rápido.",
    highlights: ["Categorías con emoji", "Tags personalizados", "Notas fijadas", "Búsqueda instantánea"],
    accent: "#F97316",
  },
  {
    icon: Download,
    category: "estudio",
    title: "Exportar notas PDF/PNG",
    tagline: "Comparte tus apuntes con estilo",
    description:
      "Exporta cualquier nota como PNG de alta resolución (3×) o PDF A4. Elige entre 4 temas visuales: Claro, Oscuro, Papel y Océano. Ideal para compartir apuntes.",
    highlights: ["4 temas visuales", "PNG 3× resolución", "PDF A4", "Vista previa en tiempo real"],
    accent: "#EC4899",
  },
  {
    icon: Timer,
    category: "productividad",
    title: "Pomodoro inteligente",
    tagline: "Foco sin distracciones",
    description:
      "Widget flotante Pomodoro siempre disponible en cualquier vista. Anillo SVG animado con gradiente, 3 presets (25/45/90 min) y cambio automático entre trabajo y descanso.",
    highlights: ["3 presets de tiempo", "Anillo SVG animado", "Auto-switch descanso", "Pill minimizable"],
    accent: "#EF4444",
  },
  {
    icon: Search,
    category: "productividad",
    title: "Búsqueda global",
    tagline: "Encuentra todo al instante",
    description:
      "Busca tareas, proyectos y notas desde la barra superior. Resultados filtrados en tiempo real mientras escribes, sin salir de la vista en la que estás.",
    highlights: ["Búsqueda en tiempo real", "Filtra por proyecto", "Acceso desde topbar", "Sin recarga de página"],
    accent: "#6366F1",
  },
  {
    icon: Moon,
    category: "productividad",
    title: "Modo oscuro completo",
    tagline: "Cuida tus ojos, trabaja de noche",
    description:
      "Dark mode total: sidebar, topbar, cards, modales, kanban y landing. Tres modos: Claro, Oscuro y Sistema. Persiste entre sesiones sin parpadeos.",
    highlights: ["Claro, Oscuro y Sistema", "Aplicado a toda la UI", "Sin parpadeo en carga", "Selector en ajustes"],
    accent: "#64748B",
  },
  {
    icon: Users,
    category: "colaboracion",
    title: "Equipos y colaboración",
    tagline: "Trabaja junto a tu equipo",
    description:
      "Invita miembros a tus proyectos, asigna tareas a personas específicas y trabaja en sincronía. Cada tarea muestra quién la tiene asignada con su avatar.",
    highlights: ["Asignación de tareas", "Avatar de asignado", "Proyectos compartidos", "Próximamente: tiempo real"],
    accent: "#427EC7",
  },
  {
    icon: Tag,
    category: "colaboracion",
    title: "Etiquetas y prioridades",
    tagline: "Contexto a simple vista",
    description:
      "Clasifica tareas por prioridad (urgente, alta, media, baja) con colores distintivos. Filtra y ordena tu tablero para enfocarte en lo que realmente importa hoy.",
    highlights: ["4 niveles de prioridad", "Filtros en tabla", "Ordenación por columna", "Chips de color"],
    accent: "#D97706",
  },

  /* ── Próximamente ── */

  {
    icon: Sparkles,
    category: "proximamente",
    title: "Inteligencia Artificial integrada",
    tagline: "Tu asistente dentro de Protions",
    description:
      "Deja que la IA trabaje por ti: genera tareas a partir de una descripción, resume apuntes extensos en segundos y crea borradores de notas con un solo clic. Todo sin salir de la app.",
    highlights: ["Generar tareas con IA", "Resúmenes automáticos de apuntes", "Borradores de notas inteligentes", "Sugerencias de prioridad"],
    accent: "#A855F7",
    coming: true,
  },
  {
    icon: MessageCircle,
    category: "proximamente",
    title: "Control desde WhatsApp y Telegram",
    tagline: "Tu proyecto en tu chat favorito",
    description:
      "Consulta, modifica y elimina tareas, eventos y bloques de horario directamente desde WhatsApp o Telegram. Un asistente de IA entiende tus mensajes y ejecuta las acciones por ti — sin abrir la app.",
    highlights: ["Consultar tareas y eventos por chat", "Crear y modificar desde WhatsApp", "Eliminar con confirmación segura", "Asistente IA conversacional"],
    accent: "#22C55E",
    coming: true,
  },
];
