"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { Check, Languages } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Flag } from "./flag";

/**
 * Dil seçici (masaüstü): tek bir dil simgesi; açılınca diller alt alta — bayrak + dilin kendi adı, seçili olan işaretli.
 * Liste routing.locales'ten kurulur: yeni Türk dilleri eklendiğinde düzen değişmez.
 * Her dil aynı sayfanın o dildeki adresine gerçek bir bağlantıdır (<a href hreflang>); liste kapalıyken de sunucu çiziminde
 * durur (`hidden`: görünmez, odaklanmaz, ekran okuyucu okumaz) — tarayıcılar ve arama motorları diğer dilleri bağlantıdan bulur.
 * Klavye: Enter/Boşluk açar, ↑/↓ gezer, Enter/Boşluk dili seçer, Esc ve dışarı tıklama kapatır.
 */
export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations("langSwitcher");
  const pathname = usePathname();
  const params = useParams();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    // Açılınca seçili dile odaklan
    const i = routing.locales.indexOf(
      locale as (typeof routing.locales)[number],
    );
    itemRefs.current[Math.max(0, i)]?.focus();
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, locale]);

  function onListKey(e: React.KeyboardEvent<HTMLAnchorElement>, i: number) {
    const n = routing.locales.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      itemRefs.current[(i + 1) % n]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      itemRefs.current[(i - 1 + n) % n]?.focus();
    } else if (e.key === " ") {
      // Bağlantı Boşluk'la kendiliğinden açılmaz; eski düğme davranışı korunur.
      e.preventDefault();
      e.currentTarget.click();
    }
  }

  const current = `${t("label")}: ${t(locale)}`;
  return (
    <div ref={ref} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="locale-menu"
        aria-label={current}
        title={current}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Languages size={17} aria-hidden />
      </button>

      <ul
        id="locale-menu"
        aria-label={t("menuLabel")}
        hidden={!open}
        className="locale-menu absolute right-0 z-50 mt-2 min-w-48 rounded-lg border border-border bg-background-elevated p-1.5 shadow-soft"
      >
        {routing.locales.map((l, i) => {
          const active = l === locale;
          return (
            <li key={l}>
              <Link
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                // @ts-expect-error -- next-intl's params typing is loose for dynamic routes
                href={{ pathname, params }}
                locale={l}
                lang={l}
                onClick={(e) => {
                  setOpen(false);
                  // Seçili dil: aynı sayfayı yeniden yükleme, yalnız kapat.
                  if (active) e.preventDefault();
                }}
                onKeyDown={(e) => onListKey(e, i)}
                aria-current={active ? "true" : undefined}
                className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                  active
                    ? "bg-surface text-foreground"
                    : "text-foreground-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                <Flag locale={l} />
                <span className="flex-1">{t(l)}</span>
                {active && (
                  <Check size={15} aria-hidden className="text-primary" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
