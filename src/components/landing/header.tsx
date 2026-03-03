"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Moon, Sun, Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { NAV_ITEMS } from "./landing-data";

type SessionUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
} | null;

export function Header({
  onOpenAuth,
  session,
}: {
  onOpenAuth: () => void;
  session: { user: SessionUser } | null;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useTheme();
  const { dark, toggle } = useDarkMode();

  const user = session?.user ?? null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Inicial del nombre para el avatar
  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "?";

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
        {/* Dark mode toggle */}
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

        {/* Session-aware CTA — desktop */}
        {user ? (
          /* Logged in: mostrar avatar + nombre + botón "Ir al App" */
          <div className="hidden md:flex items-center gap-2.5">
            {/* Avatar */}
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full text-white text-[12px] font-bold shrink-0"
              style={{ backgroundColor: t.primary }}
            >
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.image} alt={user.name} className="h-full w-full rounded-full object-cover" />
              ) : (
                initials
              )}
            </div>

            {/* Nombre */}
            <span
              className={cn("text-[14px] font-medium max-w-[120px] truncate", dark ? "text-white/80" : "text-[#060b13]")}
            >
              {user.name.split(" ")[0]}
            </span>

            {/* Botón ir al app */}
            <Link
              href="/app"
              className="flex h-[42px] items-center gap-1.5 rounded-[6.5px] px-4 text-white text-[14px] font-medium transition-all"
              style={{
                backgroundColor: t.primary,
                boxShadow: `0 0 0 0.8px ${t.primaryShadow}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = t.primaryHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = t.primary)}
            >
              Ir al App
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          /* Not logged in: mostrar botón "Entrar" */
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
        )}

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

          {user ? (
            /* Mobile logged in */
            <div className="mt-2 flex flex-col gap-2">
              {/* Info del usuario */}
              <div className={cn("flex items-center gap-3 px-4 py-3 rounded-xl", dark ? "bg-white/5" : "bg-[#f8f9fb]")}>
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white text-[13px] font-bold shrink-0"
                  style={{ backgroundColor: t.primary }}
                >
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.image} alt={user.name} className="h-full w-full rounded-full object-cover" />
                  ) : (
                    initials
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className={cn("text-[14px] font-semibold truncate", dark ? "text-white" : "text-[#060b13]")}>
                    {user.name}
                  </span>
                  <span className={cn("text-[12px] truncate", dark ? "text-white/40" : "text-gray-500")}>
                    {user.email}
                  </span>
                </div>
              </div>
              <Link
                href="/app"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 h-[44px] rounded-xl text-white text-[15px] font-medium transition-all"
                style={{ backgroundColor: t.primary }}
              >
                Ir al App
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            /* Mobile not logged in */
            <button
              onClick={() => { onOpenAuth(); setMenuOpen(false); }}
              className="mt-2 h-[44px] rounded-xl text-white text-[15px] font-medium transition-all"
              style={{ backgroundColor: t.primary }}
            >
              Entrar
            </button>
          )}
        </div>
      )}
    </header>
  );
}
