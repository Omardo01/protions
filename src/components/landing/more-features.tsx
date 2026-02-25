"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { motion } from "framer-motion";
import { moreFeatures } from "./landing-data";
import { Check, Clock, FileText, Link2, MessageSquare, Star } from "lucide-react";

/* ── Shared helpers for mini-UI illustrations ── */

function useCardStyles() {
  const t = useTheme();
  const { dark } = useDarkMode();
  return {
    t,
    dark,
    panelBg: dark ? "#1a1c28" : "#ffffff",
    panelBorder: dark ? "rgba(255,255,255,0.08)" : "#e4e8ef",
    panelShadow: dark
      ? "0 8px 28px rgba(0,0,0,.45), 0 2px 8px rgba(0,0,0,.25)"
      : "0 8px 28px rgba(0,0,0,.07), 0 2px 8px rgba(0,0,0,.03)",
    textP: dark ? "rgba(255,255,255,.85)" : "#1a1a2e",
    textS: dark ? "rgba(255,255,255,.45)" : "#777",
    textT: dark ? "rgba(255,255,255,.3)" : "#aaa",
    pill: dark ? "rgba(255,255,255,.06)" : "#f5f6f9",
    pillBorder: dark ? "rgba(255,255,255,.06)" : "#edf0f5",
    rowBg: dark ? "rgba(255,255,255,.04)" : "#f8f9fb",
    rowBorder: dark ? "rgba(255,255,255,.05)" : "#eef0f4",
  };
}

/* ── 1. Kanban illustration ── */
function IllustrationKanban() {
  const { t, dark, panelBg, panelBorder, panelShadow, textP, textS, rowBg, rowBorder } = useCardStyles();

  const columns = [
    { label: "Backlog", color: "#94a3b8", items: ["Rediseño UI", "Unit tests"] },
    { label: "Activo", color: t.primary, items: ["Dashboard v2", "API REST"] },
    { label: "Hecho", color: "#22c55e", items: ["Login", "Landing"] },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Main panel */}
      <div
        className="rounded-2xl p-4 w-[88%] max-w-[300px]"
        style={{ background: panelBg, border: `1px solid ${panelBorder}`, boxShadow: panelShadow }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold" style={{ color: textP }}>Mis Proyectos</span>
          <div className="flex gap-1">
            <span className="text-[8px] px-2 py-0.5 rounded-full text-white font-medium" style={{ background: t.primary }}>
              Kanban
            </span>
            <span className="text-[8px] px-2 py-0.5 rounded-full" style={{ color: textS }}>
              Tabla
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          {columns.map(({ label, color, items }) => (
            <div key={label} className="flex-1">
              <div className="flex items-center gap-1 mb-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                <span className="text-[7px] font-medium" style={{ color: textS }}>{label}</span>
              </div>
              <div className="flex flex-col gap-1">
                {items.map((item) => (
                  <div
                    key={item}
                    className="px-2 py-1.5 rounded-lg text-[7px]"
                    style={{ background: rowBg, border: `1px solid ${rowBorder}`, color: textP }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating task count badge */}
      <div
        className="absolute rounded-xl p-3"
        style={{
          right: "8%",
          bottom: "12%",
          background: panelBg,
          border: `1px solid ${panelBorder}`,
          boxShadow: dark ? "0 12px 32px rgba(0,0,0,.5)" : "0 12px 32px rgba(0,0,0,.08)",
        }}
      >
        <p className="text-[18px] font-bold leading-none" style={{ color: t.primary }}>24</p>
        <p className="text-[7px] mt-1" style={{ color: textS }}>Tareas activas</p>
      </div>
    </div>
  );
}

/* ── 2. Study plans illustration ── */
function IllustrationStudy() {
  const { t, dark, panelBg, panelBorder, panelShadow, textP, textS } = useCardStyles();

  const subjects = [
    { name: "Cálculo II", progress: 78, color: t.primary },
    { name: "Programación", progress: 92, color: "#22c55e" },
    { name: "Física", progress: 45, color: "#f59e0b" },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Main study panel */}
      <div
        className="rounded-2xl p-4 w-[82%] max-w-[280px]"
        style={{ background: panelBg, border: `1px solid ${panelBorder}`, boxShadow: panelShadow }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold" style={{ color: textP }}>Plan de Estudio</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" style={{ color: t.primary }} />
            <span className="text-[8px] font-medium" style={{ color: t.primary }}>Esta semana</span>
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          {subjects.map(({ name, progress, color }) => (
            <div key={name}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] font-medium" style={{ color: textP }}>{name}</span>
                <span className="text-[8px] font-semibold" style={{ color }}>{progress}%</span>
              </div>
              <div className="h-1.5 rounded-full" style={{ background: dark ? "rgba(255,255,255,.08)" : "#f0f2f5" }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating schedule chip */}
      <div
        className="absolute rounded-xl px-3 py-2.5 flex items-center gap-2"
        style={{
          left: "6%",
          bottom: "10%",
          background: panelBg,
          border: `1px solid ${panelBorder}`,
          boxShadow: dark ? "0 12px 32px rgba(0,0,0,.5)" : "0 12px 32px rgba(0,0,0,.08)",
        }}
      >
        <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${t.primary}20` }}>
          <Star className="w-3 h-3" style={{ color: t.primary }} />
        </div>
        <div>
          <p className="text-[8px] font-semibold" style={{ color: textP }}>Promedio: 8.7</p>
          <p className="text-[7px]" style={{ color: textS }}>+0.4 este mes</p>
        </div>
      </div>
    </div>
  );
}

/* ── 3. Task management illustration ── */
function IllustrationTasks() {
  const { t, dark, panelBg, panelBorder, panelShadow, textP, textS, rowBg, rowBorder } = useCardStyles();

  const tasks = [
    { title: "Diseñar mockups", priority: "#ef4444", done: true },
    { title: "Revisar PR #42", priority: t.primary, done: false },
    { title: "Documentar API", priority: "#f59e0b", done: false },
    { title: "Deploy staging", priority: "#22c55e", done: false },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Main tasks panel */}
      <div
        className="rounded-2xl p-4 w-[85%] max-w-[290px]"
        style={{ background: panelBg, border: `1px solid ${panelBorder}`, boxShadow: panelShadow }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold" style={{ color: textP }}>Tareas del Sprint</span>
          <span className="text-[8px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${t.primary}15`, color: t.primary }}>
            4 pendientes
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          {tasks.map(({ title, priority, done }) => (
            <div
              key={title}
              className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg"
              style={{ background: rowBg, border: `1px solid ${rowBorder}` }}
            >
              <div
                className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                style={{
                  background: done ? t.primary : "transparent",
                  border: done ? "none" : `2px solid ${dark ? "rgba(255,255,255,.15)" : "#ccc"}`,
                }}
              >
                {done && <Check className="w-2.5 h-2.5 text-white" />}
              </div>
              <span
                className="text-[8px] flex-1"
                style={{
                  color: done ? textS : textP,
                  textDecoration: done ? "line-through" : "none",
                }}
              >
                {title}
              </span>
              <div className="w-2 h-2 rounded-full shrink-0" style={{ background: priority }} />
            </div>
          ))}
        </div>
      </div>

      {/* Floating progress badge */}
      <div
        className="absolute rounded-xl p-3 flex flex-col items-center"
        style={{
          right: "5%",
          top: "12%",
          background: panelBg,
          border: `1px solid ${panelBorder}`,
          boxShadow: dark ? "0 12px 32px rgba(0,0,0,.5)" : "0 12px 32px rgba(0,0,0,.08)",
        }}
      >
        <p className="text-[16px] font-bold leading-none" style={{ color: "#22c55e" }}>75%</p>
        <p className="text-[7px] mt-1" style={{ color: textS }}>Completado</p>
      </div>
    </div>
  );
}

/* ── 4. Resources illustration ── */
function IllustrationResources() {
  const { t, dark, panelBg, panelBorder, panelShadow, textP, textS } = useCardStyles();

  const files = [
    { name: "Diseño-final.fig", type: "FIG", color: "#a259ff" },
    { name: "Presupuesto.xlsx", type: "XLS", color: "#22c55e" },
    { name: "Brief-proyecto.pdf", type: "PDF", color: "#ef4444" },
    { name: "Assets-v2.zip", type: "ZIP", color: "#f59e0b" },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Main files panel */}
      <div
        className="rounded-2xl p-4 w-[85%] max-w-[290px]"
        style={{ background: panelBg, border: `1px solid ${panelBorder}`, boxShadow: panelShadow }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold" style={{ color: textP }}>Recursos</span>
          <div className="flex items-center gap-1">
            <Link2 className="w-3 h-3" style={{ color: textS }} />
            <span className="text-[8px]" style={{ color: textS }}>12 archivos</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {files.map(({ name, type, color }) => (
            <div
              key={name}
              className="rounded-lg p-2.5 flex flex-col gap-2"
              style={{ background: dark ? "rgba(255,255,255,.04)" : "#f8f9fb", border: `1px solid ${dark ? "rgba(255,255,255,.05)" : "#eef0f4"}` }}
            >
              <div className="flex items-center gap-1.5">
                <div
                  className="w-5 h-5 rounded flex items-center justify-center text-[6px] font-bold text-white shrink-0"
                  style={{ background: color }}
                >
                  {type}
                </div>
                <FileText className="w-3 h-3 shrink-0" style={{ color: textS }} />
              </div>
              <span className="text-[7px] leading-tight truncate" style={{ color: textP }}>{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating upload badge */}
      <div
        className="absolute rounded-xl px-3 py-2.5"
        style={{
          left: "5%",
          top: "12%",
          background: panelBg,
          border: `1px solid ${panelBorder}`,
          boxShadow: dark ? "0 12px 32px rgba(0,0,0,.5)" : "0 12px 32px rgba(0,0,0,.08)",
        }}
      >
        <p className="text-[16px] font-bold leading-none" style={{ color: t.primary }}>2.4<span className="text-[9px] font-medium" style={{ color: textS }}> GB</span></p>
        <p className="text-[7px] mt-1" style={{ color: textS }}>Almacenamiento</p>
      </div>
    </div>
  );
}

/* ── 5. Multi-scope illustration ── */
function IllustrationScope() {
  const { t, dark, panelBg, panelBorder, panelShadow, textP, textS } = useCardStyles();

  const scopes = [
    { label: "Académico", emoji: "🎓", color: t.primary, projects: 4 },
    { label: "Profesional", emoji: "💼", color: "#8b5cf6", projects: 6 },
    { label: "Personal", emoji: "🏠", color: "#f59e0b", projects: 2 },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Main scope panel */}
      <div
        className="rounded-2xl p-4 w-[82%] max-w-[280px]"
        style={{ background: panelBg, border: `1px solid ${panelBorder}`, boxShadow: panelShadow }}
      >
        <span className="text-[11px] font-semibold block mb-3" style={{ color: textP }}>Espacios de trabajo</span>
        <div className="flex flex-col gap-2">
          {scopes.map(({ label, emoji, color, projects }, i) => (
            <div
              key={label}
              className="flex items-center gap-3 p-2.5 rounded-xl transition-all"
              style={{
                background: i === 0
                  ? dark ? `${color}15` : `${color}08`
                  : dark ? "rgba(255,255,255,.03)" : "#fafbfc",
                border: `1px solid ${i === 0 ? `${color}30` : dark ? "rgba(255,255,255,.05)" : "#eef0f4"}`,
              }}
            >
              <span className="text-[14px]">{emoji}</span>
              <div className="flex-1">
                <p className="text-[9px] font-medium" style={{ color: i === 0 ? color : textP }}>{label}</p>
                <p className="text-[7px]" style={{ color: textS }}>{projects} proyectos</p>
              </div>
              {i === 0 && (
                <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: color }}>
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 6. Collaboration illustration ── */
function IllustrationCollab() {
  const { t, dark, panelBg, panelBorder, panelShadow, textP, textS } = useCardStyles();

  const members = [
    { name: "María A.", initials: "MA", color: t.primary, online: true },
    { name: "Carlos R.", initials: "CR", color: "#8b5cf6", online: true },
    { name: "Ana L.", initials: "AL", color: "#f59e0b", online: false },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Main team panel */}
      <div
        className="rounded-2xl p-4 w-[85%] max-w-[290px]"
        style={{ background: panelBg, border: `1px solid ${panelBorder}`, boxShadow: panelShadow }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold" style={{ color: textP }}>Equipo</span>
          <span className="text-[8px] px-2 py-0.5 rounded-full font-medium" style={{ background: "#22c55e20", color: "#22c55e" }}>
            2 en línea
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {members.map(({ name, initials, color, online }) => (
            <div
              key={name}
              className="flex items-center gap-2.5 p-2 rounded-lg"
              style={{ background: dark ? "rgba(255,255,255,.03)" : "#f9fafb", border: `1px solid ${dark ? "rgba(255,255,255,.05)" : "#eef0f4"}` }}
            >
              <div className="relative shrink-0">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[8px] font-bold" style={{ background: color }}>
                  {initials}
                </div>
                {online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2" style={{ background: "#22c55e", borderColor: panelBg }} />
                )}
              </div>
              <div className="flex-1">
                <p className="text-[8px] font-medium" style={{ color: textP }}>{name}</p>
                <p className="text-[7px]" style={{ color: textS }}>{online ? "Editando Dashboard" : "Hace 2h"}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating chat badge */}
      <div
        className="absolute rounded-xl px-3 py-2.5 flex items-center gap-2"
        style={{
          right: "3%",
          bottom: "10%",
          background: panelBg,
          border: `1px solid ${panelBorder}`,
          boxShadow: dark ? "0 12px 32px rgba(0,0,0,.5)" : "0 12px 32px rgba(0,0,0,.08)",
        }}
      >
        <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${t.primary}20` }}>
          <MessageSquare className="w-3 h-3" style={{ color: t.primary }} />
        </div>
        <div>
          <p className="text-[8px] font-semibold" style={{ color: textP }}>3 mensajes</p>
          <p className="text-[7px]" style={{ color: textS }}>Sin leer</p>
        </div>
      </div>
    </div>
  );
}

/* ── Illustration components map ── */
const illustrations = [
  IllustrationKanban,
  IllustrationStudy,
  IllustrationTasks,
  IllustrationResources,
  IllustrationScope,
  IllustrationCollab,
];

/* ── Main section ──────────────────────────────────────────────────────────── */
export function MoreFeatures() {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section className={cn("px-5 md:px-[120px] py-12 md:py-20", dark ? "bg-[#0e0f13]" : "bg-white")}>
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col items-center gap-4 mb-10 md:mb-16"
      >
        <span
          className="text-[13px] font-medium px-4 py-1.5 rounded-full"
          style={{
            color: t.primary,
            background: dark ? `${t.primary}12` : `${t.primary}08`,
            border: `1px solid ${dark ? `${t.primary}25` : `${t.primary}18`}`,
          }}
        >
          Funcionalidades
        </span>
        <h2
          className={cn(
            "text-[28px] md:text-[48px] font-medium text-center leading-snug",
            dark ? "text-white" : "text-[#060b13]"
          )}
          style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
        >
          {"Todo lo que necesitas para "}
          <span className="font-semibold" style={{ color: t.primary }}>
            organizarte
          </span>
        </h2>
        <p
          className={cn("text-[14px] md:text-[16px] text-center max-w-[520px]", dark ? "text-white/50" : "text-[#555]")}
          style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
        >
          Herramientas poderosas diseñadas para estudiantes y profesionales que quieren más.
        </p>
      </motion.div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {moreFeatures.map(({ title, description }, i) => {
          const Illustration = illustrations[i];
          return (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group flex flex-col rounded-[22px] overflow-hidden transition-all duration-300 cursor-default"
              style={{
                background: dark ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.6)",
                border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)"}`,
                boxShadow: dark
                  ? "0 1px 3px rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.12)"
                  : "0 1px 3px rgba(0,0,0,0.03), 0 4px 20px rgba(0,0,0,0.02)",
              }}
            >
              {/* Illustration area */}
              <div
                className="relative h-[220px] md:h-[240px]"
                style={{
                  background: dark
                    ? `radial-gradient(ellipse at 50% 80%, ${t.primary}08 0%, transparent 60%)`
                    : `linear-gradient(180deg, #f6f8fc 0%, #f0f3fa 100%)`,
                }}
              >
                <Illustration />
              </div>

              {/* Text content */}
              <div className="px-6 md:px-7 pb-6 md:pb-7 pt-4 md:pt-5">
                <div className="flex items-center gap-3 mb-2.5">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-[12px] font-bold text-white shrink-0"
                    style={{ background: t.primary }}
                  >
                    {i + 1}
                  </span>
                  <p
                    className={cn(
                      "text-[16px] md:text-[18px] font-semibold leading-normal",
                      dark ? "text-white" : "text-[#060b13]"
                    )}
                    style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
                  >
                    {title}
                  </p>
                </div>
                <p
                  className={cn(
                    "text-[13px] md:text-[14px] leading-[22px] pl-10",
                    dark ? "text-white/50" : "text-[#555]"
                  )}
                  style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
                >
                  {description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
