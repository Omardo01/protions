"use client";

import type { Home } from "lucide-react";
import { cn } from "@/lib/utils";

export function CollapsedIconBtn({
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
