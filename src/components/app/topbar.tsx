"use client";

import { useState } from "react";
import { Search, Menu, X, Columns3, Table2 } from "lucide-react";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { useTheme } from "@/components/theme/theme-provider";
import { useUser } from "@/components/theme/user-provider";
import type { Project } from "@/lib/sample-data";
import type { ViewType } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Topbar({
  project,
  searchQuery,
  onSearchChange,
  onMenuToggle,
  activeView,
  onViewChange,
}: {
  project: Project;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onMenuToggle?: () => void;
  activeView?: ViewType;
  onViewChange?: (view: ViewType) => void;
}) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const { dark } = useDarkMode();
  const t = useTheme();
  const { user } = useUser();

  return (
    <header className={cn(
      "flex h-14 items-center gap-3 px-4 md:gap-4 md:px-6 clean-topbar"
    )}>
      {/* Mobile menu button */}
      <button
        onClick={onMenuToggle}
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors md:hidden",
          dark ? "text-white/60 hover:bg-white/10" : "text-gray-500 hover:bg-gray-100"
        )}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile: title (hidden when search open) */}
      <div className={cn("flex min-w-0 flex-1 items-center gap-2 md:hidden", mobileSearchOpen && "hidden")}>
        <span className={cn("truncate text-[15px] font-semibold", dark ? "text-white/90" : "text-gray-900")}>
          {activeView === "profile"
            ? "👤 Mi perfil"
            : activeView === "dashboard"
              ? "📊 Dashboard"
              : activeView === "calendar"
                ? "📅 Calendario"
                : activeView === "schedule"
                  ? "🗓️ Horario"
                  : activeView === "notes"
                    ? "📝 Apuntes"
                    : activeView === "table"
                      ? `📋 ${project.name}`
                      : `${project.emoji} ${project.name}`}
        </span>
      </div>

      {/* Mobile search (expandable) */}
      {mobileSearchOpen && (
        <div className="flex min-w-0 flex-1 items-center gap-2 md:hidden">
          <div className="relative flex-1">
            <Search className={cn("pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2", dark ? "text-white/40" : "text-gray-400")} />
            <input
              autoFocus
              type="text"
              placeholder="Buscar tareas..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className={cn(
                "w-full rounded-xl border-0 py-2 pl-9 pr-3 text-sm outline-none placeholder:text-gray-400 focus:ring-2",
                dark
                  ? "bg-white/10 text-white/90 placeholder:text-white/30 focus:ring-white/15"
                  : "bg-gray-100 text-gray-700 focus:ring-gray-200"
              )}
            />
          </div>
          <button
            onClick={() => {
              setMobileSearchOpen(false);
              onSearchChange("");
            }}
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors",
              dark ? "text-white/40 hover:bg-white/10 hover:text-white/70" : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Mobile: view toggle + search + avatar */}
      <div className={cn("flex shrink-0 items-center gap-1.5 md:hidden", mobileSearchOpen && "hidden")}>
        {activeView !== "dashboard" && activeView !== "calendar" && activeView !== "schedule" && activeView !== "notes" && activeView !== "profile" && (
          <button
            onClick={() => onViewChange?.(activeView === "kanban" ? "table" : "kanban")}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-xl transition-colors",
              dark ? "text-white/40 hover:bg-white/10 hover:text-white/70" : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
            title={activeView === "kanban" ? "Ver como tabla" : "Ver como kanban"}
          >
            {activeView === "kanban" ? <Table2 className="h-4 w-4" /> : <Columns3 className="h-4 w-4" />}
          </button>
        )}
        <button
          onClick={() => setMobileSearchOpen(true)}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-xl transition-colors",
            dark ? "text-white/40 hover:bg-white/10 hover:text-white/70" : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          )}
        >
          <Search className="h-4 w-4" />
        </button>
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: t.primary }}
        >
          {user?.initials ?? "TU"}
        </div>
      </div>

      {/* Desktop: breadcrumb */}
      <div className="hidden items-center gap-2 text-sm md:flex">
        {activeView === "profile" ? (
          <span className={cn("font-medium", dark ? "text-white/90" : "text-gray-900")}>👤 Mi perfil</span>
        ) : activeView === "dashboard" ? (
          <span className={cn("font-medium", dark ? "text-white/90" : "text-gray-900")}>📊 Dashboard</span>
        ) : activeView === "calendar" ? (
          <span className={cn("font-medium", dark ? "text-white/90" : "text-gray-900")}>📅 Calendario</span>
        ) : activeView === "schedule" ? (
          <span className={cn("font-medium", dark ? "text-white/90" : "text-gray-900")}>🗓️ Horario</span>
        ) : activeView === "notes" ? (
          <span className={cn("font-medium", dark ? "text-white/90" : "text-gray-900")}>📝 Apuntes</span>
        ) : (
          <>
            <span className={dark ? "text-white/30" : "text-gray-400"}>Proyectos</span>
            <span className={dark ? "text-white/15" : "text-gray-300"}>/</span>
            <span className={cn("font-medium", dark ? "text-white/90" : "text-gray-900")}>
              {project.emoji} {project.name}
            </span>
          </>
        )}
      </div>

      {/* Desktop: view toggle (kanban/table) */}
      {activeView !== "dashboard" && activeView !== "calendar" && activeView !== "schedule" && activeView !== "notes" && activeView !== "profile" && (
        <div className={cn(
          "hidden items-center gap-0.5 rounded-lg border p-0.5 md:flex",
          dark ? "border-white/10 bg-white/5" : "border-gray-200 bg-white"
        )}>
          <button
            onClick={() => onViewChange?.("kanban")}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-all",
              activeView === "kanban"
                ? "bg-gray-900 text-white shadow-sm"
                : dark ? "text-white/40 hover:text-white/70" : "text-gray-500 hover:text-gray-700"
            )}
          >
            <Columns3 className="h-3 w-3" />
            Kanban
          </button>
          <button
            onClick={() => onViewChange?.("table")}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-all",
              activeView === "table"
                ? "bg-gray-900 text-white shadow-sm"
                : dark ? "text-white/40 hover:text-white/70" : "text-gray-500 hover:text-gray-700"
            )}
          >
            <Table2 className="h-3 w-3" />
            Tabla
          </button>
        </div>
      )}

      {/* Desktop: search */}
      <div className={cn(
        "relative ml-auto hidden max-w-xs flex-1 md:block",
        (activeView === "dashboard" || activeView === "schedule" || activeView === "notes" || activeView === "profile") && "md:hidden"
      )}>
        <Search className={cn("absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2", dark ? "text-white/30" : "text-gray-400")} />
        <input
          type="text"
          placeholder="Buscar tareas..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className={cn(
            "w-full rounded-xl border py-2 pl-9 pr-4 text-sm outline-none transition-colors placeholder:text-gray-400",
            dark
              ? "border-white/10 bg-white/8 text-white/90 placeholder:text-white/25 focus:border-white/20 focus:ring-1 focus:ring-white/15"
              : "border-gray-200 bg-white text-gray-700 focus:border-gray-300 focus:ring-1 focus:ring-gray-200"
          )}
        />
      </div>

      {/* Desktop: avatar */}
      <div className="hidden items-center gap-3 md:flex">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: t.primary }}
        >
          {user?.initials ?? "TU"}
        </div>
      </div>
    </header>
  );
}
