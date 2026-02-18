"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Ellipsis } from "lucide-react";
import type { Task, Priority } from "@/lib/sample-data";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { cn } from "@/lib/utils";

const priorityConfig: Record<Priority, { label: string; color: string; bg: string; darkBg: string }> = {
  urgent: { label: "Urgente", color: "#dc2626", bg: "#fef2f2",  darkBg: "rgba(220,38,38,0.15)" },
  high:   { label: "Alta",    color: "#ea580c", bg: "#fff7ed",  darkBg: "rgba(234,88,12,0.15)"  },
  medium: { label: "Medio",   color: "#ca8a04", bg: "#fefce8",  darkBg: "rgba(202,138,4,0.15)"  },
  low:    { label: "Baja",    color: "#6b7280", bg: "#f9fafb",  darkBg: "rgba(107,114,128,0.15)" },
};

export function KanbanCard({
  task,
  onTaskClick,
}: {
  task: Task;
  onTaskClick: (task: Task) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });
  const { dark } = useDarkMode();

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const p = priorityConfig[task.priority];

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="clean-card cursor-grab rounded-2xl p-4 active:cursor-grabbing"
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
        <span className={cn("text-[11px]", dark ? "text-white/30" : "text-gray-400")}>{task.dueDate}</span>
      </div>

      <h4 className={cn("mb-1 text-[13px] font-semibold", dark ? "text-white/90" : "text-gray-900")}>{task.title}</h4>
      <p className={cn("mb-4 text-xs leading-relaxed", dark ? "text-white/35" : "text-gray-400")}>{task.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn(
            "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold",
            dark ? "bg-white/10 text-white/60" : "bg-gray-100 text-gray-500"
          )}>
            {task.assignee[0]}
          </div>
          <span className={cn("text-xs", dark ? "text-white/50" : "text-gray-500")}>{task.assignee}</span>
        </div>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onTaskClick(task);
          }}
          className={cn(
            "flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors",
            dark
              ? "text-white/20 hover:bg-white/8 hover:text-white/60"
              : "text-gray-300 hover:bg-gray-50 hover:text-gray-500"
          )}
        >
          <Ellipsis size={14} />
        </button>
      </div>
    </div>
  );
}
