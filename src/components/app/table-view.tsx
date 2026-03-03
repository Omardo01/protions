"use client";

import { useState, useMemo } from "react";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Flag,
  Calendar,
  User,
  Columns3,
  Plus,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Task, Column, Priority } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

type SortKey = "title" | "priority" | "assignee" | "dueDate" | "columnId";
type SortDir = "asc" | "desc";

const PRIORITY_ORDER: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

const PRIORITY_CONFIG: Record<Priority, { label: string; bg: string; text: string; dot: string; darkBg: string; darkText: string }> = {
  urgent: { label: "Urgente", bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500", darkBg: "bg-red-500/15", darkText: "text-red-400" },
  high: { label: "Alta", bg: "bg-orange-50", text: "text-orange-600", dot: "bg-orange-500", darkBg: "bg-orange-500/15", darkText: "text-orange-400" },
  medium: { label: "Medio", bg: "bg-yellow-50", text: "text-yellow-600", dot: "bg-yellow-500", darkBg: "bg-yellow-500/15", darkText: "text-yellow-400" },
  low: { label: "Baja", bg: "bg-gray-50", text: "text-gray-500", dot: "bg-gray-400", darkBg: "bg-white/5", darkText: "text-white/40" },
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function daysUntil(dateStr: string) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { label: `${Math.abs(diff)}d atrasada`, overdue: true };
  if (diff === 0) return { label: "Hoy", overdue: false };
  if (diff === 1) return { label: "Mañana", overdue: false };
  return { label: `${diff}d`, overdue: false };
}

export function TableView({
  tasks,
  columns,
  onTaskClick,
  onNewTask,
}: {
  tasks: Task[];
  columns: Column[];
  onTaskClick?: (task: Task) => void;
  onNewTask?: () => void;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [sortKey, setSortKey] = useState<SortKey>("priority");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [filterPriority, setFilterPriority] = useState<Priority | "all">("all");
  const [filterColumn, setFilterColumn] = useState<string>("all");

  const columnMap = useMemo(() => {
    const m: Record<string, Column> = {};
    for (const c of columns) m[c.id] = c;
    return m;
  }, [columns]);

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const filteredAndSorted = useMemo(() => {
    let result = [...tasks];

    // Filter
    if (filterPriority !== "all") {
      result = result.filter((t) => t.priority === filterPriority);
    }
    if (filterColumn !== "all") {
      result = result.filter((t) => t.columnId === filterColumn);
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "title":
          cmp = a.title.localeCompare(b.title, "es");
          break;
        case "priority":
          cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
          break;
        case "assignee":
          cmp = a.assignee.localeCompare(b.assignee, "es");
          break;
        case "dueDate":
          cmp = a.dueDate.localeCompare(b.dueDate);
          break;
        case "columnId": {
          const aIdx = columns.findIndex((c) => c.id === a.columnId);
          const bIdx = columns.findIndex((c) => c.id === b.columnId);
          cmp = aIdx - bIdx;
          break;
        }
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [tasks, sortKey, sortDir, filterPriority, filterColumn, columns]);

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown className={cn("h-3 w-3", dark ? "text-white/20" : "text-gray-300")} />;
    return sortDir === "asc" ? (
      <ArrowUp className="h-3 w-3" style={{ color: t.primary }} />
    ) : (
      <ArrowDown className="h-3 w-3" style={{ color: t.primary }} />
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Toolbar: filters */}
      <div className={cn(
        "flex flex-wrap items-center gap-2 border-b px-6 py-3",
        dark ? "border-white/8" : "border-gray-100"
      )}>
        {/* Priority filter */}
        <div className="flex items-center gap-1.5">
          <Flag className={cn("h-3.5 w-3.5", dark ? "text-white/40" : "text-gray-400")} />
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as Priority | "all")}
            className={cn(
              "rounded-lg border px-2 py-1 text-xs outline-none transition-colors",
              dark
                ? "border-white/10 bg-white/5 text-white/70 focus:border-white/20"
                : "border-gray-200 bg-white text-gray-600 focus:border-gray-300"
            )}
          >
            <option value="all">Todas las prioridades</option>
            <option value="urgent">Urgente</option>
            <option value="high">Alta</option>
            <option value="medium">Medio</option>
            <option value="low">Baja</option>
          </select>
        </div>

        {/* Column filter */}
        <div className="flex items-center gap-1.5">
          <Columns3 className={cn("h-3.5 w-3.5", dark ? "text-white/40" : "text-gray-400")} />
          <select
            value={filterColumn}
            onChange={(e) => setFilterColumn(e.target.value)}
            className={cn(
              "rounded-lg border px-2 py-1 text-xs outline-none transition-colors",
              dark
                ? "border-white/10 bg-white/5 text-white/70 focus:border-white/20"
                : "border-gray-200 bg-white text-gray-600 focus:border-gray-300"
            )}
          >
            <option value="all">Todas las columnas</option>
            {columns.map((col) => (
              <option key={col.id} value={col.id}>
                {col.title}
              </option>
            ))}
          </select>
        </div>

        <span className={cn("ml-auto text-[11px]", dark ? "text-white/30" : "text-gray-400")}>
          {filteredAndSorted.length} tarea{filteredAndSorted.length !== 1 ? "s" : ""}
        </span>

        {onNewTask && (
          <button
            onClick={onNewTask}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-white shadow-sm transition-all hover:shadow-md"
            style={{
              backgroundColor: t.primary,
              boxShadow: `0 2px 8px -2px ${t.primary}40`,
            }}
          >
            <Plus className="h-3 w-3" />
            Nueva tarea
          </button>
        )}
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[700px]">
          <thead className={cn(
            "sticky top-0 z-10 backdrop-blur-sm",
            dark ? "bg-[#161820]/90" : "bg-gray-50/90"
          )}>
            <tr>
              <Th dark={dark} onClick={() => handleSort("title")} className="w-[35%]">
                Tarea <SortIcon col="title" />
              </Th>
              <Th dark={dark} onClick={() => handleSort("priority")} className="w-[12%]">
                Prioridad <SortIcon col="priority" />
              </Th>
              <Th dark={dark} onClick={() => handleSort("columnId")} className="w-[14%]">
                Estado <SortIcon col="columnId" />
              </Th>
              <Th dark={dark} onClick={() => handleSort("assignee")} className="w-[14%]">
                Asignado <SortIcon col="assignee" />
              </Th>
              <Th dark={dark} onClick={() => handleSort("dueDate")} className="w-[15%]">
                Fecha <SortIcon col="dueDate" />
              </Th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.map((task, i) => {
              const col = columnMap[task.columnId];
              const p = PRIORITY_CONFIG[task.priority];
              const due = daysUntil(task.dueDate);

              return (
                <motion.tr
                  key={task.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02, duration: 0.2 }}
                  onClick={() => onTaskClick?.(task)}
                  className={cn(
                    "group cursor-pointer border-b transition-colors",
                    dark
                      ? "border-white/5 hover:bg-white/4"
                      : "border-gray-50 hover:bg-gray-50/60"
                  )}
                >
                  {/* Title */}
                  <td className="px-6 py-3">
                    <div>
                      <span className={cn(
                        "text-sm font-medium",
                        dark ? "text-white/90 group-hover:text-white" : "text-gray-900 group-hover:text-gray-700"
                      )}>
                        {task.title}
                      </span>
                      <p className={cn(
                        "mt-0.5 truncate text-xs max-w-[300px]",
                        dark ? "text-white/35" : "text-gray-400"
                      )}>
                        {task.description}
                      </p>
                    </div>
                  </td>

                  {/* Priority */}
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
                        dark ? p.darkBg : p.bg,
                        dark ? p.darkText : p.text
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", p.dot)} />
                      {p.label}
                    </span>
                  </td>

                  {/* Column/Status */}
                  <td className="px-4 py-3">
                    {col && (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium"
                        style={{
                          backgroundColor: col.color + (dark ? "25" : "15"),
                          color: col.color,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: col.color }}
                        />
                        {col.title}
                      </span>
                    )}
                  </td>

                  {/* Assignee */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold",
                        dark ? "bg-white/10 text-white/50" : "bg-gray-100 text-gray-500"
                      )}>
                        {task.assignee[0]}
                      </div>
                      <span className={cn("text-xs", dark ? "text-white/60" : "text-gray-600")}>
                        {task.assignee}
                      </span>
                    </div>
                  </td>

                  {/* Due date */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={cn("text-xs", dark ? "text-white/60" : "text-gray-600")}>
                        {formatDate(task.dueDate)}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                          due.overdue
                            ? dark ? "bg-red-500/15 text-red-400" : "bg-red-50 text-red-500"
                            : dark ? "bg-white/8 text-white/35" : "bg-gray-100 text-gray-400"
                        )}
                      >
                        {due.label}
                      </span>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>

        {filteredAndSorted.length === 0 && (
          <div className={cn(
            "flex flex-col items-center justify-center py-16",
            dark ? "text-white/30" : "text-gray-400"
          )}>
            <Columns3 className={cn("mb-3 h-8 w-8", dark ? "text-white/15" : "text-gray-300")} />
            <p className="text-sm font-medium">Sin tareas</p>
            <p className="mt-1 text-xs">
              {tasks.length === 0
                ? "Este proyecto no tiene tareas aún. Crea una con el botón de arriba."
                : "Ninguna tarea coincide con los filtros seleccionados."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Table header cell ── */
function Th({
  children,
  onClick,
  className,
  dark,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  dark: boolean;
}) {
  return (
    <th
      onClick={onClick}
      className={cn(
        "cursor-pointer select-none border-b px-6 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider transition-colors",
        dark
          ? "border-white/8 text-white/30 hover:text-white/60"
          : "border-gray-100 text-gray-400 hover:text-gray-600",
        className
      )}
    >
      <div className="flex items-center gap-1.5">{children}</div>
    </th>
  );
}
