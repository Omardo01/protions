"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, Moon, Sun, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { NAV_ITEMS } from "./landing-data";

export function Header({ onOpenAuth }: { onOpenAuth: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300",
        scrolled
          ? dark
            ? "bg-[#0e0f13]/95 border-b border-white/8 backdrop-blur-md"
            : "bg-white/95 border-b border-[#e5ebf1] backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
      style={{
        padding: scrolled ? "16px 20px" : "20px 20px 0",
        fontFamily: "'Inter Display','Inter',sans-serif",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{ backgroundColor: t.logoBg }}
        >
          <LayoutDashboard className="h-5 w-5 text-white" />
        </div>
        <span
          className={cn("text-[20px] font-bold tracking-tight", dark ? "text-white" : "text-[#060b13]")}
        >
          Protions
        </span>
      </div>

      {/* Nav links — desktop only */}
      <nav className="hidden md:flex items-center gap-12">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={cn(
              "text-[16px] font-medium transition-opacity hover:opacity-60",
              dark ? "text-white/80" : "text-[#060b13]"
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-2 md:gap-3">
        <button
          onClick={toggle}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
            dark
              ? "bg-white/8 text-white/60 hover:bg-white/15 hover:text-white"
              : "bg-[#f0f2f5] text-[#555] hover:bg-[#e5ebf1] hover:text-[#060b13]"
          )}
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          onClick={onOpenAuth}
          className="hidden md:flex h-[42px] px-5 rounded-[6.5px] text-white text-[14.5px] font-medium transition-all items-center"
          style={{
            backgroundColor: t.primary,
            boxShadow: `0 0 0 0.8px ${t.primaryShadow}`,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = t.primaryHover)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = t.primary)}
        >
          Entrar
        </button>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={cn(
            "flex md:hidden h-9 w-9 items-center justify-center rounded-xl transition-all",
            dark
              ? "bg-white/8 text-white/60"
              : "bg-[#f0f2f5] text-[#555]"
          )}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className={cn(
            "absolute top-full left-0 right-0 flex flex-col gap-1 p-4 md:hidden border-b",
            dark
              ? "bg-[#0e0f13]/98 border-white/8 backdrop-blur-xl"
              : "bg-white/98 border-[#e5ebf1] backdrop-blur-xl"
          )}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "text-[15px] font-medium py-3 px-4 rounded-xl transition-all",
                dark ? "text-white/80 hover:bg-white/5" : "text-[#060b13] hover:bg-[#f5f5f5]"
              )}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => { onOpenAuth(); setMenuOpen(false); }}
            className="mt-2 h-[44px] rounded-xl text-white text-[15px] font-medium transition-all"
            style={{ backgroundColor: t.primary }}
          >
            Entrar
          </button>
        </div>
      )}
    </header>
  );
}
