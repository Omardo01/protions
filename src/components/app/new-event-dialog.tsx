"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  AlignLeft,
  CalendarPlus,
  Clock,
  Tag,
  Trash2,
  Loader2,
} from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { CalendarEvent, EventCategory } from "@/lib/sample-data";
import { EVENT_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { createEvent, updateEvent, deleteEvent } from "@/app/actions/events";
import { ConfirmDialog } from "./confirm-dialog";

const CATEGORY_OPTIONS = Object.entries(EVENT_CATEGORIES) as [EventCategory, (typeof EVENT_CATEGORIES)[EventCategory]][];

export function NewEventDialog({
  open,
  defaultDate,
  initialEvent,
  onClose,
  onCreateEvent,
  onUpdateEvent,
  onDeleteEvent,
}: {
  open: boolean;
  defaultDate?: string;
  initialEvent?: CalendarEvent;
  onClose: () => void;
  onCreateEvent: (event: CalendarEvent) => void;
  onUpdateEvent?: (event: CalendarEvent) => void;
  onDeleteEvent?: (id: string) => void;
}) {
  const t = useTheme();
  void t;
  const { dark } = useDarkMode();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<EventCategory>("otro");
  const [date, setDate] = useState(defaultDate || "");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const isEditMode = !!initialEvent;

  // Sync form fields when dialog opens
  useEffect(() => {
    if (open) {
      if (initialEvent) {
        setTitle(initialEvent.title);
        setDescription(
          initialEvent.description === "Sin descripción" ? "" : initialEvent.description
        );
        setCategory(initialEvent.category);
        setDate(initialEvent.date);
        setTime(initialEvent.time || "");
      } else {
        setTitle("");
        setDescription("");
        setCategory("otro");
        setDate(defaultDate || "");
        setTime("");
      }
      setError("");
      setConfirmDeleteOpen(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialEvent?.id]);

  const catConfig = EVENT_CATEGORIES[category];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || loading) return;

    setLoading(true);
    setError("");
    try {
      if (isEditMode && initialEvent) {
        const updated: CalendarEvent = {
          ...initialEvent,
          title: title.trim(),
          description: description.trim() || "Sin descripción",
          date: date || new Date().toISOString().split("T")[0],
          time: time || undefined,
          category,
          color: catConfig.color,
        };
        await updateEvent(initialEvent.id, updated);
        onUpdateEvent?.(updated);
      } else {
        const event = await createEvent({
          title: title.trim(),
          description: description.trim() || "Sin descripción",
          date: date || new Date().toISOString().split("T")[0],
          time: time || undefined,
          category,
          color: catConfig.color,
        });
        onCreateEvent(event);
      }
      onClose();
    } catch (err) {
      setError(isEditMode ? "No se pudo actualizar el evento." : "No se pudo crear el evento.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!initialEvent || deleting) return;
    setDeleting(true);
    try {
      await deleteEvent(initialEvent.id);
      onDeleteEvent?.(initialEvent.id);
      setConfirmDeleteOpen(false);
      onClose();
    } catch (err) {
      setError("No se pudo eliminar el evento.");
      console.error(err);
      setDeleting(false);
    }
  }

  function handleClose() {
    if (loading || deleting) return;
    setError("");
    setConfirmDeleteOpen(false);
    onClose();
  }

  const inputCls = cn(
    "w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition-colors",
    dark
      ? "border-white/10 bg-white/5 text-white/90 placeholder:text-white/25 focus:border-white/20 focus:ring-2 focus:ring-white/5"
      : "border-gray-200 bg-transparent text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:ring-2 focus:ring-gray-100"
  );

  const inputSmCls = cn(
    "w-full rounded-xl border px-3 py-2 text-sm outline-none transition-colors",
    dark
      ? "border-white/10 bg-white/5 text-white/80 focus:border-white/20 focus:ring-2 focus:ring-white/5"
      : "border-gray-200 bg-transparent text-gray-700 focus:border-gray-300 focus:ring-2 focus:ring-gray-100"
  );

  const labelCls = cn(
    "mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider",
    dark ? "text-white/35" : "text-gray-400"
  );

  return (
    <>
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
                "relative z-10 max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border shadow-xl",
                dark ? "border-white/10 bg-[#1c1e28]" : "border-gray-100 bg-white"
              )}
            >
              {/* Top color bar */}
              <div
                className="h-1 w-full transition-colors duration-200"
                style={{ backgroundColor: catConfig.color }}
              />

              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-5 pb-0">
                <h2 className={cn("text-lg font-bold", dark ? "text-white" : "text-gray-900")}>
                  {isEditMode ? "Editar evento" : "Nuevo evento"}
                </h2>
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
                  <label className={labelCls}>
                    <CalendarPlus className="h-3 w-3" />
                    Titulo
                  </label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="Ej: Examen de Calculo II"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={inputCls}
                  />
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className={labelCls}>
                    <AlignLeft className="h-3 w-3" />
                    Descripcion
                  </label>
                  <textarea
                    placeholder="Describe el evento..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    className={cn(inputCls, "resize-none")}
                  />
                </div>

                {/* Category */}
                <div className="mb-4">
                  <label className={labelCls}>
                    <Tag className="h-3 w-3" />
                    Categoria
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORY_OPTIONS.map(([value, config]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setCategory(value)}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all",
                          category === value
                            ? dark ? "bg-white/15 text-white shadow-sm" : "bg-gray-900 text-white shadow-sm"
                            : dark
                              ? "border border-white/10 text-white/50 hover:border-white/20 hover:bg-white/5"
                              : "border border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
                        )}
                      >
                        <span className="text-xs">{config.emoji}</span>
                        {config.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date & Time */}
                <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>
                      <CalendarPlus className="h-3 w-3" />
                      Fecha
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={inputSmCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>
                      <Clock className="h-3 w-3" />
                      Hora (opcional)
                    </label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className={inputSmCls}
                    />
                  </div>
                </div>

                {error && (
                  <p className="mb-3 rounded-xl bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500">
                    {error}
                  </p>
                )}

                {/* Actions */}
                <div className={cn(
                  "flex items-center border-t pt-4",
                  dark ? "border-white/8" : "border-gray-100"
                )}>
                  {/* Delete button (edit mode only) */}
                  {isEditMode && onDeleteEvent && (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteOpen(true)}
                      disabled={loading || deleting}
                      className={cn(
                        "flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors disabled:opacity-40",
                        dark
                          ? "text-white/40 hover:bg-red-500/15 hover:text-red-400"
                          : "text-gray-400 hover:bg-red-50 hover:text-red-500"
                      )}
                    >
                      {deleting
                        ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        : <Trash2 className="h-3.5 w-3.5" />
                      }
                      {deleting ? "Eliminando..." : "Eliminar"}
                    </button>
                  )}

                  <div className="ml-auto flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleClose}
                      disabled={loading || deleting}
                      className={cn(
                        "rounded-xl px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40",
                        dark ? "text-white/60 hover:bg-white/8" : "text-gray-600 hover:bg-gray-100"
                      )}
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={!title.trim() || loading || deleting}
                      className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg disabled:opacity-40 disabled:shadow-none"
                      style={{
                        backgroundColor: catConfig.color,
                        boxShadow: title.trim() && !loading && !deleting
                          ? `0 4px 14px -3px ${catConfig.color}50`
                          : undefined,
                      }}
                    >
                      {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      {loading
                        ? (isEditMode ? "Guardando..." : "Creando...")
                        : (isEditMode ? "Guardar cambios" : "Crear evento")
                      }
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirmation dialog for delete */}
      <ConfirmDialog
        open={confirmDeleteOpen}
        title="¿Eliminar evento?"
        description={title ? `"${title}" será eliminado de forma permanente.` : "Este evento será eliminado de forma permanente."}
        confirmLabel="Eliminar evento"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </>
  );
}
