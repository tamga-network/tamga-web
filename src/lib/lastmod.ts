/**
 * Site haritası için gerçek "son değişiklik" tarihi: verilen kaynak dosyaların (ya da klasörlerin) son commit tarihi.
 * Derlemede bir kez çalışır (sitemap.xml statik üretilir). Sunucu derlemeyi git kopyasından yaptığı için tarih orada da
 * gerçektir (public depoda her yayın bir commit; dosyaya dokunmayan yayın tarihini değiştirmez).
 * git yoksa ya da dosya hiç commit'lenmemişse `undefined` döner — o zaman lastmod yazılmaz (uydurma "bugün" yazılmaz;
 * Google her derlemede değişen lastmod'a güvenmeyi bırakır).
 */
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";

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
