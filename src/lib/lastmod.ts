/**
 * Site haritası tarihleri.
 *
 * Asıl kaynak `src/content/sitemap-dates.json`: adres → { lastmod, hash }. `hash`, sayfanın dizine girecek içeriğinin özetidir
 * (başlık, açıklama, <main> metni, yapısal veri; PDF'te dosyanın kendisi). `npm run sitemap:dates` özeti yeniden ölçer ve
 * tarihi yalnız özet değişince ilerletir; `npm run check` dosya içerikle tutmuyorsa durur (scripts/sitemap-dates.mjs).
 * Dosya commit'lidir ve derleme yalnız okur: tarih yerelde ve sunucuda aynıdır, tasarım/kod düzenlemesi tarihi oynatmaz.
 *
 * `gitLastModified` yalnız dosyada olmayan adres için yedektir (normalde hiç çalışmaz: denetim eksik adreste durur). Sunucu
 * tek commit'lik yayınlardan derlediği için oradaki git tarihi yayın anıdır — bu yüzden asıl kaynak olamaz. git yoksa ya da
 * dosya hiç commit'lenmemişse `undefined` döner: lastmod yazılmaz (uydurma "bugün" asla yazılmaz).
 */
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import SITEMAP_DATES from "@/content/sitemap-dates.json";

const DATES = SITEMAP_DATES as Record<string, { lastmod: string; hash: string }>;

/** Adresin (ör. "/en/about", "/whitepaper-en.pdf") içeriğinin son değiştiği an; dosyada yoksa `undefined`. */
export function contentLastModified(path: string): Date | undefined {
  const lastmod = DATES[path]?.lastmod;
  if (!lastmod) return undefined;
  const d = new Date(lastmod);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

const cache = new Map<string, Date | undefined>();

export function gitLastModified(...paths: string[]): Date | undefined {
  const key = paths.join("\0");
  if (cache.has(key)) return cache.get(key);
  let date: Date | undefined;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (out) date = new Date(out);
  } catch {
    date = undefined;
  }
  cache.set(key, date);
  return date;
}

/** En yeni tarih (tanımsızlar atlanır). */
export function latest(...dates: (Date | undefined)[]): Date | undefined {
  const ds = dates.filter((d): d is Date => d instanceof Date && !Number.isNaN(d.getTime()));
  return ds.length ? new Date(Math.max(...ds.map((d) => d.getTime()))) : undefined;
}

const firstCache = new Map<string, Date | undefined>();

/**
 * İlk commit tarihi (dosyanın depoya ilk girdiği an). Learn sayfalarının yayın tarihi için; yine yalnız gerçek tarih,
 * git yoksa `undefined`. Not: bölüm dosyasının tarihidir — dosyaya sonradan eklenen bir sayfa da bu tarihi alır.
 */
export function gitFirstCommitted(...paths: string[]): Date | undefined {
  const key = paths.join("\0");
  if (firstCache.has(key)) return firstCache.get(key);
  let date: Date | undefined;
  try {
    const out = execFileSync("git", ["log", "--reverse", "--format=%cI", "--", ...paths], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 16 * 1024 * 1024,
    })
      .split("\n")[0]
      ?.trim();
    if (out) date = new Date(out);
  } catch {
    date = undefined;
  }
  firstCache.set(key, date);
  return date;
}

/**
 * Learn bölüm dosyası: src/content/learn/0<n>-*.tsx (site haritası ve Learn sayfalarının tarih verisi aynı dosyaya bakar).
 * Klasör okunamazsa (ör. derlenmiş kopyada kaynak yoksa) klasörün kendisi döner; tarih bulunamazsa yazılmaz.
 */
export function learnChapterFile(n: number): string {
  try {
    const f = readdirSync("src/content/learn").find((x) => x.startsWith(`${String(n).padStart(2, "0")}-`));
    return f ? `src/content/learn/${f}` : "src/content/learn";
  } catch {
    return "src/content/learn";
  }
}
