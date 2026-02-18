"use client";

import { useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  X,
  Calendar,
  User,
  Flag,
  AlignLeft,
  Tag,
  ArrowRight,
  GripHorizontal,
} from "lucide-react";
import type { Task, Column, Priority } from "@/lib/sample-data";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { cn } from "@/lib/utils";

const priorityConfig: Record<
  Priority,
  { label: string; bg: string; text: string; dot: string; darkBg: string; darkText: string }
> = {
  urgent: { label: "Urgente", bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500", darkBg: "bg-red-500/15", darkText: "text-red-400" },
  high: { label: "Alta", bg: "bg-orange-50", text: "text-orange-600", dot: "bg-orange-500", darkBg: "bg-orange-500/15", darkText: "text-orange-400" },
  medium: { label: "Medio", bg: "bg-yellow-50", text: "text-yellow-600", dot: "bg-yellow-500", darkBg: "bg-yellow-500/15", darkText: "text-yellow-400" },
  low: { label: "Baja", bg: "bg-gray-50", text: "text-gray-500", dot: "bg-gray-400", darkBg: "bg-white/5", darkText: "text-white/40" },
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("es-ES", {
    weekday: "short",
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
  return { label: `En ${diff} días`, overdue: false };
}

export function TaskDialogV2({
  task,
  column,
  columns,
  onClose,
  onColumnChange,
}: {
  task: Task | null;
  column: Column | undefined;
  columns: Column[];
  onClose: () => void;
  onColumnChange: (taskId: string, columnId: string) => void;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!task) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [task, onClose]);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.y > 100) onClose();
    },
    [onClose]
  );

  const sharedContent = task ? (
    <>
      {/* Header */}
      <div className="flex items-start gap-3 px-6 pt-5 pb-0">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-2">
            <PriorityBadge priority={task.priority} dark={dark} />
            {column && (
              <span
                className="rounded-full px-2 py-0.5 text-[11px] font-medium"
                style={{
                  backgroundColor: column.color + "20",
                  color: column.color,
                }}
              >
                {column.title}
              </span>
            )}
          </div>
          <h2 className={cn("text-lg font-bold", dark ? "text-white" : "text-gray-900")}>{task.title}</h2>
        </div>
        <button
          onClick={onClose}
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
            dark ? "text-white/40 hover:bg-white/8 hover:text-white/70" : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
          )}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Content */}
      <div className="px-6 pt-4 pb-6">
        {/* Description */}
        <div className="mb-5">
          <div className={cn("mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider", dark ? "text-white/30" : "text-gray-400")}>
            <AlignLeft className="h-3.5 w-3.5" />
            Descripción
          </div>
          <p className={cn("text-sm leading-relaxed", dark ? "text-white/65" : "text-gray-600")}>
            {task.description}
          </p>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-3">
          <DetailItem
            icon={User}
            label="Asignado"
            dark={dark}
            value={
              <div className="flex items-center gap-2">
                <div className={cn("flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold", dark ? "bg-white/10 text-white/50" : "bg-gray-100 text-gray-500")}>
                  {task.assignee[0]}
                </div>
                <span className={cn(dark ? "text-white/80" : "")}>{task.assignee}</span>
              </div>
            }
          />
          <DetailItem
            icon={Flag}
            label="Prioridad"
            dark={dark}
            value={<PriorityBadge priority={task.priority} large dark={dark} />}
          />
          <DetailItem
            icon={Calendar}
            label="Fecha límite"
            dark={dark}
            value={
              <div>
                <span className={cn(dark ? "text-white/80" : "")}>{formatDate(task.dueDate)}</span>
                <DueCountdown dateStr={task.dueDate} />
              </div>
            }
          />
          <DetailItem
            icon={Tag}
            label="ID"
            dark={dark}
            value={
              <span className={cn("font-mono text-xs", dark ? "text-white/45" : "text-gray-500")}>
                {task.id}
              </span>
            }
          />
        </div>

        {/* Move to column */}
        <div className={cn("mt-5 border-t pt-4", dark ? "border-white/8" : "border-gray-100")}>
          <div className={cn("mb-2.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider", dark ? "text-white/30" : "text-gray-400")}>
            <ArrowRight className="h-3.5 w-3.5" />
            Mover a
          </div>
          <div className="flex flex-wrap gap-2">
            {columns.map((col) => {
              const isCurrent = col.id === task.columnId;
              return (
                <button
                  key={col.id}
                  onClick={() => {
                    if (!isCurrent) onColumnChange(task.id, col.id);
                  }}
                  disabled={isCurrent}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                    isCurrent
                      ? dark ? "cursor-default bg-white/8 text-white/40" : "cursor-default bg-gray-100 text-gray-500"
                      : dark
                        ? "border border-white/10 text-white/60 hover:border-white/20 hover:bg-white/5"
                        : "border border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                  )}
                >
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: col.color }}
                  />
                  {col.title}
                  {isCurrent && (
                    <span className={cn("text-[10px]", dark ? "text-white/30" : "text-gray-400")}>
                      (actual)
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  ) : null;

  return (
    <AnimatePresence>
      {task && (
        <div className="fixed inset-0 z-50 md:flex md:items-center md:justify-center md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/25 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Desktop: modal centrado */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={cn(
              "relative z-10 hidden w-full max-w-xl overflow-hidden rounded-2xl border shadow-xl md:block",
              dark ? "border-white/10 bg-[#1c1e28]" : "border-gray-100 bg-white"
            )}
          >
            <div
              className="h-1 w-full"
              style={{ backgroundColor: column?.color ?? t.primary }}
            />
            {sharedContent}
          </motion.div>

          {/* Móvil: bottom sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            drag="y"
            dragConstraints={{ top: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className={cn(
              "absolute inset-x-0 bottom-0 z-10 max-h-[85vh] overflow-y-auto rounded-t-3xl shadow-2xl md:hidden",
              dark ? "bg-[#1c1e28]" : "bg-white"
            )}
          >
            {/* Handle */}
            <div className={cn("sticky top-0 z-10 flex justify-center pb-1 pt-3", dark ? "bg-[#1c1e28]" : "bg-white")}>
              <div className={cn("h-1.5 w-10 rounded-full", dark ? "bg-white/20" : "bg-gray-300")} />
            </div>

            {/* Color bar */}
            <div
              className="mx-6 mb-1 h-1 rounded-full"
              style={{ backgroundColor: column?.color ?? t.primary }}
            />

            {sharedContent}

            {/* Bottom safe area */}
            <div className="h-[env(safe-area-inset-bottom,0px)]" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function DetailItem({
  icon: Icon,
  label,
  value,
  dark,
}: {
  icon: typeof Calendar;
  label: string;
  value: React.ReactNode;
  dark: boolean;
}) {
  return (
    <div className={cn("rounded-xl px-3.5 py-3", dark ? "bg-white/5" : "bg-gray-50")}>
      <div className={cn("mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider", dark ? "text-white/30" : "text-gray-400")}>
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <div className={cn("text-sm", dark ? "text-white/75" : "text-gray-700")}>{value}</div>
    </div>
  );
}

function PriorityBadge({
  priority,
  large,
  dark,
}: {
  priority: Priority;
  large?: boolean;
  dark: boolean;
}) {
  const p = priorityConfig[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        dark ? p.darkBg : p.bg,
        dark ? p.darkText : p.text,
        large ? "px-2.5 py-1 text-xs" : "px-2 py-0.5 text-[11px]"
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", p.dot)} />
      {p.label}
    </span>
  );
}

function DueCountdown({ dateStr }: { dateStr: string }) {
  const { label, overdue } = daysUntil(dateStr);
  return (
    <span
      className={cn(
        "ml-2 text-[11px] font-medium",
        overdue ? "text-red-500" : "text-gray-400"
      )}
    >
      {label}
    </span>
  );
}
