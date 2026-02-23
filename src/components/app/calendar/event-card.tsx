"use client";

import { CalendarPlus } from "lucide-react";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { CalendarEvent } from "@/lib/sample-data";
import { EVENT_CATEGORIES } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { formatDateShort } from "./calendar-helpers";

export function EventCard({ event }: { event: CalendarEvent }) {
  const { dark } = useDarkMode();
  const catConfig = EVENT_CATEGORIES[event.category];

  return (
    <div
      className="group flex w-full flex-col rounded-2xl p-4 transition-all hover:shadow-lg sm:w-auto sm:min-w-[240px] sm:max-w-[300px]"
      style={{
        backgroundColor: `${event.color}12`,
        border: `1.5px dashed ${event.color}40`,
      }}
    >
      {/* Top: category emoji + label + time */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg text-sm"
            style={{ backgroundColor: `${event.color}20` }}
          >
            {catConfig.emoji}
          </span>
          <span
            className="text-xs font-semibold"
            style={{ color: event.color }}
          >
            {catConfig.label}
          </span>
        </div>
        {event.time && (
          <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-gray-500">
            {event.time}
          </span>
        )}
      </div>

      {/* Event info — inner card */}
      <div className={cn("mb-3 rounded-xl px-3 py-2.5", dark ? "bg-white/6" : "bg-white/80")}>
        <div className="flex items-start gap-2">
          <CalendarPlus className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: event.color }} />
          <div className="min-w-0">
            <p className={cn("text-[13px] font-semibold leading-snug", dark ? "text-white/90" : "text-gray-900")}>
              {event.title}
            </p>
            <p className={cn("mt-0.5 text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
              {event.description}
            </p>
          </div>
        </div>
      </div>

      {/* Footer: category pill + date */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-full px-2 py-0.5 text-[10px] font-medium"
          style={{ backgroundColor: catConfig.bg, color: catConfig.color }}
        >
          {catConfig.emoji} {catConfig.label}
        </span>
        <span className={cn("ml-auto text-[11px]", dark ? "text-white/35" : "text-gray-400")}>
          {formatDateShort(event.date)}
        </span>
      </div>
    </div>
  );
}
