"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Search,
  Pin,
  PinOff,
  Tag,
  BookOpen,
  Lightbulb,
  FileText,
  CheckSquare,
  Bookmark,
  MoreHorizontal,
  X,
  Clock,
  Download,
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
import { NoteExportModal } from "./note-export";
import { NoteTemplatePicker, type NoteTemplate } from "./note-templates";
import { NoteAttachments } from "./note-attachments";

/* ── Category icon map ── */
const CATEGORY_ICONS: Record<NoteCategory, typeof BookOpen> = {
  clase:    BookOpen,
  personal: FileText,
  idea:     Lightbulb,
  resumen:  Bookmark,
  tarea:    CheckSquare,
  otro:     Tag,
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
}

/* ══════════════════════════════════════════
   NoteEditor — modal
══════════════════════════════════════════ */
function NoteEditor({
  note,
  onSave,
  onClose,
}: {
  note: Partial<Note>;
  onSave: (n: Partial<Note>) => void;
  onClose: () => void;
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
              disabled={!title.trim()}
              className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold text-white shadow-sm transition-all hover:shadow-md disabled:opacity-40"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 2px 8px -2px ${t.primary}40`,
              }}
            >
              Guardar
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

/* ══════════════════════════════════════════
   NoteCard
══════════════════════════════════════════ */
function NoteCard({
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
  const catConfig = NOTE_CATEGORIES[note.category];
  const CatIcon   = CATEGORY_ICONS[note.category];

  const preview = note.content.replace(/\*\*/g, "").replace(/#+\s/g, "").slice(0, 180) + (note.content.length > 180 ? "…" : "");
  const imageCount = note.images?.length ?? 0;
  const linkCount  = note.links?.length ?? 0;
  const firstImage = note.images?.[0];

  return (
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
                    onClick={() => { onDelete(); setMenuOpen(false); }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-[12px] text-red-500 transition-colors hover:bg-red-50/20"
                  >
                    <X className="h-3.5 w-3.5" />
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
  );
}

/* ══════════════════════════════════════════
   Main NotesView
══════════════════════════════════════════ */
export function NotesView({ notes: initialNotes }: { notes: Note[] }) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [notes, setNotes]               = useState<Note[]>(initialNotes);
  const [search, setSearch]             = useState("");
  const [filterCategory, setFilterCategory] = useState<NoteCategory | "all">("all");
  const [editorOpen, setEditorOpen]       = useState(false);
  const [editingNote, setEditingNote]     = useState<Note | null>(null);
  const [exportingNote, setExportingNote] = useState<Note | null>(null);

  /* Filtered + sorted */
  const filtered = useMemo(() => {
    let result = notes;
    if (filterCategory !== "all") result = result.filter((n) => n.category === filterCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.subject?.toLowerCase().includes(q) ||
          n.tags.some((tag) => tag.includes(q))
      );
    }
    return [...result].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.updatedAt.localeCompare(a.updatedAt);
    });
  }, [notes, search, filterCategory]);

  const pinnedNotes   = filtered.filter((n) => n.pinned);
  const unpinnedNotes = filtered.filter((n) => !n.pinned);

  function handleSave(partial: Partial<Note>) {
    const now = new Date().toISOString().split("T")[0];
    if (editingNote) {
      setNotes((prev) =>
        prev.map((n) => n.id === editingNote.id ? { ...n, ...partial, updatedAt: now } : n)
      );
    } else {
      const newNote: Note = {
        id: `note-${Date.now()}`,
        title: partial.title ?? "",
        content: partial.content ?? "",
        category: partial.category ?? "personal",
        subject: partial.subject,
        tags: partial.tags ?? [],
        color: partial.color ?? "#ffffff",
        pinned: partial.pinned ?? false,
        images: partial.images ?? [],
        links: partial.links ?? [],
        createdAt: now,
        updatedAt: now,
      };
      setNotes((prev) => [newNote, ...prev]);
    }
    setEditorOpen(false);
    setEditingNote(null);
  }

  function handlePin(id: string) {
    setNotes((prev) => prev.map((n) => n.id === id ? { ...n, pinned: !n.pinned } : n));
  }

  function handleDelete(id: string) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  function openEdit(note: Note) {
    setEditingNote(note);
    setEditorOpen(true);
  }

  function openNew() {
    setEditingNote(null);
    setEditorOpen(true);
  }

  const totalNotes  = notes.length;
  const pinnedCount = notes.filter((n) => n.pinned).length;

  const editorInitial: Partial<Note> = editingNote ?? { images: [], links: [] };

  return (
    <>
      <div className="flex flex-col lg:h-full">
        {/* ── Header ── */}
        <div className={cn(
          "flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-7",
          dark ? "border-white/8" : "border-gray-100"
        )}>
          <div className="flex items-center gap-3">
            <h2 className={cn("text-xl font-bold", dark ? "text-white" : "text-gray-900")}>Apuntes</h2>
            <span className={cn(
              "rounded-full px-3 py-1 text-[11px] font-medium",
              dark ? "bg-white/8 text-white/50" : "bg-gray-100 text-gray-500"
            )}>
              {totalNotes} notas
            </span>
            {pinnedCount > 0 && (
              <span className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-600">
                <Pin className="h-3 w-3" />
                {pinnedCount} fijadas
              </span>
            )}
          </div>
          <button
            onClick={openNew}
            className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:shadow-md"
            style={{ backgroundColor: t.primary, boxShadow: `0 2px 8px -2px ${t.primary}40` }}
          >
            <Plus className="h-3.5 w-3.5" />
            Nuevo apunte
          </button>
        </div>

        {/* ── Filters ── */}
        <div className={cn(
          "flex flex-wrap items-center gap-3 border-b px-5 py-3 sm:px-7",
          dark ? "border-white/8" : "border-gray-100"
        )}>
          <div className="relative min-w-[180px] flex-1 max-w-xs">
            <Search className={cn("pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2", dark ? "text-white/30" : "text-gray-400")} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar apuntes..."
              className={cn(
                "w-full rounded-xl border py-1.5 pl-8 pr-3 text-[12px] outline-none transition-colors",
                dark
                  ? "border-white/10 bg-white/5 text-white/80 placeholder:text-white/25 focus:border-white/20 focus:ring-1 focus:ring-white/10"
                  : "border-gray-200 bg-white text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:ring-1 focus:ring-gray-200"
              )}
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setFilterCategory("all")}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all",
                filterCategory === "all"
                  ? dark ? "bg-white/15 text-white shadow-sm" : "bg-gray-900 text-white shadow-sm"
                  : dark ? "text-white/45 hover:bg-white/8" : "text-gray-500 hover:bg-gray-100"
              )}
            >
              Todas
            </button>
            {(Object.keys(NOTE_CATEGORIES) as NoteCategory[]).map((cat) => {
              const cfg  = NOTE_CATEGORIES[cat];
              const Icon = CATEGORY_ICONS[cat];
              return (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={cn(
                    "shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all",
                    filterCategory === cat
                      ? "text-white shadow-sm"
                      : dark ? "text-white/45 hover:bg-white/8" : "text-gray-500 hover:bg-gray-100"
                  )}
                  style={filterCategory === cat ? { backgroundColor: cfg.color } : undefined}
                >
                  <Icon className="h-3 w-3" />
                  {cfg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Notes grid ── */}
        <div className="flex-1 overflow-auto px-5 py-5 sm:px-7">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className={cn("mb-4 flex h-16 w-16 items-center justify-center rounded-3xl text-3xl", dark ? "bg-white/8" : "bg-gray-100")}>📝</div>
              <p className={cn("text-sm font-semibold", dark ? "text-white/40" : "text-gray-500")}>Sin apuntes</p>
              <p className={cn("mt-1 text-xs", dark ? "text-white/25" : "text-gray-400")}>
                {search || filterCategory !== "all"
                  ? "Prueba con otro filtro o búsqueda"
                  : "Crea tu primer apunte con el botón de arriba"}
              </p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {pinnedNotes.length > 0 && (
                <div className="mb-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Pin className="h-3.5 w-3.5 text-amber-400" />
                    <span className={cn("text-[11px] font-semibold uppercase tracking-wider", dark ? "text-amber-400" : "text-amber-500")}>Fijados</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {pinnedNotes.map((note) => (
                      <NoteCard
                        key={note.id} note={note}
                        onPin={() => handlePin(note.id)}
                        onDelete={() => handleDelete(note.id)}
                        onExport={() => setExportingNote(note)}
                        onClick={() => openEdit(note)}
                      />
                    ))}
                  </div>
                </div>
              )}
              {unpinnedNotes.length > 0 && (
                <div>
                  {pinnedNotes.length > 0 && (
                    <div className="mb-3 flex items-center gap-2">
                      <span className={cn("text-[11px] font-semibold uppercase tracking-wider", dark ? "text-white/30" : "text-gray-400")}>Otros</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {unpinnedNotes.map((note) => (
                      <NoteCard
                        key={note.id} note={note}
                        onPin={() => handlePin(note.id)}
                        onDelete={() => handleDelete(note.id)}
                        onExport={() => setExportingNote(note)}
                        onClick={() => openEdit(note)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* ── Editor modal ── */}
      <AnimatePresence>
        {editorOpen && (
          <NoteEditor
            note={editorInitial}
            onSave={handleSave}
            onClose={() => {
              setEditorOpen(false);
              setEditingNote(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Export modal ── */}
      <AnimatePresence>
        {exportingNote && (
          <NoteExportModal note={exportingNote} onClose={() => setExportingNote(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
