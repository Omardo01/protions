"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, CalendarDays, CalendarPlus, MoreHorizontal, Ellipsis, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Task, Column, Priority, CalendarEvent } from "@/lib/sample-data";
import { EVENT_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

const MONTHS_ES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];
const MONTHS_SHORT = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
];
const DAYS_ES = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"];

/* ── Same priority config as kanban-card.tsx ── */
const priorityConfig: Record<Priority, { label: string; color: string; bg: string }> = {
  urgent: { label: "Urgente", color: "#dc2626", bg: "#fef2f2" },
  high: { label: "Alta", color: "#ea580c", bg: "#fff7ed" },
  medium: { label: "Medio", color: "#ca8a04", bg: "#fefce8" },
  low: { label: "Baja", color: "#6b7280", bg: "#f9fafb" },
};

type CalendarItem =
  | { kind: "task"; data: Task }
  | { kind: "event"; data: CalendarEvent };

function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  let startDay = firstDay.getDay() - 1;
  if (startDay < 0) startDay = 6;

  const days: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) days.push(d);
  return days;
}

function getWeekOfMonth(dateStr: string, year: number, month: number): number {
  const d = new Date(dateStr + "T00:00:00");
  if (d.getMonth() !== month || d.getFullYear() !== year) return -1;
  const firstDay = new Date(year, month, 1);
  let startDay = firstDay.getDay() - 1;
  if (startDay < 0) startDay = 6;
  return Math.floor((d.getDate() + startDay - 1) / 7) + 1;
}

function formatDateShort(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "short" });
}

function daysUntil(dateStr: string) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { label: `${Math.abs(diff)}d atrás`, overdue: true };
  if (diff === 0) return { label: "Hoy", overdue: false };
  if (diff === 1) return { label: "Mañana", overdue: false };
  return { label: `${diff} días`, overdue: false };
}

function getItemDate(item: CalendarItem): string {
  return item.kind === "task" ? item.data.dueDate : item.data.date;
}

export function CalendarView({
  tasks,
  columns,
  events = [],
  onNewEvent,
}: {
  tasks: Task[];
  columns: Column[];
  events?: CalendarEvent[];
  onNewEvent?: () => void;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const columnMap = useMemo(() => {
    const m: Record<string, Column> = {};
    for (const c of columns) m[c.id] = c;
    return m;
  }, [columns]);

  const monthDays = useMemo(
    () => getMonthDays(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const itemsByDate = useMemo(() => {
    const map: Record<number, CalendarItem[]> = {};

    for (const task of tasks) {
      const d = new Date(task.dueDate + "T00:00:00");
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        const day = d.getDate();
        if (!map[day]) map[day] = [];
        map[day].push({ kind: "task", data: task });
      }
    }

    for (const event of events) {
      const d = new Date(event.date + "T00:00:00");
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        const day = d.getDate();
        if (!map[day]) map[day] = [];
        map[day].push({ kind: "event", data: event });
      }
    }

    return map;
  }, [tasks, events, currentMonth, currentYear]);

  const itemsByWeek = useMemo(() => {
    const map: Record<number, CalendarItem[]> = {};

    for (const task of tasks) {
      const week = getWeekOfMonth(task.dueDate, currentYear, currentMonth);
      if (week < 0) continue;
      if (!map[week]) map[week] = [];
      map[week].push({ kind: "task", data: task });
    }

    for (const event of events) {
      const week = getWeekOfMonth(event.date, currentYear, currentMonth);
      if (week < 0) continue;
      if (!map[week]) map[week] = [];
      map[week].push({ kind: "event", data: event });
    }

    const allWeeks = getMonthDays(currentYear, currentMonth);
    const totalWeeks = Math.ceil(allWeeks.length / 7);
    const result: { week: number; items: CalendarItem[] }[] = [];
    for (let w = 1; w <= totalWeeks; w++) {
      result.push({ week: w, items: map[w] || [] });
    }
    return result;
  }, [tasks, events, currentMonth, currentYear]);

  const upcomingItems = useMemo(() => {
    const todayStr = today.toISOString().split("T")[0];

    const taskItems: CalendarItem[] = tasks
      .filter((tk) => tk.dueDate >= todayStr)
      .map((tk) => ({ kind: "task" as const, data: tk }));

    const eventItems: CalendarItem[] = events
      .filter((ev) => ev.date >= todayStr)
      .map((ev) => ({ kind: "event" as const, data: ev }));

    return [...taskItems, ...eventItems]
      .sort((a, b) => getItemDate(a).localeCompare(getItemDate(b)))
      .slice(0, 5);
  }, [tasks, events, today]);

  const totalThisMonth = Object.values(itemsByDate).flat().length;

  function prevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  }

  function nextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  }

  const isToday = (day: number) =>
    day === today.getDate() &&
    currentMonth === today.getMonth() &&
    currentYear === today.getFullYear();

  return (
    <div className="flex flex-col lg:flex-row lg:h-full">
      {/* ── Left: Weekly item rows ── */}
      <div className={cn(
        "flex-1 overflow-auto border-b p-5 order-2 lg:order-1 lg:border-b-0 lg:border-r lg:p-7",
        dark ? "border-white/8" : "border-gray-100/60"
      )}>
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className={cn("text-lg font-bold", dark ? "text-white" : "text-gray-900")}>
            Calendario
          </h2>
          <div className="flex items-center gap-2">
            {onNewEvent && (
              <button
                onClick={onNewEvent}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-white shadow-sm transition-all hover:shadow-md"
                style={{
                  backgroundColor: t.primary,
                  boxShadow: `0 2px 8px -2px ${t.primary}40`,
                }}
              >
                <Plus className="h-3 w-3" />
                Evento
              </button>
            )}
            <span className={cn(
              "hidden rounded-full px-3 py-1 text-[11px] font-medium sm:inline-flex",
              dark ? "bg-white/8 text-white/50" : "bg-gray-100 text-gray-500"
            )}>
              {totalThisMonth} item{totalThisMonth !== 1 ? "s" : ""} este mes
            </span>
          </div>
        </div>

        {/* Month pill tabs */}
        <div className="mb-6 flex items-center gap-1.5">
          <button
            onClick={prevMonth}
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
              dark ? "text-white/40 hover:bg-white/8" : "text-gray-400 hover:bg-gray-100"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex flex-1 gap-1 overflow-x-auto scrollbar-none">
            {MONTHS_SHORT.map((m, i) => (
              <button
                key={m}
                onClick={() => setCurrentMonth(i)}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                  i === currentMonth
                    ? dark ? "bg-white/15 text-white shadow-sm" : "bg-gray-900 text-white shadow-sm"
                    : dark ? "text-white/45 hover:bg-white/8" : "text-gray-500 hover:bg-gray-100"
                )}
              >
                {m}
              </button>
            ))}
          </div>
          <button
            onClick={nextMonth}
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
              dark ? "text-white/40 hover:bg-white/8" : "text-gray-400 hover:bg-gray-100"
            )}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Week rows */}
        <div className="flex flex-col gap-5">
          {itemsByWeek.map(({ week, items: weekItems }, wi) => (
            <motion.div
              key={`${currentMonth}-${week}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: wi * 0.04, duration: 0.25 }}
            >
              <div className="flex gap-4">
                {/* Week number */}
                <div className="flex w-8 shrink-0 items-start justify-center pt-4">
                  <span className={cn("text-sm font-bold", dark ? "text-white/20" : "text-gray-300")}>{week}</span>
                </div>

                {/* Cards or empty */}
                {weekItems.length === 0 ? (
                  <div className={cn(
                    "flex flex-1 items-center rounded-2xl border border-dashed px-5 py-5",
                    dark ? "border-white/10" : "border-gray-200"
                  )}>
                    <span className={cn("text-xs", dark ? "text-white/25" : "text-gray-400")}>Sin items</span>
                  </div>
                ) : (
                  <div className="flex flex-1 flex-wrap gap-3">
                    {weekItems.map((item) =>
                      item.kind === "task" ? (
                        <TaskCard
                          key={item.data.id}
                          task={item.data}
                          columnMap={columnMap}
                        />
                      ) : (
                        <EventCard
                          key={item.data.id}
                          event={item.data}
                        />
                      )
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Right: Calendar + Upcoming ── */}
      <div className="w-full shrink-0 p-5 order-1 lg:order-2 lg:overflow-auto lg:w-[340px] lg:min-w-[300px] lg:p-6">
        {/* Month nav */}
        <div className="mb-5 flex items-center justify-between">
          <button
            onClick={prevMonth}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
              dark ? "text-white/40 hover:bg-white/8" : "text-gray-400 hover:bg-gray-100"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className={cn("text-sm font-bold", dark ? "text-white" : "text-gray-900")}>
            {MONTHS_ES[currentMonth]}
          </span>
          <button
            onClick={nextMonth}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
              dark ? "text-white/40 hover:bg-white/8" : "text-gray-400 hover:bg-gray-100"
            )}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Day headers */}
        <div className="mb-2 grid grid-cols-7 text-center">
          {DAYS_ES.map((d) => (
            <span key={d} className={cn("py-1 text-[11px] font-semibold", dark ? "text-white/30" : "text-gray-400")}>
              {d}
            </span>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="mb-6 grid grid-cols-7">
          {monthDays.map((day, i) => {
            const items = day ? itemsByDate[day] || [] : [];
            const hasTasks = items.some((it) => it.kind === "task");
            const hasEvents = items.some((it) => it.kind === "event");
            const hasAny = hasTasks || hasEvents;
            const todayDay = day ? isToday(day) : false;

            return (
              <div key={i} className="flex flex-col items-center py-1">
                {day !== null ? (
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full text-[13px] transition-all",
                      todayDay
                        ? dark ? "bg-white/20 font-bold text-white" : "bg-gray-900 font-bold text-white"
                        : hasAny
                          ? dark ? "font-semibold text-white/90" : "font-semibold text-gray-900"
                          : dark ? "text-white/25" : "text-gray-400"
                    )}
                  >
                    {day}
                  </div>
                ) : (
                  <div className="h-9 w-9" />
                )}
                {/* Dots */}
                {day !== null && (hasTasks || hasEvents) && (
                  <div className="mt-0.5 flex items-center justify-center gap-0.5">
                    {hasTasks && (
                      <div
                        className="h-1 w-1 rounded-full"
                        style={{ backgroundColor: todayDay ? t.primary : "#fbbf24" }}
                      />
                    )}
                    {hasEvents && (
                      <div className="h-1 w-1 rounded-full bg-violet-400" />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Month summary */}
        <div className="mb-2 flex items-center gap-2">
          <div className={cn("h-1.5 w-1.5 rounded-full", dark ? "bg-white/40" : "bg-gray-900")} />
          <span className={cn("text-xs font-medium", dark ? "text-white/50" : "text-gray-600")}>
            {totalThisMonth} items este mes
          </span>
        </div>

        {/* Legend */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className={cn("text-[10px]", dark ? "text-white/35" : "text-gray-400")}>Tareas</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            <span className={cn("text-[10px]", dark ? "text-white/35" : "text-gray-400")}>Eventos</span>
          </div>
        </div>

        {/* Upcoming items */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className={cn("text-sm font-bold", dark ? "text-white" : "text-gray-900")}>
              Proximos
            </h3>
          </div>

          <div className="flex flex-col gap-2.5">
            {upcomingItems.length === 0 && (
              <div className={cn(
                "flex flex-col items-center justify-center rounded-2xl py-8",
                dark ? "bg-white/4" : "bg-gray-50"
              )}>
                <CalendarDays className={cn("mb-2 h-6 w-6", dark ? "text-white/20" : "text-gray-300")} />
                <p className={cn("text-xs", dark ? "text-white/30" : "text-gray-400")}>Sin items proximos</p>
              </div>
            )}
            {upcomingItems.map((item, i) => {
              if (item.kind === "task") {
                const task = item.data;
                const due = daysUntil(task.dueDate);
                const col = columnMap[task.columnId];
                const color = col?.color || "#94a3b8";
                const p = priorityConfig[task.priority];

                return (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                    className="group rounded-2xl p-3.5 transition-all hover:shadow-md"
                    style={{
                      backgroundColor: `${color}18`,
                      border: `1px solid ${color}28`,
                    }}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className="flex h-6 min-w-[24px] items-center justify-center rounded-lg px-1.5 text-[10px] font-bold text-white"
                        style={{ backgroundColor: color }}
                      >
                        {col?.title?.[0] || "?"}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                          due.overdue
                            ? "bg-red-50 text-red-500"
                            : "bg-white/80 text-gray-500"
                        )}
                      >
                        {due.label}
                      </span>
                    </div>
                    <p className={cn("mb-1 text-sm font-semibold", dark ? "text-white/90" : "text-gray-900")}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className={cn(dark ? "text-white/40" : "text-gray-400")}>{formatDateShort(task.dueDate)}</span>
                      <span
                        className="rounded-full px-1.5 py-0.5 text-[9px] font-medium"
                        style={{ backgroundColor: p.bg, color: p.color }}
                      >
                        {p.label}
                      </span>
                      <span className={cn("ml-auto", dark ? "text-white/45" : "text-gray-500")}>{task.assignee}</span>
                    </div>
                    <div className="mt-2 flex justify-end">
                      <button className="flex h-5 w-5 items-center justify-center rounded-full text-gray-300 opacity-0 transition-all hover:bg-white/60 hover:text-gray-500 group-hover:opacity-100">
                        <MoreHorizontal className="h-3 w-3" />
                      </button>
                    </div>
                  </motion.div>
                );
              } else {
                const event = item.data;
                const due = daysUntil(event.date);
                const catConfig = EVENT_CATEGORIES[event.category];

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                    className="group rounded-2xl p-3.5 transition-all hover:shadow-md"
                    style={{
                      backgroundColor: `${event.color}12`,
                      border: `1.5px dashed ${event.color}40`,
                    }}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className="flex h-6 min-w-[24px] items-center justify-center rounded-lg px-1.5 text-sm"
                        style={{ backgroundColor: `${event.color}20` }}
                      >
                        {catConfig.emoji}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                          due.overdue
                            ? "bg-red-50 text-red-500"
                            : "bg-white/80 text-gray-500"
                        )}
                      >
                        {due.label}
                      </span>
                    </div>
                    <p className={cn("mb-1 text-sm font-semibold", dark ? "text-white/90" : "text-gray-900")}>
                      {event.title}
                    </p>
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className={cn(dark ? "text-white/40" : "text-gray-400")}>{formatDateShort(event.date)}</span>
                      {event.time && (
                        <span className="rounded-full bg-white/80 px-1.5 py-0.5 text-[9px] font-medium text-gray-500">
                          {event.time}
                        </span>
                      )}
                      <span
                        className="rounded-full px-1.5 py-0.5 text-[9px] font-medium"
                        style={{ backgroundColor: catConfig.bg, color: catConfig.color }}
                      >
                        {catConfig.label}
                      </span>
                    </div>
                  </motion.div>
                );
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Task Card (left panel) ── */
function TaskCard({ task, columnMap }: { task: Task; columnMap: Record<string, Column> }) {
  const { dark } = useDarkMode();
  const col = columnMap[task.columnId];
  const color = col?.color || "#94a3b8";
  const p = priorityConfig[task.priority];

  return (
    <div
      className="group flex w-full flex-col rounded-2xl p-4 transition-all hover:shadow-lg sm:w-auto sm:min-w-[240px] sm:max-w-[300px]"
      style={{
        backgroundColor: `${color}18`,
        border: `1px solid ${color}28`,
      }}
    >
      {/* Top: column badge + column title */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-bold text-white"
            style={{ backgroundColor: color }}
          >
            {col?.title?.[0] || "?"}
          </span>
          <span
            className="text-xs font-semibold"
            style={{ color }}
          >
            {col?.title || "\u2014"}
          </span>
        </div>
        <button className={cn(
          "flex h-6 w-6 items-center justify-center rounded-full opacity-0 transition-all group-hover:opacity-100",
          dark ? "text-white/25 hover:bg-white/10 hover:text-white/60" : "text-gray-300 hover:bg-white/60 hover:text-gray-500"
        )}>
          <Ellipsis className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Task info — inner card */}
      <div className={cn("mb-3 rounded-xl px-3 py-2.5", dark ? "bg-white/6" : "bg-white/80")}>
        <div className="flex items-start gap-2">
          <CalendarDays className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", dark ? "text-white/30" : "text-gray-400")} />
          <div className="min-w-0">
            <p className={cn("text-[13px] font-semibold leading-snug", dark ? "text-white/90" : "text-gray-900")}>
              {task.title}
            </p>
            <p className={cn("mt-0.5 text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
              {task.description}
            </p>
          </div>
        </div>
      </div>

      {/* Footer: priority badge + assignee + date */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-full px-2 py-0.5 text-[10px] font-medium"
          style={{ backgroundColor: p.bg, color: p.color }}
        >
          {p.label}
        </span>
        <div className="flex items-center gap-1.5">
          <div className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold", dark ? "bg-white/10 text-white/50" : "bg-gray-100 text-gray-500")}>
            {task.assignee[0]}
          </div>
          <span className={cn("text-[11px]", dark ? "text-white/50" : "text-gray-500")}>
            {task.assignee}
          </span>
        </div>
        <span className={cn("ml-auto text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
          {formatDateShort(task.dueDate)}
        </span>
      </div>
    </div>
  );
}

/* ── Event Card (left panel) ── */
function EventCard({ event }: { event: CalendarEvent }) {
  const { dark } = useDarkMode();
  const catConfig = EVENT_CATEGORIES[event.category];

  return (
    <div
      className="group flex w-full flex-col rounded-2xl p-4 transition-all hover:shadow-lg sm:w-auto sm:min-w-[240px] sm:max-w-[300px]"
      style={{
        backgroundColor: `${event.color}12`,
        border: `1.5px dashed ${event.color}40`,
      }}
    >
      {/* Top: category emoji + label + time */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg text-sm"
            style={{ backgroundColor: `${event.color}20` }}
          >
            {catConfig.emoji}
          </span>
          <span
            className="text-xs font-semibold"
            style={{ color: event.color }}
          >
            {catConfig.label}
          </span>
        </div>
        {event.time && (
          <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-gray-500">
            {event.time}
          </span>
        )}
      </div>

      {/* Event info — inner card */}
      <div className={cn("mb-3 rounded-xl px-3 py-2.5", dark ? "bg-white/6" : "bg-white/80")}>
        <div className="flex items-start gap-2">
          <CalendarPlus className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: event.color }} />
          <div className="min-w-0">
            <p className={cn("text-[13px] font-semibold leading-snug", dark ? "text-white/90" : "text-gray-900")}>
              {event.title}
            </p>
            <p className={cn("mt-0.5 text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
              {event.description}
            </p>
          </div>
        </div>
      </div>

      {/* Footer: category pill + date */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-full px-2 py-0.5 text-[10px] font-medium"
          style={{ backgroundColor: catConfig.bg, color: catConfig.color }}
        >
          {catConfig.emoji} {catConfig.label}
        </span>
        <span className={cn("ml-auto text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
          {formatDateShort(event.date)}
        </span>
      </div>
    </div>
  );
}
