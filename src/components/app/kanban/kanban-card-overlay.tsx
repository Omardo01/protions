"use client";

import type { Task, Priority } from "@/lib/sample-data";

const priorityConfig: Record<Priority, { label: string; color: string; bg: string }> = {
  urgent: { label: "Urgente", color: "#dc2626", bg: "#fef2f2" },
  high: { label: "Alta", color: "#ea580c", bg: "#fff7ed" },
  medium: { label: "Medio", color: "#ca8a04", bg: "#fefce8" },
  low: { label: "Baja", color: "#6b7280", bg: "#f9fafb" },
};

export function KanbanCardOverlay({ task }: { task: Task }) {
  const p = priorityConfig[task.priority];

  return (
    <div className="w-72 rotate-2 cursor-grabbing rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
      <div className="mb-3 flex items-center justify-between">
        <span
          className="rounded-full px-2.5 py-1 text-[11px] font-medium"
          style={{ backgroundColor: p.bg, color: p.color }}
        >
          {p.label}
        </span>
        <span className="text-[11px] text-gray-400">{task.dueDate}</span>
      </div>
      <h4 className="mb-1 text-[13px] font-semibold text-gray-900">{task.title}</h4>
      <p className="mb-4 text-xs leading-relaxed text-gray-400">{task.description}</p>
      <div className="flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold text-gray-500">
          {task.assignee[0]}
        </div>
        <span className="text-xs text-gray-500">{task.assignee}</span>
      </div>
    </div>
  );
}
