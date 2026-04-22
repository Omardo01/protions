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
  BarChart3,
  Clock,
  NotebookPen,
  Sparkles,
  Star,
  ArrowUpRight,
  PlayCircle,
} from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { useUser } from "@/components/theme/user-provider";
import type { Project } from "@/lib/sample-data";
import type { ViewType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SettingsPanel } from "./sidebar/settings-panel";
import { SidebarLink } from "./sidebar/sidebar-link";
import { CollapsedIconBtn } from "./sidebar/collapsed-icon-btn";

export function Sidebar({
  projects,
  activeProjectId,
  defaultProjectId,
  onSelectProject,
  onSetDefaultProject,
  collapsed,
  onToggle,
  activeView,
  onViewChange,
  onNewProject,
  onGoHome,
  onOpenTutorial,
  isAdmin = false,
}: {
  projects: Project[];
  activeProjectId: string;
  defaultProjectId?: string | null;
  onSelectProject: (id: string) => void;
  onSetDefaultProject?: (id: string) => void;
  collapsed: boolean;
  onToggle: () => void;
  activeView?: ViewType;
  onViewChange?: (view: ViewType) => void;
  onNewProject?: () => void;
  onGoHome?: () => void;
  onOpenTutorial?: () => void;
  isAdmin?: boolean;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const { user } = useUser();
  const [filter, setFilter] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);

  const filtered = filter
    ? projects.filter((p) =>
        p.name.toLowerCase().includes(filter.toLowerCase())
      )
    : projects;

  // Excluye tareas en la última columna (normalmente "Hecho"/"Done") por título
  const taskCount = (p: Project) => {
    const doneColIds = new Set(
      p.columns
        .filter((c) => /^(hecho|done|completed|terminado)$/i.test(c.title.trim()))
        .map((c) => c.id)
    );
    return p.tasks.filter((t) => !doneColIds.has(t.columnId)).length;
  };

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
      <div className={cn("flex items-center gap-2.5 px-3 pt-5 pb-3", collapsed && "flex-col items-center gap-2 px-0")}>
        <Link
          href="/?from=app"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl shadow-md transition-colors duration-500 hover:opacity-80"
          style={{
            backgroundColor: t.primary,
            boxShadow: `0 4px 14px -3px ${t.primary}50`,
          }}
          title="Ir a la landing"
        >
          <LayoutDashboard className="h-4 w-4 text-white" />
        </Link>
        {!collapsed ? (
          <>
            <Link
              href="/?from=app"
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
        ) : (
          <button
            onClick={onToggle}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-2xl shadow-sm transition-all hover:shadow-md",
              dark ? "bg-white/10 text-white/50 hover:bg-white/20 hover:text-white" : "bg-white/70 text-gray-400 hover:bg-white hover:text-gray-600"
            )}
            title="Expandir sidebar"
          >
            <ChevronLeft className="h-3.5 w-3.5 rotate-180" />
          </button>
        )}
      </div>

      {/* ── Quick links ── */}
      {!collapsed ? (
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
        </div>
      ) : (
        <div className="mt-2 flex flex-col items-center gap-1.5 px-1.5">
          <CollapsedIconBtn
            icon={Home}
            label="Inicio"
            active={activeView === "kanban"}
            accentColor={t.primary}
            dark={dark}
            onClick={onGoHome}
          />
          <CollapsedIconBtn
            icon={BarChart3}
            label="Dashboard"
            active={activeView === "dashboard"}
            accentColor={t.primary}
            dark={dark}
            onClick={() => onViewChange?.("dashboard")}
          />
          <CollapsedIconBtn
            icon={CalendarDays}
            label="Calendario"
            active={activeView === "calendar"}
            accentColor="#f59e0b"
            dark={dark}
            onClick={() => onViewChange?.("calendar")}
          />
          <CollapsedIconBtn
            icon={Clock}
            label="Horario"
            active={activeView === "schedule"}
            accentColor="#059669"
            dark={dark}
            onClick={() => onViewChange?.("schedule")}
          />
          <CollapsedIconBtn
            icon={NotebookPen}
            label="Apuntes"
            active={activeView === "notes"}
            accentColor="#8b5cf6"
            dark={dark}
            onClick={() => onViewChange?.("notes")}
          />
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
            const isDefault = proj.id === defaultProjectId;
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
                  title={`${proj.name}${isDefault ? " ⭐ Predeterminado" : ""}`}
                >
                  <span className="text-sm">{proj.emoji}</span>
                  {isDefault && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3 items-center justify-center">
                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                    </span>
                  )}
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
              <div key={proj.id} className="group/item relative">
                <button
                  onClick={() => onSelectProject(proj.id)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-left transition-all",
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
                  {/* Default star indicator / toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSetDefaultProject?.(proj.id);
                    }}
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-all",
                      isDefault
                        ? "opacity-100"
                        : "opacity-0 group-hover/item:opacity-100",
                      !isDefault && (dark
                        ? "text-white/30 hover:text-amber-400"
                        : "text-gray-300 hover:text-amber-500")
                    )}
                    title={isDefault ? "Quitar como predeterminado" : "Fijar como predeterminado"}
                  >
                    <Star
                      className={cn("h-3 w-3 transition-all", isDefault && "fill-amber-400 text-amber-400")}
                    />
                  </button>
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
              </div>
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

      {/* ── Tutorial + Future features ── */}
      {!collapsed ? (
        <div className="px-3 pb-2 flex flex-col gap-1">
          {/* Tutorial button */}
          <button
            onClick={onOpenTutorial}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-[12px] font-medium transition-all hover:shadow-sm",
              dark ? "text-white/50 hover:bg-white/8 hover:text-white/80" : "text-gray-500 hover:bg-white/80 hover:text-gray-700"
            )}
          >
            <div className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-xl shadow-sm", dark ? "bg-white/8" : "bg-white")}>
              <PlayCircle className="h-3.5 w-3.5" style={{ color: t.primary }} />
            </div>
            Tutorial de la app
          </button>

          {/* Funciones futuras — compact */}
          <Link
            href="/funcionalidades"
            className={cn(
              "group/banner flex items-center gap-2 rounded-2xl border px-3 py-2 transition-all hover:shadow-sm",
              dark
                ? "border-amber-500/12 bg-amber-500/5 hover:border-amber-500/20 hover:bg-amber-500/8"
                : "border-amber-200/70 bg-amber-50/50 hover:border-amber-200 hover:bg-amber-50/80"
            )}
          >
            <div className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded-lg",
              dark ? "bg-amber-500/15" : "bg-amber-100"
            )}>
              <Sparkles className={cn("h-3 w-3", dark ? "text-amber-400" : "text-amber-600")} />
            </div>
            <p className={cn("flex-1 text-[11px] font-medium", dark ? "text-amber-400/70" : "text-amber-700/80")}>
              Funciones futuras
            </p>
            <ArrowUpRight className={cn(
              "h-3 w-3 shrink-0 transition-transform group-hover/banner:translate-x-0.5 group-hover/banner:-translate-y-0.5",
              dark ? "text-amber-400/30" : "text-amber-500/40"
            )} />
          </Link>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1.5 pb-2">
          {/* Tutorial collapsed */}
          <CollapsedIconBtn
            icon={PlayCircle}
            label="Tutorial"
            active={false}
            accentColor={t.primary}
            dark={dark}
            onClick={onOpenTutorial}
          />
          {/* Funciones futuras collapsed */}
          <Link
            href="/funcionalidades"
            className={cn(
              "group/banner relative flex h-8 w-8 items-center justify-center rounded-xl transition-all hover:shadow-sm",
              dark ? "bg-amber-500/10 hover:bg-amber-500/18" : "bg-amber-50 hover:bg-amber-100"
            )}
            title="Funciones futuras"
          >
            <Sparkles className={cn("h-3.5 w-3.5", dark ? "text-amber-400" : "text-amber-600")} />
            <span className={cn(
              "pointer-events-none absolute left-full ml-2 whitespace-nowrap rounded-2xl px-3 py-1.5 text-xs font-medium opacity-0 shadow-lg transition-opacity group-hover/banner:opacity-100",
              dark ? "bg-white/10 text-white backdrop-blur" : "bg-gray-900 text-white"
            )}>
              Funciones futuras
            </span>
          </Link>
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
            <SettingsPanel onClose={() => setSettingsOpen(false)} collapsed={collapsed} onOpenTutorial={onOpenTutorial} isAdmin={isAdmin} />
          )}
        </AnimatePresence>

        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            <CollapsedIconBtn
              icon={Settings}
              label="Ajustes"
              active={settingsOpen}
              accentColor={t.primary}
              dark={dark}
              onClick={() => setSettingsOpen((v) => !v)}
            />
            <button
              onClick={() => onViewChange?.("profile")}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-md transition-all hover:scale-105"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 4px 14px -3px ${t.primary}50`,
              }}
              title="Tu perfil"
            >
              {user?.initials ?? "TU"}
            </button>
          </div>
        ) : (
          <div className={cn(
            "flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-sm transition-all hover:shadow-md",
            dark ? "bg-white/6 hover:bg-white/10" : "bg-white/80 hover:bg-white"
          )}>
            <button
              onClick={() => onViewChange?.("profile")}
              className="flex flex-1 items-center gap-2.5 min-w-0 text-left transition-opacity hover:opacity-80"
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-md"
                style={{
                  backgroundColor: t.primary,
                  boxShadow: `0 4px 14px -3px ${t.primary}50`,
                }}
              >
                {user?.initials ?? "TU"}
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn("truncate text-[13px] font-medium", dark ? "text-white/90" : "text-gray-800")}>
                  {user?.name ?? "Tu nombre"}
                </p>
                <p className={cn("truncate text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
                  Plan {user?.plan ?? "gratuito"}
                </p>
              </div>
            </button>
            <button
              onClick={() => setSettingsOpen((v) => !v)}
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition-all hover:shadow-md",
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
