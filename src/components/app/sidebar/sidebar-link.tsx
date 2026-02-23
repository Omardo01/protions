"use client";

import type { Home } from "lucide-react";
import { cn } from "@/lib/utils";

export function SidebarLink({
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
