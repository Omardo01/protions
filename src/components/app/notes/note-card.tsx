"use client";

import { useState } from "react";
import {
  Pin,
  PinOff,
  MoreHorizontal,
  X,
  Clock,
  Download,
  Image as ImageIcon,
  Link2,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Note } from "@/lib/sample-data";
import { NOTE_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { CATEGORY_ICONS, formatDate } from "./note-helpers";
import { ConfirmDialog } from "../confirm-dialog";

export function NoteCard({
  note,
  onPin,
  onDelete,
  onExport,
  onClick,
}: {
  note: Note;
  onPin: () => void;
  onDelete: () => void;
  onExport: () => void;
  onClick: () => void;
}) {
  const { dark } = useDarkMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const catConfig = NOTE_CATEGORIES[note.category];
  const CatIcon   = CATEGORY_ICONS[note.category];

  const preview = note.content.replace(/\*\*/g, "").replace(/#+\s/g, "").slice(0, 180) + (note.content.length > 180 ? "…" : "");
  const imageCount = note.images?.length ?? 0;
  const linkCount  = note.links?.length ?? 0;
  const firstImage = note.images?.[0];

  return (
    <>
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 28, mass: 0.5 }}
      className="group relative flex flex-col rounded-2xl cursor-pointer transition-all hover:shadow-lg overflow-hidden"
      style={dark ? {
        backgroundColor: "#1c1e28",
        border: `1.5px solid rgba(255,255,255,0.08)`,
        borderLeft: `3px solid ${note.color && note.color !== "#ffffff" ? note.color : catConfig.color}`,
        boxShadow: "0 2px 8px -2px rgba(0,0,0,0.25)",
      } : {
        backgroundColor: note.color || "#ffffff",
        border: `1.5px solid rgba(0,0,0,0.06)`,
        boxShadow: "0 2px 8px -2px rgba(0,0,0,0.06)",
      }}
      onClick={onClick}
    >
      {/* First image as card header (if exists) */}
      {firstImage && (
        <div className="h-28 w-full overflow-hidden bg-gray-100 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={firstImage.dataUrl}
            alt={firstImage.name}
            className="h-full w-full object-cover transition-transform group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-col flex-1 p-4">
        {/* Top: category + pin + menu */}
        <div className="mb-2.5 flex items-center justify-between">
          <span
            className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: catConfig.bg, color: catConfig.color }}
          >
            <CatIcon className="h-3 w-3" />
            {catConfig.label}
          </span>
          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            {note.pinned && (
              <span className="text-amber-400"><Pin className="h-3.5 w-3.5" /></span>
            )}
            <div className="relative">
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
                  "absolute right-0 top-7 z-20 w-40 rounded-2xl border py-1 shadow-xl",
                  dark ? "border-white/10 bg-[#1c1e28]" : "border-gray-100 bg-white"
                )}>
                  <button
                    onClick={() => { onPin(); setMenuOpen(false); }}
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 text-[12px] transition-colors",
                      dark ? "text-white/70 hover:bg-white/8" : "text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {note.pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
                    {note.pinned ? "Desanclar" : "Anclar"}
                  </button>
                  <button
                    onClick={() => { onExport(); setMenuOpen(false); }}
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 text-[12px] transition-colors",
                      dark ? "text-violet-400 hover:bg-violet-500/10" : "text-violet-600 hover:bg-violet-50"
                    )}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Exportar
                  </button>
                  <div className={cn("my-1 border-t", dark ? "border-white/8" : "border-gray-100")} />
                  <button
                    onClick={() => { setConfirmDeleteOpen(true); setMenuOpen(false); }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-[12px] text-red-500 transition-colors hover:bg-red-50/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Subject */}
        {note.subject && (
          <p className={cn(
            "mb-0.5 text-[10px] font-semibold uppercase tracking-wider",
            dark ? "text-white/35" : "text-gray-400"
          )}>
            {note.subject}
          </p>
        )}

        {/* Title */}
        <p className={cn(
          "mb-1.5 text-[14px] font-bold leading-snug line-clamp-2",
          dark ? "text-white/90" : "text-gray-900"
        )}>
          {note.title}
        </p>

        {/* Content preview */}
        {!firstImage && (
          <p className={cn(
            "flex-1 text-[12px] leading-relaxed line-clamp-4",
            dark ? "text-white/45" : "text-gray-500"
          )}>
            {preview}
          </p>
        )}

        {/* Tags */}
        {note.tags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {note.tags.slice(0, 3).map((tag) => (
              <span key={tag} className={cn(
                "rounded-full px-2 py-0.5 text-[10px]",
                dark ? "bg-white/8 text-white/40" : "bg-black/5 text-gray-500"
              )}>
                #{tag}
              </span>
            ))}
            {note.tags.length > 3 && (
              <span className={cn(
                "rounded-full px-2 py-0.5 text-[10px]",
                dark ? "bg-white/8 text-white/30" : "bg-black/5 text-gray-400"
              )}>
                +{note.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Footer: date + attachment badges */}
        <div className="mt-3 flex items-center gap-2">
          <Clock className={cn("h-2.5 w-2.5", dark ? "text-white/20" : "text-gray-300")} />
          <span className={cn("text-[10px] flex-1", dark ? "text-white/25" : "text-gray-300")}>
            {formatDate(note.updatedAt)}
          </span>
          {imageCount > 0 && (
            <span className={cn(
              "flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold",
              dark ? "bg-blue-500/15 text-blue-400" : "bg-blue-50 text-blue-400"
            )}>
              <ImageIcon className="h-2.5 w-2.5" />
              {imageCount}
            </span>
          )}
          {linkCount > 0 && (
            <span className={cn(
              "flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold",
              dark ? "bg-indigo-500/15 text-indigo-400" : "bg-indigo-50 text-indigo-400"
            )}>
              <Link2 className="h-2.5 w-2.5" />
              {linkCount}
            </span>
          )}
        </div>
      </div>
    </motion.div>

    <ConfirmDialog
      open={confirmDeleteOpen}
      title="¿Eliminar apunte?"
      description={`"${note.title}" será eliminado de forma permanente.`}
      confirmLabel="Eliminar"
      onConfirm={() => { onDelete(); setConfirmDeleteOpen(false); }}
      onCancel={() => setConfirmDeleteOpen(false)}
    />
    </>
  );
}
