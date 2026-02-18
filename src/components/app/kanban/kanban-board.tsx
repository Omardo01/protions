"use client";

import { useState, useMemo, useCallback } from "react";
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

export function KanbanBoard({
  columns,
  tasks,
  onTasksChange,
  onNewTask,
}: {
  columns: Column[];
  tasks: Task[];
  onTasksChange: (tasks: Task[]) => void;
  onNewTask?: (columnId: string) => void;
}) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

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

    onTasksChange(
      tasks.map((t) => (t.id === activeId ? { ...t, columnId: overCol } : t))
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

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
    onTasksChange([...otherTasks, ...reordered]);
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
      />
    </>
  );
}
