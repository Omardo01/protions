"use client";

import { ArrowRight, CheckCircle, Clock, TrendingUp, Users, Calendar, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";

/* ── Shared card styles ── */
function useHeroCardStyles() {
  const t = useTheme();
  const { dark } = useDarkMode();
  return {
    t,
    dark,
    bg: dark ? "#1a1c28" : "#ffffff",
    border: dark ? "rgba(255,255,255,0.08)" : "#e4e8ef",
    shadow: dark
      ? "0 8px 32px rgba(0,0,0,.5), 0 2px 8px rgba(0,0,0,.3)"
      : "0 8px 32px rgba(0,0,0,.08), 0 2px 8px rgba(0,0,0,.03), 0 0 0 1px rgba(255,255,255,.6)",
    textP: dark ? "rgba(255,255,255,.9)" : "#1a1a2e",
    textS: dark ? "rgba(255,255,255,.45)" : "#777",
  };
}

/* ── Card 1: Stats card (top-left) ── */
function StatsCard() {
  const { t, dark, bg, border, shadow, textP, textS } = useHeroCardStyles();

  // Mini sparkline data points
  const sparkline = [28, 42, 35, 58, 48, 65, 78, 72, 85];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="hidden lg:block absolute"
      style={{ left: 50, top: 420 }}
    >
      <div
        className="rounded-2xl p-5 w-[220px]"
        style={{ background: bg, border: `1px solid ${border}`, boxShadow: shadow, transform: "rotate(2deg)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${t.primary}15` }}
          >
            <TrendingUp className="w-4 h-4" style={{ color: t.primary }} />
          </div>
          <span
            className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: "#22c55e18", color: "#22c55e" }}
          >
            +12.5%
          </span>
        </div>
        <p className="text-[26px] font-bold leading-none tracking-tight" style={{ color: textP }}>850+</p>
        <p className="text-[11px] mt-1" style={{ color: textS }}>Tareas completadas</p>

        {/* Mini sparkline */}
        <div className="mt-3 flex items-end gap-[3px] h-[28px]">
          {sparkline.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                background: i === sparkline.length - 1
                  ? t.primary
                  : dark ? "rgba(255,255,255,.08)" : `${t.primary}18`,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Card 2: Meeting card (top-right) ── */
function MeetingCard() {
  const { t, dark, bg, border, shadow, textP, textS } = useHeroCardStyles();

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="hidden lg:block absolute"
      style={{ right: 50, top: 420 }}
    >
      <div
        className="rounded-2xl p-5 w-[270px]"
        style={{ background: bg, border: `1px solid ${border}`, boxShadow: shadow, transform: "rotate(-2deg)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: `${t.primary}15` }}
            >
              <Calendar className="w-4 h-4" style={{ color: t.primary }} />
            </div>
            <div>
              <p className="text-[13px] font-semibold" style={{ color: textP }}>Reunión de equipo</p>
              <p className="text-[10px]" style={{ color: textS }}>11:00 – 12:30</p>
            </div>
          </div>
          <span
            className="flex items-center gap-1 text-[9px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: "#ef444418", color: "#ef4444" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-pulse" />
            En vivo
          </span>
        </div>

        <div className="h-px" style={{ background: dark ? "rgba(255,255,255,.06)" : "#f0f0f0" }} />

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center">
            {[
              { i: "MA", c: t.primary },
              { i: "CR", c: "#8b5cf6" },
              { i: "AL", c: "#f59e0b" },
            ].map(({ i: initials, c }, idx) => (
              <div
                key={idx}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[9px] font-bold border-2"
                style={{ background: c, borderColor: bg, marginLeft: idx > 0 ? -8 : 0, zIndex: 3 - idx }}
              >
                {initials}
              </div>
            ))}
            <div
              className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-[9px] font-bold"
              style={{ background: dark ? "rgba(255,255,255,.06)" : "#f0f2f5", color: t.primary, borderColor: bg, marginLeft: -8 }}
            >
              +4
            </div>
          </div>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
            style={{ background: dark ? "rgba(255,255,255,.04)" : "#f8f9fb", border: `1px solid ${dark ? "rgba(255,255,255,.05)" : "#eef0f4"}` }}
          >
            <Users className="w-3 h-3" style={{ color: textS }} />
            <span className="text-[9px] font-medium" style={{ color: textS }}>7 personas</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Card 3: Weekly summary (bottom-left) ── */
function SummaryCard() {
  const { t, dark, bg, border, shadow, textP, textS } = useHeroCardStyles();

  const stats = [
    { label: "Tareas completadas", value: 24, max: 30, color: t.primary },
    { label: "Sesiones Pomodoro", value: 18, max: 25, color: "#8b5cf6" },
    { label: "Notas creadas", value: 12, max: 20, color: "#22c55e" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="hidden lg:block absolute"
      style={{ left: 25, top: 640 }}
    >
      <div
        className="rounded-2xl p-5 w-[255px]"
        style={{ background: bg, border: `1px solid ${border}`, boxShadow: shadow, transform: "rotate(-2deg)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${t.primary}15` }}>
              <Sparkles className="w-4 h-4" style={{ color: t.primary }} />
            </div>
            <p className="text-[13px] font-semibold" style={{ color: textP }}>Resumen semanal</p>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {stats.map(({ label, value, max, color }) => (
            <div key={label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px]" style={{ color: textS }}>{label}</span>
                <span className="text-[10px] font-bold" style={{ color }}>{value}</span>
              </div>
              <div className="h-[5px] rounded-full" style={{ background: dark ? "rgba(255,255,255,.06)" : "#f0f2f5" }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(value / max) * 100}%`, background: color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Card 4: Greeting card (bottom-right) ── */
function GreetingCard() {
  const { t, dark, bg, border, shadow, textP, textS } = useHeroCardStyles();

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="hidden lg:block absolute"
      style={{ right: 25, top: 650 }}
    >
      <div
        className="rounded-2xl p-5 w-[275px]"
        style={{ background: bg, border: `1px solid ${border}`, boxShadow: shadow, transform: "rotate(2deg)" }}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="relative">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-[14px] font-bold"
              style={{ background: `linear-gradient(135deg, ${t.primary}, ${t.primaryHover})` }}
            >
              MA
            </div>
            <div
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
              style={{ background: "#22c55e", borderColor: bg }}
            />
          </div>
          <div>
            <p className="text-[14px] font-semibold" style={{ color: textP }}>
              {"Hola, "}
              <span style={{ color: t.primary }}>María</span>
              {" 👋"}
            </p>
            <p className="text-[10px]" style={{ color: textS }}>¿En qué trabajamos hoy?</p>
          </div>
        </div>

        <div className="h-px" style={{ background: dark ? "rgba(255,255,255,.06)" : "#f0f0f0" }} />

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: dark ? "rgba(255,255,255,.04)" : "#f8f9fb", border: `1px solid ${dark ? "rgba(255,255,255,.05)" : "#eef0f4"}` }}
            >
              <Clock className="w-3.5 h-3.5" style={{ color: t.primary }} />
            </div>
            <div>
              <p className="text-[9px] font-medium" style={{ color: textP }}>Próximo Pomodoro</p>
              <p className="text-[8px]" style={{ color: textS }}>25 min · Cálculo II</p>
            </div>
          </div>
          <div
            className="px-3 py-1.5 rounded-lg text-[9px] font-semibold text-white"
            style={{ background: t.primary }}
          >
            Iniciar
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main Hero ── */
export function Hero({ onOpenAuth }: { onOpenAuth: () => void }) {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section
      className={cn("relative w-full overflow-hidden", dark ? "bg-[#0e0f13]" : "bg-[#fbfcfd]")}
      style={{ minHeight: 620 }}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: dark
            ? `radial-gradient(ellipse 1100px 700px at 50% 18%, ${t.primary}28 0%, ${t.primary}10 45%, transparent 70%)`
            : `radial-gradient(ellipse 1100px 700px at 50% 18%, ${t.primary}22 0%, ${t.primary}0a 45%, transparent 70%)`,
        }}
      />

      {/* ── Content wrapper ── */}
      <div
        className="relative pt-28 md:pt-36 pb-16 md:pb-24 px-5 md:px-[120px] flex flex-col items-center"
        style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
      >
        {/* Heading + subtitle */}
        <div className="flex flex-col items-center gap-4 md:gap-6 text-center max-w-[700px]">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={cn(
              "text-[34px] leading-[40px] md:text-[62px] md:leading-[68px] font-semibold",
              dark ? "text-white" : "text-[#060b13]"
            )}
          >
            {"Organiza tus "}
            <span style={{ color: t.primary }}>pro</span>
            {"yectos"}
            <br />
            {"y sé más "}
            <span style={{ color: t.primary }}>Pro</span>
            {"ductivo"}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={cn("text-[14px] md:text-[16px] tracking-[-0.18px] max-w-[500px]", dark ? "text-white/55" : "text-[#555]")}
          >
            Manejamos la complejidad para que puedas enfocarte en lo que importa: hacer crecer tus proyectos.
          </motion.p>
        </div>

        {/* ── CTA Pill button ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative inline-flex mt-8 md:mt-10"
        >
          <div
            className="absolute inset-0 rounded-[130px]"
            style={{
              border: `1px solid ${t.primary}55`,
              background: "linear-gradient(to top, rgba(255,255,255,0.3), transparent)",
            }}
          />
          <div
            className="absolute rounded-[130px]"
            style={{ inset: "6px", background: dark ? "#0e0f13" : "white", border: `1px solid ${t.primary}35` }}
          />
          <div
            className="relative m-[12px] h-[56px] md:h-[66px] w-[220px] md:w-[250px] rounded-[53px] overflow-hidden flex items-center cursor-pointer"
            onClick={onOpenAuth}
            style={{ background: `linear-gradient(149deg, ${t.primary}dd 0%, ${t.primaryHover}dd 100%)` }}
          >
            <div
              className="absolute inset-[2px] rounded-[190px] flex items-center overflow-hidden"
              style={{
                background: dark ? "#0a1520" : "#0d1e34",
                border: `1px solid ${t.primary}70`,
                boxShadow: "0 0 0 1px rgba(255,255,255,.2)",
              }}
            >
              <div
                className="absolute right-[7px] top-1/2 -translate-y-1/2 h-[46px] w-[110px] rounded-[99px] blur-[14px] opacity-60"
                style={{ background: `linear-gradient(to left, ${t.primary}cc, transparent)` }}
              />
              <span className="relative z-10 mx-auto text-white text-[16px] md:text-[19px] tracking-[-0.2px]" style={{ paddingRight: "48px" }}>
                Empezar Ahora
              </span>
              <div
                className="absolute right-[6px] top-1/2 -translate-y-1/2 w-[40px] h-[40px] md:w-[46px] md:h-[46px] rounded-full flex items-center justify-center"
                style={{ background: `${t.primary}40`, border: `1px solid ${t.primary}80` }}
              >
                <ArrowRight className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── App preview ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-10 md:mt-16 w-full max-w-[540px]"
        >
          <div
            className="overflow-hidden rounded-[20px]"
            style={{
              background: dark ? "#1a1c28" : "#ffffff",
              border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "#e4e8ef"}`,
              boxShadow: dark
                ? "0 12px 48px rgba(0,0,0,.5), 0 4px 16px rgba(0,0,0,.3)"
                : "0 12px 48px rgba(0,0,0,.08), 0 4px 16px rgba(0,0,0,.03), 0 0 0 1px rgba(255,255,255,.6)",
            }}
          >
            {/* Window chrome */}
            <div
              className="flex items-center gap-2 px-5 py-3"
              style={{ borderBottom: `1px solid ${dark ? "rgba(255,255,255,.06)" : "#f0f2f5"}` }}
            >
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div
                className="ml-3 flex items-center gap-2 px-3 py-1 rounded-lg flex-1 max-w-[240px]"
                style={{ background: dark ? "rgba(255,255,255,.04)" : "#f8f9fb", border: `1px solid ${dark ? "rgba(255,255,255,.04)" : "#eef0f4"}` }}
              >
                <div className="w-3 h-3 rounded" style={{ background: t.primary }} />
                <span className="text-[10px] font-medium" style={{ color: dark ? "rgba(255,255,255,.5)" : "#999" }}>
                  Protions · Tablero Kanban
                </span>
              </div>
            </div>

            {/* Mini kanban */}
            <div className="p-5 flex gap-3">
              {[
                { label: "Backlog", dot: "#94a3b8", count: 3, tasks: ["Rediseño UI", "Tests", "Docs"] },
                { label: "En progreso", dot: t.primary, count: 2, tasks: ["Módulo pagos", "Dashboard"] },
                { label: "Completado", dot: "#22c55e", count: 3, tasks: ["Login", "Prototipo", "Landing"] },
              ].map(({ label, dot, count, tasks }) => (
                <div key={label} className="flex-1">
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: dot }} />
                    <span className="text-[10px] font-medium" style={{ color: dark ? "rgba(255,255,255,.55)" : "#555" }}>{label}</span>
                    <span
                      className="text-[8px] font-medium ml-auto px-1.5 py-0.5 rounded"
                      style={{ background: dark ? "rgba(255,255,255,.06)" : "#f0f2f5", color: dark ? "rgba(255,255,255,.35)" : "#aaa" }}
                    >
                      {count}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {tasks.map((task) => (
                      <div
                        key={task}
                        className="px-2.5 py-2 rounded-lg text-[10px]"
                        style={{
                          background: dark ? "rgba(255,255,255,.04)" : "#f9fafb",
                          border: `1px solid ${dark ? "rgba(255,255,255,.05)" : "#eef0f4"}`,
                          color: dark ? "rgba(255,255,255,.7)" : "#363d4f",
                        }}
                      >
                        {task}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Floating cards — desktop only ── */}
      <StatsCard />
      <MeetingCard />
      <SummaryCard />
      <GreetingCard />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 120,
          background: dark
            ? "linear-gradient(to bottom, transparent, #0e0f13)"
            : "linear-gradient(to bottom, transparent, #fbfcfd)",
        }}
      />
    </section>
  );
}
