"use client";

import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";

export function CTASection({ onOpenAuth }: { onOpenAuth: () => void }) {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section className={cn("px-6 py-16 md:py-24", dark ? "bg-[#0a0b0f]" : "bg-[#fafafa]")}>
      <BlurFade inView>
        <div
          className={cn(
            "mx-auto max-w-3xl rounded-3xl border px-8 py-14 text-center",
            dark
              ? "border-white/8 bg-[#161820]"
              : "border-gray-100 bg-white"
          )}
        >
          <h2 className={cn("text-3xl font-bold tracking-tight md:text-5xl", dark ? "text-white" : "text-gray-900")}>
            Empieza a organizarte hoy
          </h2>
          <p className={cn("mt-5 text-lg", dark ? "text-white/50" : "text-gray-500")}>
            Únete a quienes ya transformaron su productividad con Protions.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={onOpenAuth}
              className="w-full rounded-xl px-8 py-4 text-center text-base font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl sm:w-auto"
              style={{
                backgroundColor: t.primary,
                boxShadow: dark
                  ? `0 10px 30px -5px ${t.primary}55`
                  : `0 10px 25px -5px ${t.primaryShadow}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = t.primaryHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = t.primary)}
            >
              Empezar gratis
            </button>
            <button
              onClick={onOpenAuth}
              className={cn(
                "w-full rounded-xl border px-8 py-4 text-center text-base font-semibold transition-all sm:w-auto",
                dark
                  ? "border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              )}
            >
              Ver demo
            </button>
          </div>
          <p className={cn("mt-5 text-sm", dark ? "text-white/30" : "text-gray-400")}>
            Sin tarjeta de crédito · Gratis para empezar · Cancela cuando quieras
          </p>
        </div>
      </BlurFade>
    </section>
  );
}
