// Server-safe theme constants (no "use client"), so both the server layout
// and the client provider can import the cookie name reliably.
export const THEME_COOKIE = "theme";
export type Theme = "light" | "dark";
/** The visitor's choice: a fixed theme, or "system" = follow the device (no cookie). */
export type ThemeMode = Theme | "system";

/** The saved choice from the cookie, or undefined when the visitor has not chosen (the device setting then decides). */
export function savedTheme(value: string | undefined): Theme | undefined {
  return value === "dark" || value === "light" ? value : undefined;
}

/** Browser UI colour (`<meta name="theme-color">`) = the page background of each theme (globals.css `--background`). */
export const THEME_COLOR: Record<Theme, string> = { light: "#F8F6F1", dark: "#0E151B" };
