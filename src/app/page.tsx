"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { MarketingThemeProvider } from "@/components/theme/theme-provider";
import { AuthModal } from "@/components/auth/auth-modal";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { FeaturesSection } from "@/components/landing/feature-card";
import { MoreFeatures } from "@/components/landing/more-features";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";

export default function ProtionsPage() {
  const { dark } = useDarkMode();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const openAuth = () => setAuthModalOpen(true);

  return (
    <MarketingThemeProvider>
      <main className={cn("min-h-screen overflow-x-clip", dark ? "bg-[#0e0f13] text-white" : "bg-white text-gray-900")}>
        <Header onOpenAuth={openAuth} />
        <Hero onOpenAuth={openAuth} />
        <FeaturesSection />
        <MoreFeatures />
        <CTASection onOpenAuth={openAuth} />
        <Footer />
        <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      </main>
    </MarketingThemeProvider>
  );
}
