"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { NAV_ITEMS } from "./landing-data";

export function Header({ onOpenAuth }: { onOpenAuth: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const t = useTheme();
  const { dark, toggle } = useDarkMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 backdrop-blur-md transition-all duration-300",
        dark ? "bg-[#0e0f13]/90" : "bg-white/85",
        scrolled
          ? dark
            ? "border-b border-white/8 shadow-[0_1px_20px_rgba(0,0,0,0.4)]"
            : "border-b border-gray-100 shadow-sm"
          : ""
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ backgroundColor: t.logoBg }}
          >
            <LayoutDashboard className="h-4 w-4 text-white" />
          </div>
          <span className={cn("text-xl font-bold tracking-tight", dark ? "text-white" : "text-gray-900")}>
            Protions
          </span>
        </div>

        {/* Center nav */}
        <nav className={cn(
          "hidden items-center gap-1 rounded-full border px-2 py-1.5 md:flex",
          dark ? "border-white/10 bg-white/5" : "border-gray-200 bg-white"
        )}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                dark
                  ? "text-white/60 hover:bg-white/8 hover:text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
              dark
                ? "bg-white/8 text-white/60 hover:bg-white/15 hover:text-white"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700"
            )}
            title={dark ? "Modo claro" : "Modo oscuro"}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={onOpenAuth}
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-white transition-all duration-300"
            style={{ backgroundColor: t.primary }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = t.primaryHover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = t.primary)}
          >
            Entrar
          </button>
        </div>
      </div>
    </header>
  );
}
