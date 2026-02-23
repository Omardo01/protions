"use client";

import { motion } from "framer-motion";
import { Clock, FileText, ArrowRight } from "lucide-react";
import type { Rocket } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { docCategories } from "./landing-data";

function DocCard({
  icon: Icon,
  title,
  description,
  tags,
  time,
  index,
}: {
  icon: typeof Rocket;
  title: string;
  description: string;
  tags: string[];
  time: string;
  index: number;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <BlurFade inView delay={0.06 + index * 0.07}>
      <motion.a
        href="#"
        className={cn(
          "group flex h-full flex-col rounded-2xl border p-6 transition-all",
          dark ? "border-white/8 bg-[#161820]" : "border-gray-200/80 bg-white"
        )}
        whileHover={{
          y: -3,
          boxShadow: dark
            ? `0 12px 30px -8px rgba(0,0,0,0.5), 0 0 0 1px ${t.primary}20`
            : "0 12px 30px -8px rgba(0,0,0,0.07)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        <div className="mb-4 flex items-start justify-between">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300"
            style={{ backgroundColor: dark ? "rgba(255,255,255,0.07)" : "#f3f4f6" }}
          >
            <Icon className={cn("h-5 w-5", dark ? "text-white/55" : "text-gray-500")} />
          </div>
          <div className={cn(
            "flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium",
            dark ? "bg-white/5 text-white/35" : "bg-gray-50 text-gray-400"
          )}>
            <Clock className="h-3 w-3" />
            {time}
          </div>
        </div>

        <h3 className={cn("mb-1.5 text-base font-semibold", dark ? "text-white" : "text-gray-900")}>
          {title}
        </h3>
        <p className={cn("mb-4 flex-1 text-sm leading-relaxed", dark ? "text-white/50" : "text-gray-500")}>
          {description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                style={{ backgroundColor: `${t.primary}15`, color: t.primary }}
              >
                {tag}
              </span>
            ))}
          </div>
          <ArrowRight className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1",
            dark ? "text-white/25" : "text-gray-300"
          )} />
        </div>
      </motion.a>
    </BlurFade>
  );
}

export function DocsSection() {
  const { dark } = useDarkMode();
  const t = useTheme();

  return (
    <section
      id="documentacion"
      className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0a0b0f]" : "bg-[#fafafa]")}
    >
      <div className="mx-auto max-w-6xl">
        <BlurFade inView>
          <div className="mb-14 text-center">
            <div className={cn(
              "mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark ? "border-white/10 bg-white/5 text-white/50" : "border-gray-200 bg-gray-50 text-gray-500"
            )}>
              <FileText className="h-3 w-3" />
              Documentación
            </div>
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-5xl", dark ? "text-white" : "text-gray-900")}>
              Aprende en minutos
            </h2>
            <p className={cn("mx-auto mt-4 max-w-xl text-base", dark ? "text-white/50" : "text-gray-500")}>
              Guías claras y concisas para sacarle el máximo partido a Protions desde el primer día.
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {docCategories.map((doc, i) => (
            <DocCard key={doc.title} {...doc} index={i} />
          ))}
        </div>

        <BlurFade inView delay={0.35}>
          <div className="mt-10 text-center">
            <a
              href="#"
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-all",
                dark
                  ? "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              )}
            >
              Ver toda la documentación
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
