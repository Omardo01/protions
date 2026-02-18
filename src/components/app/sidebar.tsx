"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  ChevronsLeft,
  Home,
  CalendarDays,
  Bell,
  BarChart3,
  Clock,
  NotebookPen,
  Moon,
  Sun,
  X,
  Palette,
  Monitor,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Project } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

/* ── Settings panel ── */
function SettingsPanel({ onClose, collapsed }: { onClose: () => void; collapsed?: boolean }) {
  const t = useTheme();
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
      // system preference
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
        {/* Toggle switch */}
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
    </motion.div>
  );
}

/* ══════════════════════════════════════════
   Sidebar
══════════════════════════════════════════ */
export function Sidebar({
  projects,
  activeProjectId,
  onSelectProject,
  collapsed,
  onToggle,
  activeView,
  onViewChange,
  onNewProject,
  onGoHome,
}: {
  projects: Project[];
  activeProjectId: string;
  onSelectProject: (id: string) => void;
  collapsed: boolean;
  onToggle: () => void;
  activeView?: "kanban" | "dashboard" | "table" | "calendar" | "schedule" | "notes";
  onViewChange?: (view: "kanban" | "dashboard" | "table" | "calendar" | "schedule" | "notes") => void;
  onNewProject?: () => void;
  onGoHome?: () => void;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [filter, setFilter] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);

  const filtered = filter
    ? projects.filter((p) =>
        p.name.toLowerCase().includes(filter.toLowerCase())
      )
    : projects;

  const activeProject = projects.find((p) => p.id === activeProjectId);
  const taskCount = (p: Project) => p.tasks.filter((t) => t.columnId !== "done").length;

  return (
    <aside
      className={cn(
        "group/sidebar flex h-full shrink-0 flex-col backdrop-blur-xl transition-all duration-300 ease-in-out",
        collapsed ? "w-[52px]" : "w-64",
        dark ? "bg-[#111218]/95" : "bg-gray-50/80"
      )}
      style={{
        borderRight: dark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.04)",
      }}
    >
      {/* ── Logo header ── */}
      <div className={cn("flex items-center gap-2.5 px-3 pt-5 pb-3", collapsed && "justify-center px-0")}>
        <Link
          href="/"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl shadow-md transition-colors duration-500 hover:opacity-80"
          style={{
            backgroundColor: t.primary,
            boxShadow: `0 4px 14px -3px ${t.primary}50`,
          }}
          title="Ir a la landing"
        >
          <LayoutDashboard className="h-4 w-4 text-white" />
        </Link>
        {!collapsed && (
          <>
            <Link
              href="/"
              className={cn(
                "text-[15px] font-bold tracking-tight transition-opacity hover:opacity-70",
                dark ? "text-white" : "text-gray-900"
              )}
              title="Ir a la landing"
            >
              Protions
            </Link>
            <button
              onClick={onToggle}
              className={cn(
                "ml-auto flex h-7 w-7 items-center justify-center rounded-full shadow-sm opacity-0 transition-all hover:shadow-md group-hover/sidebar:opacity-100",
                dark
                  ? "bg-white/10 text-white/50 hover:bg-white/20 hover:text-white"
                  : "bg-white/70 text-gray-400 hover:bg-white hover:text-gray-600"
              )}
              title="Colapsar sidebar"
            >
              <ChevronsLeft className="h-3.5 w-3.5" />
            </button>
          </>
        )}
      </div>

      {/* ── Quick links ── */}
      {!collapsed && (
        <div className="mt-1 flex flex-col gap-1 px-3">
          <SidebarLink
            icon={Home}
            label="Inicio"
            active={activeView === "kanban"}
            onClick={onGoHome}
            accentColor={t.primary}
            dark={dark}
          />
          <SidebarLink
            icon={BarChart3}
            label="Dashboard"
            active={activeView === "dashboard"}
            onClick={() => onViewChange?.("dashboard")}
            accentColor={t.primary}
            dark={dark}
          />
          <SidebarLink
            icon={CalendarDays}
            label="Calendario"
            active={activeView === "calendar"}
            onClick={() => onViewChange?.("calendar")}
            accentColor="#f59e0b"
            dark={dark}
          />
          <SidebarLink
            icon={Clock}
            label="Horario"
            active={activeView === "schedule"}
            onClick={() => onViewChange?.("schedule")}
            accentColor="#059669"
            dark={dark}
          />
          <SidebarLink
            icon={NotebookPen}
            label="Apuntes"
            active={activeView === "notes"}
            onClick={() => onViewChange?.("notes")}
            accentColor="#8b5cf6"
            dark={dark}
          />
          <SidebarLink icon={Search} label="Buscar" subtle dark={dark} />
        </div>
      )}

      {/* ── Search (expanded) ── */}
      {!collapsed && (
        <div className="mx-3 mt-4">
          <div className="relative">
            <Search className={cn("pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2", dark ? "text-white/30" : "text-gray-400")} />
            <input
              type="text"
              placeholder="Filtrar proyectos..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className={cn(
                "w-full rounded-2xl border-0 py-2 pl-9 pr-3 text-xs shadow-sm outline-none transition-all placeholder:text-gray-400 focus:shadow-md focus:ring-2",
                dark
                  ? "bg-white/8 text-white/80 placeholder:text-white/25 focus:ring-white/10"
                  : "bg-white text-gray-700 focus:ring-gray-200"
              )}
            />
          </div>
        </div>
      )}

      {/* ── Section label ── */}
      {!collapsed && (
        <div className="mx-3 mt-5 mb-2 flex items-center justify-between">
          <span className={cn("text-[11px] font-semibold uppercase tracking-widest", dark ? "text-white/30" : "text-gray-400")}>
            Proyectos
          </span>
          <button
            onClick={onNewProject}
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full shadow-sm transition-all hover:shadow-md",
              dark
                ? "bg-white/10 text-white/50 hover:bg-white/20 hover:text-white"
                : "bg-white/80 text-gray-400 hover:bg-white hover:text-gray-600"
            )}
            title="Nuevo proyecto"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* ── Project list ── */}
      <div className={cn("flex-1 overflow-y-auto px-3", collapsed && "mt-3 px-1.5")}>
        <div className="flex flex-col gap-1.5">
          {filtered.map((proj) => {
            const active = proj.id === activeProjectId;
            const count = taskCount(proj);

            if (collapsed) {
              return (
                <button
                  key={proj.id}
                  onClick={() => onSelectProject(proj.id)}
                  className={cn(
                    "group/item relative flex h-10 w-10 items-center justify-center rounded-2xl mx-auto transition-all",
                    active
                      ? "bg-white shadow-md"
                      : dark
                        ? "bg-white/8 shadow-sm hover:bg-white/15 hover:shadow-md"
                        : "bg-white/50 shadow-sm hover:bg-white hover:shadow-md"
                  )}
                  style={active ? { boxShadow: `0 4px 14px -3px ${t.primary}30` } : undefined}
                  title={proj.name}
                >
                  <span className="text-sm">{proj.emoji}</span>
                  <span className={cn(
                    "pointer-events-none absolute left-full ml-2 whitespace-nowrap rounded-2xl px-3 py-1.5 text-xs font-medium opacity-0 shadow-lg transition-opacity group-hover/item:opacity-100",
                    dark ? "bg-white/10 text-white backdrop-blur" : "bg-gray-900 text-white"
                  )}>
                    {proj.name}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={proj.id}
                onClick={() => onSelectProject(proj.id)}
                className={cn(
                  "group/item flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-left transition-all",
                  active
                    ? dark ? "bg-white/12 text-white" : "bg-white text-gray-900"
                    : dark
                      ? "text-white/60 hover:bg-white/8 hover:text-white"
                      : "text-gray-600 hover:bg-white/80 hover:text-gray-900"
                )}
                style={
                  active
                    ? {
                        boxShadow: dark
                          ? `0 2px 8px -2px rgba(0,0,0,0.4), 0 4px 14px -3px ${t.primary}20`
                          : `0 2px 8px -2px rgba(0,0,0,0.08), 0 4px 14px -3px ${t.primary}15`,
                      }
                    : undefined
                }
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm shadow-sm transition-all",
                    active ? "shadow-md" : dark ? "bg-white/8 group-hover/item:bg-white/15" : "bg-white group-hover/item:shadow-md"
                  )}
                  style={
                    active
                      ? {
                          backgroundColor: `${t.primary}18`,
                          boxShadow: `0 2px 8px -2px ${t.primary}25`,
                        }
                      : undefined
                  }
                >
                  {proj.emoji}
                </span>
                <span className={cn("flex-1 truncate text-[13px]", active && "font-semibold")}>
                  {proj.name}
                </span>
                {count > 0 && (
                  <span
                    className={cn(
                      "flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums",
                      active
                        ? "text-white"
                        : dark
                          ? "bg-white/10 text-white/50"
                          : "bg-gray-200/70 text-gray-500 group-hover/item:bg-gray-200"
                    )}
                    style={
                      active
                        ? {
                            backgroundColor: t.primary,
                            boxShadow: `0 2px 6px -1px ${t.primary}50`,
                          }
                        : undefined
                    }
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {!collapsed && filtered.length === 0 && (
          <p className={cn("mt-4 px-2 text-center text-xs", dark ? "text-white/30" : "text-gray-400")}>
            Sin resultados
          </p>
        )}
      </div>

      {/* ── New project (expanded) ── */}
      {!collapsed && (
        <div className="px-3 py-1">
          <button
            onClick={onNewProject}
            className={cn(
              "flex w-full items-center gap-2 rounded-2xl px-3 py-2.5 text-[13px] transition-all hover:shadow-sm",
              dark ? "text-white/30 hover:bg-white/8 hover:text-white/60" : "text-gray-400 hover:bg-white/80 hover:text-gray-600"
            )}
          >
            <div className={cn("flex h-6 w-6 items-center justify-center rounded-xl shadow-sm", dark ? "bg-white/10" : "bg-white")}>
              <Plus className="h-3.5 w-3.5" />
            </div>
            <span>Nuevo proyecto</span>
          </button>
        </div>
      )}

      {/* ── Bottom section ── */}
      <div className={cn(
        "relative border-t px-3 py-3",
        collapsed && "px-1.5",
        dark ? "border-white/6" : "border-gray-200/50"
      )}>
        {/* Settings panel popup */}
        <AnimatePresence>
          {settingsOpen && (
            <SettingsPanel onClose={() => setSettingsOpen(false)} collapsed={collapsed} />
          )}
        </AnimatePresence>

        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            {/* Dashboard */}
            <CollapsedIconBtn
              icon={BarChart3}
              label="Dashboard"
              active={activeView === "dashboard"}
              accentColor={t.primary}
              dark={dark}
              onClick={() => onViewChange?.("dashboard")}
            />
            {/* Calendario */}
            <CollapsedIconBtn
              icon={CalendarDays}
              label="Calendario"
              active={activeView === "calendar"}
              accentColor="#f59e0b"
              dark={dark}
              onClick={() => onViewChange?.("calendar")}
            />
            {/* Horario */}
            <CollapsedIconBtn
              icon={Clock}
              label="Horario"
              active={activeView === "schedule"}
              accentColor="#059669"
              dark={dark}
              onClick={() => onViewChange?.("schedule")}
            />
            {/* Ajustes */}
            <CollapsedIconBtn
              icon={Settings}
              label="Ajustes"
              active={settingsOpen}
              accentColor={t.primary}
              dark={dark}
              onClick={() => setSettingsOpen((v) => !v)}
            />
            {/* Expand */}
            <button
              onClick={onToggle}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-2xl shadow-sm transition-all hover:shadow-md",
                dark ? "bg-white/10 text-white/50 hover:bg-white/20 hover:text-white" : "bg-white/70 text-gray-400 hover:bg-white hover:text-gray-600"
              )}
              title="Expandir sidebar"
            >
              <ChevronLeft className="h-4 w-4 rotate-180" />
            </button>
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-md"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 4px 14px -3px ${t.primary}50`,
              }}
              title="Tu cuenta"
            >
              TU
            </div>
          </div>
        ) : (
          <div className={cn(
            "flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-sm transition-all hover:shadow-md",
            dark ? "bg-white/6 hover:bg-white/10" : "bg-white/80 hover:bg-white"
          )}>
            {/* Avatar */}
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-md"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 4px 14px -3px ${t.primary}50`,
              }}
            >
              TU
            </div>
            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className={cn("truncate text-[13px] font-medium", dark ? "text-white/90" : "text-gray-800")}>
                Tu nombre
              </p>
              <p className={cn("truncate text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
                Plan gratuito
              </p>
            </div>
            {/* Settings button */}
            <button
              onClick={() => setSettingsOpen((v) => !v)}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-all hover:shadow-md",
                settingsOpen
                  ? "text-white"
                  : dark
                    ? "bg-white/10 text-white/40 hover:bg-white/20 hover:text-white"
                    : "bg-white text-gray-400 hover:text-gray-600",
              )}
              style={settingsOpen ? { backgroundColor: t.primary, boxShadow: `0 4px 12px -2px ${t.primary}50` } : undefined}
              title="Configuración"
            >
              <Settings className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

/* ── Collapsed icon button ── */
function CollapsedIconBtn({
  icon: Icon,
  label,
  active,
  accentColor,
  dark,
  onClick,
}: {
  icon: typeof Home;
  label: string;
  active?: boolean;
  accentColor?: string;
  dark?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={cn(
        "group/item relative flex h-10 w-10 items-center justify-center rounded-2xl mx-auto transition-all",
        active
          ? "text-white shadow-md"
          : dark
            ? "bg-white/8 text-white/40 hover:bg-white/15 hover:text-white/80 shadow-sm hover:shadow-md"
            : "bg-white/50 text-gray-400 hover:bg-white hover:text-gray-600 shadow-sm hover:shadow-md"
      )}
      style={active && accentColor ? {
        backgroundColor: accentColor,
        boxShadow: `0 4px 14px -3px ${accentColor}50`,
      } : undefined}
    >
      <Icon className="h-4 w-4" />
      {/* Tooltip */}
      <span className={cn(
        "pointer-events-none absolute left-full ml-2 whitespace-nowrap rounded-2xl px-3 py-1.5 text-xs font-medium opacity-0 shadow-lg transition-opacity group-hover/item:opacity-100",
        dark ? "bg-white/10 text-white backdrop-blur" : "bg-gray-900 text-white"
      )}>
        {label}
      </span>
    </button>
  );
}

/* ── Helper component ── */
function SidebarLink({
  icon: Icon,
  label,
  badge,
  badgeColor,
  subtle,
  active,
  onClick,
  accentColor,
  dark,
}: {
  icon: typeof Home;
  label: string;
  badge?: number;
  badgeColor?: string;
  subtle?: boolean;
  active?: boolean;
  onClick?: () => void;
  accentColor?: string;
  dark?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-left text-[13px] transition-all",
        subtle
          ? dark
            ? "text-white/30 hover:bg-white/8 hover:text-white/60 hover:shadow-sm"
            : "text-gray-400 hover:bg-white/80 hover:text-gray-600 hover:shadow-sm"
          : active
            ? dark ? "bg-white/10 text-white" : "bg-white text-gray-900 shadow-sm"
            : dark
              ? "text-white/60 hover:bg-white/8 hover:text-white hover:shadow-sm"
              : "text-gray-600 hover:bg-white/80 hover:text-gray-900 hover:shadow-sm"
      )}
      style={active && accentColor ? { boxShadow: `0 2px 8px -2px ${accentColor}20` } : undefined}
    >
      <div
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-xl shadow-sm",
          active ? "text-white shadow-md" : dark ? "bg-white/10" : "bg-white"
        )}
        style={active && accentColor ? {
          backgroundColor: accentColor,
          boxShadow: `0 2px 8px -2px ${accentColor}50`,
        } : undefined}
      >
        <Icon className="h-3.5 w-3.5" />
      </div>
      <span className={cn("flex-1", active && "font-semibold")}>{label}</span>
      {badge != null && badge > 0 && (
        <span
          className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
          style={{
            backgroundColor: badgeColor || "#6b7280",
            boxShadow: `0 2px 6px -1px ${badgeColor || "#6b7280"}50`,
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}
