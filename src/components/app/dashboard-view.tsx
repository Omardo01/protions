"use client";

import { useMemo } from "react";
import {
  TrendingUp,
  BarChart3,
  Activity,
  Archive,
  ListTodo,
  Loader,
  CheckCircle2,
  Calendar,
  ArrowUpRight,
  ChevronRight,
  ClipboardList,
  FolderOpen,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Project, Task, Priority } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

/* ── Priority config (matches kanban-card) ── */
const priorityConfig: Record<Priority, { label: string; color: string; bg: string; darkBg: string }> = {
  urgent: { label: "Urgente", color: "#dc2626", bg: "#fef2f2", darkBg: "rgba(220,38,38,0.15)" },
  high:   { label: "Alta",    color: "#ea580c", bg: "#fff7ed", darkBg: "rgba(234,88,12,0.15)" },
  medium: { label: "Medio",   color: "#ca8a04", bg: "#fefce8", darkBg: "rgba(202,138,4,0.15)" },
  low:    { label: "Baja",    color: "#6b7280", bg: "#f9fafb", darkBg: "rgba(107,114,128,0.15)" },
};

const statusConfig: Record<string, { label: string; bg: string; darkBg: string; text: string }> = {
  backlog: { label: "Backlog", bg: "#f1f5f9", darkBg: "rgba(100,116,139,0.15)", text: "#64748b" },
  todo: { label: "Por hacer", bg: "#eef2ff", darkBg: "rgba(99,102,241,0.15)", text: "#6366f1" },
  "in-progress": { label: "En progreso", bg: "#faf5ff", darkBg: "rgba(168,85,247,0.15)", text: "#a855f7" },
  done: { label: "Completada", bg: "#eff6ff", darkBg: "rgba(59,130,246,0.15)", text: "#3b82f6" },
};

/* ── Main component ── */

interface DashboardViewProps {
  projects: Project[];
  allTasks: Task[];
  userName?: string;
}

export function DashboardView({ projects, allTasks, userName = "Usuario" }: DashboardViewProps) {
  const t = useTheme();
  const { dark } = useDarkMode();

  // Map column UUID → status slug ("backlog" | "todo" | "in-progress" | "done").
  // Funciona tanto con sample-data (IDs = slugs) como con BD real (IDs = UUIDs).
  const columnSlugMap = useMemo(() => {
    const titleToSlug: Record<string, string> = {
      "backlog": "backlog",
      "por hacer": "todo",
      "en progreso": "in-progress",
      "hecho": "done",
    };
    const map = new Map<string, string>();
    for (const project of projects) {
      for (const col of project.columns) {
        // Si el ID ya es un slug conocido (sample-data), lo respetamos.
        const byId = titleToSlug[col.id];
        const byTitle = titleToSlug[col.title.toLowerCase()];
        map.set(col.id, byId ?? byTitle ?? col.id);
      }
    }
    return map;
  }, [projects]);

  const tasksByStatus = useMemo(() => {
    const counts = { backlog: 0, todo: 0, "in-progress": 0, done: 0 };
    for (const task of allTasks) {
      const slug = columnSlugMap.get(task.columnId) ?? "backlog";
      if (slug in counts) counts[slug as keyof typeof counts]++;
    }
    return counts;
  }, [allTasks, columnSlugMap]);

  const totalTasks = allTasks.length;
  const completedTasks = tasksByStatus.done;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const priorityCounts = useMemo(() => {
    const counts = { urgent: 0, high: 0, medium: 0, low: 0 };
    for (const task of allTasks) {
      counts[task.priority]++;
    }
    return counts;
  }, [allTasks]);

  const recentTasks = useMemo(() => {
    return [...allTasks]
      .sort((a, b) => (b.dueDate ?? "").localeCompare(a.dueDate ?? ""))
      .slice(0, 6);
  }, [allTasks]);

  const projectStats = useMemo(() => {
    return projects.map((p) => {
      // IDs de columnas que corresponden al slug "done" en este proyecto.
      const doneColumnIds = new Set(
        p.columns
          .filter((c) => (columnSlugMap.get(c.id) ?? c.id) === "done")
          .map((c) => c.id)
      );
      const done = p.tasks.filter((t) => doneColumnIds.has(t.columnId)).length;
      const total = p.tasks.length;
      const rate = total > 0 ? Math.round((done / total) * 100) : 0;
      return { id: p.id, name: p.name, emoji: p.emoji, total, done, rate };
    });
  }, [projects, columnSlugMap]);

  // Fake sparkline data (derived from task distribution for visual interest)
  const sparkData = [2, 4, 3, 6, 5, 7, completedTasks];

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8">
        {/* ── Greeting ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-lg"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 4px 14px -3px ${t.primary}50`,
              }}
            >
              {userName
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase() || "TU"}
            </div>
            <div>
              <h1 className={cn("text-xl font-bold", dark ? "text-white" : "text-gray-900")}>
                Hola, {userName.split(" ")[0]} 👋
              </h1>
              <p className={cn("text-sm", dark ? "text-white/50" : "text-gray-500")}>
                Aquí tienes un resumen de tu rendimiento y analíticas.
              </p>
            </div>
          </div>
          <button className={cn(
            "hidden items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium shadow-sm transition-all hover:shadow-md sm:flex",
            dark ? "bg-white/8 text-white/70" : "bg-white text-gray-600"
          )}>
            <Calendar className="h-4 w-4" />
            Este mes
          </button>
        </motion.div>

        {/* ── Stat Cards ── */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Growth card */}
          <StatCard icon={TrendingUp} title="Progreso" delay={0.05}>
            <div className="flex items-end justify-between">
              <div>
                <p className={cn("text-3xl font-bold", dark ? "text-white/90" : "text-gray-900")}>+{completionRate}%</p>
                <p className={cn("mt-1 text-xs", dark ? "text-white/45" : "text-gray-500")}>
                  {completedTasks} tareas completadas
                </p>
              </div>
              <MiniSparkline data={sparkData} color={t.primary} />
            </div>
          </StatCard>

          {/* Priority distribution card */}
          <StatCard icon={BarChart3} title="Prioridades" delay={0.1}>
            <div className="flex items-end justify-between">
              <div>
                <p className={cn("text-3xl font-bold", dark ? "text-white/90" : "text-gray-900")}>{totalTasks}</p>
                <p className={cn("mt-1 text-xs", dark ? "text-white/45" : "text-gray-500")}>Tareas en total</p>
              </div>
              <MiniBarChart
                data={[priorityCounts.urgent, priorityCounts.high, priorityCounts.medium, priorityCounts.low]}
                colors={["#dc2626", "#ea580c", "#ca8a04", "#6b7280"]}
              />
            </div>
          </StatCard>

          {/* Activity card */}
          <StatCard icon={Activity} title="Actividad" delay={0.15}>
            <div className="mt-1 grid grid-cols-3 gap-3">
              <ActivityDot color="#7ba8de" count={tasksByStatus.done} label="Hechas" />
              <ActivityDot color="#c084fc" count={tasksByStatus["in-progress"]} label="En curso" />
              <ActivityDot color="#818cf8" count={tasksByStatus.todo} label="Pendientes" />
            </div>
          </StatCard>
        </div>

        {/* ── Status Count Cards ── */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatusCountCard
            icon={Archive}
            label="Backlog"
            count={tasksByStatus.backlog}
            total={totalTasks}
            color="#94a3b8"
            delay={0.2}
          />
          <StatusCountCard
            icon={ListTodo}
            label="Por hacer"
            count={tasksByStatus.todo}
            total={totalTasks}
            color="#818cf8"
            delay={0.25}
          />
          <StatusCountCard
            icon={Loader}
            label="En progreso"
            count={tasksByStatus["in-progress"]}
            total={totalTasks}
            color="#c084fc"
            delay={0.3}
          />
          <StatusCountCard
            icon={CheckCircle2}
            label="Completadas"
            count={tasksByStatus.done}
            total={totalTasks}
            color="#7ba8de"
            delay={0.35}
          />
        </div>

        {/* ── Recent Tasks Table ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 clean-card rounded-2xl p-5"
        >
          <h3 className={cn("mb-4 text-sm font-semibold", dark ? "text-white/90" : "text-gray-900")}>
            Tareas recientes
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className={cn("border-b text-xs font-medium uppercase tracking-wider", dark ? "border-white/8 text-white/30" : "border-gray-100 text-gray-400")}>
                  <th className="pb-3 pr-4">Tarea</th>
                  <th className="hidden pb-3 pr-4 sm:table-cell">Fecha límite</th>
                  <th className="hidden pb-3 pr-4 md:table-cell">Prioridad</th>
                  <th className="pb-3 text-right">Estado</th>
                </tr>
              </thead>
              <tbody>
                {recentTasks.length === 0 ? (
                  <tr>
                    <td colSpan={4}>
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <ClipboardList className={cn("mb-3 h-8 w-8", dark ? "text-white/15" : "text-gray-200")} />
                        <p className={cn("text-sm font-medium", dark ? "text-white/35" : "text-gray-400")}>
                          Sin tareas todavía
                        </p>
                        <p className={cn("mt-1 text-xs", dark ? "text-white/20" : "text-gray-300")}>
                          Crea tu primer proyecto y agrega tareas para verlas aquí
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  recentTasks.map((task) => {
                    const slug = columnSlugMap.get(task.columnId) ?? task.columnId;
                    const status = statusConfig[slug] ?? statusConfig.backlog;
                    const p = priorityConfig[task.priority];
                    return (
                      <tr key={task.id} className={cn("border-b last:border-0", dark ? "border-white/5" : "border-gray-50")}>
                        <td className="py-3 pr-4">
                          <p className={cn("font-medium", dark ? "text-white/90" : "text-gray-900")}>{task.title}</p>
                        </td>
                        <td className={cn("hidden py-3 pr-4 sm:table-cell", dark ? "text-white/50" : "text-gray-500")}>
                          {task.dueDate}
                        </td>
                        <td className="hidden py-3 pr-4 md:table-cell">
                          <span
                            className="rounded-full px-2 py-0.5 text-[11px] font-medium"
                            style={{ backgroundColor: dark ? p.darkBg : p.bg, color: p.color }}
                          >
                            {p.label}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <span
                            className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium"
                            style={{ backgroundColor: dark ? status.darkBg : status.bg, color: status.text }}
                          >
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ── Projects Overview Table ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-6 mb-8 clean-card rounded-2xl p-5"
        >
          <h3 className={cn("mb-4 text-sm font-semibold", dark ? "text-white/90" : "text-gray-900")}>
            Resumen de proyectos
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className={cn("border-b text-xs font-medium uppercase tracking-wider", dark ? "border-white/8 text-white/30" : "border-gray-100 text-gray-400")}>
                  <th className="pb-3 pr-4">Proyecto</th>
                  <th className="pb-3 pr-4">Total</th>
                  <th className="hidden pb-3 pr-4 sm:table-cell">Completadas</th>
                  <th className="pb-3 pr-4">Progreso</th>
                  <th className="hidden pb-3 sm:table-cell">Estado</th>
                </tr>
              </thead>
              <tbody>
                {projectStats.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <FolderOpen className={cn("mb-3 h-8 w-8", dark ? "text-white/15" : "text-gray-200")} />
                        <p className={cn("text-sm font-medium", dark ? "text-white/35" : "text-gray-400")}>
                          Sin proyectos todavía
                        </p>
                        <p className={cn("mt-1 text-xs", dark ? "text-white/20" : "text-gray-300")}>
                          Crea tu primer proyecto desde el panel lateral
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  projectStats.map((p) => (
                    <tr key={p.id} className={cn("border-b last:border-0", dark ? "border-white/5" : "border-gray-50")}>
                      <td className={cn("py-3 pr-4 font-medium", dark ? "text-white/90" : "text-gray-900")}>
                        {p.emoji} {p.name}
                      </td>
                      <td className={cn("py-3 pr-4 tabular-nums", dark ? "text-white/50" : "text-gray-500")}>{p.total}</td>
                      <td className={cn("hidden py-3 pr-4 tabular-nums sm:table-cell", dark ? "text-white/50" : "text-gray-500")}>
                        {p.done}
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className={cn("h-2 w-16 overflow-hidden rounded-full md:w-24", dark ? "bg-white/10" : "bg-gray-100")}>
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${p.rate}%`,
                                backgroundColor: t.primary,
                              }}
                            />
                          </div>
                          <span className={cn("text-xs tabular-nums", dark ? "text-white/50" : "text-gray-500")}>
                            {p.rate}%
                          </span>
                        </div>
                      </td>
                      <td className="hidden py-3 sm:table-cell">
                        <div className="flex items-center gap-1">
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            style={{ color: t.primary }}
                          />
                          <span
                            className="text-xs font-medium"
                            style={{ color: t.primary }}
                          >
                            Activo
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Sub-components ── */

function StatCard({
  icon: Icon,
  title,
  children,
  delay,
}: {
  icon: typeof TrendingUp;
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="clean-card rounded-2xl p-5"
    >
      <div className="mb-3 flex items-center gap-2">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${t.primary}15` }}
        >
          <Icon className="h-4 w-4" style={{ color: t.primary }} />
        </div>
        <span className={cn("text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
          {title}
        </span>
      </div>
      {children}
    </motion.div>
  );
}

function ActivityDot({
  color,
  count,
  label,
}: {
  color: string;
  count: number;
  label: string;
}) {
  const { dark } = useDarkMode();
  return (
    <div className="text-center">
      <p className={cn("text-2xl font-bold", dark ? "text-white/90" : "text-gray-900")}>{count}</p>
      <div className="mt-1 flex items-center justify-center gap-1.5">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
        <span className={cn("text-[11px]", dark ? "text-white/45" : "text-gray-500")}>{label}</span>
      </div>
    </div>
  );
}

function StatusCountCard({
  icon: Icon,
  label,
  count,
  total,
  color,
  delay,
}: {
  icon: typeof Archive;
  label: string;
  count: number;
  total: number;
  color: string;
  delay: number;
}) {
  const { dark } = useDarkMode();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="clean-card flex items-center gap-3 rounded-2xl p-4"
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon className="h-5 w-5" style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className={cn("text-lg font-bold", dark ? "text-white/90" : "text-gray-900")}>
          {count}
          <span className={cn("text-sm font-normal", dark ? "text-white/30" : "text-gray-400")}>/{total}</span>
        </p>
        <p className={cn("truncate text-xs", dark ? "text-white/45" : "text-gray-500")}>{label}</p>
      </div>
      <ChevronRight className={cn("ml-auto h-4 w-4 shrink-0", dark ? "text-white/20" : "text-gray-300")} />
    </motion.div>
  );
}

/* ── Mini SVG Charts ── */

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 40;
  const w = 100;
  const gradId = "spark-grad";
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} className="shrink-0">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${h} ${points} ${w},${h}`}
        fill={`url(#${gradId})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniBarChart({
  data,
  colors,
}: {
  data: number[];
  colors: string[];
}) {
  const max = Math.max(...data, 1);
  const barW = 14;
  const gap = 6;
  const h = 40;
  const totalW = data.length * barW + (data.length - 1) * gap;

  return (
    <svg width={totalW} height={h} className="shrink-0">
      {data.map((v, i) => {
        const barH = Math.max((v / max) * (h - 4), 4);
        return (
          <rect
            key={i}
            x={i * (barW + gap)}
            y={h - barH}
            width={barW}
            height={barH}
            rx={4}
            fill={colors[i]}
            opacity={0.8}
          />
        );
      })}
    </svg>
  );
}
