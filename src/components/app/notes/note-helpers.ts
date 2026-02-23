import {
  BookOpen,
  FileText,
  Lightbulb,
  Bookmark,
  CheckSquare,
  Tag,
} from "lucide-react";
import type { NoteCategory } from "@/lib/sample-data";

export const CATEGORY_ICONS: Record<NoteCategory, typeof BookOpen> = {
  clase:    BookOpen,
  personal: FileText,
  idea:     Lightbulb,
  resumen:  Bookmark,
  tarea:    CheckSquare,
  otro:     Tag,
};

export function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
}
