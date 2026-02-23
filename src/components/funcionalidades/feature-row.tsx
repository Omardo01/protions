"use client";

import { motion } from "framer-motion";
import { Zap, Sparkles } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import type { FeatureItem } from "./features-data";

export function FeatureRow({
  feature,
  index,
}: {
  feature: FeatureItem;
  index: number;
}) {
  const { dark } = useDarkMode();
  const Icon = feature.icon;
  const isEven = index % 2 === 0;

  return (
    <BlurFade inView delay={0.08}>
      <div className={cn(
        "group grid gap-10 rounded-3xl border p-8 transition-all md:grid-cols-2 md:gap-16 md:p-12",
        dark ? "border-white/8 bg-[#161820]" : "border-gray-200/70 bg-white"
      )}>
        {/* Text — alterna izquierda/derecha */}
        <div className={cn("flex flex-col justify-center", !isEven && "md:order-2")}>
          {/* Category chip */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest"
              style={{ backgroundColor: `${feature.accent}18`, color: feature.accent }}
            >
              <Icon className="h-3 w-3" />
              {feature.tagline}
            </div>
            {feature.coming && (
              <div className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest",
                dark ? "bg-amber-500/15 text-amber-400" : "bg-amber-100 text-amber-600"
              )}>
                <Sparkles className="h-2.5 w-2.5" />
                Próximamente
              </div>
            )}
          </div>

          <h2 className={cn("text-2xl font-bold tracking-tight md:text-3xl", dark ? "text-white" : "text-gray-900")}>
            {feature.title}
          </h2>
          <p className={cn("mt-3 text-base leading-relaxed", dark ? "text-white/55" : "text-gray-500")}>
            {feature.description}
          </p>

          <ul className="mt-6 space-y-2.5">
            {feature.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: feature.accent }}
                >
                  <Zap className="h-2.5 w-2.5" />
                </span>
                <span className={cn("text-sm font-medium", dark ? "text-white/70" : "text-gray-700")}>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual card */}
        <div className={cn("flex items-center justify-center", !isEven && "md:order-1")}>
          <motion.div
            className="relative w-full max-w-sm overflow-hidden rounded-2xl"
            style={{
              background: dark
                ? `radial-gradient(ellipse 120% 80% at 50% 110%, ${feature.accent}20 0%, transparent 65%), linear-gradient(to bottom, ${feature.accent}10, #1c1e28)`
                : `linear-gradient(135deg, ${feature.accent}10 0%, ${feature.accent}05 100%)`,
              border: dark ? `1.5px solid ${feature.accent}20` : `1.5px solid ${feature.accent}15`,
              aspectRatio: "4/3",
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
          >
            {/* Glow */}
            <div
              className="absolute inset-0 opacity-20 blur-3xl"
              style={{ backgroundColor: feature.accent }}
            />
            {/* Icon centrado */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-3xl"
                style={{
                  backgroundColor: dark ? `${feature.accent}18` : `${feature.accent}15`,
                  border: `2px solid ${feature.accent}30`,
                  boxShadow: `0 12px 40px -8px ${feature.accent}40`,
                }}
              >
                <Icon className="h-12 w-12" style={{ color: feature.accent }} />
              </div>
            </div>
            {/* Bottom badge */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className={cn(
                "rounded-xl border px-4 py-2.5 backdrop-blur-sm",
                dark ? "border-white/10 bg-[#1c1e28]/80" : "border-white/80 bg-white/80"
              )}>
                <p className={cn("text-xs font-semibold", dark ? "text-white/80" : "text-gray-800")}>
                  {feature.title}
                </p>
                <p className="mt-0.5 text-[10px]" style={{ color: feature.accent }}>
                  {feature.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </BlurFade>
  );
}
