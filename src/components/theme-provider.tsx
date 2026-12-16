"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { THEME_COLOR, THEME_COOKIE, type Theme } from "@/lib/theme";

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  resolvedTheme: "dark",
  setTheme: () => {},
  toggle: () => {},
});

const ONE_YEAR = 60 * 60 * 24 * 365;

function apply(theme: Theme) {
  const d = document.documentElement;
  d.classList.remove("light", "dark");
  d.classList.add(theme);
  d.style.colorScheme = theme;
  // The saved choice now decides the browser UI colour too (the media-keyed metas were for the device setting).
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute("content", THEME_COLOR[theme]));
}

/** Class on <html> = saved choice; none = the device setting decides (CSS prefers-color-scheme). */
function savedClass(): Theme | undefined {
  const c = document.documentElement.classList;
  return c.contains("dark") ? "dark" : c.contains("light") ? "light" : undefined;
}

/**
 * A saved theme is persisted in a cookie so the server can render the correct
 * `<html class>` on the first paint — no flash, and no inline `<script>`
 * (which React 19 warns about). Without a saved theme the server renders no
 * class and CSS follows the device; here we only mirror it for the toggle icon.
 * See `[locale]/layout.tsx`.
 */
export function ThemeProvider({
  initialTheme,
  children,
}: {
  initialTheme?: Theme;
  children: ReactNode;
}) {
  const [theme, setThemeState] = useState<Theme>(initialTheme ?? "light");

  // Reconcile with <html>: the saved class if any, otherwise the device setting (and follow its changes).
  useEffect(() => {
    const saved = savedClass();
    if (saved) {
      setThemeState(saved);
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      if (!savedClass()) setThemeState(mq.matches ? "dark" : "light");
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.cookie = `${THEME_COOKIE}=${t};path=/;max-age=${ONE_YEAR};samesite=lax`;
    apply(t);
  }, []);

  const toggle = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider
      value={{ theme, resolvedTheme: theme, setTheme, toggle }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
