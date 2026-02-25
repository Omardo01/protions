"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Columns3, BookOpen, Clock } from "lucide-react";

// ── Row 1: visual (kanban) LEFT + text RIGHT ──────────────────────────────────
function VisualKanban() {
  const t = useTheme();
  const { dark } = useDarkMode();

  const cardBg = dark ? "#1a1c28" : "#ffffff";
  const cardBorder = dark ? "rgba(255,255,255,0.08)" : "#e4e8ef";
  const cardShadow = dark
    ? "0 8px 28px rgba(0,0,0,.45), 0 2px 8px rgba(0,0,0,.25)"
    : "0 8px 28px rgba(0,0,0,.07), 0 2px 8px rgba(0,0,0,.03)";
  const textP = dark ? "rgba(255,255,255,.85)" : "#1a1a2e";
  const textS = dark ? "rgba(255,255,255,.45)" : "#777";
  const rowBg = dark ? "rgba(255,255,255,.04)" : "#f8f9fb";
  const rowBorder = dark ? "rgba(255,255,255,.05)" : "#eef0f4";

  return (
    <div
      className="relative shrink-0 rounded-[24px] overflow-hidden"
      style={{
        width: 531,
        height: 430,
        background: dark
          ? `radial-gradient(ellipse at 50% 80%, ${t.primary}08 0%, transparent 60%), rgba(255,255,255,0.02)`
          : "linear-gradient(180deg, #f6f8fc 0%, #f0f3fa 100%)",
        border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)"}`,
      }}
    >
      {/* Back card — kanban summary */}
      <div
        className="absolute rounded-[14px] overflow-hidden"
        style={{
          left: 40, top: 55, width: 352, height: 240,
          background: cardBg, border: `1px solid ${cardBorder}`, boxShadow: cardShadow,
        }}
      >
        <div className="p-5 flex flex-col h-full">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[16px] font-semibold" style={{ color: textP }}>
              Mis Proyectos
            </p>
            <div className="flex gap-1.5 text-[10px]">
              <span className="px-2.5 py-0.5 rounded-full text-white font-medium" style={{ background: t.primary }}>Kanban</span>
              <span className="px-2.5 py-0.5 rounded-full" style={{ color: textS }}>Tabla</span>
              <span className="px-2.5 py-0.5 rounded-full font-medium" style={{ color: textP }}>Dash</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 mt-2">
            {[
              { name: "Rediseño Web", progress: 78, color: t.primary },
              { name: "App Móvil",    progress: 45, color: "#7ba8de" },
              { name: "Backend API",  progress: 92, color: "#22c55e" },
            ].map(({ name, progress, color }) => (
              <div key={name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium" style={{ color: textP }}>{name}</span>
                  <span className="text-[11px] font-semibold" style={{ color }}>{progress}%</span>
                </div>
                <div className="h-[6px] rounded-full" style={{ background: dark ? "rgba(255,255,255,.08)" : "#f0f2f5" }}>
                  <div className="h-full rounded-full" style={{ width: `${progress}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Front card — stats */}
      <div
        className="absolute rounded-[14px] overflow-hidden"
        style={{
          left: 255, top: 195, width: 236, height: 180,
          background: cardBg, border: `1px solid ${cardBorder}`,
          boxShadow: dark ? "0 12px 40px rgba(0,0,0,.55)" : "0 12px 40px rgba(0,0,0,.1)",
        }}
      >
        <div className="p-5">
          <p className="text-[24px] font-bold leading-none" style={{ color: textP }}>
            24 tareas
          </p>
          <p className="text-[11px] mt-1.5" style={{ color: textS }}>
            Completadas esta semana
          </p>
          <div className="mt-5 flex flex-col gap-2.5">
            {[
              { label: "Por hacer", pct: "60%", color: "#ea9797" },
              { label: "Completado", pct: "88%", color: t.primary },
            ].map(({ label, pct, color }) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <div className="flex-1 h-[6px] rounded-full" style={{ background: dark ? "rgba(255,255,255,.08)" : "#f0f2f5" }}>
                  <div className="h-full rounded-full" style={{ width: pct, background: color }} />
                </div>
                <span className="text-[10px] font-medium shrink-0" style={{ color }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div
        className="absolute rounded-xl px-3 py-2"
        style={{
          left: 40, bottom: 30,
          background: cardBg, border: `1px solid ${cardBorder}`,
          boxShadow: dark ? "0 8px 24px rgba(0,0,0,.4)" : "0 8px 24px rgba(0,0,0,.06)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: "#22c55e" }} />
          <span className="text-[9px] font-medium" style={{ color: textP }}>3 proyectos activos</span>
        </div>
      </div>
    </div>
  );
}

// ── Row 2: visual (notas + pomodoro) RIGHT ────────────────────────────────────
function VisualNotes() {
  const t = useTheme();
  const { dark } = useDarkMode();

  const cardBg = dark ? "#1a1c28" : "#ffffff";
  const cardBorder = dark ? "rgba(255,255,255,0.08)" : "#e4e8ef";
  const cardShadow = dark
    ? "0 8px 28px rgba(0,0,0,.45), 0 2px 8px rgba(0,0,0,.25)"
    : "0 8px 28px rgba(0,0,0,.07), 0 2px 8px rgba(0,0,0,.03)";
  const textP = dark ? "rgba(255,255,255,.85)" : "#1a1a2e";
  const textS = dark ? "rgba(255,255,255,.45)" : "#777";

  return (
    <div
      className="relative shrink-0 rounded-[24px] overflow-hidden"
      style={{
        width: 531,
        height: 430,
        background: dark
          ? `radial-gradient(ellipse at 50% 80%, ${t.primary}08 0%, transparent 60%), rgba(255,255,255,0.02)`
          : "linear-gradient(180deg, #f6f8fc 0%, #f0f3fa 100%)",
        border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)"}`,
      }}
    >
      {/* Back card — notas recientes */}
      <div
        className="absolute rounded-[14px] overflow-hidden"
        style={{
          left: 40, top: 55, width: 350, height: 240,
          background: cardBg, border: `1px solid ${cardBorder}`, boxShadow: cardShadow,
        }}
      >
        <div className="p-5 flex flex-col gap-2.5 h-full">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-semibold" style={{ color: textP }}>
              Mis Apuntes
            </p>
            <span
              className="text-[10px] font-medium px-3 py-1 rounded-full"
              style={{
                background: dark ? "rgba(255,255,255,.06)" : "#f5f6f9",
                color: textP,
                border: `1px solid ${dark ? "rgba(255,255,255,.06)" : "#edf0f5"}`,
              }}
            >
              Ver todos
            </span>
          </div>
          <div className="h-px" style={{ background: dark ? "rgba(255,255,255,.06)" : "#f0f0f0" }} />
          {[
            { cat: "Clase",    title: "Funciones asíncronas en JS", color: t.primary },
            { cat: "Idea",     title: "Nuevo módulo de reportes",   color: "#8b5cf6" },
            { cat: "Resumen",  title: "Sprint retrospectiva Q2",    color: "#22c55e" },
          ].map(({ cat, title, color }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${color}18` }}>
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
              </div>
              <div>
                <p className="text-[9px]" style={{ color: textS }}>{cat}</p>
                <p className="text-[11px] font-medium" style={{ color: textP }}>{title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Front card — pomodoro */}
      <div
        className="absolute rounded-[14px] overflow-hidden"
        style={{
          left: 250, top: 195, width: 245, height: 185,
          background: cardBg, border: `1px solid ${cardBorder}`,
          boxShadow: dark ? "0 12px 40px rgba(0,0,0,.55)" : "0 12px 40px rgba(0,0,0,.1)",
        }}
      >
        <div className="p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12px] font-semibold" style={{ color: textP }}>Sesión Pomodoro</p>
              <p className="text-[10px] mt-0.5" style={{ color: textS }}>Trabajo profundo</p>
            </div>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${t.primary}18` }}>
              <Clock className="w-4 h-4" style={{ color: t.primary }} />
            </div>
          </div>
          <div className="h-px" style={{ background: dark ? "rgba(255,255,255,.06)" : "#f0f0f0" }} />
          <div className="flex flex-col items-center gap-1 py-1">
            <p className="text-[26px] font-bold leading-none" style={{ color: textP }}>18:43</p>
            <p className="text-[10px]" style={{ color: textS }}>Sesión 3 de 4</p>
          </div>
          <div className="h-[6px] rounded-full" style={{ background: dark ? "rgba(255,255,255,.08)" : "#f0f2f5" }}>
            <div className="h-full rounded-full" style={{ width: "62%", background: t.primary }} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium" style={{ color: textP }}>En progreso</span>
            <span className="text-[10px] font-medium" style={{ color: t.primary }}>62%</span>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div
        className="absolute rounded-xl px-3 py-2"
        style={{
          left: 40, bottom: 30,
          background: cardBg, border: `1px solid ${cardBorder}`,
          boxShadow: dark ? "0 8px 24px rgba(0,0,0,.4)" : "0 8px 24px rgba(0,0,0,.06)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: t.primary }} />
          <span className="text-[9px] font-medium" style={{ color: textP }}>Sesión activa</span>
        </div>
      </div>
    </div>
  );
}

// ── Main section ──────────────────────────────────────────────────────────────
export function FeaturesSection() {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section
      className={cn("px-5 md:px-[120px] flex flex-col gap-12 md:gap-20 py-12 md:py-20", dark ? "bg-[#0e0f13]" : "bg-[#fbfcfd]")}
      id="funcionalidades"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col items-center gap-4"
      >
        <span
          className="text-[13px] font-medium px-4 py-1.5 rounded-full"
          style={{
            color: t.primary,
            background: dark ? `${t.primary}12` : `${t.primary}08`,
            border: `1px solid ${dark ? `${t.primary}25` : `${t.primary}18`}`,
          }}
        >
          Cómo funciona
        </span>
        <h2
          className={cn(
            "text-[28px] md:text-[48px] font-medium text-center leading-snug max-w-[650px]",
            dark ? "text-white" : "text-[#060b13]"
          )}
          style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
        >
          {"El motor de tu "}
          <span className="font-semibold" style={{ color: t.primary }}>productividad</span>
        </h2>
        <p
          className={cn("text-[14px] md:text-[16px] text-center max-w-[520px]", dark ? "text-white/50" : "text-[#555]")}
          style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
        >
          Gestión de proyectos, apuntes y productividad en un ciclo integrado y eficiente.
        </p>
      </motion.div>

      {/* Row 1: visual LEFT + text RIGHT */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch"
      >
        <div className="hidden lg:block">
          <VisualKanban />
        </div>

        {/* Right text */}
        <div
          className="rounded-[22px] flex-1 w-full relative overflow-hidden"
          style={{
            background: dark ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.6)",
            border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)"}`,
            boxShadow: dark
              ? "0 1px 3px rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.12)"
              : "0 1px 3px rgba(0,0,0,0.03), 0 4px 20px rgba(0,0,0,0.02)",
          }}
        >
          <div className="p-6 md:p-10 pb-24 md:pb-28 flex flex-col gap-5 md:gap-6 max-w-[452px]">
            <div className="flex flex-col gap-4 md:gap-5">
              <h2
                className={cn("text-[26px] md:text-[38px] tracking-[-1.23px] leading-[1.15] font-semibold", dark ? "text-white" : "text-[#060b13]")}
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                Entrega resultados extraordinarios, siempre.
              </h2>
              <p
                className={cn("text-[14px] md:text-[16px] tracking-[-0.18px] leading-[21.7px]", dark ? "text-white/55" : "text-[#363d4f]")}
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                Protions es tu solución integral para la gestión de proyectos — no solo otra herramienta de tareas.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:gap-4">
              {[
                "Tableros Kanban con drag & drop.",
                "Vistas de tabla, calendario y horario.",
                "Dashboard de analytics en tiempo real.",
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: t.primary, border: `1px solid ${t.primary}60` }}
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span
                    className={cn("text-[13px] md:text-[14px] tracking-[-0.18px]", dark ? "text-white/75" : "text-[#060b13]")}
                    style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA button */}
          <div
            className="absolute overflow-hidden flex items-center"
            style={{
              bottom: 24,
              left: 24,
              background: dark ? "rgba(255,255,255,.04)" : "#f7f8fa",
              border: `1px solid ${dark ? "rgba(255,255,255,.08)" : "#e5ebf1"}`,
              borderRadius: 999,
              width: 185,
              height: 52,
            }}
          >
            <div
              className="absolute right-[5px] top-1/2 -translate-y-1/2 w-[42px] h-[42px] rounded-full flex items-center justify-center"
              style={{
                background: dark ? "rgba(255,255,255,.06)" : "white",
                boxShadow: dark ? "none" : "0 2px 8px rgba(0,0,0,.06)",
              }}
            >
              <ArrowRight className="w-4 h-4" style={{ color: t.primary }} />
            </div>
            <span
              className={cn("ml-5 text-[14px] tracking-[-0.3px] font-medium", dark ? "text-white" : "text-black")}
              style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
            >
              Prueba gratis
            </span>
          </div>
        </div>
      </motion.div>

      {/* Row 2: text LEFT + visual RIGHT */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col-reverse lg:flex-row gap-6 lg:gap-10 items-stretch"
      >
        {/* Left text */}
        <div
          className="rounded-[22px] flex-1 w-full relative overflow-hidden"
          style={{
            background: dark ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.6)",
            border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)"}`,
            boxShadow: dark
              ? "0 1px 3px rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.12)"
              : "0 1px 3px rgba(0,0,0,0.03), 0 4px 20px rgba(0,0,0,0.02)",
          }}
        >
          <div className="p-6 md:p-10 pb-20 md:pb-24 flex flex-col gap-4 md:gap-5 max-w-[452px]">
            <div className="flex flex-col gap-4 md:gap-5">
              <h2
                className={cn("text-[26px] md:text-[38px] font-semibold tracking-[-1.23px] leading-[1.15]", dark ? "text-white" : "text-[#060b13]")}
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                Empieza tu camino con Protions hoy.
              </h2>
              <p
                className={cn("text-[14px] md:text-[16px] tracking-[-0.18px] leading-[21.7px]", dark ? "text-white/55" : "text-[#363d4f]")}
                style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
              >
                Apuntes, temporizador Pomodoro, calendario y horario semanal: todo en un mismo lugar.
              </p>
            </div>
          </div>

          {/* Feature pills */}
          <div className="absolute" style={{ bottom: 24, left: 24 }}>
            <div className="flex gap-2 flex-wrap" style={{ maxWidth: 420 }}>
              {[
                { icon: Columns3,  label: "Kanban" },
                { icon: BookOpen,  label: "Apuntes" },
                { icon: Clock,     label: "Pomodoro" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{
                    background: dark ? "rgba(255,255,255,.05)" : `${t.primary}08`,
                    border: `1px solid ${dark ? "rgba(255,255,255,.08)" : `${t.primary}20`}`,
                  }}
                >
                  <Icon className="w-3 h-3" style={{ color: t.primary }} />
                  <span className="text-[12px] font-medium" style={{ color: t.primary }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <VisualNotes />
        </div>
      </motion.div>
    </section>
  );
}
