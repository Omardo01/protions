"use client";

import { useState, useMemo } from "react";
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

interface AppShellProps {
  initialProjects: Project[];
  initialEvents:   CalendarEvent[];
  initialSchedule: ScheduleBlock[];
  initialNotes:    Note[];
}

export function AppShell({
  initialProjects,
  initialEvents,
  initialSchedule,
  initialNotes,
}: AppShellProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [activeProjectId, setActiveProjectId] = useState(initialProjects[0]?.id ?? "");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState<ViewType>("kanban");
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [newTaskDefaultColumn, setNewTaskDefaultColumn] = useState<string | undefined>();
  const [events, setEvents] = useState(initialEvents);
  const [newEventOpen, setNewEventOpen] = useState(false);
  const [schedule, setSchedule] = useState(initialSchedule);
  const [newBlockOpen, setNewBlockOpen] = useState(false);
  const [notes, setNotes] = useState(initialNotes);
  void setNotes; // disponible para cuando NotesView llame a onNotesChange
  const [tutorialOpen, setTutorialOpen] = useState(false);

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

  function handleCreateEvent(event: CalendarEvent) {
    setEvents((prev) => [...prev, event]);
  }

  function handleCreateBlock(block: ScheduleBlock) {
    setSchedule((prev) => [...prev, block]);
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
          onSelectProject={(id) => {
            setActiveProjectId(id);
            setSearchQuery("");
            if (activeView === "dashboard" || activeView === "calendar" || activeView === "schedule" || activeView === "notes" || activeView === "profile") setActiveView("kanban");
            setMobileMenuOpen(false);
          }}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeView={activeView}
          onViewChange={(view) => {
            setActiveView(view);
            setMobileMenuOpen(false);
          }}
          onNewProject={() => setNewProjectOpen(true)}
          onOpenTutorial={() => setTutorialOpen(true)}
          onGoHome={() => {
            if (projects[0]) setActiveProjectId(projects[0].id);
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
              <DashboardView projects={projects} allTasks={allTasks} />
            </div>
          ) : activeView === "calendar" ? (
            <CalendarView
              tasks={activeProject.tasks}
              columns={activeProject.columns}
              events={events}
              onNewEvent={() => setNewEventOpen(true)}
            />
          ) : activeView === "schedule" ? (
            <ScheduleView
              schedule={schedule}
              onNewBlock={() => setNewBlockOpen(true)}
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
        onClose={() => {
          setNewTaskOpen(false);
          setNewTaskDefaultColumn(undefined);
        }}
        onCreateTask={handleCreateTask}
      />
      <NewEventDialog
        open={newEventOpen}
        onClose={() => setNewEventOpen(false)}
        onCreateEvent={handleCreateEvent}
      />
      <NewScheduleBlockDialog
        open={newBlockOpen}
        onClose={() => setNewBlockOpen(false)}
        onCreateBlock={handleCreateBlock}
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
