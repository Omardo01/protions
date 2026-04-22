"use client";

import { useState } from "react";
import {
  Pin,
  PinOff,
  X,
  LayoutTemplate,
  Image as ImageIcon,
  Link2,
  ChevronDown,
  ChevronUp as ChevronUpIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Note, NoteCategory, NoteImage, NoteLink } from "@/lib/sample-data";
import { NOTE_CATEGORIES, NOTE_COLORS } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { NoteTemplatePicker, type NoteTemplate } from "../note-templates";
import { NoteAttachments } from "../note-attachments";
import { CATEGORY_ICONS } from "./note-helpers";

export function NoteEditor({
  note,
  onSave,
  onClose,
  saving = false,
}: {
  note: Partial<Note>;
  onSave: (n: Partial<Note>) => void;
  onClose: () => void;
  saving?: boolean;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [title, setTitle]       = useState(note.title ?? "");
  const [content, setContent]   = useState(note.content ?? "");
  const [category, setCategory] = useState<NoteCategory>(note.category ?? "personal");
  const [subject, setSubject]   = useState(note.subject ?? "");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags]         = useState<string[]>(note.tags ?? []);
  const [color, setColor]       = useState(note.color ?? "#ffffff");
  const [pinned, setPinned]     = useState(note.pinned ?? false);
  const [images, setImages]     = useState<NoteImage[]>(note.images ?? []);
  const [links, setLinks]       = useState<NoteLink[]>(note.links ?? []);

  // UI state
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);
  const [showAttachments, setShowAttachments]       = useState(
    (note.images?.length ?? 0) > 0 || (note.links?.length ?? 0) > 0
  );

  const attachmentCount = images.length + links.length;

  function addTag() {
    const trimmed = tagInput.trim().toLowerCase();
    if (trimmed && !tags.includes(trimmed)) setTags((prev) => [...prev, trimmed]);
    setTagInput("");
  }

  function removeTag(tag: string) {
    setTags((prev) => prev.filter((t) => t !== tag));
  }

  function handleSave() {
    if (!title.trim()) return;
    onSave({ title, content, category, subject, tags, color, pinned, images, links });
  }

  function applyTemplate(tpl: NoteTemplate) {
    setTitle(tpl.title);
    setContent(tpl.content);
    setCategory(tpl.category);
    setColor(tpl.color);
    setTags(tpl.tags);
    setShowTemplatePicker(false);
  }

  const catConfig = NOTE_CATEGORIES[category];

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
          onClick={onClose}
        />

        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 6 }}
          transition={{ type: "spring", stiffness: 500, damping: 32, mass: 0.6 }}
          className={cn(
            "relative z-10 flex w-full max-w-2xl flex-col rounded-3xl shadow-2xl overflow-hidden",
            dark ? "border border-white/10" : ""
          )}
          style={{
            backgroundColor: dark ? "#1c1e28" : (color || "#ffffff"),
            maxHeight: "92vh",
          }}
        >
          {/* Color accent bar */}
          <div className="h-1 w-full shrink-0" style={{ backgroundColor: catConfig.color }} />

          {/* ── Header ── */}
          <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-2 shrink-0">
            {/* Category selector */}
            <div className="flex items-center gap-1">
              {(Object.keys(NOTE_CATEGORIES) as NoteCategory[]).map((cat) => {
                const Icon = CATEGORY_ICONS[cat];
                const cfg  = NOTE_CATEGORIES[cat];
                return (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    title={cfg.label}
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-xl transition-all",
                      category === cat
                        ? "text-white shadow-md"
                        : dark
                          ? "bg-white/8 text-white/40 hover:bg-white/15 hover:text-white/70"
                          : "bg-white/60 text-gray-400 hover:bg-white hover:text-gray-600"
                    )}
                    style={category === cat ? { backgroundColor: cfg.color } : undefined}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              {/* Template picker button */}
              <button
                onClick={() => setShowTemplatePicker(true)}
                title="Plantillas"
                className={cn(
                  "flex h-7 items-center gap-1 rounded-xl px-2 text-[11px] font-medium transition-all",
                  dark
                    ? "bg-white/8 text-white/50 hover:bg-white/15 hover:text-white/80"
                    : "bg-white/60 text-gray-500 hover:bg-white hover:text-gray-700"
                )}
              >
                <LayoutTemplate className="h-3 w-3" />
                <span className="hidden sm:inline">Plantilla</span>
              </button>
              {/* Pin */}
              <button
                onClick={() => setPinned(!pinned)}
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-xl transition-all",
                  pinned
                    ? "bg-amber-100 text-amber-500"
                    : dark
                      ? "bg-white/8 text-white/40 hover:bg-white/15 hover:text-white/70"
                      : "bg-white/60 text-gray-400 hover:bg-white hover:text-gray-600"
                )}
                title={pinned ? "Desanclar" : "Anclar"}
              >
                {pinned ? <Pin className="h-3.5 w-3.5" /> : <PinOff className="h-3.5 w-3.5" />}
              </button>
              {/* Close */}
              <button
                onClick={onClose}
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-xl transition-all",
                  dark
                    ? "bg-white/8 text-white/40 hover:bg-white/15 hover:text-white/70"
                    : "bg-white/60 text-gray-400 hover:bg-white hover:text-gray-600"
                )}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* ── Scrollable body ── */}
          <div className="flex-1 overflow-y-auto px-5 py-2">
            {/* Title */}
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título del apunte..."
              className={cn(
                "w-full bg-transparent text-xl font-bold outline-none mb-1",
                dark ? "text-white placeholder:text-white/25" : "text-gray-900 placeholder:text-gray-300"
              )}
            />

            {/* Subject */}
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Materia (opcional)..."
              className={cn(
                "w-full bg-transparent text-sm outline-none mb-3",
                dark ? "text-white/50 placeholder:text-white/20" : "text-gray-500 placeholder:text-gray-300"
              )}
            />

            {/* Content */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Escribe tus apuntes aquí..."
              rows={content ? Math.max(8, content.split("\n").length + 2) : 8}
              className={cn(
                "w-full bg-transparent text-[13px] outline-none resize-none leading-relaxed font-mono",
                dark ? "text-white/70 placeholder:text-white/20" : "text-gray-700 placeholder:text-gray-300"
              )}
            />

            {/* Tags */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                    dark ? "bg-white/10 text-white/60" : "bg-white/70 text-gray-600"
                  )}
                >
                  #{tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className={cn(dark ? "text-white/40 hover:text-white/70" : "text-gray-400 hover:text-gray-600")}
                  >
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(); }
                }}
                placeholder="+ etiqueta"
                className={cn(
                  "bg-transparent text-[11px] outline-none w-20",
                  dark ? "text-white/40 placeholder:text-white/20" : "text-gray-400 placeholder:text-gray-300"
                )}
              />
            </div>

            {/* ── Attachments toggle ── */}
            <div className={cn("mt-4 border-t pt-3", dark ? "border-white/8" : "border-black/5")}>
              <button
                onClick={() => setShowAttachments((v) => !v)}
                className={cn(
                  "flex items-center gap-2 text-[11px] font-semibold transition-colors",
                  dark ? "text-white/35 hover:text-white/60" : "text-gray-400 hover:text-gray-600"
                )}
              >
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="h-3 w-3" />
                  <Link2 className="h-3 w-3" />
                  <span>Imágenes y links</span>
                  {attachmentCount > 0 && (
                    <span className={cn(
                      "rounded-full px-1.5 py-0.5 text-[9px] font-bold",
                      dark ? "bg-blue-500/20 text-blue-400" : "bg-blue-100 text-blue-600"
                    )}>
                      {attachmentCount}
                    </span>
                  )}
                </div>
                {showAttachments
                  ? <ChevronUpIcon className="h-3 w-3" />
                  : <ChevronDown className="h-3 w-3" />
                }
              </button>

              <AnimatePresence>
                {showAttachments && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3">
                      <NoteAttachments
                        images={images}
                        links={links}
                        onImagesChange={setImages}
                        onLinksChange={setLinks}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ── Footer ── */}
          <div className={cn(
            "flex items-center justify-between gap-3 border-t px-5 py-3 shrink-0",
            dark ? "border-white/8" : "border-black/5"
          )}>
            {/* Color dots */}
            <div className="flex items-center gap-1.5">
              {NOTE_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn(
                    "h-5 w-5 rounded-full border-2 transition-all",
                    color === c
                      ? dark ? "scale-110 border-white/50" : "scale-110 border-gray-400"
                      : dark ? "border-white/15 hover:scale-105" : "border-white/80 hover:scale-105"
                  )}
                  style={{ backgroundColor: c === "#ffffff" ? (dark ? "#3a3d4f" : "#f3f4f6") : c }}
                  title={c}
                />
              ))}
            </div>

            {/* Save */}
            <button
              onClick={handleSave}
              disabled={!title.trim() || saving}
              className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold text-white shadow-sm transition-all hover:shadow-md disabled:opacity-40"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 2px 8px -2px ${t.primary}40`,
              }}
            >
              {saving ? "Guardando…" : "Guardar"}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Template picker overlay */}
      <AnimatePresence>
        {showTemplatePicker && (
          <NoteTemplatePicker
            onSelect={applyTemplate}
            onClose={() => setShowTemplatePicker(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
