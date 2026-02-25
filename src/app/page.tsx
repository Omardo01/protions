"use client";

import { useState } from "react";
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
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const openAuth = () => setAuthModalOpen(true);

  return (
    <main className={cn("min-h-screen overflow-x-clip", dark ? "bg-[#0e0f13] text-white" : "bg-[#fbfcfd] text-gray-900")}>
      <Header onOpenAuth={openAuth} />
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
