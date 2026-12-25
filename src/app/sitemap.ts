import type { MetadataRoute } from "next";
import { readdirSync } from "node:fs";
import { routing } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { LEARN_PAGES } from "@/content/learn";
import { PUBLISHED, blogPath } from "@/lib/blog";
import { teamSlugs } from "@/content/team";
import { PUBLICATIONS } from "@/content/publications";
import { EVENTS } from "@/content/events";
import { getScenariosContent } from "@/content/scenarios";
import { contentLastModified, gitLastModified, latest } from "@/lib/lastmod";

const BASE = "https://tamga.network";
const APP = "src/app/[locale]";

// The href type accepted by getPathname (a subset of the <Link> href type).
type SHref = Parameters<typeof getPathname>[0]["href"];

/*
 * lastmod kuralı (Google yalnız doğru lastmod'a güvenir; changefreq/priority'yi yok sayar, bu yüzden yazılmaz). lastmod YALNIZ
 * sayfanın dizine girecek içeriği değişince değişir: başlık, meta açıklama, ana metin (<main>), yapısal veri. Tasarım, stil,
 * kod düzenlemesi, menü/alt bilgi değişikliği tarihi oynatmaz.
 * - blog yazısı: yazının `updated` ya da `date` alanı (blog dizini: dizinin kendi tarihi ile en yeni yazınınkinden yenisi);
 * - diğer sayfalar ve PDF'ler: src/content/sitemap-dates.json (adres başına içerik özeti + tarih). İçerik değiştirdiysen
 *   `npm run sitemap:dates` çalıştır ve dosyayı commit'le; unutursan `npm run check` durur (scripts/sitemap-dates.mjs).
 *   Dosya commit'li olduğundan tarih yerelde ve sunucuda aynıdır (sunucu tek commit'lik yayınlardan derler; git tarihi yayın anı olurdu);
 * - dosyada olmayan adres (yalnız yedek; denetim bunu yakalar): aşağıdaki kaynak dosyaların son commit tarihi.
 * Tarih bulunamazsa lastmod yazılmaz; asla derleme anı ("bugün") yazılmaz.
 */

/** Sabit sayfa → sayfa klasörü + içerik kaynağı (yalnız tarih dosyasında olmayan adresin yedek tarihi için). */
const STATIC: [SHref, string[]][] = [
  ["/", [`${APP}/page.tsx`, "src/content/home.tsx"]],
  ["/about", [`${APP}/about`, "src/content/about.tsx"]],
  ["/manifesto", [`${APP}/manifesto`, "src/content/manifesto.tsx"]],
  ["/scenarios", [`${APP}/scenarios`, "src/content/scenarios.tsx"]],
  ["/sectors", [`${APP}/sectors`, "src/content/sectors.ts", "src/content/scenarios.tsx"]],
  ["/whitepaper", [`${APP}/whitepaper`, "src/content/whitepaper.generated.ts", "src/content/whitepaper-page.ts"]],
  ["/learn", [`${APP}/learn/page.tsx`, "src/content/learn"]],
  ["/blog", [`${APP}/blog/page.tsx`]],
  ["/join", [`${APP}/join`, "src/content/join.tsx"]],
  ["/network", [`${APP}/network`, "src/lib/ecosystem.ts"]],
  ["/partners", [`${APP}/partners`, "src/content/partners.ts"]],
  ["/team", [`${APP}/team/page.tsx`, "src/content/team"]],
  ["/publications", [`${APP}/publications`, "src/content/publications"]],
  // Etkinlik yokken sayfa noindex (events/page.tsx); ilk etkinlik eklenince site haritasına kendiliğinden girer.
  ...(EVENTS.length ? ([["/events", [`${APP}/events`, "src/content/events.ts"]]] as [SHref, string[]][]) : []),
  ["/roadmap", [`${APP}/roadmap`, "src/content/roadmap.tsx"]],
  ["/changelog", [`${APP}/changelog`, "src/content/changelog.tsx"]],
  ["/sdk", [`${APP}/sdk`, "src/content/sdk.tsx", "src/content/examples.generated.ts"]],
  ["/brand", [`${APP}/brand`, "src/content/brand.tsx"]],
  ["/privacy", [`${APP}/privacy`, "src/content/privacy.tsx"]],
];

/** Learn bölüm dosyası: src/content/learn/0<n>-*.tsx */
const learnFiles = readdirSync("src/content/learn");
const chapterFile = (n: number) => {
  const f = learnFiles.find((x) => x.startsWith(`${String(n).padStart(2, "0")}-`));
  return f ? `src/content/learn/${f}` : "src/content/learn";
};

const day = (d: string | null) => (d ? new Date(`${d}T00:00:00Z`) : undefined);

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Bütün dillerde aynı yolla bulunan sayfalar (hreflang: dört dil + x-default). Yanındaki dosyalar yalnız yedek tarih içindir.
  const newestPost = latest(...PUBLISHED.map((p) => day(p.updated ?? p.date)));
  const pages: [SHref, string[]][] = [
    ...STATIC,
    // Öğren sayfaları (eski /docs genel belgeleri Learn'e taşındığı için site haritasında yok)
    ...LEARN_PAGES.map((p): [SHref, string[]] => [
      { pathname: "/learn/[slug]", params: { slug: p.slug } },
      [chapterFile(p.chapter)],
    ]),
    // Sektör sayfaları
    ...getScenariosContent(routing.defaultLocale).verticals.map((v): [SHref, string[]] => [
      { pathname: "/sectors/[slug]", params: { slug: v.id } },
      [
        "src/content/scenarios.tsx",
        "src/content/education.ts",
        "src/content/careers.ts",
        "src/content/ticketing.ts",
        "src/content/public.ts",
        `${APP}/sectors/[slug]`,
      ],
    ]),
    // Ekip üyelerinin profilleri
    ...teamSlugs().map((slug): [SHref, string[]] => [
      { pathname: "/team/[slug]", params: { slug } },
      [`src/content/team/${slug}.ts`, `${APP}/team/[slug]`],
    ]),
  ];

  for (const [href, src] of pages) {
    const languages = Object.fromEntries(
      routing.locales.map((l) => [l, `${BASE}${getPathname({ href, locale: l })}`]),
    );
    languages["x-default"] = `${BASE}${getPathname({ href, locale: routing.defaultLocale })}`;
    for (const locale of routing.locales) {
      const path = getPathname({ href, locale });
      let lastModified = contentLastModified(path) ?? gitLastModified(...src);
      // Blog dizini: en yeni yazının tarihi de sayılır.
      if (href === "/blog") lastModified = latest(lastModified, newestPost);
      entries.push({
        url: `${BASE}${path}`,
        ...(lastModified ? { lastModified } : {}),
        alternates: { languages },
      });
    }
  }

  // Blog: yalnız yayımlanan yazılar ve yalnız yazının gerçekten yazıldığı diller (tk çevirisi yoksa tk adresi yok).
  for (const p of PUBLISHED) {
    const path = blogPath(p.slug);
    const languages: Record<string, string> = Object.fromEntries(
      p.locales.map((l) => [l, `${BASE}/${l}${path}`]),
    );
    languages["x-default"] = `${BASE}/${routing.defaultLocale}${path}`;
    for (const locale of p.locales) {
      entries.push({
        url: `${BASE}/${locale}${path}`,
        ...(day(p.updated ?? p.date) ? { lastModified: day(p.updated ?? p.date) } : {}),
        alternates: { languages },
      });
    }
  }

  // PDF'ler: whitepaper, manifesto ve yayımlanan akademik çalışmalar (sayfalarda bağlantılı; burada da listelenir).
  const pdfs = [
    ...routing.locales.flatMap((l) => [`/whitepaper-${l}.pdf`, `/manifesto-${l}.pdf`]),
    ...PUBLICATIONS.flatMap((p) => p.versions.map((v) => v.file).filter((f): f is string => !!f)),
  ];
  for (const file of pdfs) {
    const lastModified = contentLastModified(file) ?? gitLastModified(`public${file}`);
    entries.push({ url: `${BASE}${file}`, ...(lastModified ? { lastModified } : {}) });
  }

  return entries;
}
