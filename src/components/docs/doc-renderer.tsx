"use client";

import { CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { DocBlock } from "./doc-data";

/* ─── DocRenderer ─── */

export function DocRenderer({ blocks }: { blocks: DocBlock[] }) {
  const { dark } = useDarkMode();
  const t = useTheme();

  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        if (block.type === "text") {
          return (
            <p key={i} className={cn("text-base leading-relaxed", dark ? "text-white/65" : "text-gray-600")}>
              {block.content}
            </p>
          );
        }
        if (block.type === "heading") {
          return (
            <h3 key={i} className={cn("pt-2 text-lg font-bold", dark ? "text-white" : "text-gray-900")}>
              {block.content}
            </h3>
          );
        }
        if (block.type === "steps") {
          return (
            <ol key={i} className="space-y-3">
              {block.items.map((step, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: t.primary }}
                  >
                    {j + 1}
                  </span>
                  <span className={cn("pt-0.5 text-sm leading-relaxed", dark ? "text-white/65" : "text-gray-600")}>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === "tip") {
          return (
            <div key={i} className={cn(
              "flex gap-3 rounded-xl border p-4",
              dark ? "border-emerald-500/20 bg-emerald-500/8" : "border-emerald-200 bg-emerald-50"
            )}>
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p className={cn("text-sm leading-relaxed", dark ? "text-emerald-300/80" : "text-emerald-700")}>
                {block.content}
              </p>
            </div>
          );
        }
        if (block.type === "warning") {
          return (
            <div key={i} className={cn(
              "flex gap-3 rounded-xl border p-4",
              dark ? "border-amber-500/20 bg-amber-500/8" : "border-amber-200 bg-amber-50"
            )}>
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <p className={cn("text-sm leading-relaxed", dark ? "text-amber-300/80" : "text-amber-700")}>
                {block.content}
              </p>
            </div>
          );
        }
        if (block.type === "grid") {
          return (
            <div key={i} className="grid gap-3 sm:grid-cols-2">
              {block.items.map((item) => (
                <div
                  key={item.title}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-4",
                    dark ? "border-white/8 bg-[#1c1e28]" : "border-gray-200 bg-gray-50"
                  )}
                >
                  <span className="text-xl leading-none">{item.icon}</span>
                  <div>
                    <p className={cn("text-sm font-semibold", dark ? "text-white/85" : "text-gray-800")}>
                      {item.title}
                    </p>
                    <p className={cn("text-xs leading-relaxed", dark ? "text-white/45" : "text-gray-500")}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
