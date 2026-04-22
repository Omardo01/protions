"use client";

import { useState, useMemo, useEffect } from "react";
// Los datos iniciales vienen por props desde el Server Component (app/app/page.tsx).
// Los tipos siguen definidos en sample-data.ts (no cambia la interfaz).
import { type Task, type Project, type CalendarEvent, type ScheduleBlock, type Note } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { KanbanBoard } from "./kanban/kanban-board";
import { DashboardView } from "./dashboard-view";
import { TableView } from "./table-view";
import { CalendarView } from "./calendar-view";
import { NewProjectDialog } from "./new-project-dialog";
import { NewTaskDialog } from "./new-task-dialog";
import { NewEventDialog } from "./new-event-dialog";
import { ScheduleView } from "./schedule-view";
import { NewScheduleBlockDialog } from "./new-schedule-block-dialog";
import { NotesView } from "./notes-view";
import { ProfileView } from "./profile-view";
import { StudyMode } from "./study-mode";
import { TutorialModal } from "./tutorial-modal";
import { AnimatePresence } from "framer-motion";
import type { ViewType } from "@/lib/types";
import { deleteEvent } from "@/app/actions/events";
import { deleteScheduleBlock } from "@/app/actions/schedule";
import { setDefaultProject } from "@/app/actions/projects";

interface AppShellProps {
  initialProjects: Project[];
  initialEvents:   CalendarEvent[];
  initialSchedule: ScheduleBlock[];
  initialNotes:    Note[];
  userName:        string;
  isAdmin?:        boolean;
  defaultProjectId?: string | null;
}

export function AppShell({
  initialProjects,
  initialEvents,
  initialSchedule,
  initialNotes,
  userName,
  isAdmin = false,
  defaultProjectId: initialDefaultProjectId = null,
}: AppShellProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [defaultProjId, setDefaultProjId] = useState<string | null>(initialDefaultProjectId);
  const [activeProjectId, setActiveProjectId] = useState<string>(() => {
    // Prioridad: BD default > localStorage > primer proyecto
    if (initialDefaultProjectId && initialProjects.some((p) => p.id === initialDefaultProjectId)) {
      return initialDefaultProjectId;
    }
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("activeProjectId");
      if (saved && initialProjects.some((p) => p.id === saved)) return saved;
    }
    return initialProjects[0]?.id ?? "";
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState<ViewType>("kanban");
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [newTaskDefaultColumn, setNewTaskDefaultColumn] = useState<string | undefined>();
  const [events, setEvents] = useState(initialEvents);
  const [newEventOpen, setNewEventOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [schedule, setSchedule] = useState(initialSchedule);
  const [newBlockOpen, setNewBlockOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState<ScheduleBlock | null>(null);
  const [notes, setNotes] = useState(initialNotes);
  void setNotes; // disponible para cuando NotesView llame a onNotesChange
  const [tutorialOpen, setTutorialOpen] = useState(false);

  // Persistir proyecto activo entre recargas y re-renders del servidor
  useEffect(() => {
    if (activeProjectId) localStorage.setItem("activeProjectId", activeProjectId);
  }, [activeProjectId]);

  // Sincronizar datos frescos del servidor (revalidatePath) con el estado local.
  // NO cambiar al proyecto predeterminado aquí — eso solo ocurre en la carga
  // inicial (useState initializer). Este effect solo valida que el proyecto
  // activo aún exista tras la revalidación.
  useEffect(() => {
    setProjects(initialProjects);
    setActiveProjectId((prev) => {
      // Si el proyecto actual sigue existiendo, mantenerlo
      if (prev && initialProjects.some((p) => p.id === prev)) return prev;
      // Si fue eliminado, intentar con localStorage
      const saved = localStorage.getItem("activeProjectId");
      if (saved && initialProjects.some((p) => p.id === saved)) return saved;
      // Último recurso: primer proyecto
      return initialProjects[0]?.id ?? "";
    });
    setDefaultProjId(initialDefaultProjectId);
  }, [initialProjects, initialDefaultProjectId]);

  // Proyecto vacío de fallback — evita crashes cuando la BD está vacía
  const EMPTY_PROJECT: Project = { id: "", name: "Sin proyectos", emoji: "📁", columns: [], tasks: [] };

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? projects[0] ?? EMPTY_PROJECT,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projects, activeProjectId]
  );

  const allTasks = useMemo(
    () => projects.flatMap((p) => p.tasks),
    [projects]
  );

  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) return activeProject.tasks;
    const q = searchQuery.toLowerCase();
    return activeProject.tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.assignee.toLowerCase().includes(q)
    );
  }, [activeProject.tasks, searchQuery]);

  function handleTasksChange(newTasks: Task[]) {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === activeProjectId ? { ...p, tasks: newTasks } : p
      )
    );
  }

  function handleCreateProject(project: Project) {
    setProjects((prev) => [...prev, project]);
    setActiveProjectId(project.id);
    setActiveView("kanban");
  }

  function handleCreateTask(task: Task) {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === activeProjectId ? { ...p, tasks: [...p.tasks, task] } : p
      )
    );
  }

  function handleTaskUpdate(taskId: string, data: Partial<Omit<Task, "id" | "columnId">>) {
    setProjects((prev) =>
      prev.map((p) => ({
        ...p,
        tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, ...data } : t)),
      }))
    );
  }

  function handleTaskDelete(taskId: string) {
    setProjects((prev) =>
      prev.map((p) => ({
        ...p,
        tasks: p.tasks.filter((t) => t.id !== taskId),
      }))
    );
  }

  // ── Events ────────────────────────────────────────────────────────────────

  function handleCreateEvent(event: CalendarEvent) {
    setEvents((prev) => [...prev, event]);
  }

  function handleUpdateEvent(event: CalendarEvent) {
    setEvents((prev) => prev.map((e) => (e.id === event.id ? event : e)));
  }

  async function handleDeleteEvent(id: string) {
    try {
      await deleteEvent(id);
      setEvents((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error("Error eliminando evento:", err);
    }
  }

  function handleEditEvent(event: CalendarEvent) {
    setEditingEvent(event);
    setNewEventOpen(true);
  }

  function handleCloseEventDialog() {
    setNewEventOpen(false);
    setTimeout(() => setEditingEvent(null), 300);
  }

  // ── Schedule blocks ────────────────────────────────────────────────────────

  function handleCreateBlock(block: ScheduleBlock) {
    setSchedule((prev) => [...prev, block]);
  }

  function handleUpdateBlock(block: ScheduleBlock) {
    setSchedule((prev) => prev.map((b) => (b.id === block.id ? block : b)));
  }

  async function handleDeleteBlock(id: string) {
    try {
      await deleteScheduleBlock(id);
      setSchedule((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error("Error eliminando bloque:", err);
    }
  }

  async function handleDeleteSubject(subject: string) {
    const toDelete = schedule.filter((b) => b.subject === subject);
    try {
      await Promise.all(toDelete.map((b) => deleteScheduleBlock(b.id)));
      setSchedule((prev) => prev.filter((b) => b.subject !== subject));
    } catch (err) {
      console.error("Error eliminando materia:", err);
    }
  }

  function handleEditBlock(block: ScheduleBlock) {
    setEditingBlock(block);
    setNewBlockOpen(true);
  }

  function handleCloseBlockDialog() {
    setNewBlockOpen(false);
    setTimeout(() => setEditingBlock(null), 300);
  }

  function handleNewTask(columnId: string) {
    setNewTaskDefaultColumn(columnId);
    setNewTaskOpen(true);
  }

  return (
    <div className="flex h-screen overflow-hidden app-gradient-bg">
      {/* Mobile drawer overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar: hidden on mobile, drawer when open */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transition-transform duration-300 ease-in-out md:relative md:z-auto md:translate-x-0 md:w-auto",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <Sidebar
          projects={projects}
          activeProjectId={activeProjectId}
          defaultProjectId={defaultProjId}
          onSelectProject={(id) => {
            setActiveProjectId(id);
            setSearchQuery("");
            if (activeView === "dashboard" || activeView === "calendar" || activeView === "schedule" || activeView === "notes" || activeView === "profile") setActiveView("kanban");
            setMobileMenuOpen(false);
          }}
          onSetDefaultProject={async (id) => {
            const newDefault = id === defaultProjId ? null : id;
            setDefaultProjId(newDefault);
            await setDefaultProject(newDefault);
          }}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeView={activeView}
          onViewChange={(view) => {
            setActiveView(view);
            setMobileMenuOpen(false);
          }}
          onNewProject={() => setNewProjectOpen(true)}
          isAdmin={isAdmin}
          onOpenTutorial={() => setTutorialOpen(true)}
          onGoHome={() => {
            const target = defaultProjId && projects.some((p) => p.id === defaultProjId)
              ? defaultProjId
              : projects[0]?.id;
            if (target) setActiveProjectId(target);
            setActiveView("kanban");
            setSearchQuery("");
            setMobileMenuOpen(false);
          }}
        />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar
          project={activeProject}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          activeView={activeView}
          onViewChange={setActiveView}
        />

        <main className="flex-1 overflow-auto lg:overflow-hidden">
          {activeView === "profile" ? (
            <ProfileView />
          ) : activeView === "dashboard" ? (
            <div
              className="h-full"
              style={{
                transform: "scale(0.85)",
                transformOrigin: "top left",
                width: `${100 / 0.85}%`,
                height: `${100 / 0.85}%`,
              }}
            >
              <DashboardView projects={projects} allTasks={allTasks} userName={userName} />
            </div>
          ) : activeView === "calendar" ? (
            <CalendarView
              tasks={activeProject.tasks}
              columns={activeProject.columns}
              events={events}
              onNewEvent={() => setNewEventOpen(true)}
              onEditEvent={handleEditEvent}
              onDeleteEvent={handleDeleteEvent}
            />
          ) : activeView === "schedule" ? (
            <ScheduleView
              schedule={schedule}
              onNewBlock={() => setNewBlockOpen(true)}
              onEditBlock={handleEditBlock}
              onDeleteBlock={handleDeleteBlock}
              onDeleteSubject={handleDeleteSubject}
            />
          ) : activeView === "notes" ? (
            <NotesView notes={notes} />
          ) : activeView === "table" ? (
            <TableView
              tasks={filteredTasks}
              columns={activeProject.columns}
              onNewTask={() => handleNewTask("todo")}
            />
          ) : (
            <KanbanBoard
              columns={activeProject.columns}
              tasks={filteredTasks}
              onTasksChange={handleTasksChange}
              onNewTask={handleNewTask}
              onNewProject={() => setNewProjectOpen(true)}
              onTaskUpdate={handleTaskUpdate}
              onTaskDelete={handleTaskDelete}
            />
          )}
        </main>
      </div>

      {/* Dialogs */}
      <NewProjectDialog
        open={newProjectOpen}
        onClose={() => setNewProjectOpen(false)}
        onCreateProject={handleCreateProject}
      />
      <NewTaskDialog
        open={newTaskOpen}
        projectId={activeProject.id}
        columns={activeProject.columns}
        defaultColumnId={newTaskDefaultColumn}
        userName={userName}
        onClose={() => {
          setNewTaskOpen(false);
          setNewTaskDefaultColumn(undefined);
        }}
        onCreateTask={handleCreateTask}
      />
      <NewEventDialog
        open={newEventOpen}
        initialEvent={editingEvent ?? undefined}
        onClose={handleCloseEventDialog}
        onCreateEvent={handleCreateEvent}
        onUpdateEvent={handleUpdateEvent}
        onDeleteEvent={handleDeleteEvent}
      />
      <NewScheduleBlockDialog
        open={newBlockOpen}
        initialBlock={editingBlock ?? undefined}
        onClose={handleCloseBlockDialog}
        onCreateBlock={handleCreateBlock}
        onUpdateBlock={handleUpdateBlock}
        onDeleteBlock={handleDeleteBlock}
      />

      {/* ── Tutorial modal ── */}
      <AnimatePresence>
        {tutorialOpen && (
          <TutorialModal onClose={() => setTutorialOpen(false)} />
        )}
      </AnimatePresence>

      {/* ── Floating Study Mode widget ── */}
      <StudyMode />
    </div>
  );
}
