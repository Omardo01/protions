"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NoteCategory } from "@/lib/sample-data";

/* ══════════════════════════════════════════
   Template definitions
══════════════════════════════════════════ */
export interface NoteTemplate {
  id: string;
  label: string;
  emoji: string;
  description: string;
  category: NoteCategory;
  color: string;
  accentColor: string;
  accentBg: string;
  title: string;
  content: string;
  tags: string[];
}

export const NOTE_TEMPLATES: NoteTemplate[] = [
  {
    id: "clase",
    label: "Apunte de clase",
    emoji: "📖",
    description: "Estructura ideal para tomar notas durante una clase",
    category: "clase",
    color: "#eff6ff",
    accentColor: "#427EC7",
    accentBg: "from-blue-500 to-indigo-600",
    title: "Clase — [Materia]",
    content: `## 📅 Fecha
[Fecha de hoy]

## 🎯 Tema
[Tema principal de la clase]

## 📝 Conceptos clave
-
-
-

## 💡 Explicación del profesor
[Notas de la explicación]

## 🔗 Relación con temas anteriores
[¿Cómo conecta con lo visto antes?]

## ❓ Dudas
-

## 📚 Tarea / Para repasar
- Páginas:
- Ejercicios: `,
    tags: ["clase", "apuntes"],
  },

  {
    id: "resumen",
    label: "Resumen de capítulo",
    emoji: "📄",
    description: "Para sintetizar libros o capítulos de manera estructurada",
    category: "resumen",
    color: "#f5f3ff",
    accentColor: "#7c3aed",
    accentBg: "from-violet-500 to-purple-600",
    title: "Resumen — [Capítulo/Libro]",
    content: `## 📘 Fuente
Libro / Capítulo:
Páginas:

## 💬 Idea principal
[En 1-2 oraciones, la idea central]

## 🗂️ Ideas secundarias
1.
2.
3.

## 📊 Conceptos importantes
| Término | Definición |
|---------|------------|
|         |            |
|         |            |

## 🔑 Citas relevantes
> "[Cita textual importante]"

## 🧠 Mi reflexión
[¿Qué aprendiste? ¿Qué te pareció más valioso?]`,
    tags: ["resumen", "lectura"],
  },

  {
    id: "laboratorio",
    label: "Reporte de laboratorio",
    emoji: "🧪",
    description: "Plantilla completa para reportes de prácticas de lab",
    category: "clase",
    color: "#ecfdf5",
    accentColor: "#059669",
    accentBg: "from-emerald-500 to-teal-600",
    title: "Lab — [Nombre de la práctica]",
    content: `## 🎯 Objetivo
[¿Qué se busca demostrar o lograr?]

## 📐 Hipótesis
[¿Qué crees que va a pasar y por qué?]

## 🛠️ Materiales
-
-
-

## 📋 Procedimiento
1.
2.
3.

## 📊 Resultados
| Medición | Valor | Unidad |
|----------|-------|--------|
|          |       |        |

## 📈 Análisis de datos
[Interpreta los resultados obtenidos]

## ✅ Conclusiones
[¿Se cumplió la hipótesis? ¿Qué aprendiste?]

## ⚠️ Fuentes de error
- `,
    tags: ["laboratorio", "ciencias"],
  },

  {
    id: "examen",
    label: "Preparación de examen",
    emoji: "📝",
    description: "Organiza tu estudio antes de un examen",
    category: "resumen",
    color: "#fff7ed",
    accentColor: "#ea580c",
    accentBg: "from-orange-500 to-red-500",
    title: "Examen — [Materia] [Fecha]",
    content: `## 📅 Fecha del examen
[Fecha]

## 📚 Temas a estudiar
- [ ]
- [ ]
- [ ]
- [ ]

## ⭐ Temas más importantes (según el profe)
-
-

## 🧠 Conceptos que me cuestan
-
-

## 📝 Fórmulas / Datos clave
[Fórmulas o datos que debo memorizar]

## 🔁 Plan de repaso
| Día | Tema | Hecho |
|-----|------|-------|
|     |      | [ ]   |
|     |      | [ ]   |

## 💡 Tips para el examen
- `,
    tags: ["examen", "repaso"],
  },

  {
    id: "idea",
    label: "Lluvia de ideas",
    emoji: "💡",
    description: "Captura y organiza tus ideas libremente",
    category: "idea",
    color: "#fefce8",
    accentColor: "#ca8a04",
    accentBg: "from-yellow-400 to-amber-500",
    title: "💡 [Nombre de la idea]",
    content: `## 🌟 La idea
[Describe la idea en pocas palabras]

## 🤔 ¿Por qué es buena?
-
-

## 🚧 Desafíos / Problemas
-
-

## 📌 Recursos que necesito
-

## 🔜 Próximos pasos
1.
2.
3.

## 🗒️ Notas adicionales
[Cualquier cosa que quieras agregar]`,
    tags: ["idea", "brainstorm"],
  },

  {
    id: "semanal",
    label: "Plan semanal",
    emoji: "📅",
    description: "Organiza tus tareas y metas de la semana",
    category: "personal",
    color: "#f0fdf4",
    accentColor: "#059669",
    accentBg: "from-green-500 to-emerald-600",
    title: "Semana del [Fecha]",
    content: `## 🎯 Meta principal de la semana
[¿Qué es lo más importante que debes lograr?]

## 📋 Tareas por día

### Lunes
- [ ]
- [ ]

### Martes
- [ ]
- [ ]

### Miércoles
- [ ]
- [ ]

### Jueves
- [ ]
- [ ]

### Viernes
- [ ]
- [ ]

## 📚 Lecturas / Entregas de la semana
| Materia | Entrega | Fecha |
|---------|---------|-------|
|         |         |       |

## 💪 Hábitos a mantener
- [ ] Ejercicio
- [ ] 8h de sueño
- [ ] Repaso diario

## 🔋 Nota de energía al final de semana
[1-5 estrellas] ⭐`,
    tags: ["planificación", "semana"],
  },

  {
    id: "proyecto",
    label: "Proyecto / Trabajo",
    emoji: "🏗️",
    description: "Para documentar y planear un proyecto académico",
    category: "tarea",
    color: "#fdf4ff",
    accentColor: "#7c3aed",
    accentBg: "from-purple-500 to-fuchsia-600",
    title: "Proyecto — [Nombre]",
    content: `## 📌 Descripción general
[¿De qué trata el proyecto?]

## 👥 Equipo
-
-

## 📅 Fechas importantes
| Hito | Fecha | Estado |
|------|-------|--------|
| Entrega borrador |  | [ ] |
| Revisión |  | [ ] |
| Entrega final |  | [ ] |

## 🛠️ Herramientas / Stack
-

## 📁 Estructura del proyecto
\`\`\`
/
├──
└──
\`\`\`

## ✅ Tareas pendientes
- [ ]
- [ ]
- [ ]

## 🔗 Links y recursos
-

## 📝 Notas del equipo
[Decisiones y acuerdos importantes]`,
    tags: ["proyecto", "equipo"],
  },

  {
    id: "reunion",
    label: "Minuta de reunión",
    emoji: "🤝",
    description: "Documenta acuerdos y puntos de una reunión o asesoría",
    category: "otro",
    color: "#f0fdfa",
    accentColor: "#0891b2",
    accentBg: "from-cyan-500 to-blue-600",
    title: "Reunión — [Nombre] [Fecha]",
    content: `## 📅 Datos
- **Fecha:**
- **Hora:**
- **Lugar / Plataforma:**
- **Asistentes:**

## 📋 Agenda
1.
2.
3.

## 🗣️ Puntos discutidos

### Punto 1
[Resumen de lo discutido]

### Punto 2
[Resumen de lo discutido]

## ✅ Acuerdos y compromisos
| Responsable | Tarea | Fecha límite |
|-------------|-------|--------------|
|             |       |              |

## ❓ Preguntas pendientes
-

## 📌 Próxima reunión
- **Fecha:**
- **Temas:** `,
    tags: ["reunión", "acuerdos"],
  },
];

/* ══════════════════════════════════════════
   Template Card
══════════════════════════════════════════ */
function TemplateCard({
  template,
  onSelect,
}: {
  template: NoteTemplate;
  onSelect: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-transparent p-4 text-left transition-all hover:border-gray-200 hover:shadow-lg"
      style={{ backgroundColor: template.color }}
    >
      {/* Accent top bar */}
      <div
        className={cn("absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-gradient-to-r opacity-0 transition-opacity group-hover:opacity-100", template.accentBg)}
      />

      {/* Emoji + label */}
      <div className="mb-2 flex items-center gap-2">
        <span
          className={cn("flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br text-[18px] shadow-sm", template.accentBg)}
        >
          {template.emoji}
        </span>
        <span className="text-[13px] font-bold text-gray-900">{template.label}</span>
      </div>

      {/* Description */}
      <p className="mb-3 text-[11px] leading-relaxed text-gray-500">{template.description}</p>

      {/* Tags preview */}
      <div className="flex flex-wrap gap-1">
        {template.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full px-2 py-0.5 text-[10px] font-medium text-white"
            style={{ backgroundColor: template.accentColor + "cc" }}
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Hover arrow */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1">
        <div
          className={cn("flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-white text-[11px] font-bold shadow-md", template.accentBg)}
        >
          →
        </div>
      </div>
    </motion.button>
  );
}

/* ══════════════════════════════════════════
   Template Picker Modal
══════════════════════════════════════════ */
export function NoteTemplatePicker({
  onSelect,
  onClose,
}: {
  onSelect: (template: NoteTemplate) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center p-4 md:items-center md:p-8"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 340, damping: 28 }}
        className="relative z-10 flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        style={{ maxHeight: "85vh" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h2 className="text-[16px] font-bold text-gray-900">
              Plantillas de apuntes
            </h2>
            <p className="text-[12px] text-gray-400 mt-0.5">
              Elige una plantilla para empezar rápido
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-all hover:bg-gray-200 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* Blank option */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelect({
              id: "blank",
              label: "En blanco",
              emoji: "📄",
              description: "",
              category: "personal",
              color: "#ffffff",
              accentColor: "#6b7280",
              accentBg: "from-gray-400 to-gray-500",
              title: "",
              content: "",
              tags: [],
            })}
            className="mb-4 flex w-full items-center gap-3 rounded-2xl border-2 border-dashed border-gray-200 px-4 py-3 text-left text-[13px] text-gray-400 transition-all hover:border-gray-300 hover:text-gray-600"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gray-100 text-base">
              ✨
            </span>
            <div>
              <p className="font-semibold text-gray-700">Apunte en blanco</p>
              <p className="text-[11px] text-gray-400">Empieza desde cero</p>
            </div>
          </motion.button>

          {/* Section label */}
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
            Plantillas
          </p>

          {/* Template grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {NOTE_TEMPLATES.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                onSelect={() => onSelect(tpl)}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
