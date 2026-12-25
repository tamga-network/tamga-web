import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { TONE } from "@/components/scenario-section";
import { getScenariosContent } from "@/content/scenarios";
import { getSectorsContent } from "@/content/sectors";

/*
 * Sektör dizini: her sektör bir başlık kartı; kapsamlı sayfası /sectors/<sektör>. Kurumlara gösterilen sayfa sektör sayfasıdır.
 * Tek tek örnekler (iş başvurusu, öğrenci indirimi…) /scenarios'ta listelenir.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const s = getSectorsContent(locale);
  return pageMeta(locale, "/sectors", s.meta);
}

export default async function SectorsPage({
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
      <div className="border-b border-border bg-tamga-grain">
        <div className="shell py-16 sm:py-20">
          <p className="eyebrow mb-4">{s.eyebrow}</p>
          <h1 className="max-w-4xl text-balance text-4xl font-semibold sm:text-5xl">{s.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-muted">{s.lead}</p>
          <div className="mt-8">
            <Button href="/scenarios" variant="outline">
              {s.examples}
            </Button>
          </div>
        </div>
      </div>

      <section className="shell py-14 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {c.verticals.map((v, i) => (
            <Reveal key={v.id} delay={(i % 2) * 0.06}>
              <Link
                href={{ pathname: "/sectors/[slug]", params: { slug: v.id } }}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface/50 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary"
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
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary">
                  {s.more}
                  <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <p className="shell pb-16 pt-4 text-center font-mono text-xs text-foreground-subtle">{c.note}</p>
    </>
  );
}
