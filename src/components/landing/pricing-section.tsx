"use client";

import { motion } from "framer-motion";
import { Check, Shield, Zap, Star, Sparkles } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { pricingPlans } from "./landing-data";

export function PricingSection({ onOpenAuth }: { onOpenAuth: () => void }) {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section
      id="precios"
      className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0e0f13]" : "bg-white")}
    >
      <div className="mx-auto max-w-6xl">
        <BlurFade inView>
          <div className="mb-14 text-center">
            <div className={cn(
              "mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark ? "border-white/10 bg-white/5 text-white/50" : "border-gray-200 bg-gray-50 text-gray-500"
            )}>
              <Sparkles className="h-3 w-3" />
              Precios
            </div>
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-5xl", dark ? "text-white" : "text-gray-900")}>
              Simple y transparente
            </h2>
            <p className={cn("mx-auto mt-4 max-w-xl text-base", dark ? "text-white/50" : "text-gray-500")}>
              Sin sorpresas. Sin letra pequeña. Cambia o cancela cuando quieras.
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <BlurFade key={plan.name} inView delay={0.08 + i * 0.08}>
              <motion.div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-8 transition-all",
                  plan.highlighted
                    ? dark
                      ? "border-white/15 bg-[#161820]"
                      : "border-gray-300 bg-white"
                    : dark
                    ? "border-white/8 bg-[#1c1e28]"
                    : "border-gray-200/80 bg-[#fafafa]"
                )}
                style={
                  plan.highlighted
                    ? { boxShadow: dark ? `0 0 0 1px ${t.primary}40, 0 20px 50px -10px ${t.primary}30` : `0 0 0 2px ${t.primary}, 0 20px 50px -10px ${t.primaryShadow}` }
                    : undefined
                }
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                {plan.badge && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold text-white shadow-lg"
                    style={{ backgroundColor: t.primary, boxShadow: `0 4px 14px -3px ${t.primary}60` }}
                  >
                    {plan.badge}
                  </div>
                )}

                <div>
                  <p className={cn("text-sm font-semibold uppercase tracking-widest", dark ? "text-white/40" : "text-gray-400")}>
                    {plan.name}
                  </p>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className={cn("text-5xl font-bold tracking-tight", dark ? "text-white" : "text-gray-900")}>
                      {plan.price}
                    </span>
                    <span className={cn("text-sm", dark ? "text-white/40" : "text-gray-400")}>
                      {plan.period}
                    </span>
                  </div>
                  <p className={cn("mt-2 text-sm", dark ? "text-white/45" : "text-gray-500")}>
                    {plan.description}
                  </p>
                </div>

                <div className={cn("my-6 border-t", dark ? "border-white/8" : "border-gray-100")} />

                <ul className="flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${t.primary}20` }}
                      >
                        <Check className="h-2.5 w-2.5" style={{ color: t.primary }} />
                      </span>
                      <span className={cn("text-sm", dark ? "text-white/65" : "text-gray-600")}>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={onOpenAuth}
                  className={cn(
                    "mt-8 block w-full rounded-xl py-3.5 text-center text-sm font-semibold transition-all duration-300",
                    plan.highlighted
                      ? "text-white"
                      : dark
                      ? "border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                      : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                  )}
                  style={plan.highlighted ? { backgroundColor: t.primary } : undefined}
                  onMouseEnter={(e) => {
                    if (plan.highlighted) e.currentTarget.style.backgroundColor = t.primaryHover;
                  }}
                  onMouseLeave={(e) => {
                    if (plan.highlighted) e.currentTarget.style.backgroundColor = t.primary;
                  }}
                >
                  {plan.cta}
                </button>
              </motion.div>
            </BlurFade>
          ))}
        </div>

        <BlurFade inView delay={0.3}>
          <div className={cn(
            "mt-10 flex flex-wrap items-center justify-center gap-6 text-sm",
            dark ? "text-white/35" : "text-gray-400"
          )}>
            {[
              { icon: Shield, label: "Pago seguro con Stripe" },
              { icon: Zap,    label: "Activa en segundos" },
              { icon: Star,   label: "Cancela cuando quieras" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <Icon className="h-4 w-4" />
                {label}
              </div>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
