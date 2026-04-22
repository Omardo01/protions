"use client";

import { useState } from "react";
import Link from "next/link";
import { Moon, Sun, Monitor, Palette, X, Check, PlayCircle, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme, useSetTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { contrastThemes } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function SettingsPanel({ onClose, collapsed, onOpenTutorial, isAdmin = false }: { onClose: () => void; collapsed?: boolean; onOpenTutorial?: () => void; isAdmin?: boolean }) {
  const t = useTheme();
  const setTheme = useSetTheme();
  const { dark, set } = useDarkMode();

  const modes = [
    { id: "light", label: "Claro", icon: Sun },
    { id: "dark",  label: "Oscuro", icon: Moon },
    { id: "system", label: "Sistema", icon: Monitor },
  ] as const;

  const [selectedMode, setSelectedMode] = useState<"light" | "dark" | "system">(
    dark ? "dark" : "light"
  );

  function handleMode(m: "light" | "dark" | "system") {
    setSelectedMode(m);
    if (m === "dark") set(true);
    else if (m === "light") set(false);
    else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      set(prefersDark);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "absolute z-50 rounded-2xl border shadow-2xl p-4",
        collapsed
          ? "bottom-0 left-full ml-2 w-56"
          : "bottom-full left-3 right-3 mb-2",
        dark
          ? "bg-[#1c1e28] border-white/10 text-white"
          : "bg-white border-gray-100 text-gray-900"
      )}
      style={{ boxShadow: dark ? "0 16px 40px -8px rgba(0,0,0,0.7)" : "0 16px 40px -8px rgba(0,0,0,0.15)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Palette className={cn("h-3.5 w-3.5", dark ? "text-white/50" : "text-gray-400")} />
          <span className={cn("text-[12px] font-semibold", dark ? "text-white/80" : "text-gray-700")}>
            Configuración
          </span>
        </div>
        <button
          onClick={onClose}
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded-full transition-all",
            dark ? "text-white/40 hover:bg-white/10 hover:text-white/80" : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          )}
        >
          <X className="h-3 w-3" />
        </button>
      </div>

      {/* Appearance */}
      <p className={cn("mb-2 text-[10px] font-semibold uppercase tracking-widest", dark ? "text-white/30" : "text-gray-400")}>
        Apariencia
      </p>
      <div className="grid grid-cols-3 gap-1.5">
        {modes.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleMode(id)}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl p-2.5 text-[11px] font-medium transition-all",
              selectedMode === id
                ? "text-white shadow-sm"
                : dark
                  ? "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            )}
            style={selectedMode === id ? { backgroundColor: t.primary, boxShadow: `0 4px 12px -2px ${t.primary}50` } : undefined}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className={cn("my-3 border-t", dark ? "border-white/8" : "border-gray-100")} />

      {/* Quick toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {dark ? (
            <Moon className="h-3.5 w-3.5 text-indigo-400" />
          ) : (
            <Sun className="h-3.5 w-3.5 text-amber-400" />
          )}
          <span className={cn("text-[12px]", dark ? "text-white/70" : "text-gray-600")}>
            Modo oscuro
          </span>
        </div>
        <button
          onClick={() => handleMode(dark ? "light" : "dark")}
          className={cn(
            "relative h-5 w-9 rounded-full transition-all duration-300",
            dark ? "bg-indigo-500" : "bg-gray-200"
          )}
        >
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 500, damping: 35 }}
            className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm"
            style={{ left: dark ? "calc(100% - 18px)" : "2px" }}
          />
        </button>
      </div>

      {/* Divider */}
      <div className={cn("my-3 border-t", dark ? "border-white/8" : "border-gray-100")} />

      {/* Theme color */}
      <p className={cn("mb-2.5 text-[10px] font-semibold uppercase tracking-widest", dark ? "text-white/30" : "text-gray-400")}>
        Tema de color
      </p>
      <div className="flex items-center justify-between gap-1">
        {contrastThemes.map((theme, i) => {
          const isActive = theme.swatch === t.swatch;
          return (
            <button
              key={theme.name}
              onClick={() => setTheme(i)}
              className="group/swatch flex flex-col items-center gap-1.5"
            >
              <div
                className={cn(
                  "relative flex h-8 w-8 items-center justify-center rounded-full transition-all",
                  isActive
                    ? "scale-110 ring-2 ring-offset-2"
                    : "hover:scale-105",
                  isActive && (dark ? "ring-white/60 ring-offset-[#1c1e28]" : "ring-gray-800/40 ring-offset-white")
                )}
                style={{ backgroundColor: theme.swatch }}
              >
                {isActive && <Check className="h-3.5 w-3.5 text-white" />}
              </div>
              <span className={cn(
                "text-[9px] font-medium transition-colors",
                isActive
                  ? dark ? "text-white/90" : "text-gray-800"
                  : dark ? "text-white/35 group-hover/swatch:text-white/60" : "text-gray-400 group-hover/swatch:text-gray-600"
              )}>
                {theme.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div className={cn("my-3 border-t", dark ? "border-white/8" : "border-gray-100")} />

      {/* Tutorial button */}
      <button
        onClick={() => { onOpenTutorial?.(); onClose(); }}
        className={cn(
          "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-[12px] font-medium transition-all",
          dark
            ? "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/90"
            : "bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-800"
        )}
      >
        <PlayCircle className="h-3.5 w-3.5" style={{ color: t.primary }} />
        Tutorial de la app
      </button>

      {/* Admin panel button — solo visible para admins */}
      {isAdmin && (
        <>
          <div className={cn("my-3 border-t", dark ? "border-white/8" : "border-gray-100")} />
          <Link
            href="/admin"
            onClick={onClose}
            className={cn(
              "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-[12px] font-medium transition-all",
              dark
                ? "bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300"
                : "bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
            )}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Panel de administración
          </Link>
        </>
      )}
    </motion.div>
  );
}
