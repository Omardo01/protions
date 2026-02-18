"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { type ContrastTheme, contrastThemes } from "@/lib/theme";

const ThemeCtx = createContext<ContrastTheme>(contrastThemes[0]);
const SetThemeCtx = createContext<(i: number) => void>(() => {});

export function useTheme() {
  return useContext(ThemeCtx);
}

export function useSetTheme() {
  return useContext(SetThemeCtx);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeIdx, setThemeIdx] = useState(0);

  const handleSetTheme = useCallback((i: number) => {
    setThemeIdx(i);
  }, []);

  return (
    <ThemeCtx.Provider value={contrastThemes[themeIdx]}>
      <SetThemeCtx.Provider value={handleSetTheme}>
        {children}
      </SetThemeCtx.Provider>
    </ThemeCtx.Provider>
  );
}
