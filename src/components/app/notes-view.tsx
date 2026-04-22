"use client";

import { useState, useMemo } from "react";
import { useAsyncAction } from "@/lib/use-async-action";
import { Plus, Search, Pin, HelpCircle, X, BookOpen, Tag, SlidersHorizontal, Download, Image, Link2, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Note, NoteCategory } from "@/lib/sample-data";
import { NOTE_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { NoteExportModal } from "./note-export";
import { NoteEditor } from "./notes/note-editor";
import { NoteCard } from "./notes/note-card";
import { CATEGORY_ICONS } from "./notes/note-helpers";
import { createNote, updateNote, deleteNote, togglePinNote } from "@/app/actions/notes";

/* ─────────────────────────────────────────
   Tutorial Modal
───────────────────────────────────────── */
const TUTORIAL_STEPS = [
  {
    icon: BookOpen,
    color: "#427EC7",
    bg: "#427EC715",
    title: "Crear y editar apuntes",
    desc: "Haz clic en «Nuevo apunte» para crear una nota. Puedes agregar título, materia, contenido en texto libre, y etiquetas. Haz clic en cualquier tarjeta para editarla.",
  },
  {
    icon: Tag,
    color: "#8B5CF6",
    bg: "#8B5CF615",
    title: "Categorías",
    desc: "Clasifica tus apuntes en 6 categorías: Clase, Personal, Idea, Resumen, Tarea y Otro. Cada una tiene un color e ícono propios para identificarlas rápidamente.",
  },
  {
    icon: SlidersHorizontal,
    color: "#10B981",
    bg: "#10B98115",
    title: "Buscar y filtrar",
    desc: "Usa la barra de búsqueda para encontrar apuntes por título, contenido, materia o etiquetas. Filtra por categoría con los chips de la barra inferior.",
  },
  {
    icon: Pin,
    color: "#F59E0B",
    bg: "#F59E0B15",
    title: "Fijar apuntes",
    desc: "Abre el menú ⋯ de cualquier tarjeta y selecciona «Anclar» para fijar los apuntes más importantes. Las notas fijadas aparecen siempre al principio.",
  },
  {
    icon: Download,
    color: "#EC4899",
    bg: "#EC489915",
    title: "Exportar",
    desc: "Desde el menú ⋯ puedes exportar cualquier apunte como PNG, PDF o Markdown. Elige entre 4 temas visuales: Claro, Oscuro, Papel y Océano.",
  },
  {
    icon: Image,
    color: "#06B6D4",
    bg: "#06B6D415",
    title: "Imágenes y enlaces",
    desc: "Al crear o editar un apunte puedes adjuntar imágenes y añadir enlaces relacionados. Las tarjetas muestran la primera imagen como portada y los contadores de adjuntos.",
  },
  {
    icon: Link2,
    color: "#F97316",
    bg: "#F9731615",
    title: "Etiquetas",
    desc: "Añade etiquetas escribiéndolas y pulsando Enter o coma. Cada apunte puede tener múltiples tags para organizarlos según tu sistema de estudio.",
  },
  {
    icon: Sparkles,
    color: "#A855F7",
    bg: "#A855F715",
    title: "Colores de nota",
    desc: "En el editor, elige un color de fondo para diferenciar visualmente tus apuntes. En modo oscuro el color se aplica como borde izquierdo para mantener la legibilidad.",
  },
];

function NotesTutorialModal({ onClose, dark }: { onClose: () => void; dark: boolean }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={cn(
          "relative z-10 w-full max-w-2xl max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl border shadow-2xl",
          dark ? "border-white/10 bg-[#1c1e28]" : "border-gray-100 bg-white"
        )}
      >
        {/* Top accent bar */}
        <div className="h-1 w-full rounded-t-2xl bg-gradient-to-r from-[#427EC7] via-[#8B5CF6] to-[#EC4899]" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4">
          <div className="flex items-center gap-3">
            <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", dark ? "bg-white/8" : "bg-blue-50")}>
              <HelpCircle className="h-4.5 w-4.5" style={{ color: "#427EC7" }} />
            </div>
            <div>
              <h2 className={cn("text-base font-bold", dark ? "text-white" : "text-gray-900")}>
                Cómo usar los Apuntes
              </h2>
              <p className={cn("text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
                Guía rápida de todas las funciones
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
              dark ? "text-white/40 hover:bg-white/8 hover:text-white/70" : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 gap-3 px-6 pb-6 sm:grid-cols-2">
          {TUTORIAL_STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={i}
                className={cn(
                  "flex gap-3 rounded-xl border p-4 transition-colors",
                  dark ? "border-white/8 bg-white/4 hover:bg-white/6" : "border-gray-100 bg-gray-50/60 hover:bg-gray-50"
                )}
              >
                <div
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: step.bg }}
                >
                  <Icon className="h-4 w-4" style={{ color: step.color }} />
                </div>
                <div className="min-w-0">
                  <p className={cn("mb-1 text-[12px] font-semibold", dark ? "text-white/90" : "text-gray-800")}>
                    {step.title}
                  </p>
                  <p className={cn("text-[11px] leading-relaxed", dark ? "text-white/40" : "text-gray-500")}>
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer tip */}
        <div className={cn(
          "mx-6 mb-6 rounded-xl px-4 py-3 text-[11px] leading-relaxed",
          dark ? "bg-white/5 text-white/40" : "bg-blue-50/80 text-blue-700/70"
        )}>
          💡 <span className="font-medium">Tip:</span> Puedes anclar hasta {" "}
          <span className="font-medium">varios apuntes</span> a la vez y usar colores diferentes para
          distinguir materias o proyectos de un vistazo.
        </div>
      </motion.div>
    </div>
  );
}

export function NotesView({ notes: initialNotes }: { notes: Note[] }) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [notes, setNotes]               = useState<Note[]>(initialNotes);
  const [search, setSearch]             = useState("");
  const [filterCategory, setFilterCategory] = useState<NoteCategory | "all">("all");
  const [editorOpen, setEditorOpen]       = useState(false);
  const [editingNote, setEditingNote]     = useState<Note | null>(null);
  const [exportingNote, setExportingNote] = useState<Note | null>(null);
  const [tutorialOpen, setTutorialOpen]   = useState(false);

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

  const [handleSave, saving] = useAsyncAction(async (partial: Partial<Note>) => {
    const now = new Date().toISOString().split("T")[0];
    if (editingNote) {
      await updateNote(editingNote.id, partial);
      setNotes((prev) =>
        prev.map((n) => n.id === editingNote.id ? { ...n, ...partial, updatedAt: now } : n)
      );
    } else {
      const created = await createNote({
        title:    partial.title    ?? "",
        content:  partial.content  ?? "",
        category: partial.category ?? "personal",
        subject:  partial.subject,
        tags:     partial.tags     ?? [],
        color:    partial.color    ?? "#ffffff",
        pinned:   partial.pinned   ?? false,
        images:   partial.images   ?? [],
        links:    partial.links    ?? [],
      });
      setNotes((prev) => [created, ...prev]);
    }
    setEditorOpen(false);
    setEditingNote(null);
  });

  async function handlePin(id: string) {
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    const newPinned = !note.pinned;
    setNotes((prev) => prev.map((n) => n.id === id ? { ...n, pinned: newPinned } : n));
    await togglePinNote(id, newPinned);
  }

  async function handleDelete(id: string) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    await deleteNote(id);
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
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTutorialOpen(true)}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition-all",
                dark
                  ? "border-white/10 text-white/50 hover:border-white/20 hover:bg-white/6 hover:text-white/80"
                  : "border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700"
              )}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              Tutorial
            </button>
            <button
              onClick={openNew}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:shadow-md"
              style={{ backgroundColor: t.primary, boxShadow: `0 2px 8px -2px ${t.primary}40` }}
            >
              <Plus className="h-3.5 w-3.5" />
              Nuevo apunte
            </button>
          </div>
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
            saving={saving}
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

      {/* ── Tutorial modal ── */}
      <AnimatePresence>
        {tutorialOpen && (
          <NotesTutorialModal dark={dark} onClose={() => setTutorialOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
