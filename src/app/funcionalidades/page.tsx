"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, Sparkles } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme, MarketingThemeProvider } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { AuthModal } from "@/components/auth/auth-modal";
import { MarketingHeader } from "@/components/shared/marketing-header";
import { categories, features } from "@/components/funcionalidades/features-data";
import { FeatureRow } from "@/components/funcionalidades/feature-row";

/* ─── Page ─── */

export default function FuncionalidadesPage() {
  const { dark } = useDarkMode();
  const t = useTheme();
  const [activeCategory, setActiveCategory] = useState("todas");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const openAuth = () => setAuthModalOpen(true);

  const filtered = activeCategory === "todas"
    ? features.filter((f) => !f.coming)
    : activeCategory === "proximamente"
    ? features.filter((f) => f.coming)
    : features.filter((f) => f.category === activeCategory && !f.coming);

  const futureFeatures = features.filter((f) => f.coming);

  return (
    <MarketingThemeProvider>
    <main className={cn("min-h-screen", dark ? "bg-[#0e0f13] text-white" : "bg-white text-gray-900")}>
      <MarketingHeader onOpenAuth={openAuth} pageTitle="Funcionalidades" ctaLabel="Probar gratis" />

      {/* Hero */}
      <section className={cn("relative px-6 py-16 md:py-24", dark ? "bg-[#0e0f13]" : "bg-white")}>
        {dark && (
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{ background: `radial-gradient(ellipse 70% 40% at 50% 0%, ${t.primary}50, transparent)` }}
          />
        )}
        <div className="relative mx-auto max-w-3xl text-center">
          <BlurFade inView delay={0}>
            <div className={cn(
              "mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
              dark ? "border-white/10 bg-white/5 text-white/50" : "border-gray-200 bg-gray-50 text-gray-500"
            )}>
              <Zap className="h-3 w-3" />
              Funcionalidades
            </div>
            <h1 className={cn("text-4xl font-bold tracking-tight md:text-6xl", dark ? "text-white" : "text-gray-900")}>
              Todo lo que Protions
              <br />
              <span className={dark ? "text-white/30" : "text-gray-400"}>puede hacer por ti</span>
            </h1>
            <p className={cn("mx-auto mt-6 max-w-xl text-base leading-relaxed md:text-lg", dark ? "text-white/50" : "text-gray-500")}>
              Diseñado para estudiantes, profesionales y cualquiera que quiera
              dejar de perder tiempo buscando dónde están sus cosas.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* Filter tabs */}
      <section className={cn(
        "sticky top-[65px] z-40 border-b px-6 py-3 backdrop-blur-md",
        dark ? "border-white/8 bg-[#0e0f13]/90" : "border-gray-100 bg-white/90"
      )}>
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                activeCategory === cat.id
                  ? "text-white"
                  : dark
                  ? "text-white/45 hover:bg-white/8 hover:text-white/80"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
              )}
              style={activeCategory === cat.id ? { backgroundColor: t.primary } : undefined}
            >
              {cat.label}
            </button>
          ))}
          <span className={cn("ml-auto shrink-0 text-xs", dark ? "text-white/25" : "text-gray-400")}>
            {activeCategory === "todas" ? `${filtered.length + futureFeatures.length}` : filtered.length} funciones
          </span>
        </div>
      </section>

      {/* Feature rows */}
      <section className={cn("px-6 py-12 md:py-16", dark ? "bg-[#0e0f13]" : "bg-[#fafafa]")}>
        <div className="mx-auto max-w-6xl space-y-6">
          {filtered.map((feature, i) => (
            <FeatureRow key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </section>

      {/* Funciones futuras — solo cuando se muestran todas */}
      {activeCategory === "todas" && futureFeatures.length > 0 && (
        <section className={cn("px-6 py-12 md:py-16", dark ? "bg-[#0a0b0f]" : "bg-white")}>
          <div className="mx-auto max-w-6xl">
            <BlurFade inView delay={0}>
              <div className="mb-10 text-center">
                <div className={cn(
                  "mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
                  dark ? "border-amber-500/20 bg-amber-500/10 text-amber-400" : "border-amber-200 bg-amber-50 text-amber-600"
                )}>
                  <Sparkles className="h-3 w-3" />
                  Próximamente
                </div>
                <h2 className={cn("text-3xl font-bold tracking-tight md:text-4xl", dark ? "text-white" : "text-gray-900")}>
                  Funciones futuras
                </h2>
                <p className={cn("mx-auto mt-3 max-w-xl text-base", dark ? "text-white/50" : "text-gray-500")}>
                  Esto es lo nuevo que se viene a Protions. Estamos trabajando para que tu experiencia sea cada vez más potente.
                </p>
              </div>
            </BlurFade>
            <div className="space-y-6">
              {futureFeatures.map((feature, i) => (
                <FeatureRow key={feature.title} feature={feature} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className={cn("px-6 py-16 md:py-20", dark ? "bg-[#0a0b0f]" : "bg-white")}>
        <BlurFade inView>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={cn("text-3xl font-bold tracking-tight md:text-4xl", dark ? "text-white" : "text-gray-900")}>
              ¿Listo para probarlo?
            </h2>
            <p className={cn("mt-4 text-base", dark ? "text-white/50" : "text-gray-500")}>
              Todas estas funciones disponibles desde el primer día. Sin configuración compleja.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={openAuth}
                className="rounded-xl px-8 py-4 text-base font-semibold text-white transition-all"
                style={{ backgroundColor: t.primary, boxShadow: `0 10px 30px -5px ${t.primary}50` }}
              >
                Empezar gratis
              </button>
              <Link
                href="/documentacion"
                className={cn(
                  "rounded-xl border px-8 py-4 text-base font-semibold transition-all",
                  dark
                    ? "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                )}
              >
                Ver documentación →
              </Link>
            </div>
          </div>
        </BlurFade>
      </section>

      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </main>
    </MarketingThemeProvider>
  );
}
