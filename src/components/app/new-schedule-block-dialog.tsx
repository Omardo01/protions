"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  BookOpen,
  User,
  MapPin,
  CalendarDays,
  Clock,
  Palette,
  Trash2,
  Loader2,
} from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { ScheduleBlock, WeekDay } from "@/lib/sample-data";
import { WEEK_DAYS, SCHEDULE_COLORS } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { createScheduleBlock, updateScheduleBlock, deleteScheduleBlock } from "@/app/actions/schedule";
import { ConfirmDialog } from "./confirm-dialog";

export function NewScheduleBlockDialog({
  open,
  initialBlock,
  onClose,
  onCreateBlock,
  onUpdateBlock,
  onDeleteBlock,
}: {
  open: boolean;
  initialBlock?: ScheduleBlock;
  onClose: () => void;
  onCreateBlock: (block: ScheduleBlock) => void;
  onUpdateBlock?: (block: ScheduleBlock) => void;
  onDeleteBlock?: (id: string) => void;
}) {
  const t = useTheme();
  void t;
  const { dark } = useDarkMode();
  const [subject, setSubject] = useState("");
  const [professor, setProfessor] = useState("");
  const [classroom, setClassroom] = useState("");
  const [selectedDays, setSelectedDays] = useState<WeekDay[]>([]);
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("09:30");
  const [color, setColor] = useState(SCHEDULE_COLORS[0].value);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const isEditMode = !!initialBlock;

  // Sync form fields when dialog opens
  useEffect(() => {
    if (open) {
      if (initialBlock) {
        setSubject(initialBlock.subject);
        setProfessor(initialBlock.professor || "");
        setClassroom(initialBlock.classroom || "");
        setSelectedDays([initialBlock.day]);
        setStartTime(initialBlock.startTime);
        setEndTime(initialBlock.endTime);
        setColor(initialBlock.color);
      } else {
        setSubject("");
        setProfessor("");
        setClassroom("");
        setSelectedDays([]);
        setStartTime("08:00");
        setEndTime("09:30");
        setColor(SCHEDULE_COLORS[0].value);
      }
      setError("");
      setConfirmDeleteOpen(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialBlock?.id]);

  function toggleDay(day: WeekDay) {
    if (isEditMode) {
      // Single-select in edit mode
      setSelectedDays([day]);
    } else {
      setSelectedDays((prev) =>
        prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
      );
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim() || selectedDays.length === 0 || loading) return;

    setLoading(true);
    setError("");
    try {
      if (isEditMode && initialBlock) {
        const updated: ScheduleBlock = {
          ...initialBlock,
          subject: subject.trim(),
          professor: professor.trim(),
          classroom: classroom.trim(),
          day: selectedDays[0],
          startTime,
          endTime,
          color,
        };
        await updateScheduleBlock(initialBlock.id, updated);
        onUpdateBlock?.(updated);
      } else {
        // Create mode: loop over multiple selected days
        for (const day of selectedDays) {
          const block = await createScheduleBlock({
            subject: subject.trim(),
            professor: professor.trim(),
            classroom: classroom.trim(),
            day,
            startTime,
            endTime,
            color,
          });
          onCreateBlock(block);
        }
      }
      onClose();
    } catch (err) {
      setError(isEditMode ? "No se pudo actualizar la clase." : "No se pudo crear el bloque.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!initialBlock || deleting) return;
    setDeleting(true);
    try {
      await deleteScheduleBlock(initialBlock.id);
      onDeleteBlock?.(initialBlock.id);
      setConfirmDeleteOpen(false);
      onClose();
    } catch (err) {
      setError("No se pudo eliminar la clase.");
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
                style={{ backgroundColor: color }}
              />

              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-5 pb-0">
                <h2 className={cn("text-lg font-bold", dark ? "text-white" : "text-gray-900")}>
                  {isEditMode ? "Editar clase" : "Nueva clase"}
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
                {/* Subject */}
                <div className="mb-4">
                  <label className={labelCls}>
                    <BookOpen className="h-3 w-3" />
                    Materia
                  </label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="Ej: Calculo II"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={inputCls}
                  />
                </div>

                {/* Professor + Classroom grid */}
                <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>
                      <User className="h-3 w-3" />
                      Profesor
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: Dr. Martinez"
                      value={professor}
                      onChange={(e) => setProfessor(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>
                      <MapPin className="h-3 w-3" />
                      Aula
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: A-201"
                      value={classroom}
                      onChange={(e) => setClassroom(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Days */}
                <div className="mb-4">
                  <label className={labelCls}>
                    <CalendarDays className="h-3 w-3" />
                    {isEditMode ? "Día de la semana" : "Días de la semana"}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {WEEK_DAYS.filter((d) => d.value !== "sabado").map((d) => (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => toggleDay(d.value)}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all",
                          selectedDays.includes(d.value)
                            ? dark ? "bg-white/15 text-white shadow-sm" : "bg-gray-900 text-white shadow-sm"
                            : dark
                              ? "border border-white/10 text-white/50 hover:border-white/20 hover:bg-white/5"
                              : "border border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
                        )}
                      >
                        {d.short}
                      </button>
                    ))}
                  </div>
                  {isEditMode && (
                    <p className={cn("mt-1.5 text-[11px]", dark ? "text-white/30" : "text-gray-400")}>
                      En modo edición solo puedes cambiar a un día
                    </p>
                  )}
                </div>

                {/* Time range */}
                <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>
                      <Clock className="h-3 w-3" />
                      Hora inicio
                    </label>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className={inputSmCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>
                      <Clock className="h-3 w-3" />
                      Hora fin
                    </label>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className={inputSmCls}
                    />
                  </div>
                </div>

                {/* Color picker */}
                <div className="mb-5">
                  <label className={labelCls}>
                    <Palette className="h-3 w-3" />
                    Color
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SCHEDULE_COLORS.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => setColor(c.value)}
                        className={cn(
                          "h-7 w-7 rounded-full transition-all",
                          color === c.value
                            ? dark
                              ? "scale-110 ring-2 ring-white/50 ring-offset-2 ring-offset-[#1c1e28]"
                              : "scale-110 ring-2 ring-gray-900 ring-offset-2"
                            : "hover:scale-105"
                        )}
                        style={{ backgroundColor: c.value }}
                        title={c.label}
                      />
                    ))}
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
                  {isEditMode && onDeleteBlock && (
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
                      disabled={!subject.trim() || selectedDays.length === 0 || loading || deleting}
                      className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg disabled:opacity-40 disabled:shadow-none"
                      style={{
                        backgroundColor: color,
                        boxShadow: subject.trim() && selectedDays.length > 0 && !loading && !deleting
                          ? `0 4px 14px -3px ${color}50`
                          : undefined,
                      }}
                    >
                      {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      {loading
                        ? (isEditMode ? "Guardando..." : "Creando...")
                        : (isEditMode ? "Guardar cambios" : "Crear clase")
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
        title="¿Eliminar clase?"
        description={subject ? `La clase "${subject}" será eliminada de forma permanente.` : "Esta clase será eliminada de forma permanente."}
        confirmLabel="Eliminar clase"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </>
  );
}
