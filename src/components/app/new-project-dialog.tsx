"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/sample-data";

const EMOJI_OPTIONS = [
  "📱", "🌐", "⚙️", "🎨", "📊", "🚀", "💡", "🔒",
  "📝", "🎯", "🛒", "💬", "📦", "🧪", "🤖", "📚",
];

export function NewProjectDialog({
  open,
  onClose,
  onCreateProject,
}: {
  open: boolean;
  onClose: () => void;
  onCreateProject: (project: Project) => void;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("🚀");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: name.trim(),
      emoji,
      columns: [
        { id: "backlog", title: "Backlog", color: "#94a3b8" },
        { id: "todo", title: "Por hacer", color: "#818cf8" },
        { id: "in-progress", title: "En progreso", color: "#c084fc" },
        { id: "done", title: "Hecho", color: "#7ba8de" },
      ],
      tasks: [],
    };

    onCreateProject(newProject);
    setName("");
    setEmoji("🚀");
    onClose();
  }

  function handleClose() {
    setName("");
    setEmoji("🚀");
    onClose();
  }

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
              "relative z-10 w-full max-w-md rounded-2xl border shadow-xl",
              dark ? "border-white/10 bg-[#1c1e28]" : "border-gray-100 bg-white"
            )}
          >
            {/* Top color bar */}
            <div
              className="h-1 w-full rounded-t-2xl"
              style={{ backgroundColor: t.primary }}
            />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-0">
              <h2 className={cn("text-lg font-bold", dark ? "text-white" : "text-gray-900")}>
                Nuevo proyecto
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
              {/* Icono */}
              <div className="mb-4">
                <label className={cn("mb-2 block text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
                  Icono
                </label>
                <div className={cn(
                  "grid grid-cols-8 gap-1.5 rounded-xl border p-2.5",
                  dark ? "border-white/8 bg-white/4" : "border-gray-100 bg-gray-50/50"
                )}>
                  {EMOJI_OPTIONS.map((e) => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => setEmoji(e)}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-xl text-lg transition-all",
                        emoji === e
                          ? dark ? "bg-white/15 shadow-md ring-2 scale-110" : "bg-white shadow-md ring-2 scale-110"
                          : dark ? "hover:bg-white/8" : "hover:bg-white hover:shadow-sm"
                      )}
                      style={
                        emoji === e
                          ? { outlineColor: t.primary, boxShadow: `0 0 0 2px ${t.primary}, 0 2px 8px -2px ${t.primary}40` }
                          : undefined
                      }
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div className="mb-4">
                <label className={cn("mb-2 block text-xs font-medium uppercase tracking-wider", dark ? "text-white/35" : "text-gray-400")}>
                  Nombre del proyecto
                </label>
                <div className={cn(
                  "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors focus-within:ring-2",
                  dark
                    ? "border-white/10 focus-within:border-white/20 focus-within:ring-white/5"
                    : "border-gray-200 focus-within:border-gray-300 focus-within:ring-gray-100"
                )}>
                  <span className="text-lg">{emoji}</span>
                  <input
                    autoFocus
                    type="text"
                    placeholder="Ej: App Móvil v3"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={cn(
                      "flex-1 bg-transparent text-sm outline-none",
                      dark ? "text-white/90 placeholder:text-white/25" : "text-gray-700 placeholder:text-gray-400"
                    )}
                  />
                </div>
              </div>

              {/* Info */}
              <div className={cn("mb-5 rounded-xl px-3.5 py-3", dark ? "bg-white/5" : "bg-gray-50")}>
                <p className={cn("text-xs leading-relaxed", dark ? "text-white/45" : "text-gray-500")}>
                  Se creará con las columnas predeterminadas: <span className={cn("font-medium", dark ? "text-white/70" : "text-gray-600")}>Backlog</span>, <span className={cn("font-medium", dark ? "text-white/70" : "text-gray-600")}>Por hacer</span>, <span className={cn("font-medium", dark ? "text-white/70" : "text-gray-600")}>En progreso</span> y <span className={cn("font-medium", dark ? "text-white/70" : "text-gray-600")}>Hecho</span>.
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className={cn(
                    "rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                    dark ? "text-white/60 hover:bg-white/8" : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!name.trim()}
                  className="rounded-xl px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg disabled:opacity-40 disabled:shadow-none"
                  style={{
                    backgroundColor: t.primary,
                    boxShadow: name.trim()
                      ? `0 4px 14px -3px ${t.primary}50`
                      : undefined,
                  }}
                >
                  Crear proyecto
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
