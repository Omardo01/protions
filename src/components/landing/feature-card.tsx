"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { featuresMeta } from "./landing-data";

export function FeatureCard({ index }: { index: number }) {
  const t = useTheme();
  const { dark } = useDarkMode();
  const meta = featuresMeta[index];
  const Icon = meta.icon;
  const accent = t.featureAccents[index];
  const gradient = t.featureGradients[index];

  return (
    <BlurFade inView delay={0.1 + index * 0.1}>
      <motion.div
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-2xl border transition-all",
          dark
            ? "border-white/8 bg-[#161820]"
            : "border-gray-200/80 bg-white"
        )}
        whileHover={{
          y: -4,
          boxShadow: dark
            ? `0 20px 40px -12px rgba(0,0,0,0.5), 0 0 0 1px ${accent}20`
            : "0 20px 40px -12px rgba(0,0,0,0.08)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {dark ? (
          <div
            className="relative flex h-56 items-center justify-center overflow-hidden"
            style={{
              background: `radial-gradient(ellipse 120% 80% at 50% 120%, ${accent}20 0%, transparent 70%), linear-gradient(to bottom, ${accent}12 0%, #161820 100%)`,
            }}
          >
            <div
              className="absolute -bottom-10 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-3xl"
              style={{ backgroundColor: `${accent}30` }}
            />
            <div
              className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: `${accent}18`,
                border: `1.5px solid ${accent}30`,
                boxShadow: `0 8px 24px -4px ${accent}30`,
              }}
            >
              <Icon className="h-10 w-10" style={{ color: accent }} />
            </div>
            {index === 1 && (
              <div className="absolute bottom-6 left-6 rounded-xl border border-white/10 bg-[#1c1e28]/80 px-3 py-2 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: accent }}>
                    <span className="text-[10px] text-white">:)</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/85">Protions Labs</p>
                    <p className="text-[10px] text-white/40">Productividad +65%</p>
                  </div>
                </div>
              </div>
            )}
            {index === 2 && (
              <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-[#1c1e28]/80 px-3 py-1.5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3 w-3 text-emerald-400" />
                  <span className="text-xs font-medium text-white/75">Desbloquea tu potencial</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            className={cn(
              "relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-b transition-all duration-500",
              gradient
            )}
          >
            <div className="absolute h-32 w-32 rounded-full opacity-20 blur-2xl" style={{ backgroundColor: accent }} />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white/80 shadow-lg backdrop-blur-sm">
              <Icon className="h-10 w-10 transition-colors duration-500" style={{ color: accent }} />
            </div>
            {index === 1 && (
              <div className="absolute bottom-6 left-6 rounded-lg border border-gray-200/50 bg-white/90 px-3 py-2 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: accent }}>
                    <span className="text-[10px] text-white">:)</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">Protions Labs</p>
                    <p className="text-[10px] text-gray-400">Productividad +65%</p>
                  </div>
                </div>
              </div>
            )}
            {index === 2 && (
              <div className="absolute right-4 top-4 rounded-full border border-gray-200/50 bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3 w-3 text-emerald-500" />
                  <span className="text-xs font-medium text-gray-700">Desbloquea tu potencial</span>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              {meta.num}
            </span>
            <h3 className={cn("text-lg font-bold", dark ? "text-white" : "text-gray-900")}>{meta.title}</h3>
          </div>
          <p className={cn("text-sm leading-relaxed", dark ? "text-white/55" : "text-gray-500")}>
            {meta.description}
          </p>
        </div>
      </motion.div>
    </BlurFade>
  );
}

export function FeaturesSection() {
  const { dark } = useDarkMode();
  return (
    <section
      id="funcionalidades"
      className={cn("px-6 pt-8 pb-16 md:pt-10 md:pb-24", dark ? "bg-[#0e0f13]" : "bg-white")}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          {featuresMeta.map((_, i) => (
            <FeatureCard key={i} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
