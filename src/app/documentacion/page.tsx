"use client";

import { useState } from "react";
import {
  Search,
  ChevronRight,
  ArrowLeft,
  FileText,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { useTheme, MarketingThemeProvider } from "@/components/theme/theme-provider";
import { useDarkMode } from "@/components/theme/dark-mode-provider";
import { AuthModal } from "@/components/auth/auth-modal";
import { MarketingHeader } from "@/components/shared/marketing-header";
import { sidebarSections, docBlocks } from "@/components/docs/doc-data";
import { DocRenderer } from "@/components/docs/doc-renderer";

/* ─── Page ─── */

export default function DocumentacionPage() {
  const { dark } = useDarkMode();
  const t = useTheme();
  const [activeId, setActiveId] = useState("intro");
  const [search, setSearch] = useState("");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const openAuth = () => setAuthModalOpen(true);

  const allItems = sidebarSections.flatMap((s) => s.items);

  const filteredSections = search
    ? sidebarSections
        .map((s) => ({
          ...s,
          items: s.items.filter((item) =>
            item.label.toLowerCase().includes(search.toLowerCase())
          ),
        }))
        .filter((s) => s.items.length > 0)
    : sidebarSections;

  const activeBlocks = docBlocks[activeId] ?? [];
  const activeLabel  = allItems.find((i) => i.id === activeId)?.label ?? "Documentación";

  const currentIdx = allItems.findIndex((i) => i.id === activeId);
  const prevItem   = allItems[currentIdx - 1];
  const nextItem   = allItems[currentIdx + 1];

  const headings = activeBlocks.filter((b): b is { type: "heading"; content: string } => b.type === "heading");

  return (
    <MarketingThemeProvider>
    <main className={cn("min-h-screen", dark ? "bg-[#0e0f13] text-white" : "bg-white text-gray-900")}>
      <MarketingHeader onOpenAuth={openAuth} pageTitle="Documentación" />

      <div className="mx-auto flex max-w-7xl">

        {/* ── Sidebar izquierdo ── */}
        <aside className={cn(
          "sticky top-[65px] hidden h-[calc(100vh-65px)] w-60 shrink-0 overflow-y-auto border-r p-5 lg:block",
          dark ? "border-white/8 bg-[#0e0f13]" : "border-gray-100 bg-white"
        )}>
          {/* Búsqueda */}
          <div className={cn(
            "mb-5 flex items-center gap-2 rounded-xl border px-3 py-2",
            dark ? "border-white/8 bg-white/5" : "border-gray-200 bg-gray-50"
          )}>
            <Search className={cn("h-3.5 w-3.5 shrink-0", dark ? "text-white/30" : "text-gray-400")} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar guía..."
              className={cn(
                "w-full bg-transparent text-sm outline-none",
                dark ? "placeholder:text-white/25 text-white" : "placeholder:text-gray-400 text-gray-800"
              )}
            />
          </div>

          {/* Nav */}
          <nav className="space-y-5">
            {filteredSections.map((section) => {
              const SIcon = section.icon;
              return (
                <div key={section.title}>
                  <div className={cn(
                    "mb-1.5 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-widest",
                    dark ? "text-white/25" : "text-gray-400"
                  )}>
                    <SIcon className="h-3 w-3" />
                    {section.title}
                  </div>
                  <ul className="space-y-0.5">
                    {section.items.map((item) => (
                      <li key={item.id}>
                        <button
                          onClick={() => { setActiveId(item.id); setSearch(""); }}
                          className={cn(
                            "w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition-all",
                            activeId === item.id
                              ? "text-white"
                              : dark
                              ? "text-white/45 hover:bg-white/5 hover:text-white/75"
                              : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                          )}
                          style={activeId === item.id ? { backgroundColor: t.primary } : undefined}
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* ── Contenido ── */}
        <div className="min-w-0 flex-1 px-6 py-10 md:px-12">
          <BlurFade inView key={activeId} delay={0}>

            {/* Título */}
            <div className="mb-8">
              <h1 className={cn("text-3xl font-bold tracking-tight md:text-4xl", dark ? "text-white" : "text-gray-900")}>
                {activeLabel}
              </h1>
              <div className={cn("mt-4 h-px", dark ? "bg-white/8" : "bg-gray-100")} />
            </div>

            {/* Contenido del artículo */}
            <DocRenderer blocks={activeBlocks} />

            {/* Anterior / Siguiente */}
            <div className={cn("mt-14 flex items-center justify-between border-t pt-8", dark ? "border-white/8" : "border-gray-100")}>
              {prevItem ? (
                <button
                  onClick={() => setActiveId(prevItem.id)}
                  className={cn(
                    "group flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-all",
                    dark
                      ? "border-white/8 bg-white/3 text-white/55 hover:bg-white/8 hover:text-white"
                      : "border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                  )}
                >
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                  <div className="text-left">
                    <p className={cn("text-[10px] uppercase tracking-widest", dark ? "text-white/25" : "text-gray-400")}>Anterior</p>
                    <p>{prevItem.label}</p>
                  </div>
                </button>
              ) : <div />}

              {nextItem && (
                <button
                  onClick={() => setActiveId(nextItem.id)}
                  className={cn(
                    "group flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-all",
                    dark
                      ? "border-white/8 bg-white/3 text-white/55 hover:bg-white/8 hover:text-white"
                      : "border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                  )}
                >
                  <div className="text-right">
                    <p className={cn("text-[10px] uppercase tracking-widest", dark ? "text-white/25" : "text-gray-400")}>Siguiente</p>
                    <p>{nextItem.label}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              )}
            </div>
          </BlurFade>
        </div>

        {/* ── TOC derecho ── */}
        <aside className={cn(
          "sticky top-[65px] hidden h-[calc(100vh-65px)] w-52 shrink-0 overflow-y-auto p-6 xl:block",
          dark ? "bg-[#0e0f13]" : "bg-white"
        )}>
          <p className={cn("mb-3 text-[11px] font-bold uppercase tracking-widest", dark ? "text-white/25" : "text-gray-400")}>
            En esta guía
          </p>
          <ul className="space-y-1.5">
            {headings.length > 0 ? headings.map((b) => (
              <li key={b.content}>
                <span className={cn("text-xs leading-relaxed", dark ? "text-white/40" : "text-gray-500")}>
                  — {b.content}
                </span>
              </li>
            )) : (
              <li>
                <span className={cn("text-xs", dark ? "text-white/25" : "text-gray-400")}>Guía directa</span>
              </li>
            )}
          </ul>

          {/* Widget ayuda */}
          <div className={cn("mt-8 rounded-xl border p-4", dark ? "border-white/8 bg-[#161820]" : "border-gray-100 bg-gray-50")}>
            <div className="mb-2 flex items-center gap-2">
              <FileText className={cn("h-3.5 w-3.5", dark ? "text-white/35" : "text-gray-400")} />
              <span className={cn("text-xs font-semibold", dark ? "text-white/55" : "text-gray-600")}>
                ¿Tienes dudas?
              </span>
            </div>
            <p className={cn("mb-3 text-[11px] leading-relaxed", dark ? "text-white/30" : "text-gray-400")}>
              Si algo no queda claro, escríbenos y lo mejoramos.
            </p>
            <a
              href="mailto:hola@protions.app"
              className="text-[11px] font-semibold transition-opacity hover:opacity-70"
              style={{ color: t.primary }}
            >
              Contactar →
            </a>
          </div>
        </aside>

      </div>

      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </main>
    </MarketingThemeProvider>
  );
}
