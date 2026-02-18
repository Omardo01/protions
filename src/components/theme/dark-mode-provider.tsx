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

export function DarkModeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);

  /* Apply / remove the `dark` class on <html> */
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [dark]);

  const toggle = useCallback(() => setDark((d) => !d), []);
  const set = useCallback((v: boolean) => setDark(v), []);

  return (
    <DarkModeCtx.Provider value={{ dark, toggle, set }}>
      {children}
    </DarkModeCtx.Provider>
  );
}
