#!/usr/bin/env node
/*
 * Blog şekilleri için WebP kopyaları: public/blog/<slug>/<dil>/fig-<ad>.png → aynı klasörde
 *   fig-<ad>.webp        (asıl genişlik)
 *   fig-<ad>-800w.webp   (800 px genişlik; telefon ve dar sütun için)
 * Çıktılar depoya girer (derleme ve sunucu sharp'a bağlı kalmaz). PNG kaynak ve <picture> içindeki yedek olarak durur;
 * yazı gövdesi (src/components/blog/post-body.tsx) WebP varsa onu sunar, yoksa yalnız PNG.
 *
 *   npm run blog:webp            yeni ya da PNG'si değişmiş şekilleri üretir
 *   npm run blog:webp -- --force bütün şekilleri yeniden üretir
 *
 * Kodlayıcı: Next.js ile gelen sharp (ayrı bağımlılık eklenmez). Bulunamazsa betik açıklamayla durur.
 */
import { readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";

const ROOT = "public/blog";
const FORCE = process.argv.includes("--force");
const SMALL = 800;
const OPTS = { quality: 85, effort: 6, smartSubsample: true };

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("blog:webp: sharp bulunamadı (Next.js ile gelir; önce `npm install`).");
  process.exit(1);
}

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/^fig-.+\.png$/.test(e.name)) yield p;
  }
}

const fresh = (out, src) => !FORCE && existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;

let made = 0;
let pngBytes = 0;
let webpBytes = 0;
let smallBytes = 0;
for (const png of walk(ROOT)) {
  const full = png.replace(/\.png$/, ".webp");
  const small = png.replace(/\.png$/, `-${SMALL}w.webp`);
  const { width = 0 } = await sharp(png).metadata();
  if (!fresh(full, png)) {
    await sharp(png).webp(OPTS).toFile(full);
    made++;
  }
  if (width > SMALL && !fresh(small, png)) {
    await sharp(png).resize({ width: SMALL }).webp(OPTS).toFile(small);
    made++;
  }
  pngBytes += statSync(png).size;
  webpBytes += statSync(full).size;
  if (existsSync(small)) smallBytes += statSync(small).size;
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
console.log(
  `blog:webp: ${made} dosya üretildi · PNG ${mb(pngBytes)} → WebP ${mb(webpBytes)} (asıl) + ${mb(smallBytes)} (${SMALL}w)`,
);
