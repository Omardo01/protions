"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Columns3,
  BookOpen,
  CheckSquare,
  FolderOpen,
  Globe,
  Users,
  Clock,
  Moon,
  Sun,
  TrendingUp,
  Bell,
  Tag,
  Download,
  Palette,
  Search,
  CalendarDays,
  BarChart3,
  Timer,
  StickyNote,
  Zap,
  ArrowLeft,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";

/* ─── Data ─── */

const categories = [
  { id: "todas",        label: "Todas" },
  { id: "proyectos",   label: "Proyectos" },
  { id: "estudio",     label: "Estudio" },
  { id: "productividad", label: "Productividad" },
  { id: "colaboracion", label: "Colaboración" },
];

const features = [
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
];

/* ─── Components ─── */

function PageHeader() {
  const t = useTheme();
  const { dark, toggle } = useDarkMode();

  return (
    <header className={cn(
      "sticky top-0 z-50 backdrop-blur-md border-b",
      dark
        ? "bg-[#0e0f13]/90 border-white/8"
        : "bg-white/85 border-gray-100"
    )}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-all",
              dark
                ? "text-white/50 hover:bg-white/8 hover:text-white"
                : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            )}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver
          </Link>
          <div className={cn("h-4 w-px", dark ? "bg-white/10" : "bg-gray-200")} />
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ backgroundColor: t.logoBg }}>
              <LayoutDashboard className="h-3.5 w-3.5 text-white" />
            </div>
            <span className={cn("text-base font-bold tracking-tight", dark ? "text-white" : "text-gray-900")}>
              Protions
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
              dark
                ? "bg-white/8 text-white/60 hover:bg-white/15 hover:text-white"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700"
            )}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            href="/app"
            className="rounded-xl px-5 py-2 text-sm font-semibold text-white transition-all"
            style={{ backgroundColor: t.primary }}
          >
            Probar gratis
          </Link>
        </div>
      </div>
    </header>
  );
}

function FeatureRow({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const { dark } = useDarkMode();
  const t = useTheme();
  const Icon = feature.icon;
  const isEven = index % 2 === 0;

  return (
    <BlurFade inView delay={0.08}>
      <div className={cn(
        "group grid gap-10 rounded-3xl border p-8 transition-all md:grid-cols-2 md:gap-16 md:p-12",
        dark ? "border-white/8 bg-[#161820]" : "border-gray-200/70 bg-white"
      )}>
        {/* Text — alterna izquierda/derecha */}
        <div className={cn("flex flex-col justify-center", !isEven && "md:order-2")}>
          {/* Category chip */}
          <div
            className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{ backgroundColor: `${feature.accent}18`, color: feature.accent }}
          >
            <Icon className="h-3 w-3" />
            {feature.tagline}
          </div>

          <h2 className={cn("text-2xl font-bold tracking-tight md:text-3xl", dark ? "text-white" : "text-gray-900")}>
            {feature.title}
          </h2>
          <p className={cn("mt-3 text-base leading-relaxed", dark ? "text-white/55" : "text-gray-500")}>
            {feature.description}
          </p>

          <ul className="mt-6 space-y-2.5">
            {feature.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: feature.accent }}
                >
                  <Zap className="h-2.5 w-2.5" />
                </span>
                <span className={cn("text-sm font-medium", dark ? "text-white/70" : "text-gray-700")}>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual card */}
        <div className={cn("flex items-center justify-center", !isEven && "md:order-1")}>
          <motion.div
            className="relative w-full max-w-sm overflow-hidden rounded-2xl"
            style={{
              background: dark
                ? `radial-gradient(ellipse 120% 80% at 50% 110%, ${feature.accent}20 0%, transparent 65%), linear-gradient(to bottom, ${feature.accent}10, #1c1e28)`
                : `linear-gradient(135deg, ${feature.accent}10 0%, ${feature.accent}05 100%)`,
              border: dark ? `1.5px solid ${feature.accent}20` : `1.5px solid ${feature.accent}15`,
              aspectRatio: "4/3",
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
          >
            {/* Glow */}
            <div
              className="absolute inset-0 opacity-20 blur-3xl"
              style={{ backgroundColor: feature.accent }}
            />
            {/* Icon centrado */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-3xl"
                style={{
                  backgroundColor: dark ? `${feature.accent}18` : `${feature.accent}15`,
                  border: `2px solid ${feature.accent}30`,
                  boxShadow: `0 12px 40px -8px ${feature.accent}40`,
                }}
              >
                <Icon className="h-12 w-12" style={{ color: feature.accent }} />
              </div>
            </div>
            {/* Bottom badge */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className={cn(
                "rounded-xl border px-4 py-2.5 backdrop-blur-sm",
                dark ? "border-white/10 bg-[#1c1e28]/80" : "border-white/80 bg-white/80"
              )}>
                <p className={cn("text-xs font-semibold", dark ? "text-white/80" : "text-gray-800")}>
                  {feature.title}
                </p>
                <p className="mt-0.5 text-[10px]" style={{ color: feature.accent }}>
                  {feature.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </BlurFade>
  );
}

/* ─── Page ─── */

export default function FuncionalidadesPage() {
  const { dark } = useDarkMode();
  const t = useTheme();
  const [activeCategory, setActiveCategory] = useState("todas");

  const filtered = activeCategory === "todas"
    ? features
    : features.filter((f) => f.category === activeCategory);

  return (
    <main className={cn("min-h-screen", dark ? "bg-[#0e0f13] text-white" : "bg-white text-gray-900")}>
      <PageHeader />

      {/* Hero */}
      <section className={cn("relative px-6 py-16 md:py-24", dark ? "bg-[#0e0f13]" : "bg-white")}>
        {dark && (
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{ background: `radial-gradient(ellipse 70% 40% at 50% 0%, ${t.primary}50, transparent)` }}
          />
        )}
        <div className="relative mx-auto max-w-3xl text-center">
          <BlurFade inView delay={0}>
            <div className={cn(
              "mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark ? "border-white/10 bg-white/5 text-white/50" : "border-gray-200 bg-gray-50 text-gray-500"
            )}>
              <Zap className="h-3 w-3" />
              Funcionalidades
            </div>
            <h1 className={cn("text-4xl font-bold tracking-tight md:text-6xl", dark ? "text-white" : "text-gray-900")}>
              Todo lo que Protions
              <br />
              <span className={dark ? "text-white/30" : "text-gray-400"}>puede hacer por ti</span>
            </h1>
            <p className={cn("mx-auto mt-6 max-w-xl text-base leading-relaxed md:text-lg", dark ? "text-white/50" : "text-gray-500")}>
              Diseñado para estudiantes, profesionales y cualquiera que quiera
              dejar de perder tiempo buscando dónde están sus cosas.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* Filter tabs */}
      <section className={cn(
        "sticky top-[65px] z-40 border-b px-6 py-3 backdrop-blur-md",
        dark ? "border-white/8 bg-[#0e0f13]/90" : "border-gray-100 bg-white/90"
      )}>
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                activeCategory === cat.id
                  ? "text-white"
                  : dark
                  ? "text-white/45 hover:bg-white/8 hover:text-white/80"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
              )}
              style={activeCategory === cat.id ? { backgroundColor: t.primary } : undefined}
            >
              {cat.label}
            </button>
          ))}
          <span className={cn("ml-auto shrink-0 text-xs", dark ? "text-white/25" : "text-gray-400")}>
            {filtered.length} funciones
          </span>
        </div>
      </section>

      {/* Feature rows */}
      <section className={cn("px-6 py-12 md:py-16", dark ? "bg-[#0e0f13]" : "bg-[#fafafa]")}>
        <div className="mx-auto max-w-6xl space-y-6">
          {filtered.map((feature, i) => (
            <FeatureRow key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={cn("px-6 py-16 md:py-20", dark ? "bg-[#0a0b0f]" : "bg-white")}>
        <BlurFade inView>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-4xl", dark ? "text-white" : "text-gray-900")}>
              ¿Listo para probarlo?
            </h2>
            <p className={cn("mt-4 text-base", dark ? "text-white/50" : "text-gray-500")}>
              Todas estas funciones disponibles desde el primer día. Sin configuración compleja.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/app"
                className="rounded-xl px-8 py-4 text-base font-semibold text-white transition-all"
                style={{ backgroundColor: t.primary, boxShadow: `0 10px 30px -5px ${t.primary}50` }}
              >
                Empezar gratis
              </Link>
              <Link
                href="/documentacion"
                className={cn(
                  "rounded-xl border px-8 py-4 text-base font-semibold transition-all",
                  dark
                    ? "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                )}
              >
                Ver documentación →
              </Link>
            </div>
          </div>
        </BlurFade>
      </section>
    </main>
  );
}
