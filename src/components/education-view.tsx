import {
  ArrowLeft,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  Landmark,
  Minus,
  ScanLine,
  Ticket,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { SANDBOX_URL } from "@/lib/docs-nav";
import { Link } from "@/i18n/navigation";
import { Button, Card } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { WalletMock, FlowStrip } from "@/components/scenario-visuals";
import { getEducationContent, type EducationContent, type EduStatus } from "@/content/education";
import { getCareersContent } from "@/content/careers";
import { getTicketingContent } from "@/content/ticketing";
import { getPublicContent } from "@/content/public";
import { getScenariosContent } from "@/content/scenarios";
import { getSectorsContent } from "@/content/sectors";

const STATUS: Record<EduStatus, string> = {
  today: "border-primary/40 bg-primary/10 text-primary",
  later: "border-border-strong bg-surface text-foreground-subtle",
  design: "border-gold/40 bg-gold/5 text-gold",
};

/** Eğitim sektörünün ayrıntı sayfası (/sectors/education): bir üniversiteye gösterilen sayfa. */
export function EducationView({ locale }: { locale: string }) {
  return (
    <SectorDetailView
      locale={locale}
      c={getEducationContent(locale)}
      vertical="education"
      icons={[Building2, GraduationCap, ScanLine]}
      demoPath="/shop"
    />
  );
}

/** Kariyer ve işe alım sayfası (/sectors/careers): bir işverene ya da kariyer sitesine gösterilen sayfa. */
export function CareersView({ locale }: { locale: string }) {
  return (
    <SectorDetailView
      locale={locale}
      c={getCareersContent(locale)}
      vertical="careers"
      icons={[Briefcase, UserRound, ScanLine]}
      demoPath="/verify/diploma"
    />
  );
}

/** Etkinlik ve bilet sayfası (/sectors/events): bir organizatöre ya da bilet satıcısına gösterilen sayfa. */
export function EventsView({ locale }: { locale: string }) {
  return (
    <SectorDetailView
      locale={locale}
      c={getTicketingContent(locale)}
      vertical="events"
      icons={[Ticket, UserRound, ScanLine]}
      demoPath="/verify/ticket"
    />
  );
}

/**
 * Belediye ve kamu sayfası (/sectors/public): bir belediyeye ya da kamu kurumuna gösterilen sayfa. Sandbox'ta belediye
 * senaryosu yoktur; düğme aynı kalıbı (tek soru, ad paylaşılmaz) gösteren öğrenci indirimi kontrolüne (kurgusal mağaza, yalnız öğrencilik durumu) gider.
 */
export function PublicView({ locale }: { locale: string }) {
  return (
    <SectorDetailView
      locale={locale}
      c={getPublicContent(locale)}
      vertical="public"
      icons={[Landmark, UserRound, ScanLine]}
      demoPath="/verify/student"
    />
  );
}

/**
 * Sektör ayrıntı sayfasının ortak görünümü: giriş, üç bakış, adım adım yol, ağın kattığı, bağlantı + küçük başlangıç,
 * ne hazır / ne değil, sık sorulanlar, kapanış. İçerik sektörün kendi dosyasından gelir (aynı biçim: EducationContent).
 */
function SectorDetailView({
  locale,
  c,
  vertical,
  icons,
  demoPath,
}: {
  locale: string;
  c: EducationContent;
  /** Senaryolar içeriğindeki sektör kimliği: cüzdan görseli ve rol şeridi oradan gelir (tek kaynak). */
  vertical: string;
  icons: LucideIcon[];
  /** "Küçük başlayın" altındaki düğmenin sandbox yolu */
  demoPath: string;
}) {
  const edu = getScenariosContent(locale).verticals.find((v) => v.id === vertical);
  const mailto = `mailto:${c.closing.mail}?subject=${encodeURIComponent(c.closing.subject)}`;

  return (
    <>
      {/* giriş */}
      <div className="border-b border-border bg-tamga-grain">
        <div className="shell grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Link
              href="/sectors"
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-foreground-subtle hover:text-primary"
            >
              <ArrowLeft size={14} aria-hidden />
              {getSectorsContent(locale).back}
            </Link>
            <p className="eyebrow mb-4">{c.eyebrow}</p>
            <h1 className="max-w-3xl text-balance text-4xl font-semibold sm:text-5xl">{c.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-muted">{c.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`${SANDBOX_URL}/try?lang=${locale === "tr" ? "tr" : "en"}`}>{c.cta.try}</Button>
              <Button href="/join" variant="outline">
                {c.cta.join}
              </Button>
            </div>
          </div>
          {edu && (
            <div className="mx-auto w-full max-w-sm">
              <WalletMock data={edu.wallet} />
            </div>
          )}
        </div>
      </div>

      {/* üç bakış */}
      <section className="shell py-16 sm:py-20">
        <h2 className="text-2xl font-semibold sm:text-3xl">{c.viewsTitle}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {c.views.map((v, i) => {
            const Icon = icons[i] ?? Building2;
            return (
              <Reveal key={v.who} delay={i * 0.06}>
                <Card className="h-full">
                  <Icon className="text-primary" size={26} aria-hidden />
                  <p className="mono-label mt-4 text-gold">{v.who}</p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{v.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {v.items.map((it) => (
                      <li key={it} className="flex gap-2 text-sm leading-relaxed text-foreground-muted">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </div>
        {edu && (
          <div className="mt-10">
            <FlowStrip nodes={edu.flow} />
          </div>
        )}
      </section>

      {/* öğrenci yolculuğu */}
      <section className="border-y border-border bg-background-elevated/40">
        <div className="shell py-16 sm:py-20">
          <h2 className="text-2xl font-semibold sm:text-3xl">{c.journeyTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground-muted">{c.journeyLead}</p>
          <ol className="relative mt-10 space-y-6 border-l border-border-strong pl-6 sm:pl-8">
            {c.journey.map((j, i) => (
              <li key={j.title} className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-[calc(1.5rem+0.4rem)] top-1.5 h-3 w-3 rotate-45 border sm:-left-[calc(2rem+0.4rem)] ${
                    j.status === "today"
                      ? "border-primary bg-primary"
                      : j.status === "design"
                        ? "border-gold bg-background"
                        : "border-border-strong bg-background"
                  }`}
                />
                <Reveal delay={i * 0.04}>
                  <div className="rounded-xl border border-border bg-background/70 p-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="mono-label text-gold">{j.stage}</span>
                      <span
                        className={`rounded-full border px-2 py-px font-mono text-[0.65rem] uppercase tracking-wide ${STATUS[j.status]}`}
                      >
                        {c.statusLabels[j.status] ?? c.statusLabels.later}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-foreground">{j.title}</h3>
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-foreground-muted">{j.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ağın kattığı */}
      <section className="bg-ink-band text-ink-band-fg">
        <div className="shell py-16 sm:py-20">
          <h2 className="text-2xl font-semibold !text-ink-band-fg sm:text-3xl">{c.networkTitle}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-band-muted">{c.networkLead}</p>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.network.map((n) => (
              <div key={n.k} className="border-t border-ink-band-line pt-5">
                <h3 className="font-semibold !text-ink-band-fg">{n.k}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-band-muted">{n.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* mevcut sistemler + küçük başlangıç */}
      <section className="shell grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">{c.connectTitle}</h2>
          <p className="mt-4 leading-relaxed text-foreground-muted">{c.connectLead}</p>
          <dl className="mt-6 divide-y divide-border rounded-lg border border-border">
            <div className="grid grid-cols-[0.8fr_1.2fr] gap-4 bg-surface/60 px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-wide text-foreground-subtle">
              <span>{c.connectHead.yours}</span>
              <span>{c.connectHead.how}</span>
            </div>
            {c.connect.map((k) => (
              <div key={k.k} className="grid gap-1 px-4 py-3 sm:grid-cols-[0.8fr_1.2fr] sm:gap-4">
                <dt className="font-medium text-foreground">{k.k}</dt>
                <dd className="text-sm leading-relaxed text-foreground-muted">{k.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">{c.startTitle}</h2>
          <p className="mt-4 leading-relaxed text-foreground-muted">{c.startLead}</p>
          <ol className="mt-6 space-y-3">
            {c.start.map((s) => (
              <li key={s.k} className="rounded-lg border border-border bg-surface/50 px-4 py-3">
                <p className="font-mono text-xs uppercase tracking-wide text-primary">{s.k}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground-muted">{s.v}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={`${SANDBOX_URL}${demoPath}?lang=${locale === "tr" ? "tr" : "en"}`} variant="outline">
              {c.shopLabel}
            </Button>
          </div>
        </div>
      </section>

      {/* ne hazır, ne değil */}
      <section className="border-y border-border bg-background-elevated/40">
        <div className="shell py-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">{c.statusTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-background/70 p-6">
              <p className="mono-label text-primary">{c.readyLabel}</p>
              <ul className="mt-4 space-y-3">
                {c.ready.map((r) => (
                  <li key={r} className="flex gap-3 text-sm leading-relaxed text-foreground">
                    <Check className="mt-0.5 shrink-0 text-primary" size={16} aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-6">
              <p className="mono-label text-gold">{c.notYetLabel}</p>
              <ul className="mt-4 space-y-3">
                {c.notYet.map((r) => (
                  <li key={r} className="flex gap-3 text-sm leading-relaxed text-foreground-muted">
                    <Minus className="mt-0.5 shrink-0 text-foreground-subtle" size={16} aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* sık sorulanlar */}
      <section className="shell py-16 sm:py-20">
        <h2 className="text-2xl font-semibold sm:text-3xl">{c.faqTitle}</h2>
        <div className="mt-8 max-w-3xl divide-y divide-border rounded-lg border border-border">
          {c.faq.map((f) => (
            <details key={f.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
                {f.q}
                <span aria-hidden className="font-mono text-foreground-subtle transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* kapanış */}
      <section className="shell pb-20">
        <div className="rounded-xl border border-border border-l-[3px] border-l-primary bg-primary/5 p-8">
          <h2 className="text-2xl font-semibold">{c.closing.title}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-foreground-muted">{c.closing.body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={mailto}>{c.closing.button}</Button>
            <Button href="/join" variant="outline">
              {c.cta.join}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
