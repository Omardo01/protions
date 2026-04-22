"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  AlignLeft,
  User,
  Flag,
  Calendar,
  Columns3,
} from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Task, Column, Priority } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { createTask } from "@/app/actions/projects";
import { Loader2 } from "lucide-react";

const PRIORITY_OPTIONS: { value: Priority; label: string; dot: string }[] = [
  { value: "urgent", label: "Urgente", dot: "bg-red-500" },
  { value: "high", label: "Alta", dot: "bg-orange-500" },
  { value: "medium", label: "Medio", dot: "bg-yellow-500" },
  { value: "low", label: "Baja", dot: "bg-gray-400" },
];

export function NewTaskDialog({
  open,
  projectId,
  columns,
  defaultColumnId,
  userName,
  onClose,
  onCreateTask,
}: {
  open: boolean;
  projectId: string;
  columns: Column[];
  defaultColumnId?: string;
  userName: string;
  onClose: () => void;
  onCreateTask: (task: Task) => void;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [columnId, setColumnId] = useState(defaultColumnId || columns[0]?.id || "todo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Re-sync columnId when the active project (and thus its columns) changes.
  // Without this, columnId may hold an ID from the previous project.
  useEffect(() => {
    const validIds = new Set(columns.map((c) => c.id));
    setColumnId((prev) => {
      if (defaultColumnId && validIds.has(defaultColumnId)) return defaultColumnId;
      if (validIds.has(prev)) return prev;
      return columns[0]?.id || "";
    });
  }, [columns, defaultColumnId]);

  function resetForm() {
    setTitle("");
    setDescription("");
    setPriority("medium");
    setDueDate("");
    setColumnId(defaultColumnId || columns[0]?.id || "todo");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || loading) return;

    setLoading(true);
    setError("");
    try {
      const task = await createTask(projectId, {
        title: title.trim(),
        description: description.trim() || "Sin descripción",
        priority,
        assignee: userName,
        dueDate: dueDate || new Date().toISOString().split("T")[0],
        columnId,
      });
      onCreateTask(task);
      resetForm();
      onClose();
    } catch (err) {
      setError("No se pudo crear la tarea. Intenta de nuevo.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    if (loading) return;
    setError("");
    resetForm();
    onClose();
  }

  const inputCls = cn(
    "w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition-colors",
    dark
      ? "border-white/10 bg-white/5 text-white/90 placeholder:text-white/25 focus:border-white/20 focus:ring-2 focus:ring-white/5"
      : "border-gray-200 bg-transparent text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:ring-2 focus:ring-gray-100"
  );

  const selectCls = cn(
    "w-full rounded-xl border px-3 py-2 text-sm outline-none transition-colors",
    dark
      ? "border-white/10 bg-white/5 text-white/80 focus:border-white/20 focus:ring-2 focus:ring-white/5"
      : "border-gray-200 bg-transparent text-gray-700 focus:border-gray-300 focus:ring-2 focus:ring-gray-100"
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/25 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={cn(
              "relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border shadow-xl",
              dark ? "border-white/10 bg-[#1c1e28]" : "border-gray-100 bg-white"
            )}
          >
            {/* Top color bar */}
            <div
              className="h-1 w-full"
              style={{ backgroundColor: columns.find((c) => c.id === columnId)?.color ?? t.primary }}
            />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-0">
              <h2 className={cn("text-lg font-bold", dark ? "text-white" : "text-gray-900")}>Nueva tarea</h2>
              <button
                onClick={handleClose}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                  dark ? "text-white/40 hover:bg-white/8 hover:text-white/70" : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                )}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-6 pt-5 pb-6">
              {/* Title */}
              <div className="mb-4">
                <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
                  <AlignLeft className="h-3 w-3" />
                  Título
                </label>
                <input
                  autoFocus
                  type="text"
                  placeholder="Ej: Diseñar nueva pantalla de login"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={inputCls}
                />
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
                  <AlignLeft className="h-3 w-3" />
                  Descripción
                </label>
                <textarea
                  placeholder="Describe la tarea..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className={cn(inputCls, "resize-none")}
                />
              </div>

              {/* 2x2 grid: Priority, Assignee, Date, Column */}
              <div className="mb-5 grid grid-cols-2 gap-3">
                {/* Priority */}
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
                        <span className={cn("h-1.5 w-1.5 rounded-full", p.dot, priority === p.value && "opacity-80")} />
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Assignee */}
                <div>
                  <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
                    <User className="h-3 w-3" />
                    Asignado
                  </label>
                  <div
                    className={cn(
                      "flex items-center gap-2 rounded-xl border px-3 py-2 text-sm",
                      dark ? "border-white/10 bg-white/5 text-white/60" : "border-gray-200 bg-gray-50 text-gray-500"
                    )}
                  >
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white"
                      style={{ backgroundColor: t.primary }}
                    >
                      {userName.charAt(0).toUpperCase()}
                    </span>
                    <span>{userName}</span>
                  </div>
                </div>

                {/* Due date */}
                <div>
                  <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
                    <Calendar className="h-3 w-3" />
                    Fecha límite
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className={selectCls}
                  />
                </div>

                {/* Column */}
                <div>
                  <label className={cn("mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
                    <Columns3 className="h-3 w-3" />
                    Columna
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {columns.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setColumnId(col.id)}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all",
                          columnId === col.id
                            ? "text-white shadow-sm"
                            : dark
                              ? "border border-white/10 text-white/50 hover:border-white/20 hover:bg-white/5"
                              : "border border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
                        )}
                        style={
                          columnId === col.id
                            ? { backgroundColor: col.color }
                            : undefined
                        }
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: columnId === col.id ? "white" : col.color }}
                        />
                        {col.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {error && (
                <p className="mb-3 rounded-xl bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500">
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className={cn(
                "flex items-center justify-end gap-2 border-t pt-4",
                dark ? "border-white/8" : "border-gray-100"
              )}>
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={loading}
                  className={cn(
                    "rounded-xl px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40",
                    dark ? "text-white/60 hover:bg-white/8" : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!title.trim() || loading}
                  className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg disabled:opacity-40 disabled:shadow-none"
                  style={{
                    backgroundColor: t.primary,
                    boxShadow: title.trim() && !loading ? `0 4px 14px -3px ${t.primary}50` : undefined,
                  }}
                >
                  {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {loading ? "Creando..." : "Crear tarea"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
