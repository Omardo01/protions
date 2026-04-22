"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { MarketingThemeProvider } from "@/components/theme/theme-provider";
import { useTheme } from "@/components/theme/theme-provider";
import { AuthModal } from "@/components/auth/auth-modal";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { FeaturesSection } from "@/components/landing/feature-card";
import { MoreFeatures } from "@/components/landing/more-features";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import { authClient } from "@/lib/auth";

const MARQUEE_ROW1 = [
  { icon: "📋", label: "Tablero Kanban",         sub: "drag & drop visual" },
  { icon: "📝", label: "Apuntes inteligentes",   sub: "exporta en PDF y PNG" },
  { icon: "⏱",  label: "Temporizador Pomodoro",  sub: "25, 45 o 90 min" },
  { icon: "📅", label: "Calendario de eventos",  sub: "planifica tu semana" },
  { icon: "📊", label: "Dashboard analytics",    sub: "progreso en tiempo real" },
  { icon: "🗂",  label: "Horario semanal",        sub: "gestiona tus materias" },
  { icon: "🎯", label: "Prioridades y fechas",   sub: "nunca pierdas un deadline" },
  { icon: "🌙", label: "Modo oscuro total",       sub: "cuida tu vista" },
];

const MARQUEE_ROW2 = [
  { icon: "✅", value: "8,700+",  label: "tareas completadas" },
  { icon: "📝", value: "3,200+",  label: "apuntes creados" },
  { icon: "⏱",  value: "12,000+", label: "sesiones de estudio" },
  { icon: "📅", value: "2,100+",  label: "eventos registrados" },
  { icon: "🗂",  value: "450+",   label: "proyectos activos" },
  { icon: "🏆", value: "97%",     label: "de satisfacción" },
  { icon: "🚀", value: "10×",     label: "más productividad" },
  { icon: "💡", value: "100%",    label: "gratis para empezar" },
];

const MASK = "linear-gradient(to right, transparent, black 22%, black 78%, transparent)";

type Row1Item = { icon: string; label: string; sub: string };
type Row2Item = { icon: string; value: string; label: string };
type MarqueeItem = Row1Item | Row2Item;

function isRow1(item: MarqueeItem): item is Row1Item {
  return "sub" in item;
}

function MarqueeRow({ items, dir, className }: {
  items: MarqueeItem[];
  dir: "left" | "right";
  className?: string;
}) {
  const { dark } = useDarkMode();
  const t = useTheme();
  const duration = dir === "left" ? "32s" : "40s";
  const anim = dir === "left" ? "marquee-left" : "marquee-right";

  return (
    <div
      className={cn("overflow-hidden", className)}
      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
    >
      <div
        className="flex gap-2.5 w-max"
        style={{ animation: `${anim} ${duration} linear infinite`, willChange: "transform" }}
      >
        {[...items, ...items].map((item, i) => (
          <div
            key={i}
            className={cn(
              "flex items-center gap-2 rounded-xl px-3.5 py-2 shrink-0 border",
              dark
                ? "border-white/[0.07] bg-white/[0.03]"
                : "border-black/[0.06] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
            )}
          >
            <span className="text-[13px] leading-none">{item.icon}</span>
            <div>
              {isRow1(item) ? (
                <>
                  <p className={cn("text-[10.5px] font-semibold leading-tight", dark ? "text-white/70" : "text-gray-700")}>
                    {item.label}
                  </p>
                  <p className={cn("text-[9px] leading-tight mt-[1px]", dark ? "text-white/30" : "text-gray-400")}>
                    {item.sub}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[11px] font-bold leading-tight" style={{ color: t.primary }}>
                    {item.value}
                  </p>
                  <p className={cn("text-[9px] leading-tight mt-[1px]", dark ? "text-white/30" : "text-gray-400")}>
                    {item.label}
                  </p>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HighlightsMarquee() {
  const { dark } = useDarkMode();

  return (
    <section
      className="relative py-8"
      style={{
        background: dark ? "#111318" : "#f3f5f8",
        borderTop: `1px solid ${dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}`,
        borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}`,
      }}
    >
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      <p
        className={cn("text-center text-[12px] mb-5 tracking-wide", dark ? "text-white/25" : "text-gray-400/80")}
        style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
      >
        Todo lo que necesitas para estudiar, trabajar y organizarte
      </p>

      <MarqueeRow items={MARQUEE_ROW1} dir="left" className="mb-2.5" />
      <MarqueeRow items={MARQUEE_ROW2} dir="right" />
    </section>
  );
}

function Page() {
  const { dark } = useDarkMode();
  const router = useRouter();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Verificar sesión activa
  const { data: session, isPending } = authClient.useSession();
  const isLoggedIn = !!session?.user;

  const openAuth = () => {
    if (isLoggedIn) {
      router.push("/app");
    } else {
      setAuthModalOpen(true);
    }
  };

  // shouldRedirect: true si el usuario abrió / desde fuera de la app
  // (nueva pestaña, bookmark, URL directa). false si vino desde dentro
  // (click al logo del sidebar) — en ese caso quiere ver la landing.
  const [shouldRedirect, setShouldRedirect] = useState<boolean | null>(null);

  useEffect(() => {
    // ?from=app → el usuario navegó aquí desde dentro de la app (click en el logo)
    // Sin ese parámetro → visita directa/externa → redirigir si hay sesión activa
    const params = new URLSearchParams(window.location.search);
    setShouldRedirect(params.get("from") !== "app");
  }, []);

  // Auto-redirect solo si vino de fuera y hay sesión
  useEffect(() => {
    if (!isPending && isLoggedIn && shouldRedirect === true) {
      router.replace("/app");
    }
  }, [isPending, isLoggedIn, shouldRedirect, router]);

  // Spinner mientras: cargando sesión, aún calculando origen, o redirigiendo
  const showSpinner =
    isPending ||
    shouldRedirect === null ||
    (isLoggedIn && shouldRedirect === true);

  if (showSpinner) {
    return (
      <div className={cn("min-h-screen flex items-center justify-center", dark ? "bg-[#0e0f13]" : "bg-[#fbfcfd]")}>
        <div className="h-6 w-6 rounded-full border-2 border-transparent animate-spin" style={{ borderTopColor: "#427EC7" }} />
      </div>
    );
  }

  return (
    <main className={cn("min-h-screen overflow-x-clip", dark ? "bg-[#0e0f13] text-white" : "bg-[#fbfcfd] text-gray-900")}>
      <Header onOpenAuth={openAuth} session={session ?? null} />
      <Hero onOpenAuth={openAuth} />
      <HighlightsMarquee />
      <FeaturesSection />
      <MoreFeatures />
      <CTASection onOpenAuth={openAuth} />
      <Footer />
      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </main>
  );
}

export default function ProtionsPage() {
  return (
    <MarketingThemeProvider>
      <Page />
    </MarketingThemeProvider>
  );
}
