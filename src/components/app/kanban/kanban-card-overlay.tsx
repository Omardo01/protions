"use client";

import type { Task, Priority } from "@/lib/sample-data";
import { useDarkMode } from "@/components/theme/dark-mode-provider";

const priorityConfig: Record<Priority, { label: string; color: string; bg: string; darkBg: string }> = {
  urgent: { label: "Urgente", color: "#dc2626", bg: "#fef2f2",  darkBg: "rgba(220,38,38,0.15)" },
  high:   { label: "Alta",    color: "#ea580c", bg: "#fff7ed",  darkBg: "rgba(234,88,12,0.15)"  },
  medium: { label: "Medio",   color: "#ca8a04", bg: "#fefce8",  darkBg: "rgba(202,138,4,0.15)"  },
  low:    { label: "Baja",    color: "#6b7280", bg: "#f9fafb",  darkBg: "rgba(107,114,128,0.15)" },
};

export function KanbanCardOverlay({ task }: { task: Task }) {
  const { dark } = useDarkMode();
  const p = priorityConfig[task.priority];

  return (
    <div
      className="w-72 rotate-2 cursor-grabbing rounded-2xl p-4 shadow-2xl"
      style={{
        backgroundColor: dark ? "#1c1e28" : "#ffffff",
        border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)"}`,
      }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span
          className="rounded-full px-2.5 py-1 text-[11px] font-medium"
          style={{
            backgroundColor: dark ? p.darkBg : p.bg,
            color: p.color,
          }}
        >
          {p.label}
        </span>
        <span
          className="text-[11px]"
          style={{ color: dark ? "rgba(255,255,255,0.3)" : "#9ca3af" }}
        >
          {task.dueDate}
        </span>
      </div>
      <h4
        className="mb-1 text-[13px] font-semibold"
        style={{ color: dark ? "rgba(255,255,255,0.9)" : "#111827" }}
      >
        {task.title}
      </h4>
      <p
        className="mb-4 text-xs leading-relaxed"
        style={{ color: dark ? "rgba(255,255,255,0.35)" : "#9ca3af" }}
      >
        {task.description}
      </p>
      <div className="flex items-center gap-2">
        <div
          className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold"
          style={{
            backgroundColor: dark ? "rgba(255,255,255,0.1)" : "#f3f4f6",
            color: dark ? "rgba(255,255,255,0.6)" : "#6b7280",
          }}
        >
          {task.assignee[0]}
        </div>
        <span
          className="text-xs"
          style={{ color: dark ? "rgba(255,255,255,0.5)" : "#6b7280" }}
        >
          {task.assignee}
        </span>
      </div>
    </div>
  );
}
