"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import type { Column, Task } from "@/lib/sample-data";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { cn } from "@/lib/utils";
import { KanbanCard } from "./kanban-card";

export function KanbanColumn({
  column,
  tasks,
  onTaskClick,
  onNewTask,
}: {
  column: Column;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onNewTask?: (columnId: string) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const { dark } = useDarkMode();
  const taskIds = tasks.map((t) => t.id);

  return (
    <div
      className="flex min-w-0 flex-col rounded-2xl p-4 transition-colors duration-200 md:h-full md:min-w-[280px] md:flex-1 md:shrink-0 md:overflow-hidden"
      style={{
        backgroundColor: dark
          ? isOver ? `${column.color}22` : `${column.color}12`
          : isOver ? `${column.color}30` : `${column.color}18`,
        border: `1px solid ${column.color}${isOver ? (dark ? "35" : "45") : (dark ? "20" : "28")}`,
      }}
    >
      {/* Column header */}
      <div className="mb-4 flex items-center gap-2.5">
        <span className={cn("text-[11px] font-semibold uppercase tracking-wider", dark ? "text-white/60" : "text-gray-700")}>
          {column.title}
        </span>
        <span
          className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-medium"
          style={{
            backgroundColor: `${column.color}${dark ? "25" : "35"}`,
            color: column.color,
          }}
        >
          {tasks.length}
        </span>
        <button
          onClick={() => onNewTask?.(column.id)}
          className={cn(
            "ml-auto flex h-6 w-6 items-center justify-center rounded-full transition-all hover:shadow-sm",
            dark
              ? "text-white/30 hover:bg-white/10 hover:text-white/70"
              : "text-gray-400 hover:bg-white/80 hover:text-gray-600"
          )}
          title="Nueva tarea"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        ref={setNodeRef}
        className="flex flex-col gap-3 md:min-h-0 md:flex-1 md:overflow-y-auto"
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <KanbanCard key={task.id} task={task} onTaskClick={onTaskClick} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}
