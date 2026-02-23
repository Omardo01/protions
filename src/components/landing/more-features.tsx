"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Columns3 } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { moreFeatures } from "./landing-data";

function MoreFeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Columns3;
  title: string;
  description: string;
}) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={cn(
        "group rounded-2xl border p-6 transition-all",
        dark ? "border-white/8 bg-[#1c1e28]" : "border-gray-200/80 bg-white"
      )}
      whileHover={{
        y: -2,
        boxShadow: dark
          ? "0 10px 25px -5px rgba(0,0,0,0.4)"
          : "0 10px 25px -5px rgba(0,0,0,0.06)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300"
        style={{
          backgroundColor: hovered
            ? t.primary
            : dark ? "rgba(255,255,255,0.08)" : "#f3f4f6",
          color: hovered
            ? "#fff"
            : dark ? "rgba(255,255,255,0.55)" : "#374151",
          boxShadow: hovered ? `0 4px 14px -3px ${t.primary}50` : undefined,
        }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <h3 className={cn("mb-2 text-base font-semibold", dark ? "text-white" : "text-gray-900")}>{title}</h3>
      <p className={cn("text-sm leading-relaxed", dark ? "text-white/50" : "text-gray-500")}>{description}</p>
    </motion.div>
  );
}

export function MoreFeatures() {
  const { dark } = useDarkMode();

  return (
    <section className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0a0b0f]" : "bg-[#fafafa]")}>
      <div className="mx-auto max-w-6xl">
        <BlurFade inView>
          <div className="mb-16 text-center">
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-4xl", dark ? "text-white" : "text-gray-900")}>
              Todo lo que necesitas para organizarte
            </h2>
            <p className={cn("mx-auto mt-4 max-w-2xl", dark ? "text-white/50" : "text-gray-500")}>
              Herramientas diseñadas para que te enfoques en lo que importa.
            </p>
          </div>
        </BlurFade>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {moreFeatures.map((feature, i) => (
            <BlurFade key={feature.title} inView delay={i * 0.06}>
              <MoreFeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
