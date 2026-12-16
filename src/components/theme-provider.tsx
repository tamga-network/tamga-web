"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { THEME_COLOR, THEME_COOKIE, type Theme, type ThemeMode } from "@/lib/theme";

type ThemeContextValue = {
  /** Visitor's choice: light, dark, or "system" (follow the device). */
  mode: ThemeMode;
  /** The theme actually shown. */
  resolvedTheme: Theme;
  setMode: (m: ThemeMode) => void;
  /** light → dark → system → light */
  cycle: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  mode: "system",
  resolvedTheme: "light",
  setMode: () => {},
  cycle: () => {},
});

const ONE_YEAR = 60 * 60 * 24 * 365;
const NEXT: Record<ThemeMode, ThemeMode> = { light: "dark", dark: "system", system: "light" };

const deviceTheme = (): Theme =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

function setThemeColor(theme: Theme) {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute("content", THEME_COLOR[theme]));
}

/** Saved choice: class on <html> + colour-scheme. "system": no class, CSS prefers-color-scheme decides. */
function apply(mode: ThemeMode) {
  const d = document.documentElement;
  d.classList.remove("light", "dark");
  if (mode === "system") {
    d.style.colorScheme = "";
    setThemeColor(deviceTheme());
    return;
  }
  d.classList.add(mode);
  d.style.colorScheme = mode;
  setThemeColor(mode);
}

/** Class on <html> = saved choice; none = the device setting decides (CSS prefers-color-scheme). */
function savedClass(): Theme | undefined {
  const c = document.documentElement.classList;
  return c.contains("dark") ? "dark" : c.contains("light") ? "light" : undefined;
}

/**
 * A saved theme is persisted in a cookie so the server can render the correct
 * `<html class>` on the first paint — no flash, and no inline `<script>`
 * (which React 19 warns about). "Follow the device" deletes the cookie: the server
 * then renders no class and CSS follows the device. See `[locale]/layout.tsx`.
 */
export function ThemeProvider({
  initialTheme,
  children,
}: {
  initialTheme?: Theme;
  children: ReactNode;
}) {
  const [mode, setModeState] = useState<ThemeMode>(initialTheme ?? "system");
  const [device, setDevice] = useState<Theme>(initialTheme ?? "light");

  // Reconcile with <html> and follow device changes (used while the mode is "system").
  useEffect(() => {
    const saved = savedClass();
    if (saved) setModeState(saved);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      setDevice(mq.matches ? "dark" : "light");
      if (!savedClass()) setThemeColor(mq.matches ? "dark" : "light");
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const setMode = useCallback((m: ThemeMode) => {
    setModeState(m);
    document.cookie =
      m === "system"
        ? `${THEME_COOKIE}=;path=/;max-age=0;samesite=lax`
        : `${THEME_COOKIE}=${m};path=/;max-age=${ONE_YEAR};samesite=lax`;
    apply(m);
  }, []);

  const cycle = useCallback(() => setMode(NEXT[mode]), [mode, setMode]);

  const resolvedTheme: Theme = mode === "system" ? device : mode;

  return (
    <ThemeContext.Provider value={{ mode, resolvedTheme, setMode, cycle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
