import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import localFont from "next/font/local";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Link } from "@/i18n/navigation";
import { TONE } from "@/components/scenario-section";
import { scenarioLabel } from "@/lib/scenario-labels";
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
 * Senaryolar dizini: her sektör bir başlık; ayrıntısı kendi sayfasında (/scenarios/<sektör>). Kurumlara gösterilen sayfa
 * sektörün ayrıntı sayfasıdır; görseller ve videolar oraya eklenir.
 */
export default async function ScenariosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getScenariosContent(locale);

  return (
    <>
      <ScenariosHero c={c} />

      <section className="shell py-14 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {c.verticals.map((v, i) => (
            <Reveal key={v.id} delay={(i % 2) * 0.06}>
              <Link
                href={{ pathname: "/scenarios/[slug]", params: { slug: v.id } }}
                id={v.id}
                className="group flex h-full scroll-mt-20 flex-col rounded-xl border border-border bg-surface/50 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-serif text-2xl font-semibold">{v.name}</h2>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide ${TONE[v.tone]}`}
                  >
                    {v.badge}
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-foreground-muted">{v.intro}</p>
                <ul className="mt-4 space-y-1.5">
                  {v.scenarios.slice(0, 4).map((s) => (
                    <li key={s.title} className="flex gap-2 text-sm leading-relaxed text-foreground-muted">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
                      {s.title}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary">
                  {scenarioLabel("more", locale)}
                  <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <p className="shell pb-16 pt-4 text-center font-mono text-xs text-foreground-subtle">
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
