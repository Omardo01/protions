"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Settings,
  ArrowLeft,
  BarChart3,
  ChevronsLeft,
  ChevronLeft,
  Shield,
  CreditCard,
} from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";
import type { AdminView } from "./admin-shell";

export function AdminSidebar({
  collapsed,
  onToggle,
  activeView,
  onViewChange,
}: {
  collapsed: boolean;
  onToggle: () => void;
  activeView: AdminView;
  onViewChange: (view: AdminView) => void;
}) {
  const t = useTheme();

  return (
    <aside
      className={cn(
        "group/sidebar flex h-full shrink-0 flex-col bg-gray-50/80 backdrop-blur-xl transition-all duration-300 ease-in-out",
        collapsed ? "w-[52px]" : "w-64"
      )}
      style={{
        borderRight: "1px solid rgba(0,0,0,0.04)",
      }}
    >
      {/* ── Logo header ── */}
      <div
        className={cn(
          "flex items-center gap-2.5 px-3 pt-5 pb-3",
          collapsed && "justify-center px-0"
        )}
      >
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl shadow-md transition-colors duration-500"
          style={{
            backgroundColor: t.primary,
            boxShadow: `0 4px 14px -3px ${t.primary}50`,
          }}
        >
          <Shield className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <>
            <span className="text-[15px] font-bold tracking-tight text-gray-900">
              Admin
            </span>
            <button
              onClick={onToggle}
              className="ml-auto flex h-7 w-7 items-center justify-center rounded-full bg-white/70 text-gray-400 opacity-0 shadow-sm transition-all hover:bg-white hover:text-gray-600 hover:shadow-md group-hover/sidebar:opacity-100"
              title="Colapsar sidebar"
            >
              <ChevronsLeft className="h-3.5 w-3.5" />
            </button>
          </>
        )}
      </div>

      {/* ── Navigation ── */}
      {!collapsed && (
        <div className="mt-1 flex flex-col gap-1 px-3">
          <SidebarLink
            icon={BarChart3}
            label="Dashboard"
            active={activeView === "dashboard"}
            accentColor={t.primary}
            onClick={() => onViewChange("dashboard")}
          />
          <SidebarLink
            icon={Users}
            label="Usuarios"
            active={activeView === "users"}
            accentColor={t.primary}
            onClick={() => onViewChange("users")}
          />
          <SidebarLink
            icon={CreditCard}
            label="Pagos"
            active={activeView === "payments"}
            accentColor={t.primary}
            onClick={() => onViewChange("payments")}
          />
          <SidebarLink icon={Settings} label="Configuración" />
        </div>
      )}

      {/* ── Spacer ── */}
      <div className="flex-1" />

      {/* ── Back to app link ── */}
      {!collapsed && (
        <div className="px-3 py-1">
          <Link
            href="/app"
            className="flex w-full items-center gap-2 rounded-2xl px-3 py-2.5 text-[13px] text-gray-400 transition-all hover:bg-white/80 hover:text-gray-600 hover:shadow-sm"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-xl bg-white shadow-sm">
              <ArrowLeft className="h-3.5 w-3.5" />
            </div>
            <span>Volver a la app</span>
          </Link>
        </div>
      )}

      {/* ── Bottom section ── */}
      <div
        className={cn(
          "border-t border-gray-200/50 px-3 py-3",
          collapsed && "px-1.5"
        )}
      >
        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={onToggle}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/70 text-gray-400 shadow-sm transition-all hover:bg-white hover:text-gray-600 hover:shadow-md"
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
              title="Admin"
            >
              AD
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 rounded-2xl bg-white/80 px-3 py-2.5 shadow-sm transition-all hover:bg-white hover:shadow-md">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-md"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 4px 14px -3px ${t.primary}50`,
              }}
            >
              AD
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-gray-800">
                Administrador
              </p>
              <p className="truncate text-[11px] text-gray-400">
                Acceso completo
              </p>
            </div>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-400 shadow-sm transition-all hover:shadow-md hover:text-gray-600"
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

/* ── Helper component ── */

function SidebarLink({
  icon: Icon,
  label,
  active,
  accentColor,
  onClick,
}: {
  icon: typeof LayoutDashboard;
  label: string;
  active?: boolean;
  accentColor?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-left text-[13px] transition-all",
        active
          ? "bg-white text-gray-900 shadow-sm"
          : "text-gray-600 hover:bg-white/80 hover:text-gray-900 hover:shadow-sm"
      )}
      style={
        active && accentColor
          ? { boxShadow: `0 2px 8px -2px ${accentColor}20` }
          : undefined
      }
    >
      <div
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-xl shadow-sm",
          active ? "text-white shadow-md" : "bg-white"
        )}
        style={
          active && accentColor
            ? {
              backgroundColor: accentColor,
              boxShadow: `0 2px 8px -2px ${accentColor}50`,
            }
            : undefined
        }
      >
        <Icon className="h-3.5 w-3.5" />
      </div>
      <span className={cn("flex-1", active && "font-semibold")}>{label}</span>
    </button>
  );
}
