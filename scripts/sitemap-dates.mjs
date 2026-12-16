// Site haritası tarihleri (lastmod) — içerik değişince değişir, başka hiçbir şeyle değil.
//
//   npm run sitemap:dates    üretim derlemesi + yerel sunucu; her adresin dizine girecek içeriğinin özetini çıkarır, özet
//                            değiştiyse tarihi "şimdi"ye çeker, değişmediyse eski tarihi korur → src/content/sitemap-dates.json
//   npm run check:sitemap    aynı ölçüm, yazmadan: dosya içerikle tutmuyorsa (eksik/fazla adres, farklı özet) hata verir
//
// Dizine girecek içerik (özetin girdisi): <title>, meta description, meta robots, canonical, <main> içindeki görünür metin ve
// <main> içindeki yapısal veri (JSON-LD; datePublished/dateModified hariç — onlar bu dosyadan okunur, özete girseler her tarih
// değişikliği yeni bir değişiklik doğururdu). Üst menü, alt bilgi, yan menüler (<nav>, <aside>, <header>, <footer>), sınıflar,
// stiller ve betikler özete GİRMEZ: tasarım ve kod düzenlemesi tarihi oynatmaz. Metin boşluksuz karşılaştırılır (bir sözcüğü
// ayrı bir öğeye sarmak da değişiklik sayılmaz). PDF'ler: dosyanın baytları.
// Blog yazıları bu dosyada yoktur: tarihleri yazının `date` / `updated` alanından gelir (src/app/sitemap.ts).
//
// Learn yayın tarihleri (src/content/learn-published.json): bölüm dosyası → depoya ilk girdiği gün (git). Bir kez yazılır,
// sonra hiç değişmez; yeni bölüm dosyası eklenince bu betik ekler, denetim eksik ya da fazla bölümde durur. Sunucudaki git
// geçmişi yayın anıdır, bu yüzden tarih orada hesaplanmaz.
//
// Sunucu bu betiği çalıştırmaz: dosya depoda commit'lidir, derleme yalnız okur → tarih yerelde ve sunucuda aynıdır.
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const MANIFEST = join(ROOT, "src/content/sitemap-dates.json");
const SITE = "https://tamga.network";

// ---------------------------------------------------------------- içerik çıkarma (bağımlılıksız, React'in ürettiği HTML için)

const VOID = new Set("area base br col embed hr img input link meta param source track wbr".split(" "));
const RAW = new Set(["script", "style", "title", "textarea"]);
/** <main> içinde metni özete girmeyen öğeler: gezinme ve süs. */
const SKIP = new Set(["nav", "aside", "header", "footer", "svg", "noscript", "template", "button", "form"]);
const DATE_KEYS = new Set(["datePublished", "dateModified"]);

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

function attrs(s) {
  const out = {};
  for (const m of s.matchAll(/([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))
    out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? "");
  return out;
}

/** Boşluksuz, NFC metin (karşılaştırma için). */
const squash = (s) => decode(s).normalize("NFC").replace(/[\s ​-‍﻿]+/g, "");

function stripDates(v) {
  if (Array.isArray(v)) return v.map(stripDates);
  if (v && typeof v === "object")
    return Object.fromEntries(
      Object.keys(v)
        .filter((k) => !DATE_KEYS.has(k))
        .sort()
        .map((k) => [k, stripDates(v[k])]),
    );
  return v;
}

/**
 * Bir sayfanın dizine girecek içeriği. Döndürülen nesne özetin girdisidir (alan sırası sabit).
 * @param {string} html
 */
export function extractIndexable(html) {
  const out = { title: "", description: "", robots: "", canonical: "", jsonld: [], text: "" };
  const text = [];
  const tag = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let inMain = 0; // <main> derinliği
  let skip = 0; // <main> içinde atlanan öğe derinliği
  let svg = 0;
  let last = 0;
  let m;
  while ((m = tag.exec(html))) {
    if (inMain && !skip && m.index > last) text.push(html.slice(last, m.index));
    last = tag.lastIndex;
    if (!m[2]) continue; // yorum
    const close = m[1] === "/";
    const name = m[2].toLowerCase();
    const rawAttrs = m[3] ?? "";
    const selfClosing = /\/\s*$/.test(rawAttrs);
    if (close) {
      if (name === "main" && inMain) inMain--;
      else if (inMain && SKIP.has(name) && skip) skip--;
      if (name === "svg" && svg) svg--;
      continue;
    }
    if (RAW.has(name) && !selfClosing && !(name === "title" && svg)) {
      const closeRe = new RegExp(`</${name}`, "ig");
      closeRe.lastIndex = tag.lastIndex;
      const end = closeRe.exec(html)?.index ?? -1;
      const body = html.slice(tag.lastIndex, end < 0 ? html.length : end);
      const a = attrs(rawAttrs);
      if (name === "title" && !out.title) out.title = decode(body).normalize("NFC").replace(/\s+/g, " ").trim();
      if (name === "script" && inMain && !skip && /application\/ld\+json/i.test(a.type ?? "")) {
        try {
          out.jsonld.push(JSON.stringify(stripDates(JSON.parse(body))));
        } catch {
          out.jsonld.push(squash(body));
        }
      }
      if (name === "textarea" && inMain && !skip) text.push(body);
      const after = end < 0 ? html.length : html.indexOf(">", end) + 1;
      tag.lastIndex = after;
      last = after;
      continue;
    }
    if (name === "meta") {
      const a = attrs(rawAttrs);
      const key = (a.name ?? "").toLowerCase();
      if (key === "description" && !out.description) out.description = (a.content ?? "").normalize("NFC").trim();
      if (key === "robots" && !out.robots) out.robots = (a.content ?? "").trim();
      continue;
    }
    if (name === "link") {
      const a = attrs(rawAttrs);
      if ((a.rel ?? "").toLowerCase() === "canonical" && !out.canonical) out.canonical = a.href ?? "";
      continue;
    }
    if (VOID.has(name) || selfClosing) continue;
    if (name === "svg") svg++;
    if (name === "main") inMain++;
    else if (inMain && SKIP.has(name)) skip++;
  }
  out.text = squash(text.join(" "));
  return out;
}

export const hashOf = (value) =>
  createHash("sha256")
    .update(typeof value === "string" || Buffer.isBuffer(value) ? value : JSON.stringify(value))
    .digest("hex")
    .slice(0, 16);

// ---------------------------------------------------------------- site haritasındaki adresler

/** Derlenmiş site haritasındaki yollar (adresin tamga.network'ten sonraki kısmı). */
export function sitemapPaths(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const u = new URL(decode(m[1]));
    if (u.origin !== SITE) throw new Error(`site haritasında yabancı adres: ${u.href}`);
    return u.pathname;
  });
}

/** Blog yazısı mı (tarihi yazının kendisinden; bu dosyada tutulmaz)? Blog dizini (/xx/blog) değil. */
export const isBlogPost = (path) => /^\/[a-z]{2}\/blog\/[^/]+$/.test(path);
export const isFile = (path) => /\.[a-z0-9]+$/i.test(path);

// ---------------------------------------------------------------- derleme + yerel sunucu

function freePort() {
  return new Promise((ok, fail) => {
    const s = createServer();
    s.once("error", fail);
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });
}

export function build(cwd = ROOT, { quiet = true } = {}) {
  const r = spawnSync(process.execPath, [join(cwd, "node_modules/next/dist/bin/next"), "build"], {
    cwd,
    encoding: "utf8",
    stdio: quiet ? "pipe" : "inherit",
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    maxBuffer: 64 * 1024 * 1024,
  });
  if (r.status !== 0) {
    if (quiet) process.stderr.write(`${r.stdout ?? ""}\n${r.stderr ?? ""}`.slice(-6000));
    throw new Error("next build başarısız");
  }
}

/** Derlenmiş siteyi 127.0.0.1'de açar; { base, stop }. */
export async function startServer(cwd = ROOT) {
  const port = await freePort();
  const child = spawn(
    process.execPath,
    [join(cwd, "node_modules/next/dist/bin/next"), "start", "-p", String(port), "-H", "127.0.0.1"],
    { cwd, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } },
  );
  let log = "";
  child.stdout.on("data", (d) => (log += d));
  child.stderr.on("data", (d) => (log += d));
  const base = `http://127.0.0.1:${port}`;
  const stop = () => new Promise((ok) => (child.exitCode !== null ? ok() : (child.once("exit", ok), child.kill())));
  const deadline = Date.now() + 90_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) break;
    try {
      const r = await fetch(`${base}/en`, { redirect: "manual" });
      if (r.status === 200) return { base, stop };
    } catch {
      /* henüz açılmadı */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  await stop();
  throw new Error(`next start açılmadı:\n${log.slice(-3000)}`);
}

/**
 * Her adresin içerik özeti. Sayfalar çalışan sunucudan, PDF'ler public/ klasöründen.
 * @returns {Promise<Map<string, string>>} yol → özet
 */
export async function collectHashes({ base, paths, publicDir = join(ROOT, "public"), dump, concurrency = 8 }) {
  const result = new Map();
  const todo = paths.filter((p) => !isBlogPost(p));
  let i = 0;
  const errors = [];
  async function worker() {
    while (i < todo.length) {
      const path = todo[i++];
      try {
        if (isFile(path)) {
          const file = join(publicDir, decodeURIComponent(path));
          result.set(path, hashOf(readFileSync(file)));
          continue;
        }
        const r = await fetch(`${base}${path}`, { redirect: "manual" });
        if (r.status !== 200) throw new Error(`HTTP ${r.status}`);
        const content = extractIndexable(await r.text());
        if (!content.text) throw new Error("<main> boş");
        result.set(path, hashOf(content));
        if (dump) {
          const f = join(dump, `${path.replace(/^\//, "").replace(/\//g, "__") || "root"}.json`);
          writeFileSync(f, JSON.stringify(content, null, 2));
        }
      } catch (e) {
        errors.push(`${path}: ${e.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  if (errors.length) throw new Error(`içerik okunamadı:\n  ${errors.join("\n  ")}`);
  return new Map([...result].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}

// ---------------------------------------------------------------- tarih dosyası

export function readManifest(file = MANIFEST) {
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
}

/** UTC, saniye hassasiyetinde (ör. 2026-12-16T17:44:57Z). */
export const isoSecond = (d) => d.toISOString().replace(/\.\d{3}Z$/, "Z");

/**
 * Yeni tarih dosyası: özeti değişmeyen adres eski tarihini korur, değişen ya da yeni adres `now` alır, site haritasından
 * çıkan adres silinir.
 */
export function updateManifest(old, hashes, now) {
  const next = {};
  const changed = [];
  const added = [];
  for (const [path, hash] of hashes) {
    const prev = old[path];
    if (prev && prev.hash === hash && prev.lastmod) next[path] = { lastmod: prev.lastmod, hash };
    else {
      (prev ? changed : added).push(path);
      next[path] = { lastmod: isoSecond(now), hash };
    }
  }
  const removed = Object.keys(old).filter((p) => !hashes.has(p));
  return { next, changed, added, removed };
}

export const serialize = (manifest) => `${JSON.stringify(manifest, null, 2)}\n`;

// ---------------------------------------------------------------- Learn yayın tarihleri

export const LEARN_PUBLISHED = join(ROOT, "src/content/learn-published.json");

/** Learn bölüm dosyaları (01-identity.tsx …), sıralı. */
export function learnChapterFiles(dir = join(ROOT, "src/content/learn")) {
  return readdirSync(dir)
    .filter((f) => /^\d{2}-.+\.tsx$/.test(f))
    .sort();
}

/** Dosyanın depoya ilk girdiği gün (YYYY-MM-DD); depoda hiç yoksa undefined. */
function gitFirstDay(file) {
  const r = spawnSync("git", ["log", "--reverse", "--format=%cI", "--", file], { cwd: ROOT, encoding: "utf8" });
  const first = r.status === 0 ? r.stdout.split("\n")[0].trim() : "";
  return first ? new Date(first).toISOString().slice(0, 10) : undefined;
}

/** Var olan tarih korunur; yeni bölüm ilk girdiği günü (yoksa bugünü) alır; silinen bölüm çıkar. */
export function updateLearnPublished(old, files, firstDay, now) {
  const next = {};
  const added = [];
  for (const f of files) {
    if (old[f]) next[f] = old[f];
    else {
      added.push(f);
      next[f] = firstDay(f) ?? now.toISOString().slice(0, 10);
    }
  }
  const removed = Object.keys(old).filter((f) => !files.includes(f));
  return { next, added, removed };
}

// ---------------------------------------------------------------- komut

async function main(argv) {
  const check = argv.includes("--check");
  const dumpAt = argv.indexOf("--dump");
  const dump = dumpAt >= 0 ? resolve(argv[dumpAt + 1] ?? "sitemap-dump") : undefined;
  if (dump) mkdirSync(dump, { recursive: true });

  const learn = updateLearnPublished(
    readManifest(LEARN_PUBLISHED),
    learnChapterFiles(),
    (f) => gitFirstDay(`src/content/learn/${f}`),
    new Date(),
  );
  if (check && (learn.added.length || learn.removed.length)) {
    console.error(
      `sitemap: src/content/learn-published.json bölümlerle tutmuyor — eksik: ${learn.added.join(" ") || "-"} · fazla: ${learn.removed.join(" ") || "-"}`,
    );
    console.error("  düzeltmek için: npm run sitemap:dates");
    return 1;
  }
  if (!check && (learn.added.length || learn.removed.length || !existsSync(LEARN_PUBLISHED))) {
    writeFileSync(LEARN_PUBLISHED, serialize(learn.next));
    console.log(`sitemap: Learn yayın tarihleri yazıldı (${learn.added.length} yeni, ${learn.removed.length} silindi)`);
  }

  console.log("sitemap: üretim derlemesi…");
  build(ROOT);
  const xml = readFileSync(join(ROOT, ".next/server/app/sitemap.xml.body"), "utf8");
  const paths = sitemapPaths(xml);
  const server = await startServer(ROOT);
  let hashes;
  try {
    hashes = await collectHashes({ base: server.base, paths, dump });
  } finally {
    await server.stop();
  }

  const old = readManifest();
  const { next, changed, added, removed } = updateManifest(old, hashes, new Date());
  const list = (label, xs) => xs.length && console.log(`  ${label} (${xs.length}): ${xs.slice(0, 12).join(" ")}${xs.length > 12 ? " …" : ""}`);
  if (check) {
    if (!changed.length && !added.length && !removed.length) {
      console.log(`sitemap: ${hashes.size} adresin tarihi içerikle tutuyor (blog yazıları tarihlerini kendi alanlarından alır)`);
      return 0;
    }
    console.error("sitemap: src/content/sitemap-dates.json içerikle tutmuyor —");
    list("içeriği değişen", changed);
    list("dosyada olmayan", added);
    list("artık site haritasında olmayan", removed);
    console.error("  düzeltmek için: npm run sitemap:dates  (sonra src/content/sitemap-dates.json'u commit'le)");
    return 1;
  }
  writeFileSync(MANIFEST, serialize(next));
  console.log(`sitemap: ${hashes.size} adres · değişmeyen ${hashes.size - changed.length - added.length}`);
  list("içeriği değişti → tarih bugün", changed);
  list("yeni adres", added);
  list("silindi", removed);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (e) => {
      console.error(`sitemap: ${e.message}`);
      process.exit(1);
    },
  );
}
