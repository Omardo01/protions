"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { type ContrastTheme, contrastThemes } from "@/lib/theme";

const STORAGE_KEY = "protions-theme";

const ThemeCtx = createContext<ContrastTheme>(contrastThemes[0]);
const SetThemeCtx = createContext<(i: number) => void>(() => {});

export function useTheme() {
  return useContext(ThemeCtx);
}

export function useSetTheme() {
  return useContext(SetThemeCtx);
}

/** Fuerza el tema Ocean en páginas de marketing (landing, funcionalidades, docs, privacidad) */
export function MarketingThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeCtx.Provider value={contrastThemes[0]}>
      {children}
    </ThemeCtx.Provider>
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeIdx, setThemeIdx] = useState(0);

  /* Hidratar desde localStorage al montar */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        const idx = parseInt(stored, 10);
        if (!isNaN(idx) && idx >= 0 && idx < contrastThemes.length) {
          setThemeIdx(idx);
        }
      }
    } catch {
      /* localStorage no disponible */
    }
  }, []);

  const handleSetTheme = useCallback((i: number) => {
    if (i >= 0 && i < contrastThemes.length) {
      setThemeIdx(i);
      try {
        localStorage.setItem(STORAGE_KEY, i.toString());
      } catch {
        /* localStorage no disponible */
      }
    }
  }, []);

  return (
    <ThemeCtx.Provider value={contrastThemes[themeIdx]}>
      <SetThemeCtx.Provider value={handleSetTheme}>
        {children}
      </SetThemeCtx.Provider>
    </ThemeCtx.Provider>
  );
}
