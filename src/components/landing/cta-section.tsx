"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export function CTASection({ onOpenAuth }: { onOpenAuth: () => void }) {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <section
      className={cn("relative overflow-hidden", dark ? "bg-[#0e0f13]" : "bg-[#fbfcfd]")}
      style={{ minHeight: 400 }}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: dark
            ? `radial-gradient(ellipse 900px 600px at 50% 50%, ${t.primary}20 0%, transparent 70%)`
            : `radial-gradient(ellipse 900px 600px at 50% 50%, ${t.primary}15 0%, transparent 70%)`,
        }}
      />

      {/* Content */}
      <div className="relative flex items-center justify-center px-5 md:px-[120px] py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col items-center gap-8 md:gap-[42px] w-full max-w-[748px]"
        >
        <div className="text-center flex flex-col gap-4 md:gap-[18px]">
          <h2
            className={cn("text-[28px] md:text-[43px] leading-[36px] md:leading-[54px]", dark ? "text-white" : "text-[#060b13]")}
            style={{
              fontFamily: "'Inter Display','Inter',sans-serif",
              maxWidth: 620,
              margin: "0 auto",
            }}
          >
            {"Acceso completo "}
            <span className="font-semibold" style={{ color: t.primary }}>7 días</span>
            {" — sin costo"}
          </h2>
          <p
            className={cn("text-[15px] md:text-[17px] leading-[23px] md:leading-[25px]", dark ? "text-white/50" : "text-[#555]")}
            style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
          >
            Descubre el potencial de Protions y transforma tu productividad.
          </p>
        </div>

        <div className="flex flex-col items-center gap-5 w-full max-w-[440px]">
          {/* CTA buttons */}
          <div className="flex flex-col md:flex-row gap-3 w-full">
            <button
              onClick={onOpenAuth}
              className="flex-1 h-[50px] md:h-[54px] rounded-full text-white text-[15px] md:text-[16px] font-medium transition-all"
              style={{
                background: t.primary,
                boxShadow: `0 8px 24px -4px ${t.primaryShadow}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = t.primaryHover)}
              onMouseLeave={(e) => (e.currentTarget.style.background = t.primary)}
            >
              Empezar gratis
            </button>
            <button
              onClick={onOpenAuth}
              className={cn(
                "flex-1 h-[50px] md:h-[54px] rounded-full text-[15px] md:text-[16px] font-medium transition-all border",
                dark
                  ? "bg-white/5 border-white/12 text-white/80 hover:bg-white/10"
                  : "bg-white border-[#e5ebf1] text-[#363d4f] hover:bg-[#f7f8fa]"
              )}
            >
              Ver demo
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10">
            {[
              "Prueba 7 días gratis",
              "Sin tarjeta de crédito",
            ].map((label) => (
              <div key={label} className="flex items-center gap-2.5">
                <div
                  className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: t.primary, border: `1px solid ${t.primary}60` }}
                >
                  <CheckCircle className="w-3.5 h-3.5 text-white" />
                </div>
                <span
                  className={cn("text-[13px] md:text-[14px] tracking-[-0.18px]", dark ? "text-white/65" : "text-[#363d4f]")}
                  style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  );
}
