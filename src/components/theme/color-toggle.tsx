"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Palette, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { contrastThemes } from "@/lib/theme";
import { useTheme, useSetTheme } from "./theme-provider";

export function ColorToggle() {
  const theme = useTheme();
  const setTheme = useSetTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 transition-all hover:scale-105 hover:shadow-sm"
        aria-label="Cambiar color de contraste"
      >
        <Palette className="h-4 w-4 text-gray-500" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 z-50 flex gap-2 rounded-2xl border border-gray-200 bg-white p-3 shadow-xl"
            >
              {contrastThemes.map((t, i) => {
                const active = theme.name === t.name;
                return (
                  <button
                    key={t.name}
                    onClick={() => {
                      setTheme(i);
                      setOpen(false);
                    }}
                    className={cn(
                      "group relative flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-110",
                      active && "ring-2 ring-offset-2"
                    )}
                    style={
                      {
                        backgroundColor: t.swatch,
                        "--tw-ring-color": t.swatch,
                      } as React.CSSProperties
                    }
                    aria-label={t.name}
                  >
                    {active && <Check className="h-3.5 w-3.5 text-white" />}
                    <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium text-gray-400 opacity-0 transition-opacity group-hover:opacity-100">
                      {t.name}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
