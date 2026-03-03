"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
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

function LogoBar() {
  const { dark } = useDarkMode();
  const t = useTheme();
  const logos = ["Lumina", "Vortex", "Velocity", "Synergy", "Enigma", "Spectrum"];

  return (
    <section className={cn("py-8 md:py-12 px-5 md:px-[120px] overflow-hidden", dark ? "bg-[#0e0f13]" : "bg-[#fbfcfd]")}>
      <p
        className={cn("text-center text-[13px] md:text-[14px] mb-6 md:mb-8", dark ? "text-white/40" : "text-[#555]")}
        style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
      >
        Utilizado por equipos en crecimiento de todo el mundo
      </p>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between gap-4 md:gap-0 overflow-x-auto md:overflow-visible pb-2 md:pb-0"
      >
        {logos.map((name, i) => (
          <div
            key={i}
            className={cn(
              "flex items-center gap-1.5 md:gap-2 transition-opacity shrink-0",
              dark ? "opacity-30 hover:opacity-55" : "opacity-45 hover:opacity-75"
            )}
          >
            <div
              className="w-6 h-6 md:w-7 md:h-7 rounded-lg flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${t.primary}, ${t.primaryHover})` }}
            >
              <div className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-sm opacity-80" />
            </div>
            <span
              className={cn("font-semibold text-[13px] md:text-[15px]", dark ? "text-white" : "text-[#060b13]")}
              style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
            >
              {name}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

function Page() {
  const { dark } = useDarkMode();
  const router = useRouter();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const openAuth = () => setAuthModalOpen(true);

  // Verificar sesión activa
  const { data: session, isPending } = authClient.useSession();
  const isLoggedIn = !!session?.user;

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
      <LogoBar />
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
