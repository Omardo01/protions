"use client";

import { LayoutDashboard } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";

export function Hero({ onOpenAuth }: { onOpenAuth: () => void }) {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section className="relative px-6 pb-4 pt-4 md:pt-8 md:pb-6">
      {dark && (
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse 80% 50% at 50% -10%, ${t.primary}40, transparent)`,
          }}
        />
      )}
      <div className="relative mx-auto max-w-4xl text-center">
        <BlurFade inView delay={0}>
          <h1 className={cn("text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl", dark ? "text-white" : "text-gray-900")}>
            Organiza tus{" "}
            <span className="relative inline-flex items-baseline">
              <span
                className="mr-2 inline-flex h-12 w-12 items-center justify-center rounded-xl shadow-lg md:h-16 md:w-16 md:rounded-2xl"
                style={{
                  backgroundColor: t.heroIconBg,
                  boxShadow: dark ? `0 8px 24px -4px ${t.primary}50` : undefined,
                }}
              >
                <LayoutDashboard className="h-6 w-6 text-white md:h-8 md:w-8" />
              </span>
            </span>
            proyectos
            <br />
            <span className={dark ? "text-white/30" : "text-gray-400"}>y sé más eficiente</span>
          </h1>
        </BlurFade>

        <BlurFade inView delay={0.1}>
          <p className={cn("mx-auto mt-8 max-w-xl text-base leading-relaxed md:text-lg", dark ? "text-white/55" : "text-gray-500")}>
            Manejamos la complejidad operativa para que puedas enfocarte en lo
            que importa: hacer crecer tus proyectos
          </p>
        </BlurFade>

        <BlurFade inView delay={0.2}>
          <div className="mt-10">
            <button
              onClick={onOpenAuth}
              className="inline-block rounded-xl px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl"
              style={{
                backgroundColor: t.primary,
                boxShadow: dark
                  ? `0 10px 30px -5px ${t.primary}60`
                  : `0 10px 25px -5px ${t.primaryShadow}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = t.primaryHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = t.primary)}
            >
              Empezar Ahora
            </button>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
