import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui";
import { VerticalSection, TONE } from "@/components/scenario-section";
import { CareersView, EducationView, EventsView, PublicView } from "@/components/education-view";
import { getScenariosContent } from "@/content/scenarios";
import { getEducationContent } from "@/content/education";
import { getCareersContent } from "@/content/careers";
import { getTicketingContent } from "@/content/ticketing";
import { getPublicContent } from "@/content/public";
import { getSectorsContent } from "@/content/sectors";

/*
 * Sektör sayfası (/sectors/<sektör>). Kendi görünümü olan sektör (bugün: eğitim, kariyer, etkinlik, kamu) onu kullanır; ötekiler senaryolar
 * içeriğindeki bölümüyle açılır ve ayrıntılı çalışması hazırlandıkça kendi görünümüne geçer (DETAIL'e eklenir).
 */
const DETAIL: Record<
  string,
  { meta: (locale: string) => { title: string; description: string }; View: (p: { locale: string }) => React.ReactNode }
> = {
  education: { meta: (l) => getEducationContent(l).meta, View: EducationView },
  careers: { meta: (l) => getCareersContent(l).meta, View: CareersView },
  events: { meta: (l) => getTicketingContent(l).meta, View: EventsView },
  public: { meta: (l) => getPublicContent(l).meta, View: PublicView },
};

export const dynamicParams = false;

export function generateStaticParams() {
  const ids = getScenariosContent(routing.defaultLocale).verticals.map((v) => v.id);
  return routing.locales.flatMap((locale) => ids.map((slug) => ({ locale, slug })));
}

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = getScenariosContent(locale);
  const v = c.verticals.find((x) => x.id === slug);
  if (!v) return {};
  const meta = DETAIL[slug]
    ? DETAIL[slug].meta(locale)
    : { title: `${v.name}: ${getSectorsContent(locale).meta.title}`, description: v.intro };
  return pageMeta(locale, `/sectors/${slug}`, meta);
}

export default async function SectorPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const c = getScenariosContent(locale);
  const v = c.verticals.find((x) => x.id === slug);
  if (!v) notFound();
  const s = getSectorsContent(locale);

  const Detail = DETAIL[slug]?.View;
  if (Detail) return <Detail locale={locale} />;

  return (
    <>
      <div className="border-b border-border bg-tamga-grain">
        <div className="shell py-16 sm:py-20">
          <Link
            href="/sectors"
            className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-foreground-subtle hover:text-primary"
          >
            <ArrowLeft size={14} aria-hidden />
            {s.back}
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-balance text-4xl font-semibold sm:text-5xl">{v.name}</h1>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide ${TONE[v.tone]}`}
            >
              {v.badge}
            </span>
          </div>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-muted">{v.intro}</p>
        </div>
      </div>

      <VerticalSection v={v} labels={c.statusLabels} bare />

      <div className="shell flex flex-wrap items-center justify-between gap-4 pb-16">
        <p className="font-mono text-xs text-foreground-subtle">{c.note}</p>
        <Button href="/sectors" variant="outline">
          {s.back}
        </Button>
      </div>
    </>
  );
}
