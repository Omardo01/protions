"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { NAV_ITEMS } from "./landing-data";

export function Footer() {
  const t = useTheme();
  const { dark } = useDarkMode();

  return (
    <footer className={cn("border-t px-6 py-8", dark ? "border-white/8 bg-[#0e0f13]" : "border-gray-100 bg-white")}>
      <div className={cn(
        "mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm md:flex-row",
        dark ? "text-white/30" : "text-gray-400"
      )}>
        <div className="flex items-center gap-2">
          <div
            className="flex h-6 w-6 items-center justify-center rounded-md"
            style={{ backgroundColor: t.logoBg }}
          >
            <LayoutDashboard className="h-3 w-3 text-white" />
          </div>
          <span className={cn("font-medium", dark ? "text-white/55" : "text-gray-500")}>Protions</span>
          <span className={cn(dark ? "text-white/15" : "text-gray-300")}>|</span>
          <span>
            Powered by{" "}
            <a
              href="/"
              className="transition-colors duration-300 hover:opacity-80"
              style={{ color: t.primary }}
            >
              Tecnolutions
            </a>
          </span>
        </div>
        <div className="flex gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn("transition-colors", dark ? "hover:text-white/60" : "hover:text-gray-600")}
            >
              {item.label}
            </a>
          ))}
          <Link href="/privacidad" className={cn("transition-colors", dark ? "hover:text-white/60" : "hover:text-gray-600")}>
            Privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
