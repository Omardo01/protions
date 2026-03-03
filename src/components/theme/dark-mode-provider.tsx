"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface DarkModeCtxValue {
  dark: boolean;
  mounted: boolean;
  toggle: () => void;
  set: (v: boolean) => void;
}

const DarkModeCtx = createContext<DarkModeCtxValue>({
  dark: false,
  mounted: false,
  toggle: () => {},
  set: () => {},
});

export function useDarkMode() {
  return useContext(DarkModeCtx);
}

const STORAGE_KEY = "protions-dark-mode";

export function DarkModeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  /* Read persisted preference on mount (client-only) to avoid hydration mismatch */
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "true") {
      setDark(true);
    } else if (stored === "false") {
      setDark(false);
    } else {
      setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    setMounted(true);
  }, []);

  /* Apply / remove the `dark` class on <html> and persist to localStorage */
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, String(dark));
    }
  }, [dark, mounted]);

  const toggle = useCallback(() => setDark((d) => !d), []);
  const set = useCallback((v: boolean) => setDark(v), []);

  return (
    <DarkModeCtx.Provider value={{ dark, mounted, toggle, set }}>
      {children}
    </DarkModeCtx.Provider>
  );
}
