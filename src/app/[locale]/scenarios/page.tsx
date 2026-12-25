import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui";
import { SANDBOX_URL } from "@/lib/docs-nav";
import { Link } from "@/i18n/navigation";
import { TONE } from "@/components/scenario-section";
import { getSectorsContent } from "@/content/sectors";
import { getScenariosContent, type ScenariosContent } from "@/content/scenarios";
import type { Locale } from "@/i18n/routing";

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

      {c.verticals.map((v) => (
        <section
          key={v.id}
          id={v.id}
          className="scroll-mt-20 border-b border-border py-12 sm:py-14"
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

      {/* Sektör dizinine girmeyen tek örnek: kimlik belgesine dayanır, yalnız sandbox'ta örnek kişiyle çalışır (sektör sayfası yok). */}
      <section id="sandbox-only" className="scroll-mt-20 py-12 sm:py-14">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{c.sandboxOnly.heading}</h2>
              <span className="rounded-full border border-gold/40 bg-gold/5 px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide text-gold">
                {c.sandboxOnly.label}
              </span>
            </div>
            <p className="mt-4 max-w-2xl leading-relaxed text-foreground-muted">{c.sandboxOnly.lead}</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Reveal>
              <article className="flex h-full flex-col rounded-xl border border-border bg-surface/50 p-5">
                <h3 className="font-semibold leading-snug">{c.sandboxOnly.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{c.sandboxOnly.body}</p>
                <div className="mt-auto pt-5">
                  <Button href={`${SANDBOX_URL}/verify/hotel?lang=${locale === "tr" ? "tr" : "en"}`} variant="outline">
                    {c.sandboxOnly.cta}
                  </Button>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <p className="shell pb-16 pt-10 text-center font-mono text-xs text-foreground-subtle">
        {c.note}
      </p>
    </>
  );
}

/* Giriş bandı sektörler sayfasıyla aynıdır (2026-12-25): sakin, tema uyumlu. Önceki hareketli harf zemini (tuval animasyonu)
   2026-12-26'da silindi. */
function ScenariosHero({ c }: { c: ScenariosContent }) {
  return (
    <section className="border-b border-border bg-tamga-grain">
      <div className="shell py-16 sm:py-20">
        <p className="eyebrow mb-4">{c.eyebrow}</p>
        <h1 className="max-w-4xl text-balance text-4xl font-semibold sm:text-5xl">{c.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-muted">{c.intro}</p>
      </div>
    </section>
  );
}
