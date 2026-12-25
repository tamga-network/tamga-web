import type { Locale } from "@/i18n/routing";
import { WHITEPAPER_INTRO, type WhitepaperIntroData } from "./whitepaper.generated";

/*
 * /whitepaper tanıtım sayfası: whitepaper sürüm 1.0 (Aralık 2026, genişletilmiş baskının gözden geçirilmiş hâli; ilk genişletilmiş baskı Kasım 2026) dört dilde PDF olarak yayımlanır
 * (public/whitepaper-<dil>.pdf; basım publications/md2typ.mjs + publications/build.ps1). Başlık, özet, bölüm listesi ve atıf
 * whitepaper.generated.ts'ten (scripts/whitepaper-intro.mjs ile Markdown kaynağından üretilir); burada yalnız sayfa
 * etiketleri ve PDF bilgileri durur. Sayfa sayıları ve boyutlar PDF'lerden ölçüldü — PDF yeniden basılınca güncelle.
 * Eski kısa whitepaper'ın tam metni (whitepaper.tsx) 2026-11-04'te kaldırıldı (git geçmişinde).
 */

export const WHITEPAPER_LOCALES = ["en", "tr", "tk", "az"] as const;

/** PDF sayfa sayısı ve boyutu (KB). */
export const WHITEPAPER_PDF: Record<Locale, { pages: number; sizeKb: number }> = {
  en: { pages: 143, sizeKb: 2555 },
  tr: { pages: 132, sizeKb: 2515 },
  tk: { pages: 142, sizeKb: 2634 },
  az: { pages: 139, sizeKb: 2573 },
};

export const whitepaperPdf = (lang: string) => `/whitepaper-${lang}.pdf`;

/** Yayın ayı (JSON-LD datePublished). */
export const WHITEPAPER_DATE = "2026-12";

/**
 * Baskıya ait alan: PDF'lerin basıldığı andaki `@tamga-network/*` npm sürümü (PDF metni "npm'de … deneme sürümüyle
 * yayımlanmıştır" der). Yalnız PDF yeniden basılınca değişir; her paket sürümünde baskı yenilenmez. Sayfa, güncel sürümü
 * `NPM_VERSION`'dan (src/lib/package-version.ts) ayrıca gösterir; ikisi aynıysa yalnız güncel sürüm görünür.
 */
export const WHITEPAPER_PRINT_NPM_VERSION: string = "0.14.0";

type Ui = {
  /** Arama sonucu başlığı. */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  mastheadSub: string;
  version: string;
  pages: (n: number) => string;
  /** Baskı anındaki paket sürümü (künyenin altındaki küçük not). */
  packagesAtPrint: (v: string) => string;
  /** Güncel paket sürümü etiketi; ardından sürüm /sdk bağlantısı olarak gelir. */
  packagesCurrent: string;
  open: string;
  download: string;
  otherLanguages: string;
  opensNewTab: string;
  contents: string;
  contentsNote: string;
  chapters: string;
  appendices: string;
  citeAs: string;
  license: string;
  licenseText: string;
  linkManifesto: string;
  linkLearn: string;
};

const UI: Record<Locale, Ui> = {
  en: {
    metaTitle: "Whitepaper: how the network works and why",
    metaDescription:
      "Tamga Network whitepaper 1.0 (December 2026): how the digital trust network for the Turkic world works and why it was built this way. 24 chapters, 4 languages.",
    eyebrow: "Whitepaper",
    mastheadSub: "v1.0 · December 2026",
    version: "Version",
    pages: (n) => `${n} pages`,
    packagesAtPrint: (v) => `When this edition was prepared, the open packages were at ${v} on npm.`,
    packagesCurrent: "Current package version",
    open: "Open PDF",
    download: "Download",
    otherLanguages: "Other languages",
    opensNewTab: "opens in a new tab",
    contents: "Contents",
    contentsNote: "Twenty-four chapters and five appendices. The full text is in the PDF.",
    chapters: "Chapters",
    appendices: "Appendices",
    citeAs: "Cite as",
    license: "Licence",
    licenseText: "You may share and adapt this work, including commercially, as long as you give credit.",
    linkManifesto: "Read the manifesto →",
    linkLearn: "Learn the concepts from scratch →",
  },
  tr: {
    metaTitle: "Whitepaper: ağ nasıl çalışır, neden böyle",
    metaDescription:
      "Tamga Network whitepaper'ı 1.0 (Aralık 2026): Türk dünyası için dijital güven ağı nasıl çalışır, neden böyle kuruldu. Yirmi dört bölüm, dört dilde PDF.",
    eyebrow: "Whitepaper",
    mastheadSub: "v1.0 · Aralık 2026",
    version: "Sürüm",
    pages: (n) => `${n} sayfa`,
    packagesAtPrint: (v) => `Bu baskı hazırlandığında açık paketler npm'de ${v} sürümündeydi.`,
    packagesCurrent: "Güncel paket sürümü",
    open: "PDF'i aç",
    download: "İndir",
    otherLanguages: "Diğer diller",
    opensNewTab: "yeni sekmede açılır",
    contents: "İçindekiler",
    contentsNote: "Yirmi dört bölüm ve beş ek. Metnin tamamı PDF'te.",
    chapters: "Bölümler",
    appendices: "Ekler",
    citeAs: "Atıf",
    license: "Lisans",
    licenseText: "Kaynak gösterildiği sürece ticari amaçla da paylaşılabilir ve uyarlanabilir.",
    linkManifesto: "Manifestoyu oku →",
    linkLearn: "Kavramları sıfırdan öğren →",
  },
  tk: {
    metaTitle: "Whitepaper: tor nähili işleýär we näme üçin",
    metaDescription:
      "Tamga Network whitepaper-i 1.0 (Dekabr 2026): türki dünýäsi üçin sanly ynam tory nähili işleýär we näme üçin şeýle guruldy. Ýigrimi dört bölüm, dört dilde PDF.",
    eyebrow: "Whitepaper",
    mastheadSub: "v1.0 · Dekabr 2026",
    version: "Wersiýa",
    pages: (n) => `${n} sahypa`,
    packagesAtPrint: (v) => `Bu neşir taýýarlananda açyk paketler npm-de ${v} wersiýasyndady.`,
    packagesCurrent: "Häzirki paket wersiýasy",
    open: "PDF-i aç",
    download: "Ýükle",
    otherLanguages: "Beýleki diller",
    opensNewTab: "täze goýmada açylýar",
    contents: "Mazmuny",
    contentsNote: "Ýigrimi dört bölüm we bäş goşmaça. Doly tekst PDF-de.",
    chapters: "Bölümler",
    appendices: "Goşmaçalar",
    citeAs: "Salgylanma",
    license: "Ygtyýarnama",
    licenseText: "Çeşme görkezilse, söwda maksady bilen hem paýlaşyp we uýgunlaşdyryp bolýar.",
    linkManifesto: "Manifesti oka →",
    linkLearn: "Düşünjeleri başdan öwren →",
  },
  az: {
    metaTitle: "Whitepaper: şəbəkə necə işləyir və niyə",
    metaDescription:
      "Tamga Network whitepaper-i 1.0 (Dekabr 2026): Türk dünyası üçün rəqəmsal etibar şəbəkəsi necə işləyir və niyə belə qurulub. İyirmi dörd fəsil, dörd dildə PDF.",
    eyebrow: "Whitepaper",
    mastheadSub: "v1.0 · Dekabr 2026",
    version: "Versiya",
    pages: (n) => `${n} səhifə`,
    packagesAtPrint: (v) => `Bu nəşr hazırlananda açıq paketlər npm-də ${v} versiyasında idi.`,
    packagesCurrent: "Cari paket versiyası",
    open: "PDF-i aç",
    download: "Yüklə",
    otherLanguages: "Digər dillər",
    opensNewTab: "yeni tabda açılır",
    contents: "Mündəricat",
    contentsNote: "İyirmi dörd fəsil və beş əlavə. Tam mətn PDF-dədir.",
    chapters: "Fəsillər",
    appendices: "Əlavələr",
    citeAs: "İstinad",
    license: "Lisenziya",
    licenseText: "Mənbə göstərildiyi halda kommersiya məqsədilə də paylaşıla və uyğunlaşdırıla bilər.",
    linkManifesto: "Manifesti oxuyun →",
    linkLearn: "Anlayışları sıfırdan öyrənin →",
  },
};

export type WhitepaperPage = WhitepaperIntroData & { ui: Ui; lang: Locale; pdf: { pages: number; sizeKb: number } };

export function getWhitepaperPage(locale: string): WhitepaperPage {
  const lang: Locale = (WHITEPAPER_LOCALES as readonly string[]).includes(locale) ? (locale as Locale) : "en";
  return { ...WHITEPAPER_INTRO[lang]!, ui: UI[lang], lang, pdf: WHITEPAPER_PDF[lang] };
}
