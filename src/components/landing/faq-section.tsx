"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { faqs } from "./landing-data";

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const { dark } = useDarkMode();
  const t = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <BlurFade inView delay={0.05 + index * 0.06}>
      <motion.div
        className={cn(
          "overflow-hidden rounded-2xl border transition-all",
          dark ? "border-white/8 bg-[#161820]" : "border-gray-200/80 bg-white"
        )}
        animate={{
          boxShadow: open
            ? dark
              ? `0 8px 24px -6px rgba(0,0,0,0.4), 0 0 0 1px ${t.primary}20`
              : `0 8px 24px -6px rgba(0,0,0,0.07), 0 0 0 1px ${t.primary}20`
            : "none",
        }}
      >
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between px-6 py-5 text-left"
        >
          <span className={cn("pr-4 text-sm font-semibold", dark ? "text-white/85" : "text-gray-800")}>
            {q}
          </span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="shrink-0"
          >
            <ChevronDown className={cn("h-4 w-4", dark ? "text-white/35" : "text-gray-400")} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className={cn(
                "border-t px-6 pb-5 pt-4 text-sm leading-relaxed",
                dark ? "border-white/8 text-white/55" : "border-gray-100 text-gray-500"
              )}>
                {a}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </BlurFade>
  );
}

export function FAQSection() {
  const { dark } = useDarkMode();

  return (
    <section
      id="faq"
      className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0e0f13]" : "bg-white")}
    >
      <div className="mx-auto max-w-3xl">
        <BlurFade inView>
          <div className="mb-14 text-center">
            <div className={cn(
              "mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark ? "border-white/10 bg-white/5 text-white/50" : "border-gray-200 bg-gray-50 text-gray-500"
            )}>
              <HelpCircle className="h-3 w-3" />
              Preguntas frecuentes
            </div>
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-5xl", dark ? "text-white" : "text-gray-900")}>
              Tenemos tus respuestas
            </h2>
            <p className={cn("mx-auto mt-4 max-w-xl text-base", dark ? "text-white/50" : "text-gray-500")}>
              Lo que más nos preguntan, respondido con honestidad.
            </p>
          </div>
        </BlurFade>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} {...faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
