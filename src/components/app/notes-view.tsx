"use client";

import { useState, useMemo } from "react";
import { Plus, Search, Pin } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Note, NoteCategory } from "@/lib/sample-data";
import { NOTE_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { NoteExportModal } from "./note-export";
import { NoteEditor } from "./notes/note-editor";
import { NoteCard } from "./notes/note-card";
import { CATEGORY_ICONS } from "./notes/note-helpers";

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
