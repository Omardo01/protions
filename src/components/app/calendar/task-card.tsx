"use client";

import { CalendarDays, Ellipsis } from "lucide-react";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { Task, Column } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { priorityConfig, formatDateShort } from "./calendar-helpers";

export function TaskCard({ task, columnMap }: { task: Task; columnMap: Record<string, Column> }) {
  const { dark } = useDarkMode();
  const col = columnMap[task.columnId];
  const color = col?.color || "#94a3b8";
  const p = priorityConfig[task.priority];

  return (
    <div
      className="group flex w-full flex-col rounded-2xl p-4 transition-all hover:shadow-lg sm:w-auto sm:min-w-[240px] sm:max-w-[300px]"
      style={{
        backgroundColor: `${color}18`,
        border: `1px solid ${color}28`,
      }}
    >
      {/* Top: column badge + column title */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-bold text-white"
            style={{ backgroundColor: color }}
          >
            {col?.title?.[0] || "?"}
          </span>
          <span
            className="text-xs font-semibold"
            style={{ color }}
          >
            {col?.title || "\u2014"}
          </span>
        </div>
        <button className={cn(
          "flex h-6 w-6 items-center justify-center rounded-full opacity-0 transition-all group-hover:opacity-100",
          dark ? "text-white/25 hover:bg-white/10 hover:text-white/60" : "text-gray-300 hover:bg-white/60 hover:text-gray-500"
        )}>
          <Ellipsis className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Task info — inner card */}
      <div className={cn("mb-3 rounded-xl px-3 py-2.5", dark ? "bg-white/6" : "bg-white/80")}>
        <div className="flex items-start gap-2">
          <CalendarDays className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", dark ? "text-white/30" : "text-gray-400")} />
          <div className="min-w-0">
            <p className={cn("text-[13px] font-semibold leading-snug", dark ? "text-white/90" : "text-gray-900")}>
              {task.title}
            </p>
            <p className={cn("mt-0.5 text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
              {task.description}
            </p>
          </div>
        </div>
      </div>

      {/* Footer: priority badge + assignee + date */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-full px-2 py-0.5 text-[10px] font-medium"
          style={{ backgroundColor: p.bg, color: p.color }}
        >
          {p.label}
        </span>
        <div className="flex items-center gap-1.5">
          <div className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold", dark ? "bg-white/10 text-white/50" : "bg-gray-100 text-gray-500")}>
            {task.assignee[0]}
          </div>
          <span className={cn("text-[11px]", dark ? "text-white/50" : "text-gray-500")}>
            {task.assignee}
          </span>
        </div>
        <span className={cn("ml-auto text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
          {formatDateShort(task.dueDate)}
        </span>
      </div>
    </div>
  );
}
