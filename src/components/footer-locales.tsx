"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Alt bilgide her zaman görünen dil bağlantıları: aynı sayfanın her dildeki adresi, gerçek <a href hreflang>. Menü açılmadan
 * da görünür (telefonda dil seçici menünün içindedir); arama motorları da her sayfadan dil sürümlerine buradan ulaşır.
 * Liste routing.locales'ten kurulur.
 */
export function FooterLocales() {
  const locale = useLocale();
  const t = useTranslations("langSwitcher");
  const pathname = usePathname();
  const params = useParams();

  return (
    <nav aria-label={t("label")}>
      <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        {routing.locales.map((l) => {
          const active = l === locale;
          return (
            <li key={l}>
              <Link
                // @ts-expect-error -- next-intl's params typing is loose for dynamic routes
                href={{ pathname, params }}
                locale={l}
                lang={l}
                hrefLang={l}
                aria-current={active ? "true" : undefined}
                className={`link-underline transition-colors hover:text-foreground ${active ? "text-foreground" : ""}`}
              >
                {t(l)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
