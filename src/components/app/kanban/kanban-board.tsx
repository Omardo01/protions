"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragStartEvent,
  type DragOverEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import type { Column, Task } from "@/lib/sample-data";
import { KanbanColumn } from "./kanban-column";
import { KanbanCardOverlay } from "./kanban-card-overlay";
import { TaskDialog } from "./task-dialog";
import { TaskDialogV2 } from "./task-dialog-v2";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { useTheme } from "@/components/theme/theme-provider";
import { Layers, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { updateTaskColumn, syncTaskPositions } from "@/app/actions/projects";

export function KanbanBoard({
  columns,
  tasks,
  onTasksChange,
  onNewTask,
  onNewProject,
  onTaskUpdate,
  onTaskDelete,
}: {
  columns: Column[];
  tasks: Task[];
  onTasksChange: (tasks: Task[]) => void;
  onNewTask?: (columnId: string) => void;
  onNewProject?: () => void;
  onTaskUpdate: (taskId: string, data: Partial<Omit<Task, "id" | "columnId">>) => void;
  onTaskDelete: (taskId: string) => void;
}) {
  const { dark } = useDarkMode();
  const t = useTheme();
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const pendingColumnChange = useRef<{ taskId: string; columnId: string } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const tasksByColumn = useMemo(() => {
    const map: Record<string, Task[]> = {};
    for (const col of columns) {
      map[col.id] = [];
    }
    for (const task of tasks) {
      if (map[task.columnId]) {
        map[task.columnId].push(task);
      }
    }
    return map;
  }, [columns, tasks]);

  function findColumnOfTask(taskId: string): string | undefined {
    return tasks.find((t) => t.id === taskId)?.columnId;
  }

  function handleDragStart(event: DragStartEvent) {
    const task = tasks.find((t) => t.id === event.active.id);
    if (task) setActiveTask(task);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeCol = findColumnOfTask(activeId);
    const overCol = columns.find((c) => c.id === overId)
      ? overId
      : findColumnOfTask(overId);

    if (!activeCol || !overCol || activeCol === overCol) return;

    // Rastrear el cambio de columna para persistirlo en handleDragEnd
    pendingColumnChange.current = { taskId: activeId, columnId: overCol };

    onTasksChange(
      tasks.map((t) => (t.id === activeId ? { ...t, columnId: overCol } : t))
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);

    // Consumir el cambio de columna pendiente
    const pending = pendingColumnChange.current;
    pendingColumnChange.current = null;

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Si hubo cambio de columna, persistir en BD
    if (pending) {
      updateTaskColumn(pending.taskId, pending.columnId);
      return;
    }

    if (activeId === overId) return;

    const activeCol = findColumnOfTask(activeId);
    const overIsColumn = columns.some((c) => c.id === overId);

    if (overIsColumn) return;

    const overCol = findColumnOfTask(overId);
    if (!activeCol || !overCol || activeCol !== overCol) return;

    const colTasks = tasksByColumn[activeCol];
    const oldIdx = colTasks.findIndex((t) => t.id === activeId);
    const newIdx = colTasks.findIndex((t) => t.id === overId);

    if (oldIdx === -1 || newIdx === -1 || oldIdx === newIdx) return;

    const reordered = arrayMove(colTasks, oldIdx, newIdx);
    const otherTasks = tasks.filter((t) => t.columnId !== activeCol);
    const finalTasks = [...otherTasks, ...reordered];
    onTasksChange(finalTasks);

    // Persistir el nuevo orden en BD
    syncTaskPositions(
      finalTasks.map((t, i) => ({ id: t.id, columnId: t.columnId, position: i }))
    );
  }

  const handleTaskClick = useCallback((task: Task) => {
    setSelectedTask(task);
  }, []);

  const handleColumnChange = useCallback(
    (taskId: string, columnId: string) => {
      const updated = tasks.map((t) =>
        t.id === taskId ? { ...t, columnId } : t
      );
      onTasksChange(updated);
      setSelectedTask((prev) =>
        prev?.id === taskId ? { ...prev, columnId } : prev
      );
    },
    [tasks, onTasksChange]
  );

  const selectedColumn = selectedTask
    ? columns.find((c) => c.id === selectedTask.columnId)
    : undefined;

  if (columns.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <div className="flex flex-col items-center text-center">
          <div
            className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl"
            style={{ backgroundColor: `${t.primary}15` }}
          >
            <Layers className="h-9 w-9" style={{ color: t.primary }} />
          </div>
          <p className={cn("text-base font-semibold", dark ? "text-white/80" : "text-gray-700")}>
            No hay ningún proyecto aún
          </p>
          <p className={cn("mt-1.5 max-w-xs text-sm", dark ? "text-white/35" : "text-gray-400")}>
            Crea tu primer proyecto para empezar a organizar tus tareas en el tablero Kanban.
          </p>
          {onNewProject && (
            <button
              onClick={onNewProject}
              className="mt-5 flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 4px 14px -3px ${t.primary}50`,
              }}
            >
              <Plus className="h-4 w-4" />
              Crear proyecto
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex h-full flex-col gap-4 overflow-y-auto p-4 md:flex-row md:overflow-y-hidden md:p-6 md:pb-8">
          {columns.map((col) => (
            <KanbanColumn
              key={col.id}
              column={col}
              tasks={tasksByColumn[col.id] || []}
              onTaskClick={handleTaskClick}
              onNewTask={onNewTask}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? <KanbanCardOverlay task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>

      {/* V1: Modal centrado original */}
      {/* <TaskDialog
        task={selectedTask}
        column={selectedColumn}
        columns={columns}
        onClose={() => setSelectedTask(null)}
        onColumnChange={handleColumnChange}
      /> */}

      {/* V2: Bottom sheet en móvil + modal en desktop */}
      <TaskDialogV2
        task={selectedTask}
        column={selectedColumn}
        columns={columns}
        onClose={() => setSelectedTask(null)}
        onColumnChange={handleColumnChange}
        onTaskUpdate={onTaskUpdate}
        onTaskDelete={onTaskDelete}
      />
    </>
  );
}
