"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme-provider";
import { useTranslations } from "next-intl";
import { Monitor, Moon, Sun } from "lucide-react";
import type { ThemeMode } from "@/lib/theme";

/*
 * Tek düğme, üç durum: Aydınlık → Karanlık → Cihaza uy → Aydınlık. Simge şu anki seçimi gösterir; etiket ve ipucu hem şu
 * anki seçimi hem dokununca ne olacağını söyler.
 */
const ICON = { light: Sun, dark: Moon, system: Monitor } as const;
const NEXT_LABEL: Record<ThemeMode, "toDark" | "toSystem" | "toLight"> = {
  light: "toDark",
  dark: "toSystem",
  system: "toLight",
};
const CURRENT_LABEL: Record<ThemeMode, "themeLight" | "themeDark" | "themeSystem"> = {
  light: "themeLight",
  dark: "themeDark",
  system: "themeSystem",
};

export function ThemeToggle() {
  const t = useTranslations("common");
  const { mode, cycle } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const Icon = ICON[mode];
  const label = `${t(CURRENT_LABEL[mode])} · ${t(NEXT_LABEL[mode])}`;

  return (
    <button
      type="button"
      aria-label={label}
      title={mounted ? label : undefined}
      onClick={cycle}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
    >
      {mounted ? <Icon size={17} aria-hidden /> : <span className="h-[17px] w-[17px]" />}
    </button>
  );
}
