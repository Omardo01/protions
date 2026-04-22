"use client";

import { useState } from "react";
import { CalendarPlus, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { CalendarEvent } from "@/lib/sample-data";
import { EVENT_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { formatDateShort } from "./calendar-helpers";
import { ConfirmDialog } from "../confirm-dialog";

export function EventCard({
  event,
  onEdit,
  onDelete,
}: {
  event: CalendarEvent;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  const { dark } = useDarkMode();
  const catConfig = EVENT_CATEGORIES[event.category];
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const hasActions = !!(onEdit || onDelete);

  return (
    <>
      <div
        className="group flex w-full flex-col rounded-2xl p-4 transition-all hover:shadow-lg sm:w-auto sm:min-w-[240px] sm:max-w-[300px]"
        style={{
          backgroundColor: `${event.color}12`,
          border: `1.5px dashed ${event.color}40`,
        }}
      >
        {/* Top: category emoji + label + time + menu */}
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
          <div className="flex items-center gap-1.5">
            {event.time && (
              <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                {event.time}
              </span>
            )}
            {/* Actions menu */}
            {hasActions && (
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full opacity-0 transition-all group-hover:opacity-100",
                    dark
                      ? "text-white/30 hover:bg-white/10 hover:text-white/60"
                      : "text-gray-300 hover:bg-black/5 hover:text-gray-500"
                  )}
                >
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </button>
                {menuOpen && (
                  <div className={cn(
                    "absolute right-0 top-7 z-20 w-36 rounded-2xl border py-1 shadow-xl",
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
                        {onEdit && (
                          <div className={cn("my-1 border-t", dark ? "border-white/8" : "border-gray-100")} />
                        )}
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

      {/* Confirm delete */}
      <ConfirmDialog
        open={confirmDeleteOpen}
        title="¿Eliminar evento?"
        description={`"${event.title}" será eliminado de forma permanente.`}
        confirmLabel="Eliminar"
        onConfirm={() => { onDelete?.(); setConfirmDeleteOpen(false); }}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </>
  );
}
