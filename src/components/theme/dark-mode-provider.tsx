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
  toggle: () => void;
  set: (v: boolean) => void;
}

const DarkModeCtx = createContext<DarkModeCtxValue>({
  dark: false,
  toggle: () => {},
  set: () => {},
});

export function useDarkMode() {
  return useContext(DarkModeCtx);
}

const STORAGE_KEY = "protions-dark-mode";

function getInitialDark(): boolean {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "true") return true;
  if (stored === "false") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function DarkModeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(getInitialDark);

  /* Apply / remove the `dark` class on <html> and persist to localStorage */
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_KEY, String(dark));
  }, [dark]);

  const toggle = useCallback(() => setDark((d) => !d), []);
  const set = useCallback((v: boolean) => setDark(v), []);

  return (
    <DarkModeCtx.Provider value={{ dark, toggle, set }}>
      {children}
    </DarkModeCtx.Provider>
  );
}
