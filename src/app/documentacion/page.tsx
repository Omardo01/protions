"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Moon,
  Sun,
  ArrowLeft,
  Rocket,
  Columns3,
  BookOpen,
  Clock,
  Lock,
  Search,
  ChevronRight,
  FileText,
  Zap,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";

/* ─── Sidebar ─── */

const sidebarSections = [
  {
    title: "Primeros pasos",
    icon: Rocket,
    items: [
      { id: "intro",      label: "¿Qué es Protions?" },
      { id: "quickstart", label: "Inicio rápido" },
      { id: "navegacion", label: "Cómo moverse por la app" },
    ],
  },
  {
    title: "Proyectos y tareas",
    icon: Columns3,
    items: [
      { id: "proyectos",  label: "Crear un proyecto" },
      { id: "kanban",     label: "Tablero Kanban" },
      { id: "tareas",     label: "Crear y editar tareas" },
      { id: "tabla",      label: "Vista de tabla" },
    ],
  },
  {
    title: "Apuntes",
    icon: BookOpen,
    items: [
      { id: "notas",      label: "Crear apuntes" },
      { id: "categorias", label: "Categorías y etiquetas" },
      { id: "exportar",   label: "Exportar notas" },
    ],
  },
  {
    title: "Productividad",
    icon: Clock,
    items: [
      { id: "pomodoro",   label: "Temporizador Pomodoro" },
      { id: "calendario", label: "Calendario de eventos" },
      { id: "horario",    label: "Horario semanal" },
    ],
  },
  {
    title: "Tu cuenta",
    icon: Lock,
    items: [
      { id: "darkmode",   label: "Modo oscuro" },
      { id: "cuenta",     label: "Gestionar tu cuenta" },
    ],
  },
];

/* ─── Tipos de bloque ─── */

type DocBlock =
  | { type: "text";    content: string }
  | { type: "heading"; content: string }
  | { type: "steps";   items: string[] }
  | { type: "tip";     content: string }
  | { type: "warning"; content: string }
  | { type: "grid";    items: { icon: string; title: string; desc: string }[] };

/* ─── Contenido de artículos ─── */

const docBlocks: Record<string, DocBlock[]> = {

  /* ── Primeros pasos ── */

  intro: [
    { type: "text", content: "Protions es tu espacio personal para tener proyectos, tareas, apuntes, calendario y horario en un solo lugar. Sin apps dispersas, sin perder tiempo buscando." },
    { type: "grid", items: [
      { icon: "🗂️", title: "Proyectos",   desc: "Tableros visuales para organizar tu trabajo" },
      { icon: "📚", title: "Apuntes",      desc: "Notas con categorías, colores y exportación" },
      { icon: "⏱️", title: "Pomodoro",     desc: "Temporizador flotante siempre a mano" },
      { icon: "📅", title: "Calendario",   desc: "Eventos y tareas en una vista unificada" },
    ]},
    { type: "heading", content: "¿Para quién es?" },
    { type: "text", content: "Protions está pensado para estudiantes universitarios, freelancers y cualquier persona que quiera dejar de perder tiempo buscando dónde están sus cosas. No necesitas experiencia técnica — si sabes usar el móvil, sabes usar Protions." },
    { type: "tip", content: "Puedes empezar a usarlo de inmediato sin crear cuenta. Entra en /app y empieza a explorar con los datos de ejemplo que ya vienen cargados." },
  ],

  quickstart: [
    { type: "text", content: "En dos minutos puedes tener tu primer proyecto listo. Sigue estos pasos:" },
    { type: "steps", items: [
      "Abre la app desde el botón 'Entrar' del menú superior",
      "En el sidebar izquierdo verás proyectos de ejemplo — puedes usarlos o crear el tuyo",
      "Para crear uno nuevo, pulsa el ícono '+' al final del sidebar",
      "Elige un emoji y escribe el nombre de tu proyecto",
      "Una vez creado, pulsa '+' dentro de cualquier columna para añadir tu primera tarea",
      "Rellena el título, elige la prioridad y listo — ya tienes tu primer tablero activo",
    ]},
    { type: "tip", content: "Si solo quieres tomar notas rápidas, ve directamente a la vista 'Apuntes' desde el sidebar, sin necesidad de crear un proyecto." },
  ],

  navegacion: [
    { type: "text", content: "La app tiene tres zonas: el sidebar izquierdo, la barra superior y el área de contenido central. Aquí te explicamos cada una." },
    { type: "heading", content: "Sidebar" },
    { type: "text", content: "Es el panel izquierdo donde encuentras todos tus proyectos y las vistas globales como Calendario, Horario y Apuntes. Puedes colapsarlo para ganar espacio — quedará solo con íconos. En móvil se abre como un panel deslizable desde el botón de menú." },
    { type: "heading", content: "Barra superior" },
    { type: "text", content: "Muestra en qué proyecto y vista estás. También tiene la búsqueda global — escribe ahí para encontrar tareas de cualquier proyecto al instante. En desktop también puedes cambiar entre vista Kanban y Tabla desde ahí." },
    { type: "heading", content: "Vistas disponibles" },
    { type: "grid", items: [
      { icon: "🗃️", title: "Kanban",     desc: "Tablero por columnas con drag & drop" },
      { icon: "📊", title: "Dashboard",  desc: "Resumen de estadísticas del proyecto" },
      { icon: "🔢", title: "Tabla",      desc: "Todas las tareas en filas ordenables" },
      { icon: "📅", title: "Calendario", desc: "Eventos y tareas agrupados por semana" },
      { icon: "🕐", title: "Horario",    desc: "Bloques de clases o actividades fijas" },
      { icon: "📝", title: "Apuntes",    desc: "Grid de notas con búsqueda y filtros" },
    ]},
    { type: "warning", content: "En móvil el sidebar se oculta por defecto. Usa el botón ≡ en la barra superior para abrirlo." },
  ],

  /* ── Proyectos y tareas ── */

  proyectos: [
    { type: "text", content: "Un proyecto es un espacio de trabajo propio con sus columnas, tareas y configuración. Puedes tener tantos como necesites — uno para cada área de tu vida." },
    { type: "steps", items: [
      "En el sidebar, busca la sección de proyectos y pulsa el botón '+'",
      "Se abrirá un panel — elige un emoji que represente el proyecto",
      "Escribe el nombre del proyecto",
      "Pulsa 'Crear' y el proyecto aparecerá en el sidebar listo para usar",
    ]},
    { type: "text", content: "Todos los proyectos nuevos vienen con cuatro columnas por defecto: Backlog, Por hacer, En progreso y Hecho. Puedes añadir más o renombrarlas." },
    { type: "tip", content: "Usa emojis descriptivos para identificar proyectos de un vistazo en el sidebar: 📱 para apps, 📖 para estudios, 💼 para trabajo, etc." },
  ],

  kanban: [
    { type: "text", content: "El tablero Kanban es la vista principal de cada proyecto. Muestra tus tareas en columnas que representan etapas, y puedes moverlas arrastrando." },
    { type: "heading", content: "Las columnas por defecto" },
    { type: "grid", items: [
      { icon: "📋", title: "Backlog",      desc: "Ideas y tareas para el futuro que no son urgentes aún" },
      { icon: "✅", title: "Por hacer",    desc: "Tareas priorizadas que tienes que hacer pronto" },
      { icon: "🔄", title: "En progreso",  desc: "En lo que estás trabajando ahora mismo" },
      { icon: "🏁", title: "Hecho",        desc: "Completadas — quédate con esa sensación" },
    ]},
    { type: "heading", content: "Mover tareas" },
    { type: "text", content: "Arrastra cualquier tarjeta y suéltala en otra columna para cambiar su estado. También puedes abrir la tarea y cambiar la columna desde el formulario de edición." },
    { type: "tip", content: "Si tienes muchas tareas, cambia a la Vista de tabla desde la barra superior para ver todo en una sola lista ordenada." },
  ],

  tareas: [
    { type: "text", content: "Las tareas son el núcleo de Protions. Cada una tiene un título, descripción, prioridad, persona asignada y fecha límite." },
    { type: "steps", items: [
      "Pulsa el botón '+' en cualquier columna del tablero Kanban",
      "Escribe el título de la tarea — sé concreto: 'Preparar presentación del martes' es mejor que 'Presentación'",
      "Añade una descripción si la tarea necesita más contexto",
      "Elige la prioridad: Urgente (rojo), Alta (naranja), Media (amarillo) o Baja (verde)",
      "Si trabajas en equipo, asigna la tarea a alguien",
      "Añade una fecha límite para no olvidarte",
      "Pulsa 'Crear tarea'",
    ]},
    { type: "warning", content: "Las tareas con prioridad 'Urgente' aparecen en rojo destacado. Úsala solo para lo que de verdad no puede esperar." },
  ],

  tabla: [
    { type: "text", content: "La vista de tabla muestra todas las tareas del proyecto en formato de lista, con columnas que puedes ordenar. Es perfecta para revisar el estado global de un proyecto." },
    { type: "grid", items: [
      { icon: "↕️", title: "Ordenar",          desc: "Haz clic en el encabezado de cualquier columna para ordenar" },
      { icon: "🏷️", title: "Filtrar prioridad", desc: "Muestra solo las tareas de una prioridad concreta" },
      { icon: "📊", title: "Filtrar estado",    desc: "Ver solo las tareas de una columna determinada" },
      { icon: "🔄", title: "Cambiar vista",     desc: "Alterna entre Kanban y Tabla desde la barra superior" },
    ]},
    { type: "tip", content: "La vista de tabla es ideal para reuniones de equipo: puedes ver de un vistazo qué está en progreso, qué está bloqueado y qué ya se completó." },
  ],

  /* ── Apuntes ── */

  notas: [
    { type: "text", content: "Los apuntes de Protions son más que un bloc de notas. Tienen categoría, materia, color, etiquetas y opciones de exportación." },
    { type: "steps", items: [
      "Ve a 'Apuntes' en el sidebar",
      "Pulsa el botón 'Nueva nota'",
      "Elige la categoría que mejor describe la nota (Clase, Idea, Resumen...)",
      "Escribe el título y, si aplica, la materia a la que pertenece",
      "Escribe el contenido de la nota en el área de texto",
      "Añade etiquetas escribiendo y pulsando Enter o coma",
      "Elige un color de fondo para reconocerla visualmente",
      "Si es importante, activa el pin para que aparezca siempre arriba",
    ]},
    { type: "tip", content: "Las notas fijadas aparecen en su propia sección 'Fijados' en la parte superior del grid, sin importar cuántas notas tengas." },
  ],

  categorias: [
    { type: "text", content: "Cada apunte pertenece a una categoría que le da contexto rápido. Además puedes añadir etiquetas propias para organizarlos todavía mejor." },
    { type: "grid", items: [
      { icon: "📖", title: "Clase",    desc: "Apuntes tomados en clase o durante una conferencia" },
      { icon: "🙋", title: "Personal", desc: "Reflexiones, metas o pensamientos personales" },
      { icon: "💡", title: "Idea",     desc: "Ideas que no quieres que se te escapen" },
      { icon: "📝", title: "Resumen",  desc: "Síntesis de un tema que estás estudiando" },
      { icon: "✔️", title: "Tarea",    desc: "Entregas, actividades o pendientes con texto" },
      { icon: "📌", title: "Otro",     desc: "Cualquier cosa que no encaje en las anteriores" },
    ]},
    { type: "heading", content: "Etiquetas" },
    { type: "text", content: "Las etiquetas son palabras clave libres que tú defines. Por ejemplo: 'examen', 'urgente', 'segundo parcial'. Escribe la etiqueta y pulsa Enter o coma para añadirla. Puedes añadir tantas como quieras a cada nota." },
    { type: "tip", content: "Usa las mismas etiquetas en notas relacionadas para encontrarlas rápidamente con la búsqueda." },
  ],

  exportar: [
    { type: "text", content: "Puedes exportar cualquier apunte como imagen o documento para compartirlo, imprimirlo o guardarlo fuera de la app." },
    { type: "steps", items: [
      "Busca la nota que quieres exportar en el grid de Apuntes",
      "Pulsa el menú '⋯' que aparece en la esquina superior derecha de la tarjeta",
      "Selecciona 'Exportar'",
      "Se abrirá un panel con una vista previa de la nota",
      "Elige el tema visual: Claro, Oscuro, Papel u Océano",
      "Pulsa 'Descargar PNG' para obtenerla como imagen, o 'Descargar PDF' para un documento A4",
    ]},
    { type: "grid", items: [
      { icon: "☀️", title: "Claro",  desc: "Fondo blanco, ideal para imprimir" },
      { icon: "🌙", title: "Oscuro", desc: "Fondo oscuro, perfecto para compartir en redes" },
      { icon: "📄", title: "Papel",  desc: "Aspecto de hoja de cuaderno con textura" },
      { icon: "🌊", title: "Océano", desc: "Gradiente azul con estilo de marca Protions" },
    ]},
    { type: "tip", content: "El PNG tiene alta resolución — se ve nítido tanto en pantalla como impreso. El PDF viene en formato A4 listo para entregar." },
  ],

  /* ── Productividad ── */

  pomodoro: [
    { type: "text", content: "El temporizador Pomodoro de Protions está siempre visible en la esquina inferior derecha de la app, sin importar en qué vista estés. No necesitas salir de lo que estás haciendo para usarlo." },
    { type: "heading", content: "¿Cómo funciona el método Pomodoro?" },
    { type: "text", content: "La idea es simple: trabajas con foco total durante un bloque de tiempo, luego tomas un descanso corto. Repetir esto varias veces al día aumenta tu concentración y evita el agotamiento." },
    { type: "grid", items: [
      { icon: "🍅", title: "25 minutos", desc: "Sesión clásica para tareas cotidianas" },
      { icon: "⚡", title: "45 minutos", desc: "Para trabajo profundo o estudio de temas complejos" },
      { icon: "🔥", title: "90 minutos", desc: "Bloque de máxima concentración para proyectos exigentes" },
    ]},
    { type: "steps", items: [
      "Pulsa el ícono del temporizador en la esquina inferior derecha",
      "Elige el preset que mejor se adapte a tu tarea (25, 45 o 90 min)",
      "Pulsa el botón de play para arrancar",
      "Trabaja sin interrupciones hasta que suene",
      "Cuando acabe, el temporizador cambia automáticamente al tiempo de descanso",
      "Puedes minimizarlo a una pequeña barra para no distraerte mientras trabajas",
    ]},
    { type: "tip", content: "Minimiza el widget con el botón de flecha — se convierte en una pequeña píldora en la esquina que muestra el tiempo restante sin estorbar." },
  ],

  calendario: [
    { type: "text", content: "El calendario de Protions te permite ver tus eventos y tareas en una vista temporal, para que sepas qué te espera cada semana." },
    { type: "heading", content: "¿Qué ves en el calendario?" },
    { type: "text", content: "A la izquierda verás tus tareas de proyectos agrupadas por semana. A la derecha hay un mini-calendario mensual y la lista de próximos eventos que hayas creado." },
    { type: "steps", items: [
      "Ve a 'Calendario' en el sidebar",
      "Para crear un evento, pulsa el botón '+' de la sección de eventos",
      "Escribe el título del evento",
      "Elige la fecha, la hora y un color identificativo",
      "Añade una descripción si quieres recordar más detalles",
      "Pulsa 'Guardar' y el evento aparecerá en la semana correspondiente",
    ]},
    { type: "warning", content: "Los eventos del calendario son independientes de las tareas de proyectos. Los eventos son para compromisos con fecha y hora fija (reuniones, entregas, exámenes)." },
  ],

  horario: [
    { type: "text", content: "El horario semanal es para actividades que se repiten siempre en el mismo horario, como las clases de la semana o bloques de trabajo fijos." },
    { type: "steps", items: [
      "Ve a 'Horario' en el sidebar",
      "Pulsa '+' para añadir un nuevo bloque",
      "Escribe el nombre de la materia o actividad",
      "Selecciona el día de la semana",
      "Elige la hora de inicio y de fin",
      "Opcionalmente añade el aula o lugar y el nombre del profesor o responsable",
      "Elige un color para identificar esa materia de un vistazo",
    ]},
    { type: "tip", content: "Asigna el mismo color a todos los bloques de una misma materia. Así reconoces tu semana al instante sin tener que leer cada bloque." },
  ],

  /* ── Tu cuenta ── */

  darkmode: [
    { type: "text", content: "Protions tiene modo oscuro completo — no es solo un fondo negro, toda la interfaz cambia: sidebar, tarjetas, modales, calendario, apuntes y el propio landing." },
    { type: "steps", items: [
      "En el sidebar, baja hasta el icono de ajustes ⚙️ (junto a tu avatar)",
      "Se abrirá el panel de Configuración",
      "En la sección 'Apariencia' elige entre Claro, Oscuro o Sistema",
      "Sistema detecta automáticamente la preferencia de tu dispositivo",
    ]},
    { type: "heading", content: "Toggle rápido" },
    { type: "text", content: "También puedes cambiar de modo oscuro a claro (y viceversa) directamente desde el botón de sol/luna que aparece en la barra superior del landing y en las páginas de Funcionalidades y Documentación." },
    { type: "tip", content: "Si eliges 'Sistema', la app cambiará automáticamente al oscurecer o aclarar la pantalla de tu dispositivo, sin que tengas que hacer nada." },
  ],

  cuenta: [
    { type: "text", content: "Desde el panel de ajustes puedes personalizar tu experiencia en Protions y gestionar tus preferencias." },
    { type: "heading", content: "Acceder a los ajustes" },
    { type: "text", content: "Pulsa el ícono ⚙️ que aparece junto a tu avatar en la parte inferior del sidebar. Si el sidebar está colapsado, el ícono de ajustes sigue visible en el menú de íconos." },
    { type: "heading", content: "¿Qué puedes hacer?" },
    { type: "grid", items: [
      { icon: "🎨", title: "Apariencia",   desc: "Cambia entre modo claro, oscuro o sistema" },
      { icon: "🌊", title: "Tema de color", desc: "El color de acento Ocean personaliza botones y elementos destacados" },
      { icon: "👤", title: "Tu perfil",    desc: "Tu nombre y avatar aparecen en las tareas que se te asignan" },
      { icon: "🔔", title: "Notificaciones", desc: "Próximamente: avisos de fechas límite y menciones" },
    ]},
    { type: "warning", content: "Actualmente Protions funciona con datos locales. Próximamente podrás crear una cuenta para sincronizar todo entre dispositivos." },
  ],
};

/* ─── CodeBlock (solo para snippets de texto, no código) ─── */

function InlineCode({ text }: { text: string }) {
  const { dark } = useDarkMode();
  return (
    <code className={cn(
      "rounded px-1.5 py-0.5 font-mono text-sm",
      dark ? "bg-white/8 text-white/70" : "bg-gray-100 text-gray-700"
    )}>
      {text}
    </code>
  );
}

/* ─── DocRenderer ─── */

function DocRenderer({ blocks }: { blocks: DocBlock[] }) {
  const { dark } = useDarkMode();
  const t = useTheme();

  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        if (block.type === "text") {
          return (
            <p key={i} className={cn("text-base leading-relaxed", dark ? "text-white/65" : "text-gray-600")}>
              {block.content}
            </p>
          );
        }
        if (block.type === "heading") {
          return (
            <h3 key={i} className={cn("pt-2 text-lg font-bold", dark ? "text-white" : "text-gray-900")}>
              {block.content}
            </h3>
          );
        }
        if (block.type === "steps") {
          return (
            <ol key={i} className="space-y-3">
              {block.items.map((step, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: t.primary }}
                  >
                    {j + 1}
                  </span>
                  <span className={cn("pt-0.5 text-sm leading-relaxed", dark ? "text-white/65" : "text-gray-600")}>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === "tip") {
          return (
            <div key={i} className={cn(
              "flex gap-3 rounded-xl border p-4",
              dark ? "border-emerald-500/20 bg-emerald-500/8" : "border-emerald-200 bg-emerald-50"
            )}>
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p className={cn("text-sm leading-relaxed", dark ? "text-emerald-300/80" : "text-emerald-700")}>
                {block.content}
              </p>
            </div>
          );
        }
        if (block.type === "warning") {
          return (
            <div key={i} className={cn(
              "flex gap-3 rounded-xl border p-4",
              dark ? "border-amber-500/20 bg-amber-500/8" : "border-amber-200 bg-amber-50"
            )}>
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <p className={cn("text-sm leading-relaxed", dark ? "text-amber-300/80" : "text-amber-700")}>
                {block.content}
              </p>
            </div>
          );
        }
        if (block.type === "grid") {
          return (
            <div key={i} className="grid gap-3 sm:grid-cols-2">
              {block.items.map((item) => (
                <div
                  key={item.title}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-4",
                    dark ? "border-white/8 bg-[#1c1e28]" : "border-gray-200 bg-gray-50"
                  )}
                >
                  <span className="text-xl leading-none">{item.icon}</span>
                  <div>
                    <p className={cn("text-sm font-semibold", dark ? "text-white/85" : "text-gray-800")}>
                      {item.title}
                    </p>
                    <p className={cn("text-xs leading-relaxed", dark ? "text-white/45" : "text-gray-500")}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

/* ─── PageHeader ─── */

function PageHeader() {
  const t = useTheme();
  const { dark, toggle } = useDarkMode();

  return (
    <header className={cn(
      "sticky top-0 z-50 backdrop-blur-md border-b",
      dark ? "bg-[#0e0f13]/90 border-white/8" : "bg-white/85 border-gray-100"
    )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-all",
              dark ? "text-white/50 hover:bg-white/8 hover:text-white" : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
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
            <span className={cn("text-base font-bold", dark ? "text-white" : "text-gray-900")}>Protions</span>
            <ChevronRight className={cn("h-3.5 w-3.5", dark ? "text-white/20" : "text-gray-300")} />
            <span className={cn("text-base font-semibold", dark ? "text-white/60" : "text-gray-500")}>Documentación</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
              dark ? "bg-white/8 text-white/60 hover:bg-white/15 hover:text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700"
            )}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            href="/app"
            className="rounded-xl px-5 py-2 text-sm font-semibold text-white"
            style={{ backgroundColor: t.primary }}
          >
            Abrir app
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ─── Page ─── */

export default function DocumentacionPage() {
  const { dark } = useDarkMode();
  const t = useTheme();
  const [activeId, setActiveId] = useState("intro");
  const [search, setSearch] = useState("");

  const allItems = sidebarSections.flatMap((s) => s.items);

  const filteredSections = search
    ? sidebarSections
        .map((s) => ({
          ...s,
          items: s.items.filter((item) =>
            item.label.toLowerCase().includes(search.toLowerCase())
          ),
        }))
        .filter((s) => s.items.length > 0)
    : sidebarSections;

  const activeBlocks = docBlocks[activeId] ?? [];
  const activeLabel  = allItems.find((i) => i.id === activeId)?.label ?? "Documentación";

  const currentIdx = allItems.findIndex((i) => i.id === activeId);
  const prevItem   = allItems[currentIdx - 1];
  const nextItem   = allItems[currentIdx + 1];

  const headings = activeBlocks.filter((b): b is { type: "heading"; content: string } => b.type === "heading");

  return (
    <main className={cn("min-h-screen", dark ? "bg-[#0e0f13] text-white" : "bg-white text-gray-900")}>
      <PageHeader />

      <div className="mx-auto flex max-w-7xl">

        {/* ── Sidebar izquierdo ── */}
        <aside className={cn(
          "sticky top-[65px] hidden h-[calc(100vh-65px)] w-60 shrink-0 overflow-y-auto border-r p-5 lg:block",
          dark ? "border-white/8 bg-[#0e0f13]" : "border-gray-100 bg-white"
        )}>
          {/* Búsqueda */}
          <div className={cn(
            "mb-5 flex items-center gap-2 rounded-xl border px-3 py-2",
            dark ? "border-white/8 bg-white/5" : "border-gray-200 bg-gray-50"
          )}>
            <Search className={cn("h-3.5 w-3.5 shrink-0", dark ? "text-white/30" : "text-gray-400")} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar guía..."
              className={cn(
                "w-full bg-transparent text-sm outline-none",
                dark ? "placeholder:text-white/25 text-white" : "placeholder:text-gray-400 text-gray-800"
              )}
            />
          </div>

          {/* Nav */}
          <nav className="space-y-5">
            {filteredSections.map((section) => {
              const SIcon = section.icon;
              return (
                <div key={section.title}>
                  <div className={cn(
                    "mb-1.5 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-widest",
                    dark ? "text-white/25" : "text-gray-400"
                  )}>
                    <SIcon className="h-3 w-3" />
                    {section.title}
                  </div>
                  <ul className="space-y-0.5">
                    {section.items.map((item) => (
                      <li key={item.id}>
                        <button
                          onClick={() => { setActiveId(item.id); setSearch(""); }}
                          className={cn(
                            "w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition-all",
                            activeId === item.id
                              ? "text-white"
                              : dark
                              ? "text-white/45 hover:bg-white/5 hover:text-white/75"
                              : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                          )}
                          style={activeId === item.id ? { backgroundColor: t.primary } : undefined}
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* ── Contenido ── */}
        <div className="min-w-0 flex-1 px-6 py-10 md:px-12">
          <BlurFade inView key={activeId} delay={0}>

            {/* Título */}
            <div className="mb-8">
              <h1 className={cn("text-3xl font-bold tracking-tight md:text-4xl", dark ? "text-white" : "text-gray-900")}>
                {activeLabel}
              </h1>
              <div className={cn("mt-4 h-px", dark ? "bg-white/8" : "bg-gray-100")} />
            </div>

            {/* Contenido del artículo */}
            <DocRenderer blocks={activeBlocks} />

            {/* Anterior / Siguiente */}
            <div className={cn("mt-14 flex items-center justify-between border-t pt-8", dark ? "border-white/8" : "border-gray-100")}>
              {prevItem ? (
                <button
                  onClick={() => setActiveId(prevItem.id)}
                  className={cn(
                    "group flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-all",
                    dark
                      ? "border-white/8 bg-white/3 text-white/55 hover:bg-white/8 hover:text-white"
                      : "border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                  )}
                >
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                  <div className="text-left">
                    <p className={cn("text-[10px] uppercase tracking-widest", dark ? "text-white/25" : "text-gray-400")}>Anterior</p>
                    <p>{prevItem.label}</p>
                  </div>
                </button>
              ) : <div />}

              {nextItem && (
                <button
                  onClick={() => setActiveId(nextItem.id)}
                  className={cn(
                    "group flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-all",
                    dark
                      ? "border-white/8 bg-white/3 text-white/55 hover:bg-white/8 hover:text-white"
                      : "border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                  )}
                >
                  <div className="text-right">
                    <p className={cn("text-[10px] uppercase tracking-widest", dark ? "text-white/25" : "text-gray-400")}>Siguiente</p>
                    <p>{nextItem.label}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              )}
            </div>
          </BlurFade>
        </div>

        {/* ── TOC derecho ── */}
        <aside className={cn(
          "sticky top-[65px] hidden h-[calc(100vh-65px)] w-52 shrink-0 overflow-y-auto p-6 xl:block",
          dark ? "bg-[#0e0f13]" : "bg-white"
        )}>
          <p className={cn("mb-3 text-[11px] font-bold uppercase tracking-widest", dark ? "text-white/25" : "text-gray-400")}>
            En esta guía
          </p>
          <ul className="space-y-1.5">
            {headings.length > 0 ? headings.map((b) => (
              <li key={b.content}>
                <span className={cn("text-xs leading-relaxed", dark ? "text-white/40" : "text-gray-500")}>
                  — {b.content}
                </span>
              </li>
            )) : (
              <li>
                <span className={cn("text-xs", dark ? "text-white/25" : "text-gray-400")}>Guía directa</span>
              </li>
            )}
          </ul>

          {/* Widget ayuda */}
          <div className={cn("mt-8 rounded-xl border p-4", dark ? "border-white/8 bg-[#161820]" : "border-gray-100 bg-gray-50")}>
            <div className="mb-2 flex items-center gap-2">
              <FileText className={cn("h-3.5 w-3.5", dark ? "text-white/35" : "text-gray-400")} />
              <span className={cn("text-xs font-semibold", dark ? "text-white/55" : "text-gray-600")}>
                ¿Tienes dudas?
              </span>
            </div>
            <p className={cn("mb-3 text-[11px] leading-relaxed", dark ? "text-white/30" : "text-gray-400")}>
              Si algo no queda claro, escríbenos y lo mejoramos.
            </p>
            <a
              href="mailto:hola@protions.app"
              className="text-[11px] font-semibold transition-opacity hover:opacity-70"
              style={{ color: t.primary }}
            >
              Contactar →
            </a>
          </div>
        </aside>

      </div>
    </main>
  );
}
