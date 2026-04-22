"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  MapPin,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  MoreHorizontal,
  CheckCircle2,
  BookOpen,
  Clock,
  User,
  Pencil,
  Trash2,
} from "lucide-react";
import { ConfirmDialog } from "./confirm-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { ScheduleBlock, WeekDay } from "@/lib/sample-data";
import { WEEK_DAYS } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

/* ── Card color palette — soft pastels cycling per card ── */
const CARD_COLORS = [
  { bg: "#FEF9E7", border: "#FDE68A", badge: "#F59E0B", darkBg: "#F59E0B12", darkBorder: "#F59E0B30" }, // yellow
  { bg: "#ECFDF5", border: "#A7F3D0", badge: "#10B981", darkBg: "#10B98112", darkBorder: "#10B98130" }, // green
  { bg: "#F3E8FF", border: "#D8B4FE", badge: "#8B5CF6", darkBg: "#8B5CF612", darkBorder: "#8B5CF630" }, // violet
  { bg: "#FEF2F2", border: "#FECACA", badge: "#EF4444", darkBg: "#EF444412", darkBorder: "#EF444430" }, // red
  { bg: "#EFF6FF", border: "#BFDBFE", badge: "#3B82F6", darkBg: "#3B82F612", darkBorder: "#3B82F630" }, // blue
  { bg: "#FFF7ED", border: "#FED7AA", badge: "#F97316", darkBg: "#F9731612", darkBorder: "#F9731630" }, // orange
  { bg: "#ECFEFF", border: "#A5F3FC", badge: "#06B6D4", darkBg: "#06B6D412", darkBorder: "#06B6D430" }, // cyan
  { bg: "#FDF2F8", border: "#FBCFE8", badge: "#EC4899", darkBg: "#EC489912", darkBorder: "#EC489930" }, // pink
];

function getCardColor(index: number) {
  return CARD_COLORS[index % CARD_COLORS.length];
}

/* ── Map subject to a consistent color based on its name ── */
function subjectColorIndex(subject: string): number {
  let hash = 0;
  for (let i = 0; i < subject.length; i++) {
    hash = subject.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % CARD_COLORS.length;
}

const DAYS_SHORT_ES = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"];

export function ScheduleView({
  schedule,
  onNewBlock,
  onEditBlock,
  onDeleteBlock,
  onDeleteSubject,
}: {
  schedule: ScheduleBlock[];
  onNewBlock?: () => void;
  onEditBlock?: (block: ScheduleBlock) => void;
  onDeleteBlock?: (id: string) => void;
  onDeleteSubject?: (subject: string) => void;
}) {
  const t = useTheme();
  void t;
  const { dark } = useDarkMode();
  const [selectedDay, setSelectedDay] = useState<WeekDay | "all">("all");
  const [confirmSubjectDelete, setConfirmSubjectDelete] = useState<string | null>(null);

  const hasSaturday = useMemo(
    () => schedule.some((b) => b.day === "sabado"),
    [schedule]
  );

  const days = useMemo(
    () => (hasSaturday ? WEEK_DAYS : WEEK_DAYS.filter((d) => d.value !== "sabado")),
    [hasSaturday]
  );

  const blocksByDay = useMemo(() => {
    const map: Record<WeekDay, ScheduleBlock[]> = {
      lunes: [], martes: [], miercoles: [], jueves: [], viernes: [], sabado: [],
    };
    for (const block of schedule) {
      map[block.day].push(block);
    }
    // Sort each day by start time
    for (const day of Object.keys(map) as WeekDay[]) {
      map[day].sort((a, b) => a.startTime.localeCompare(b.startTime));
    }
    return map;
  }, [schedule]);

  /* ── Unique subjects for the right panel ── */
  const uniqueSubjects = useMemo(() => {
    const seen = new Map<string, ScheduleBlock>();
    for (const block of schedule) {
      if (!seen.has(block.subject)) {
        seen.set(block.subject, block);
      }
    }
    return Array.from(seen.values());
  }, [schedule]);

  /* ── Filtered days for left panel ── */
  const filteredDays = useMemo(() => {
    if (selectedDay === "all") return days;
    return days.filter((d) => d.value === selectedDay);
  }, [days, selectedDay]);

  const totalClasses = schedule.length;

  return (
    <>
    <div className="flex flex-col lg:flex-row lg:h-full">
      {/* ── Left Panel: Schedule by day ── */}
      <div className={cn(
        "flex-1 overflow-auto border-b p-4 sm:p-6 order-1 lg:order-1 lg:border-b-0 lg:border-r lg:p-7",
        dark ? "border-white/8" : "border-gray-100"
      )}>
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className={cn("text-xl font-bold", dark ? "text-white" : "text-gray-900")}>
            Horario
          </h2>
          <div className="flex items-center gap-2.5">
            {onNewBlock && (
              <button
                onClick={onNewBlock}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium shadow-sm transition-all hover:shadow-md",
                  dark ? "bg-white/10 text-white hover:bg-white/15" : "bg-gray-900 text-white hover:bg-gray-800"
                )}
              >
                <Plus className="h-3.5 w-3.5" />
                Agregar clase
              </button>
            )}
            <button className={cn(
              "flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium shadow-sm transition-all hover:shadow-md",
              dark
                ? "border-white/10 bg-white/5 text-white/70 hover:border-white/20"
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            )}>
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filtro
              {totalClasses > 0 && (
                <span className={cn(
                  "flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white",
                  dark ? "bg-white/20" : "bg-gray-900"
                )}>
                  {totalClasses}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Day pill tabs */}
        <div className="mb-6 flex items-center gap-1.5">
          <div className="flex flex-1 gap-1.5 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setSelectedDay("all")}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all",
                selectedDay === "all"
                  ? dark ? "bg-white/15 text-white shadow-sm" : "bg-gray-900 text-white shadow-sm"
                  : dark ? "text-white/50 hover:bg-white/8" : "text-gray-500 hover:bg-gray-100"
              )}
            >
              Todos
            </button>
            {days.map((d) => (
              <button
                key={d.value}
                onClick={() => setSelectedDay(d.value)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all",
                  selectedDay === d.value
                    ? dark ? "bg-white/15 text-white shadow-sm" : "bg-gray-900 text-white shadow-sm"
                    : dark ? "text-white/50 hover:bg-white/8" : "text-gray-500 hover:bg-gray-100"
                )}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Day rows */}
        <div className="flex flex-col gap-5">
          {filteredDays.map((day, di) => {
            const dayBlocks = blocksByDay[day.value];

            return (
              <motion.div
                key={day.value}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: di * 0.04, duration: 0.25 }}
              >
                <div className="flex gap-3 sm:gap-4">
                  {/* Day label */}
                  <div className="flex w-8 shrink-0 items-start justify-center pt-5 sm:w-10">
                    <span className={cn("text-sm font-bold", dark ? "text-white/25" : "text-gray-300")}>
                      {day.short}
                    </span>
                  </div>

                  {/* Cards or empty state */}
                  {dayBlocks.length === 0 ? (
                    <div className={cn(
                      "flex flex-1 items-center rounded-2xl border border-dashed px-5 py-5",
                      dark ? "border-white/10" : "border-gray-200"
                    )}>
                      <span className={cn("text-sm", dark ? "text-white/25" : "text-gray-400")}>Sin clases</span>
                    </div>
                  ) : (
                    <div className="flex flex-1 flex-wrap gap-3">
                      {dayBlocks.map((block) => (
                        <ScheduleCard
                          key={block.id}
                          block={block}
                          dark={dark}
                          onEdit={onEditBlock ? () => onEditBlock(block) : undefined}
                          onDelete={onDeleteBlock ? () => onDeleteBlock(block.id) : undefined}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Right Panel: Week overview + Subjects ── */}
      <div className="w-full shrink-0 p-4 sm:p-5 order-2 lg:order-2 lg:overflow-auto lg:w-[340px] lg:min-w-[300px] lg:p-6">
        {/* Week overview header */}
        <div className="mb-5 flex items-center justify-between">
          <span className={cn("text-sm font-bold", dark ? "text-white" : "text-gray-900")}>
            Semana
          </span>
          <span className={cn(
            "rounded-full px-3 py-1 text-[11px] font-medium",
            dark ? "bg-white/8 text-white/50" : "bg-gray-100 text-gray-500"
          )}>
            {totalClasses} clases
          </span>
        </div>

        {/* Mini week grid */}
        <div className="mb-5 overflow-x-auto">
          {/* Day headers */}
          <div className="mb-2 grid grid-cols-6 gap-1 text-center min-w-[260px]">
            {days.slice(0, 6).map((d) => (
              <span key={d.value} className={cn("py-1 text-[11px] font-semibold", dark ? "text-white/30" : "text-gray-400")}>
                {d.short}
              </span>
            ))}
          </div>

          {/* Dots per day */}
          <div className="grid grid-cols-6 gap-1 min-w-[260px]">
            {days.slice(0, 6).map((d) => {
              const count = blocksByDay[d.value].length;
              const hasBlocks = count > 0;

              return (
                <button
                  key={d.value}
                  onClick={() => setSelectedDay(d.value)}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-xl py-2.5 transition-all",
                    selectedDay === d.value
                      ? dark ? "bg-white/15" : "bg-gray-900"
                      : hasBlocks
                        ? dark ? "bg-white/5 hover:bg-white/10" : "bg-gray-50 hover:bg-gray-100"
                        : dark ? "hover:bg-white/5" : "hover:bg-gray-50"
                  )}
                >
                  <span
                    className={cn(
                      "text-lg font-bold",
                      selectedDay === d.value
                        ? "text-white"
                        : hasBlocks
                          ? dark ? "text-white/80" : "text-gray-900"
                          : dark ? "text-white/20" : "text-gray-300"
                    )}
                  >
                    {count}
                  </span>
                  {/* Colored dots for each class */}
                  {hasBlocks && (
                    <div className="flex items-center gap-0.5">
                      {blocksByDay[d.value].slice(0, 4).map((block) => (
                        <div
                          key={block.id}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: selectedDay === d.value
                              ? "rgba(255,255,255,0.6)"
                              : block.color,
                          }}
                        />
                      ))}
                      {blocksByDay[d.value].length > 4 && (
                        <span
                          className={cn(
                            "text-[8px] font-medium",
                            selectedDay === d.value ? "text-white/60" : dark ? "text-white/30" : "text-gray-400"
                          )}
                        >
                          +{blocksByDay[d.value].length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="mb-5 flex items-center gap-2">
          <div className={cn("h-2 w-2 rounded-full", dark ? "bg-white/40" : "bg-gray-900")} />
          <span className={cn("text-xs font-medium", dark ? "text-white/50" : "text-gray-600")}>
            {totalClasses} clases esta semana
          </span>
        </div>

        {/* Separator */}
        <div className={cn("mb-5 border-t", dark ? "border-white/8" : "border-gray-100")} />

        {/* Subjects list */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className={cn("text-sm font-bold", dark ? "text-white" : "text-gray-900")}>
              Materias
            </h3>
          </div>

          <div className="flex flex-col gap-3">
            {uniqueSubjects.length === 0 && (
              <div className={cn(
                "flex flex-col items-center justify-center rounded-2xl py-8",
                dark ? "bg-white/4" : "bg-gray-50"
              )}>
                <BookOpen className={cn("mb-2 h-6 w-6", dark ? "text-white/20" : "text-gray-300")} />
                <p className={cn("text-xs", dark ? "text-white/30" : "text-gray-400")}>Sin materias registradas</p>
              </div>
            )}
            <AnimatePresence>
              {uniqueSubjects.map((block, i) => {
                const colorIdx = subjectColorIndex(block.subject);
                const cardColor = getCardColor(colorIdx);
                const classCount = schedule.filter((b) => b.subject === block.subject).length;

                return (
                  <motion.div
                    key={block.subject}
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                    className="group relative overflow-hidden rounded-2xl p-4 transition-all hover:shadow-md"
                    style={{
                      backgroundColor: dark ? cardColor.darkBg : cardColor.bg,
                      border: `1.5px solid ${dark ? cardColor.darkBorder : cardColor.border}`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      {/* Badge */}
                      <span
                        className="flex h-10 min-w-[40px] items-center justify-center rounded-xl px-2.5 text-xs font-bold text-white shadow-sm"
                        style={{ backgroundColor: cardColor.badge }}
                      >
                        {block.classroom || "—"}
                      </span>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <p className={cn("text-[13px] font-bold leading-snug", dark ? "text-white/90" : "text-gray-900")}>
                          {block.subject}
                        </p>
                        <p className={cn("mt-0.5 text-[11px]", dark ? "text-white/45" : "text-gray-500")}>
                          {block.professor}
                        </p>
                      </div>

                      {/* Count badge */}
                      <span className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-sm",
                        dark ? "bg-white/10 text-white/60" : "bg-white/90 text-gray-600"
                      )}>
                        {classCount}x sem
                      </span>
                    </div>

                    {/* Delete button */}
                    {onDeleteSubject && (
                      <button
                        onClick={() => setConfirmSubjectDelete(block.subject)}
                        className={cn(
                          "absolute bottom-3 right-3 flex h-5 w-5 items-center justify-center rounded-full opacity-0 transition-all group-hover:opacity-100",
                          dark ? "text-white/25 hover:bg-red-500/20 hover:text-red-400" : "text-gray-300 hover:bg-red-50 hover:text-red-500"
                        )}
                        title="Eliminar todas las clases de esta materia"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>

    {/* Confirm delete all blocks for a subject */}
    <ConfirmDialog
      open={!!confirmSubjectDelete}
      title="¿Eliminar materia?"
      description={confirmSubjectDelete
        ? `Se eliminarán todas las clases de "${confirmSubjectDelete}" de forma permanente.`
        : undefined
      }
      confirmLabel="Eliminar materia"
      onConfirm={() => {
        if (confirmSubjectDelete) {
          onDeleteSubject?.(confirmSubjectDelete);
        }
        setConfirmSubjectDelete(null);
      }}
      onCancel={() => setConfirmSubjectDelete(null)}
    />
    </>
  );
}

/* ═══════════════════════════════════════════════
   Schedule Card — Reference "Exam Calendar" style
   ═══════════════════════════════════════════════ */

function ScheduleCard({
  block,
  dark,
  onEdit,
  onDelete,
}: {
  block: ScheduleBlock;
  dark: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  const colorIdx = subjectColorIndex(block.subject);
  const cardColor = getCardColor(colorIdx);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const hasActions = !!(onEdit || onDelete);

  return (
    <>
      <div
        className="group flex w-full flex-col rounded-2xl p-3.5 transition-all hover:shadow-lg sm:w-auto sm:min-w-[220px] sm:max-w-[280px]"
        style={{
          backgroundColor: dark ? cardColor.darkBg : cardColor.bg,
          border: `1.5px solid ${dark ? cardColor.darkBorder : cardColor.border}`,
        }}
      >
        {/* Top row: Classroom badge + Subject + Time */}
        <div className="mb-2.5 flex items-center gap-2.5">
          <span
            className="flex h-8 min-w-[36px] items-center justify-center rounded-xl px-2 text-[11px] font-bold text-white"
            style={{ backgroundColor: cardColor.badge }}
          >
            {block.classroom || "—"}
          </span>
          <div className="min-w-0 flex-1">
            <p className={cn("text-[13px] font-bold leading-tight truncate", dark ? "text-white/90" : "text-gray-900")}>
              {block.subject}
            </p>
            <p className={cn("text-[11px]", dark ? "text-white/45" : "text-gray-500")}>
              {block.startTime} - {block.endTime}
            </p>
          </div>
        </div>

        {/* Inner card — class details */}
        <div className={cn(
          "mb-2.5 rounded-xl px-3 py-2.5 shadow-sm",
          dark ? "bg-white/6" : "bg-white/90"
        )}>
          <div className="flex items-start gap-2">
            <BookOpen className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", dark ? "text-white/30" : "text-gray-400")} />
            <div className="min-w-0">
              <p className={cn("text-[12px] font-semibold leading-snug truncate", dark ? "text-white/80" : "text-gray-800")}>
                {block.subject}
              </p>
              <p className={cn("mt-0.5 text-[10px] truncate", dark ? "text-white/35" : "text-gray-400")}>
                {block.professor}
              </p>
            </div>
          </div>
        </div>

        {/* Footer: Status badges + menu */}
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
            <CheckCircle2 className="h-3 w-3" />
            Confirmado
          </span>
          {block.classroom && (
            <span className={cn(
              "flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
              dark ? "bg-white/8 text-white/50" : "bg-gray-100 text-gray-500"
            )}>
              <MapPin className="h-3 w-3" />
              {block.classroom}
            </span>
          )}
          {/* Actions menu */}
          {hasActions && (
            <div className="relative ml-auto" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full opacity-0 transition-all group-hover:opacity-100",
                  dark ? "text-white/25 hover:bg-white/10 hover:text-white/60" : "text-gray-300 hover:bg-white/60 hover:text-gray-500"
                )}
              >
                <MoreHorizontal className="h-3.5 w-3.5" />
              </button>
              {menuOpen && (
                <div className={cn(
                  "absolute right-0 bottom-7 z-20 w-36 rounded-2xl border py-1 shadow-xl",
                  dark ? "border-white/10 bg-[#1c1e28]" : "border-gray-100 bg-white"
                )}>
                  {onEdit && (
                    <button
                      onClick={() => { onEdit(); setMenuOpen(false); }}
                      className={cn(
                        "flex w-full items-center gap-2 px-3 py-2 text-[12px] transition-colors",
                        dark ? "text-white/70 hover:bg-white/8" : "text-gray-600 hover:bg-gray-50"
                      )}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Editar
                    </button>
                  )}
                  {onDelete && (
                    <>
                      {onEdit && <div className={cn("my-1 border-t", dark ? "border-white/8" : "border-gray-100")} />}
                      <button
                        onClick={() => { setConfirmDeleteOpen(true); setMenuOpen(false); }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-[12px] text-red-500 transition-colors hover:bg-red-50/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Eliminar
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Confirm delete */}
      <ConfirmDialog
        open={confirmDeleteOpen}
        title="¿Eliminar clase?"
        description={`La clase de "${block.subject}" del ${block.day} será eliminada.`}
        confirmLabel="Eliminar"
        onConfirm={() => { onDelete?.(); setConfirmDeleteOpen(false); }}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </>
  );
}
