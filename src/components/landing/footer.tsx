"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { NAV_ITEMS } from "./landing-data";

const footerCols = [
  {
    title: "Páginas",
    links: [
      { label: "Funcionalidades", href: "/funcionalidades" },
      { label: "Documentación",   href: "/documentacion"  },
      { label: "Entrar",          href: "#"               },
      { label: "Privacidad",      href: "/privacidad"     },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Inicio rápido", href: "/documentacion" },
      { label: "Tableros Kanban", href: "/funcionalidades" },
      { label: "Apuntes y exportación", href: "/funcionalidades" },
      { label: "Modo Pomodoro", href: "/funcionalidades" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Acerca de",  href: "#" },
      { label: "Blog",       href: "#" },
      { label: "Contacto",   href: "#" },
      { label: "Tecnolutions", href: "#" },
    ],
  },
];

export function Footer() {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <footer
      className={cn("px-5 md:px-[120px] pt-12 md:pt-16 pb-8 md:pb-10", dark ? "bg-[#0e0f13]" : "bg-[#fbfcfd]")}
      style={{ fontFamily: "'Inter Display','Inter',sans-serif" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-0 mb-10 md:mb-14"
      >
        {/* Logo + tagline */}
        <div className="flex flex-col gap-5 md:gap-6" style={{ maxWidth: 320 }}>
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg"
              style={{ backgroundColor: t.logoBg }}
            >
              <LayoutDashboard className="h-5 w-5 text-white" />
            </div>
            <span
              className={cn("text-[20px] md:text-[22px] font-bold tracking-tight", dark ? "text-white" : "text-[#060b13]")}
            >
              Protions
            </span>
          </div>
          <p
            className={cn("text-[15px] md:text-[17px] leading-normal", dark ? "text-white/50" : "text-[#555]")}
            style={{ maxWidth: 280 }}
          >
            Eleva tu flujo de trabajo con la diferencia Protions.
          </p>
          <p className={cn("text-[13px]", dark ? "text-white/30" : "text-[#888]")}>
            {"Powered by "}
            <a href="/" className="transition-opacity hover:opacity-70" style={{ color: t.primary }}>
              Tecnolutions
            </a>
          </p>
        </div>

        {/* Nav columns */}
        <div className="grid grid-cols-2 md:flex gap-8 md:gap-[100px]">
          {footerCols.map(({ title, links }) => (
            <div key={title} className="flex flex-col gap-4 md:gap-6">
              <p className={cn("text-[15px] md:text-[17px] font-semibold", dark ? "text-white" : "text-[#060b13]")}>
                {title}
              </p>
              <div className="flex flex-col gap-3 md:gap-4">
                {links.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    className={cn("text-[14px] md:text-[15px] transition-opacity hover:opacity-60", dark ? "text-white/55" : "text-[#555]")}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Divider */}
      <div className={cn("w-full h-px", dark ? "bg-white/8" : "bg-[#e5ebf1]")} />

      {/* Copyright row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 mt-6">
        <p className={cn("text-[13px] md:text-[14px]", dark ? "text-white/30" : "text-[#888]")}>
          Protions © 2024–2028
        </p>
        <div className="flex gap-4 md:gap-6">
          {["Términos y condiciones", "Política de privacidad"].map((label) => (
            <a
              key={label}
              href="#"
              className={cn("text-[13px] md:text-[14px] transition-opacity hover:opacity-70", dark ? "text-white/30" : "text-[#888]")}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
