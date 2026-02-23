"use client";

import Link from "next/link";
import { LayoutDashboard, Moon, Sun, ArrowLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";

export function MarketingHeader({
  onOpenAuth,
  pageTitle,
  ctaLabel = "Abrir app",
}: {
  onOpenAuth: () => void;
  pageTitle: string;
  ctaLabel?: string;
}) {
  const t = useTheme();
  const { dark, toggle } = useDarkMode();

  return (
    <header className={cn(
      "sticky top-0 z-50 backdrop-blur-md border-b",
      dark ? "bg-[#0e0f13]/90 border-white/8" : "bg-white/85 border-gray-100"
    )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-all",
              dark ? "text-white/50 hover:bg-white/8 hover:text-white" : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            )}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver
          </Link>
          <div className={cn("h-4 w-px", dark ? "bg-white/10" : "bg-gray-200")} />
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ backgroundColor: t.logoBg }}>
              <LayoutDashboard className="h-3.5 w-3.5 text-white" />
            </div>
            <span className={cn("text-base font-bold", dark ? "text-white" : "text-gray-900")}>Protions</span>
            <ChevronRight className={cn("h-3.5 w-3.5", dark ? "text-white/20" : "text-gray-300")} />
            <span className={cn("text-base font-semibold", dark ? "text-white/60" : "text-gray-500")}>{pageTitle}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
              dark ? "bg-white/8 text-white/60 hover:bg-white/15 hover:text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700"
            )}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={onOpenAuth}
            className="rounded-xl px-5 py-2 text-sm font-semibold text-white"
            style={{ backgroundColor: t.primary }}
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </header>
  );
}
