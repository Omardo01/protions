"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  X,
  Calendar,
  Flag,
  AlignLeft,
  ArrowRight,
  Trash2,
  Loader2,
} from "lucide-react";
import type { Task, Column, Priority } from "@/lib/sample-data";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { cn } from "@/lib/utils";
import { updateTask, updateTaskColumn, deleteTask } from "@/app/actions/projects";
import { ConfirmDialog } from "../confirm-dialog";

const PRIORITY_OPTIONS: { value: Priority; label: string; dot: string }[] = [
  { value: "urgent", label: "Urgente", dot: "bg-red-500" },
  { value: "high",   label: "Alta",    dot: "bg-orange-500" },
  { value: "medium", label: "Medio",   dot: "bg-yellow-500" },
  { value: "low",    label: "Baja",    dot: "bg-gray-400" },
];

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
  onTaskUpdate,
  onTaskDelete,
}: {
  task: Task | null;
  column: Column | undefined;
  columns: Column[];
  onClose: () => void;
  onColumnChange: (taskId: string, columnId: string) => void;
  onTaskUpdate: (taskId: string, data: Partial<Omit<Task, "id" | "columnId">>) => void;
  onTaskDelete: (taskId: string) => void;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const dialogRef = useRef<HTMLDivElement>(null);

  // Campos editables
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [error, setError] = useState("");

  // Sincronizar estado local cuando cambia la tarea
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setPriority(task.priority);
      setDueDate(task.dueDate ?? "");
      setConfirmDeleteOpen(false);
      setError("");
    }
  }, [task?.id]); // eslint-disable-line react-hooks/exhaustive-deps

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

  async function handleSave() {
    if (!task || saving) return;
    setSaving(true);
    setError("");
    try {
      await updateTask(task.id, {
        title: title.trim() || task.title,
        description: description.trim() || task.description,
        priority,
        dueDate,
      });
      onTaskUpdate(task.id, {
        title: title.trim() || task.title,
        description: description.trim() || task.description,
        priority,
        dueDate,
      });
      onClose();
    } catch {
      setError("No se pudo guardar. Intenta de nuevo.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!task || deleting) return;
    setDeleting(true);
    try {
      await deleteTask(task.id);
      onTaskDelete(task.id);
      setConfirmDeleteOpen(false);
      onClose();
    } catch {
      setError("No se pudo eliminar la tarea.");
      setDeleting(false);
    }
  }

  async function handleColumnChange(taskId: string, columnId: string) {
    onColumnChange(taskId, columnId);
    await updateTaskColumn(taskId, columnId);
  }

  const inputCls = cn(
    "w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition-colors",
    dark
      ? "border-white/10 bg-white/5 text-white/90 placeholder:text-white/25 focus:border-white/20 focus:ring-2 focus:ring-white/5"
      : "border-gray-200 bg-transparent text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:ring-2 focus:ring-gray-100"
  );

  const sharedContent = task ? (
    <>
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-5 pb-0">
        <div className="flex items-center gap-2">
          {column && (
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-medium"
              style={{ backgroundColor: column.color + "20", color: column.color }}
            >
              {column.title}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
            dark ? "text-white/40 hover:bg-white/8 hover:text-white/70" : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
          )}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Form */}
      <div className="px-6 pt-4 pb-6 space-y-4">

        {/* Título */}
        <div>
          <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
            <AlignLeft className="h-3 w-3" />
            Título
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputCls}
          />
        </div>

        {/* Descripción */}
        <div>
          <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
            <AlignLeft className="h-3 w-3" />
            Descripción
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className={cn(inputCls, "resize-none")}
          />
        </div>

        {/* Prioridad + Fecha */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
              <Flag className="h-3 w-3" />
              Prioridad
            </label>
            <div className="flex flex-wrap gap-1.5">
              {PRIORITY_OPTIONS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all",
                    priority === p.value
                      ? dark ? "bg-white/15 text-white shadow-sm" : "bg-gray-900 text-white shadow-sm"
                      : dark
                        ? "border border-white/10 text-white/50 hover:border-white/20 hover:bg-white/5"
                        : "border border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", p.dot)} />
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
              <Calendar className="h-3 w-3" />
              Fecha límite
              {dueDate && (
                <span className={cn("ml-1 font-normal normal-case", daysUntil(dueDate).overdue ? "text-red-400" : dark ? "text-white/30" : "text-gray-400")}>
                  · {daysUntil(dueDate).label}
                </span>
              )}
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={cn(
                "w-full rounded-xl border px-3 py-2 text-sm outline-none transition-colors",
                dark
                  ? "border-white/10 bg-white/5 text-white/80 focus:border-white/20"
                  : "border-gray-200 bg-transparent text-gray-700 focus:border-gray-300"
              )}
            />
          </div>
        </div>

        {/* Mover a columna */}
        <div className={cn("border-t pt-4", dark ? "border-white/8" : "border-gray-100")}>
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
                  onClick={() => { if (!isCurrent) handleColumnChange(task.id, col.id); }}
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
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: col.color }} />
                  {col.title}
                  {isCurrent && <span className={cn("text-[10px]", dark ? "text-white/30" : "text-gray-400")}>(actual)</span>}
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500">{error}</p>
        )}

        {/* Acciones */}
        <div className={cn("flex items-center justify-between border-t pt-4", dark ? "border-white/8" : "border-gray-100")}>
          {/* Eliminar */}
          <button
            type="button"
            onClick={() => setConfirmDeleteOpen(true)}
            disabled={deleting}
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors disabled:opacity-40",
              dark
                ? "text-white/40 hover:bg-red-500/15 hover:text-red-400"
                : "text-gray-400 hover:bg-red-50 hover:text-red-500"
            )}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Eliminar
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40",
                dark ? "text-white/60 hover:bg-white/8" : "text-gray-600 hover:bg-gray-100"
              )}
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !title.trim()}
              className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg disabled:opacity-40"
              style={{
                backgroundColor: t.primary,
                boxShadow: !saving && title.trim() ? `0 4px 14px -3px ${t.primary}50` : undefined,
              }}
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {saving ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </div>
      </div>
    </>
  ) : null;

  return (
    <>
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
            <div className="h-1 w-full" style={{ backgroundColor: column?.color ?? t.primary }} />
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
              "absolute inset-x-0 bottom-0 z-10 max-h-[90vh] overflow-y-auto rounded-t-3xl shadow-2xl md:hidden",
              dark ? "bg-[#1c1e28]" : "bg-white"
            )}
          >
            <div className={cn("sticky top-0 z-10 flex justify-center pb-1 pt-3", dark ? "bg-[#1c1e28]" : "bg-white")}>
              <div className={cn("h-1.5 w-10 rounded-full", dark ? "bg-white/20" : "bg-gray-300")} />
            </div>
            <div className="mx-6 mb-1 h-1 rounded-full" style={{ backgroundColor: column?.color ?? t.primary }} />
            {sharedContent}
            <div className="h-[env(safe-area-inset-bottom,0px)]" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    <ConfirmDialog
      open={confirmDeleteOpen}
      title="¿Eliminar tarea?"
      description={title ? `"${title}" será eliminada de forma permanente.` : "Esta tarea será eliminada de forma permanente."}
      confirmLabel="Eliminar tarea"
      loading={deleting}
      onConfirm={handleDelete}
      onCancel={() => setConfirmDeleteOpen(false)}
    />
  </>
  );
}
