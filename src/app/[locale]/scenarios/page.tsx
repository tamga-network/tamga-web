import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import localFont from "next/font/local";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Link } from "@/i18n/navigation";
import { TONE } from "@/components/scenario-section";
import { getSectorsContent } from "@/content/sectors";
import { LetterGlitch } from "@/components/letter-glitch";
import { getScenariosContent, type ScenariosContent } from "@/content/scenarios";
import type { Locale } from "@/i18n/routing";

// Old Turkic (Orkhon) runiform script — used as the glitch backdrop on the hero.
// Orhun yazısı: kendi kopyamız (src/fonts, OFL 1.1), yalnız Old Turkic blok (U+10C00–10C4F).
const orkhon = localFont({
  src: "../../../fonts/noto-sans-old-turkic-400.woff2",
  weight: "400",
  display: "swap",
  preload: false,
});
const ORKHON_CHARS = Array.from({ length: 0x10c49 - 0x10c00 }, (_, i) =>
  String.fromCodePoint(0x10c00 + i),
).join("");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = getScenariosContent(locale);
  return pageMeta(locale, "/scenarios", { title: c.meta.title, description: c.meta.description });
}

/*
 * Senaryolar: tek tek örnekler (iş başvurusu, öğrenci indirimi, kapıda bilet…), sektörüne göre gruplu. Sektörün kapsamlı
 * sayfası /sectors/<sektör>. Bir örneğin ayrıntılı çalışması hazırlandığında kendi sayfası /scenarios/<örnek> olarak açılır;
 * o adlar sektör kimlikleriyle çakışmamalıdır (next.config.ts'teki yönlendirmeler).
 */
export default async function ScenariosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getScenariosContent(locale);
  const s = getSectorsContent(locale);

  return (
    <>
      <ScenariosHero c={c} />

      {c.verticals.map((v, vi) => (
        <section
          key={v.id}
          id={v.id}
          className={`scroll-mt-20 py-12 sm:py-14 ${vi < c.verticals.length - 1 ? "border-b border-border" : ""}`}
        >
          <div className="shell">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{v.name}</h2>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide ${TONE[v.tone]}`}
                  >
                    {v.badge}
                  </span>
                </div>
                <Link
                  href={{ pathname: "/sectors/[slug]", params: { slug: v.id } }}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
                >
                  {s.sectorPage}
                  <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {v.scenarios.map((x, i) => (
                <Reveal key={x.title} delay={(i % 3) * 0.05}>
                  <article className="flex h-full flex-col rounded-xl border border-border bg-surface/50 p-5">
                    {x.status && (
                      <span className="font-mono text-[0.65rem] uppercase tracking-wide text-foreground-subtle">
                        {c.statusLabels[x.status]}
                      </span>
                    )}
                    <h3 className="mt-2 font-semibold leading-snug">{x.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{x.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <p className="shell pb-16 pt-10 text-center font-mono text-xs text-foreground-subtle">
        {c.note}
      </p>
    </>
  );
}

function ScenariosHero({ c }: { c: ScenariosContent }) {
  return (
    <section className={`relative overflow-hidden border-b border-border bg-[#0b0b0c] ${orkhon.className}`}>
      {/* glitching Old Turkic (Orkhon) script backdrop (canvas, dark) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(120%_105%_at_50%_0%,#000_35%,transparent_82%)]"
      >
        <LetterGlitch
          glitchColors={["#1E5A78", "#E0BF6F", "#6FB3D2"]}
          characters={ORKHON_CHARS}
          fontFamily={orkhon.style.fontFamily}
        />
      </div>
      {/* readability scrim */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#0b0b0c]/45" />

      <div className="shell relative z-10 py-16 sm:py-20">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-gold-bright">
          {c.eyebrow}
        </p>
        <h1 className="max-w-4xl text-balance text-4xl font-semibold !text-white sm:text-5xl">
          {c.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
          {c.intro}
        </p>
      </div>
    </section>
  );
}
