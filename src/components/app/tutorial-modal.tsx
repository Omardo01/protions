"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  BarChart3,
  CalendarDays,
  Clock,
  NotebookPen,
  Timer,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { cn } from "@/lib/utils";

/* ── Mini illustrations ── */

function KanbanIllustration({ primary, dark }: { primary: string; dark: boolean }) {
  const cols = [
    { label: "Backlog", color: "#94a3b8", tasks: [0.8, 0.5, 0.9] },
    { label: "En progreso", color: primary, tasks: [0.7, 0.55] },
    { label: "Hecho", color: "#22c55e", tasks: [0.6, 0.85, 0.45, 0.7] },
  ];
  return (
    <div className="flex gap-2.5 w-full">
      {cols.map((col) => (
        <div key={col.label} className="flex flex-1 flex-col gap-1.5">
          <div className="flex items-center gap-1 mb-0.5">
            <div className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: col.color }} />
            <span className={cn("text-[9px] font-semibold truncate", dark ? "text-white/50" : "text-gray-500")}>
              {col.label}
            </span>
          </div>
          {col.tasks.map((w, i) => (
            <div
              key={i}
              className={cn("h-5 rounded-lg", dark ? "bg-white/10" : "bg-white")}
              style={{
                width: `${w * 100}%`,
                boxShadow: dark ? "none" : "0 1px 3px rgba(0,0,0,0.08)",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function DashboardIllustration({ primary, dark }: { primary: string; dark: boolean }) {
  const bars = [0.4, 0.7, 0.55, 0.9, 0.65, 0.8, 0.5];
  return (
    <div className="flex flex-col gap-2.5 w-full">
      <div className="flex gap-2">
        {[
          { label: "Tareas", value: "24", color: primary },
          { label: "Completadas", value: "18", color: "#22c55e" },
          { label: "Proyectos", value: "3", color: "#8b5cf6" },
        ].map((s) => (
          <div
            key={s.label}
            className={cn("flex-1 rounded-xl p-2", dark ? "bg-white/8" : "bg-white")}
            style={{ boxShadow: dark ? "none" : "0 1px 4px rgba(0,0,0,0.07)" }}
          >
            <div className="text-[13px] font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className={cn("text-[8px] mt-0.5", dark ? "text-white/35" : "text-gray-400")}>{s.label}</div>
          </div>
        ))}
      </div>
      <div className="flex h-12 items-end gap-1 px-1">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t"
            style={{
              height: `${h * 100}%`,
              backgroundColor: i === 3 ? primary : dark ? "rgba(255,255,255,0.12)" : "#e2e8f0",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function CalendarIllustration({ primary, dark }: { primary: string; dark: boolean }) {
  const days = ["L", "M", "X", "J", "V", "S", "D"];
  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex items-center justify-between">
        <span className={cn("text-[11px] font-semibold", dark ? "text-white/70" : "text-gray-700")}>
          Marzo 2026
        </span>
        <span
          className="rounded-full px-2 py-0.5 text-[9px] font-semibold text-white"
          style={{ backgroundColor: primary }}
        >
          3 eventos
        </span>
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((d) => (
          <div key={d} className={cn("text-center text-[9px] font-semibold pb-1", dark ? "text-white/25" : "text-gray-300")}>
            {d}
          </div>
        ))}
        {Array.from({ length: 28 }).map((_, i) => {
          const isToday = i === 9;
          const hasEvent = [4, 12, 20].includes(i);
          return (
            <div
              key={i}
              className={cn(
                "flex h-6 w-full items-center justify-center rounded-lg text-[9px] font-medium",
                isToday ? "text-white" : dark ? "text-white/40" : "text-gray-500"
              )}
              style={isToday ? { backgroundColor: primary } : undefined}
            >
              {i + 1}
              {hasEvent && !isToday && (
                <span className="absolute mt-3.5 h-1 w-1 rounded-full" style={{ backgroundColor: primary }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScheduleIllustration({ primary, dark }: { primary: string; dark: boolean }) {
  const blocks = [
    { subject: "Cálculo", time: "08:00", color: primary },
    { subject: "Programación", time: "10:00", color: "#8b5cf6" },
    { subject: "Física", time: "13:00", color: "#f59e0b" },
    { subject: "Historia", time: "15:00", color: "#22c55e" },
  ];
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {blocks.map((b) => (
        <div key={b.subject} className="flex items-center gap-2">
          <span className={cn("w-10 shrink-0 text-[9px] tabular-nums font-medium", dark ? "text-white/30" : "text-gray-400")}>
            {b.time}
          </span>
          <div
            className="flex-1 h-6 rounded-lg flex items-center px-2"
            style={{ backgroundColor: b.color + "22", borderLeft: `2.5px solid ${b.color}` }}
          >
            <span className="text-[10px] font-semibold" style={{ color: b.color }}>{b.subject}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function NotesIllustration({ primary, dark }: { primary: string; dark: boolean }) {
  const notes = [
    { title: "Cálculo Diferencial", cat: "clase", color: primary },
    { title: "Ideas del proyecto", cat: "idea", color: "#8b5cf6" },
    { title: "Resumen del parcial", cat: "resumen", color: "#f59e0b" },
  ];
  return (
    <div className="flex flex-col gap-2 w-full">
      {notes.map((n) => (
        <div
          key={n.title}
          className={cn("rounded-xl p-2.5", dark ? "bg-white/8" : "bg-white")}
          style={{
            borderLeft: `3px solid ${n.color}`,
            boxShadow: dark ? "none" : "0 1px 4px rgba(0,0,0,0.06)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className={cn("text-[10px] font-semibold truncate", dark ? "text-white/80" : "text-gray-700")}>{n.title}</span>
            <span
              className="shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-semibold text-white"
              style={{ backgroundColor: n.color + "cc" }}
            >
              {n.cat}
            </span>
          </div>
          <div className={cn("mt-1.5 h-1.5 w-2/3 rounded-full", dark ? "bg-white/10" : "bg-gray-100")} />
        </div>
      ))}
    </div>
  );
}

function PomodoroIllustration({ primary, dark }: { primary: string; dark: boolean }) {
  const r = 38;
  const circ = 2 * Math.PI * r;
  const progress = 0.65;
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="relative flex items-center justify-center">
        <svg width="110" height="110" viewBox="0 0 110 110">
          <circle cx="55" cy="55" r={r} fill="none" stroke={dark ? "rgba(255,255,255,0.07)" : "#f1f5f9"} strokeWidth="8" />
          <circle
            cx="55" cy="55" r={r}
            fill="none"
            stroke={primary}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - progress)}
            transform="rotate(-90 55 55)"
            style={{ filter: `drop-shadow(0 0 8px ${primary}80)` }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className={cn("text-xl font-bold tabular-nums", dark ? "text-white" : "text-gray-800")}>16:15</span>
          <span className={cn("text-[10px]", dark ? "text-white/40" : "text-gray-400")}>Trabajo</span>
        </div>
      </div>
      <div className="flex gap-1.5">
        {["25 min", "45 min", "90 min"].map((p, i) => (
          <div
            key={p}
            className={cn(
              "rounded-full px-2.5 py-1 text-[10px] font-semibold",
              i === 0
                ? "text-white"
                : dark ? "bg-white/8 text-white/40" : "bg-gray-100 text-gray-400"
            )}
            style={i === 0 ? { backgroundColor: primary } : undefined}
          >
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}

function WelcomeIllustration({ dark }: { dark: boolean }) {
  const features = [
    { icon: Layers, color: "#427EC7", label: "Kanban" },
    { icon: BarChart3, color: "#8b5cf6", label: "Dashboard" },
    { icon: CalendarDays, color: "#0ea5e9", label: "Calendario" },
    { icon: Clock, color: "#f59e0b", label: "Horario" },
    { icon: NotebookPen, color: "#22c55e", label: "Apuntes" },
    { icon: Timer, color: "#f43f5e", label: "Pomodoro" },
  ];
  return (
    <div className="grid grid-cols-3 gap-2 w-full">
      {features.map((f) => {
        const Icon = f.icon;
        return (
          <div
            key={f.label}
            className={cn("flex flex-col items-center gap-1.5 rounded-xl p-2.5", dark ? "bg-white/5" : "bg-white")}
            style={{ boxShadow: dark ? "none" : "0 1px 4px rgba(0,0,0,0.06)" }}
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={{ backgroundColor: f.color + "20" }}
            >
              <Icon className="h-4 w-4" style={{ color: f.color }} />
            </div>
            <span className={cn("text-[9px] font-semibold", dark ? "text-white/45" : "text-gray-500")}>
              {f.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ── Steps data ── */
const STEPS = [
  {
    icon: Sparkles,
    color: "#427EC7",
    title: "Bienvenido a Protions",
    desc: "Tu plataforma todo-en-uno para gestionar proyectos, estudios y tareas. Aquí tienes un recorrido rápido por todas las funcionalidades.",
    illustration: "welcome" as const,
  },
  {
    icon: Layers,
    color: "#427EC7",
    title: "Tablero Kanban",
    desc: "Organiza tus tareas en columnas arrastrándolas entre estados. Crea proyectos con múltiples columnas personalizadas.",
    illustration: "kanban" as const,
  },
  {
    icon: BarChart3,
    color: "#8b5cf6",
    title: "Dashboard",
    desc: "Visualiza el progreso de todos tus proyectos, estadísticas de tareas y actividad reciente en un solo panel.",
    illustration: "dashboard" as const,
  },
  {
    icon: CalendarDays,
    color: "#0ea5e9",
    title: "Calendario",
    desc: "Gestiona eventos y fechas importantes. Visualiza tus tareas próximas y evita perder deadlines.",
    illustration: "calendar" as const,
  },
  {
    icon: Clock,
    color: "#f59e0b",
    title: "Horario Semanal",
    desc: "Registra tus clases y materias en un horario visual. Consulta tu semana de un vistazo.",
    illustration: "schedule" as const,
  },
  {
    icon: NotebookPen,
    color: "#22c55e",
    title: "Apuntes",
    desc: "Crea y organiza notas por categorías, añade etiquetas y exporta como PNG o PDF de alta calidad.",
    illustration: "notes" as const,
  },
  {
    icon: Timer,
    color: "#f43f5e",
    title: "Modo Estudio (Pomodoro)",
    desc: "Activa el temporizador Pomodoro con presets de 25, 45 o 90 minutos. El widget flotante está disponible en todas las vistas.",
    illustration: "pomodoro" as const,
  },
];

/* ── Main component ── */
export function TutorialModal({ onClose }: { onClose: () => void }) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  function goNext() {
    if (isLast) {
      onClose();
    } else {
      setDir(1);
      setStep((s) => s + 1);
    }
  }

  function goPrev() {
    if (step > 0) {
      setDir(-1);
      setStep((s) => s - 1);
    }
  }

  function renderIllustration() {
    switch (current.illustration) {
      case "welcome":   return <WelcomeIllustration dark={dark} />;
      case "kanban":    return <KanbanIllustration primary={t.primary} dark={dark} />;
      case "dashboard": return <DashboardIllustration primary={t.primary} dark={dark} />;
      case "calendar":  return <CalendarIllustration primary={t.primary} dark={dark} />;
      case "schedule":  return <ScheduleIllustration primary={t.primary} dark={dark} />;
      case "notes":     return <NotesIllustration primary={t.primary} dark={dark} />;
      case "pomodoro":  return <PomodoroIllustration primary={t.primary} dark={dark} />;
    }
  }

  const StepIcon = current.icon;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ backgroundColor: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        className={cn(
          "w-full max-w-sm rounded-3xl shadow-2xl",
          dark ? "bg-[#1c1e28] border border-white/10" : "bg-white border border-gray-100"
        )}
        style={{ boxShadow: dark ? "0 32px 72px -12px rgba(0,0,0,0.9)" : "0 32px 72px -12px rgba(0,0,0,0.25)" }}
      >
        {/* ── Header bar ── */}
        <div className={cn(
          "flex items-center justify-between px-5 pt-5 pb-0"
        )}>
          <div className="flex items-center gap-2">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-xl text-[11px] font-bold text-white"
              style={{ backgroundColor: current.color }}
            >
              {step + 1}
            </div>
            <span className={cn("text-[11px] font-medium", dark ? "text-white/35" : "text-gray-400")}>
              de {STEPS.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full transition-all",
              dark ? "text-white/35 hover:bg-white/10 hover:text-white/70" : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ── Illustration area ── */}
        <div
          className="mx-5 mt-4 rounded-2xl px-5 py-5 overflow-hidden"
          style={{
            minHeight: 176,
            background: dark
              ? `radial-gradient(ellipse at center, ${current.color}18, ${current.color}06 60%, transparent)`
              : `linear-gradient(150deg, ${current.color}0d, ${current.color}06)`,
            border: dark ? `1px solid ${current.color}20` : `1px solid ${current.color}15`,
          }}
        >
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 28 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -28 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              {renderIllustration()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Content ── */}
        <div className="px-5 pt-4 pb-5">
          {/* Icon + title */}
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step + "-text"}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 16 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -16 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="flex items-start gap-3 mb-2">
                <div
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: current.color + "1a" }}
                >
                  <StepIcon className="h-4 w-4" style={{ color: current.color }} />
                </div>
                <div>
                  <h3 className={cn("text-[15px] font-bold leading-tight", dark ? "text-white" : "text-gray-900")}>
                    {current.title}
                  </h3>
                  <p className={cn("mt-1 text-[12px] leading-relaxed", dark ? "text-white/45" : "text-gray-500")}>
                    {current.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="flex items-center justify-center gap-1.5 my-3">
            {STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDir(i > step ? 1 : -1);
                  setStep(i);
                }}
              >
                <div
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === step ? 18 : 5,
                    height: 5,
                    backgroundColor: i === step ? current.color : dark ? "rgba(255,255,255,0.15)" : "#d1d5db",
                  }}
                />
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <button
              onClick={goPrev}
              disabled={step === 0}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl transition-all",
                step === 0
                  ? "cursor-not-allowed opacity-20"
                  : dark ? "hover:bg-white/8 text-white/60 hover:text-white/90" : "hover:bg-gray-100 text-gray-400 hover:text-gray-700"
              )}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              onClick={goNext}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                backgroundColor: current.color,
                boxShadow: `0 4px 16px -4px ${current.color}60`,
              }}
            >
              {isLast ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  ¡Listo, empecemos!
                </>
              ) : (
                <>
                  Siguiente
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
