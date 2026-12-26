import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Building2,
  Check,
  EyeOff,
  GraduationCap,
  Landmark,
  Minus,
  Plus,
  ScanLine,
  Ticket,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { SANDBOX_URL } from "@/lib/docs-nav";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import type { WalletMockData } from "@/components/scenario-visuals";
import { FlowLink, ROLE, RoleCard, type Role } from "@/components/role-kit";
import { getEducationContent, type EducationContent, type EduStatus } from "@/content/education";
import { getCareersContent } from "@/content/careers";
import { getTicketingContent } from "@/content/ticketing";
import { getPublicContent } from "@/content/public";
import { getScenariosContent } from "@/content/scenarios";
import { getSectorsContent } from "@/content/sectors";

/* Durum: bugün = dolu Gök, tasarımda = altın küçük vurgu, sonra = nötr. Renk yanında yazılı etiket her zaman vardır. */
const STATUS: Record<EduStatus, { pill: string; node: string }> = {
  today: { pill: "bg-primary/10 text-primary", node: "!border-primary bg-primary" },
  design: { pill: "bg-gold/15 text-foreground", node: "!border-gold bg-background" },
  later: { pill: "bg-surface text-foreground-muted", node: "!border-border-strong bg-background" },
};

const ROLES: Role[] = ["issuer", "holder", "verifier"];
const h2 = "text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]";
const lead = "max-w-3xl text-lg leading-relaxed text-foreground-muted";
const soft = "rounded-3xl border border-border bg-background-elevated shadow-e1 dark:border-transparent";

/** Cüzdandaki belge: hangi alan gösterilir, hangisi kapalı kalır. Temsilî örnek; değerler kurgusaldır. */
function CredentialCard({ data }: { data: WalletMockData }) {
  return (
    <div className="mx-auto w-full max-w-sm rounded-3xl border border-border bg-background-elevated p-7 shadow-e3 dark:border-transparent">
      <div className="flex items-start justify-between gap-4">
        <div className="grid gap-1">
          <span className="text-[13px] font-medium text-foreground-muted">
            {data.app} · <span lang="en">{data.cardLabel}</span>
          </span>
          <span className="font-serif text-xl font-semibold leading-tight tracking-[-0.01em]">{data.title}</span>
          <span className="text-[13px] text-foreground-muted" lang="en">
            {data.subtitle}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-foreground" lang="en">
          <BadgeCheck size={14} className="text-gold" aria-hidden />
          {data.badge}
        </span>
      </div>
      <ul className="m-0 mt-6 grid list-none gap-2 p-0">
        {data.rows.map((row) => {
          const hidden = row.tone === "hidden";
          return (
            <li
              key={row.k}
              className={`flex items-center justify-between gap-4 rounded-xl px-4 py-2.5 text-sm ${
                hidden ? "bg-surface text-foreground-muted" : "bg-dg-accent-soft text-foreground"
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                {hidden ? (
                  <EyeOff size={15} className="shrink-0 text-foreground-subtle" aria-hidden />
                ) : (
                  <Check size={15} strokeWidth={2.5} className="shrink-0 text-primary" aria-hidden />
                )}
                {row.k}
              </span>
              <span className={`text-right font-medium ${hidden ? "" : "text-foreground"}`} lang="en">
                {row.v}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 grid gap-1 border-t border-border pt-5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
          <ScanLine size={16} className="shrink-0 text-primary" aria-hidden /> {data.action}
        </span>
        <span className="text-[13px] text-foreground-muted" lang="en">
          {data.status}
        </span>
      </div>
    </div>
  );
}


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
 * Görsel dil ana sayfayla aynıdır (2026-12-26): yumuşak kartlar, yükseklik ölçeği, rol renkleri (role-kit.tsx), bölüm başına
 * tek fikir; ızgara zemini ve form kartı yoktur.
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
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="sig-glow absolute inset-0" />
        </div>
        <div className="shell relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[6fr_5fr] lg:gap-16">
          <div className="grid gap-6">
            <Link
              href="/sectors"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground-muted hover:text-primary"
            >
              <ArrowLeft size={15} aria-hidden />
              {getSectorsContent(locale).back}
            </Link>
            <p className="eyebrow">{c.eyebrow}</p>
            <h1 className="max-w-3xl text-balance text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[3.4rem]">
              {c.title}
            </h1>
            <p className="max-w-[52ch] text-lg leading-relaxed text-foreground-muted">{c.lead}</p>
            <div className="mt-1 flex flex-wrap gap-3">
              <Button href={`${SANDBOX_URL}/try?lang=${locale === "tr" ? "tr" : "en"}`}>{c.cta.try}</Button>
              <Button href="/join" variant="outline">
                {c.cta.join}
              </Button>
            </div>
          </div>
          {edu && <CredentialCard data={edu.wallet} />}
        </div>
      </section>

      {/* üç bakış: her taraf kendi rol rengiyle */}
      <section className="shell grid gap-12 py-16 sm:py-24">
        <h2 className={h2}>{c.viewsTitle}</h2>
        {edu && (
          <ol className="m-0 grid list-none gap-3 p-0 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-2">
            {edu.flow.slice(0, 3).flatMap((n, i) => {
              const Icon = icons[i] ?? Building2;
              const card = (
                <li key={n.label}>
                  <RoleCard role={ROLES[i]} icon={<Icon size={28} strokeWidth={1.5} />} title={n.label} sub={n.sub} className="lg:!min-h-[11rem]" />
                </li>
              );
              return i < 2 ? [card, <FlowLink key={`${n.label}-link`} lift="lg:pt-[4.9rem]" />] : [card];
            })}
          </ol>
        )}
        <div className="grid gap-5 md:grid-cols-3">
          {c.views.map((v, i) => (
            <Reveal key={v.who} delay={i * 0.06} className={`grid h-full content-start gap-4 p-8 ${soft}`}>
              <p className="m-0 inline-flex items-center gap-2.5 text-sm font-semibold text-foreground-muted">
                <span className={`size-2.5 rounded-full ${ROLE[ROLES[i] ?? "issuer"].dot}`} aria-hidden />
                {v.who}
              </p>
              <h3 className="font-serif text-xl font-semibold leading-tight tracking-[-0.01em] text-foreground">{v.title}</h3>
              <ul className="m-0 grid list-none gap-2.5 p-0">
                {v.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-foreground-muted">
                    <Check size={16} strokeWidth={2.5} className="mt-1 shrink-0 text-primary" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* adım adım yol */}
      <section className="border-y border-border bg-surface/50">
        <div className="shell grid gap-12 py-16 sm:py-24">
          <div className="grid gap-4">
            <h2 className={h2}>{c.journeyTitle}</h2>
            <p className={lead}>{c.journeyLead}</p>
          </div>
          <ol className="relative m-0 grid max-w-4xl list-none gap-5 border-l-2 !border-gok-300 p-0 pl-7 sm:pl-10 dark:!border-gok-700">
            {c.journey.map((j, i) => (
              <li key={j.title} className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-[calc(1.75rem+0.5rem)] top-7 size-3.5 rounded-full border-2 sm:-left-[calc(2.5rem+0.5rem)] ${STATUS[j.status].node}`}
                />
                <Reveal delay={i * 0.04} className={`grid gap-2.5 p-6 sm:p-7 ${soft}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm font-semibold text-foreground-muted">{j.stage}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS[j.status].pill}`}>
                      {c.statusLabels[j.status] ?? c.statusLabels.later}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold leading-tight tracking-[-0.01em] text-foreground">{j.title}</h3>
                  <p className="m-0 max-w-3xl text-[15px] leading-relaxed text-foreground-muted">{j.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ağın kattığı */}
      <section className="bg-ink-band text-ink-band-fg">
        <div className="shell grid gap-12 py-16 sm:py-24">
          <div className="grid gap-4">
            <h2 className={`${h2} !text-ink-band-fg`}>{c.networkTitle}</h2>
            <p className="max-w-3xl text-lg leading-relaxed text-ink-band-muted">{c.networkLead}</p>
          </div>
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {c.network.map((n) => (
              <div key={n.k} className="grid content-start gap-2.5 border-t border-ink-band-line pt-5">
                <h3 className="flex items-baseline gap-3 font-serif text-lg font-semibold !text-ink-band-fg">
                  <span className="size-2 shrink-0 -translate-y-0.5 rounded-full bg-gold-bright" aria-hidden />
                  {n.k}
                </h3>
                <p className="m-0 text-[15px] leading-relaxed text-ink-band-muted">{n.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* mevcut sistemler + küçük başlangıç */}
      <section className="shell grid gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-12">
        <div className="grid content-start gap-6">
          <div className="grid gap-4">
            <h2 className={h2}>{c.connectTitle}</h2>
            <p className="text-[17px] leading-relaxed text-foreground-muted">{c.connectLead}</p>
          </div>
          <dl className={`m-0 grid divide-y divide-border px-7 py-2 ${soft}`}>
            <div className="hidden grid-cols-[0.8fr_1.2fr] gap-4 py-3 text-[13px] font-semibold text-foreground-muted sm:grid">
              <span>{c.connectHead.yours}</span>
              <span>{c.connectHead.how}</span>
            </div>
            {c.connect.map((k) => (
              <div key={k.k} className="grid gap-1 py-4 sm:grid-cols-[0.8fr_1.2fr] sm:gap-4">
                <dt className="font-semibold text-foreground">{k.k}</dt>
                <dd className="m-0 text-[15px] leading-relaxed text-foreground-muted">{k.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid content-start gap-6">
          <div className="grid gap-4">
            <h2 className={h2}>{c.startTitle}</h2>
            <p className="text-[17px] leading-relaxed text-foreground-muted">{c.startLead}</p>
          </div>
          <ol className="m-0 grid list-none gap-3 p-0">
            {c.start.map((s, i) => (
              <li key={s.k} className={`grid grid-cols-[auto_minmax(0,1fr)] gap-4 px-6 py-5 ${soft}`}>
                <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-contrast" aria-hidden>
                  {i + 1}
                </span>
                <span className="grid gap-1">
                  <span className="font-semibold text-foreground">{s.k}</span>
                  <span className="text-[15px] leading-relaxed text-foreground-muted">{s.v}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <Button href={`${SANDBOX_URL}${demoPath}?lang=${locale === "tr" ? "tr" : "en"}`} variant="outline">
              {c.shopLabel}
            </Button>
          </div>
        </div>
      </section>

      {/* ne hazır, ne değil */}
      <section className="border-y border-border bg-surface/50">
        <div className="shell grid gap-10 py-16 sm:py-24">
          <h2 className={h2}>{c.statusTitle}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className={`grid content-start gap-5 p-8 ${soft}`}>
              <p className="m-0 inline-flex items-center gap-3 font-serif text-xl font-semibold text-foreground">
                <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-contrast" aria-hidden>
                  <Check size={20} strokeWidth={2.5} />
                </span>
                {c.readyLabel}
              </p>
              <ul className="m-0 grid list-none gap-3 p-0">
                {c.ready.map((r) => (
                  <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                    <Check className="mt-1 shrink-0 text-primary" size={16} strokeWidth={2.5} aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid content-start gap-5 rounded-3xl border border-dashed !border-border-strong bg-transparent p-8">
              <p className="m-0 inline-flex items-center gap-3 font-serif text-xl font-semibold text-foreground">
                <span className="grid size-10 place-items-center rounded-xl bg-gold/15 text-gold" aria-hidden>
                  <Minus size={20} strokeWidth={2.5} />
                </span>
                {c.notYetLabel}
              </p>
              <ul className="m-0 grid list-none gap-3 p-0">
                {c.notYet.map((r) => (
                  <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-foreground-muted">
                    <Minus className="mt-1 shrink-0 text-foreground-subtle" size={16} aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* sık sorulanlar */}
      <section className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <h2 className={h2}>{c.faqTitle}</h2>
        <div className={`divide-y divide-border px-7 py-2 ${soft}`}>
          {c.faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-foreground">
                {f.q}
                <Plus size={18} aria-hidden className="mt-0.5 shrink-0 text-primary transition-transform group-open:rotate-45" />
              </summary>
              <p className="m-0 mt-3 text-[15px] leading-relaxed text-foreground-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* kapanış */}
      <section className="shell pb-8">
        <div className="grid gap-5 rounded-3xl bg-primary p-8 text-primary-contrast shadow-e3 sm:p-12">
          <h2 className={`${h2} !text-primary-contrast`}>{c.closing.title}</h2>
          <p className="m-0 max-w-2xl text-[17px] leading-relaxed text-primary-contrast/85">{c.closing.body}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href={mailto}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary-contrast px-5 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
            >
              {c.closing.button}
            </a>
            <Link
              href="/join"
              className="inline-flex min-h-11 items-center justify-center rounded-md border !border-primary-contrast/60 px-5 text-sm font-semibold text-primary-contrast transition-colors hover:border-primary-contrast"
            >
              {c.cta.join}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
