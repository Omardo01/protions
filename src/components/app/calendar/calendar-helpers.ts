import type { Priority, CalendarEvent } from "@/lib/sample-data";
import type { Task } from "@/lib/sample-data";

export const MONTHS_ES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];
export const MONTHS_SHORT = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
];
export const DAYS_ES = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"];

export const priorityConfig: Record<Priority, { label: string; color: string; bg: string }> = {
  urgent: { label: "Urgente", color: "#dc2626", bg: "#fef2f2" },
  high: { label: "Alta", color: "#ea580c", bg: "#fff7ed" },
  medium: { label: "Medio", color: "#ca8a04", bg: "#fefce8" },
  low: { label: "Baja", color: "#6b7280", bg: "#f9fafb" },
};

export type CalendarItem =
  | { kind: "task"; data: Task }
  | { kind: "event"; data: CalendarEvent };

export function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  let startDay = firstDay.getDay() - 1;
  if (startDay < 0) startDay = 6;

  const days: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) days.push(d);
  return days;
}

export function getWeekOfMonth(dateStr: string, year: number, month: number): number {
  const d = new Date(dateStr + "T00:00:00");
  if (d.getMonth() !== month || d.getFullYear() !== year) return -1;
  const firstDay = new Date(year, month, 1);
  let startDay = firstDay.getDay() - 1;
  if (startDay < 0) startDay = 6;
  return Math.floor((d.getDate() + startDay - 1) / 7) + 1;
}

export function formatDateShort(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "short" });
}

export function daysUntil(dateStr: string) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { label: `${Math.abs(diff)}d atrás`, overdue: true };
  if (diff === 0) return { label: "Hoy", overdue: false };
  if (diff === 1) return { label: "Mañana", overdue: false };
  return { label: `${diff} días`, overdue: false };
}

export function getItemDate(item: CalendarItem): string {
  return item.kind === "task" ? item.data.dueDate : item.data.date;
}
