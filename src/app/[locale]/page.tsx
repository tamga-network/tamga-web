import { setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  EyeOff,
  FileCheck2,
  ListTree,
  ShieldCheck,
  VenetianMask,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { CodeWindow } from "@/components/code-window";
import { journeyNotes } from "@/components/diploma-journey";
import { HeroNetwork } from "@/components/home/hero-network";
import { TrustFlow } from "@/components/home/trust-flow";
import { getHomeContent, INSTALL_CMD, type HomeContent, type Topic } from "@/content/home";
import { PARTNERS, partnerUrl } from "@/content/partners";
import { getScenariosContent } from "@/content/scenarios";
import { getSectorsContent } from "@/content/sectors";
import { getWhyCompare } from "@/content/why-compare";
import { EXTERNAL_ATTRS } from "@/components/external-link";
import { imageSize } from "@/lib/blog";
import { arfUrl, docsUrl } from "@/lib/docs-nav";
import { DEV_LINKS } from "@/lib/ecosystem";

/*
 * tamga.network ana sayfası (2026-12-26, sadeleştirme). Sıra: açılış (güven ağı çizimi) → partnerler → standartlar →
 * sorun ve çözüm (üç madde + amaç) → nasıl çalışır (tek çizim) → beş fikir ve ilkeler (karolar; ayrıntı Öğren ve
 * blog yazısında) → sektörler kapısı → kapanış (katılım + geliştiriciler, tek koyu blok).
 * Ekran başına tek fikir; bölüm başına tek mono üst başlık; numara yalnız gerçek sıra olan yerde (nasıl çalışır).
 * Hareket: yüklenirken kısa beliriş ve bölüm girişi (bir kez); döngüsel hareket yok. reduced-motion'da hepsi durur.
 * Ana sayfaya özel çizimler components/home/ altında; renkler tema tokenlarından.
 */

const btnPrimary =
  "inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 text-[15px] font-semibold text-primary-contrast transition-colors hover:bg-primary-strong";
const btnSecondary =
  "inline-flex min-h-12 items-center gap-2 rounded-md border border-border-strong px-5 text-[15px] font-semibold text-foreground transition-colors hover:border-foreground";
const h2 = "text-balance text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-5xl";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary">{children}</span>;
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getHomeContent(locale);

  return (
    <>
      <Hero c={c} locale={locale} />
      <PartnersBand c={c} locale={locale} />
      <StandardsBand c={c} />
      <Why c={c} locale={locale} />
      <How c={c} locale={locale} />
      <Tech c={c} />
      <Sectors locale={locale} />
      <Closing c={c} locale={locale} />
    </>
  );
}

/* ------------------------------------------------------------------ hero */

function Hero({ c, locale }: { c: HomeContent; locale: string }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="sig-glow absolute inset-0" />
      </div>

      <div className="shell relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[6fr_5fr] lg:gap-16 lg:py-16">
        <div className="grid gap-7">
          <span className="home-rise" style={{ animationDelay: "40ms" }}>
            <Eyebrow>{c.hero.eyebrow}</Eyebrow>
          </span>
          <h1
            className="home-rise text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.6rem] lg:leading-[1]"
            style={{ animationDelay: "110ms" }}
          >
            {c.hero.title}
          </h1>
          <p
            className="home-rise max-w-[46ch] text-lg leading-relaxed text-foreground-muted sm:text-xl"
            style={{ animationDelay: "190ms" }}
          >
            {c.hero.lead}
          </p>
          <div className="home-rise flex flex-wrap gap-3" style={{ animationDelay: "260ms" }}>
            <Link href="/join" className={btnPrimary}>
              {c.hero.primary} <ArrowRight size={16} aria-hidden />
            </Link>
            <a href={arfUrl(locale)} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
              {c.hero.secondary} <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>

        <div className="home-rise" style={{ animationDelay: "220ms" }}>
          <HeroNetwork rows={c.hero.rows} note={c.hero.listNote} layers={[c.hero.listTitle, c.how.flow.trust, c.how.flow.issuer]} />
        </div>
      </div>
    </section>
  );
}

/** Açılış paneli: listelerin listesi (LOTL) kutusu. */
/* ------------------------------------------------------------------ partners */

function PartnersBand({ c, locale }: { c: HomeContent; locale: string }) {
  return (
    <section aria-labelledby="home-partners" className="border-y border-border bg-surface/50">
      <div className="shell flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
        <div className="grid gap-1.5">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-subtle">{c.partners.eyebrow}</span>
          <h2 id="home-partners" className="text-lg font-semibold tracking-[-0.01em]">
            {c.partners.title}
          </h2>
        </div>
        {PARTNERS.length ? (
          <ul className="m-0 grid w-full list-none grid-cols-2 items-center gap-x-5 sm:grid-cols-4 gap-y-5 p-0 md:flex md:w-auto md:flex-wrap md:gap-x-10">
            {PARTNERS.slice(0, 8).map((p) => {
              const url = partnerUrl(p, locale);
              return (
              <li key={p.name} className="flex h-12 min-w-0 items-center justify-center md:justify-start">
                <a href={url ?? `/${locale}/partners`} {...(url ? EXTERNAL_ATTRS : {})} title={p.name} className="flex h-full min-w-0 max-w-full items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  {p.logo ? (
                    p.withName ? (
                      <span className="flex items-center gap-2 text-foreground-muted opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.logo} alt="" {...logoSize(p.logo)} className="h-8 w-auto dark:invert" />
                        <span className="font-semibold tracking-[-0.01em] whitespace-nowrap">{p.name}</span>
                      </span>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.logo} alt={p.name} {...logoSize(p.logo)} className="h-auto max-h-10 w-auto max-w-full object-contain opacity-70 md:max-h-11 md:max-w-40 grayscale transition hover:opacity-100 hover:grayscale-0 dark:invert" />
                    )
                  ) : (
                    <span className="font-serif font-semibold text-foreground-muted">{p.name}</span>
                  )}
                </a>
              </li>
              );
            })}
          </ul>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="text-[15px] text-foreground-muted">{c.partners.empty}</p>
            <div className="flex gap-2.5">
              <Link href="/join" className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-semibold text-primary-contrast hover:bg-primary-strong">
                {c.partners.join}
              </Link>
              <Link href="/partners" className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-border-strong px-4 text-sm font-semibold text-foreground hover:border-foreground">
                {c.partners.all} <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ standards */

/**
 * Dayandığımız standartlar: kuruluş adı + kullandığımız şartname. Logo kullanılmaz (kuruluşların logoları onay ya da üyelik
 * izlenimi verir; kurumlarla bir ilişki yoktur). Yalnız gerçekten uygulanan standartlar.
 */
const STANDARDS: { body: string; specs: string }[] = [
  { body: "OpenID Foundation", specs: "OpenID4VCI · OpenID4VP · HAIP" },
  { body: "IETF", specs: "SD-JWT VC · Token Status List" },
  { body: "ISO/IEC", specs: "18013-5 mdoc" },
  { body: "ETSI", specs: "Trust lists · TS 119 612" },
  { body: "W3C", specs: "WebAuthn · passkeys" },
  { body: "eIDAS 2.0", specs: "EUDI ARF" },
];

function StandardsBand({ c }: { c: HomeContent }) {
  return (
    <section aria-labelledby="home-standards" className="border-b border-border">
      <div className="shell grid gap-6 py-9 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:items-center">
        <div className="grid gap-1.5">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-subtle">{c.standards.eyebrow}</span>
          <h2 id="home-standards" className="text-lg font-semibold tracking-[-0.01em]">
            {c.standards.title}
          </h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-x-8 gap-y-5 p-0 sm:grid-cols-3">
          {STANDARDS.map((x) => (
            <li key={x.body} className="grid gap-1">
              <span className="font-semibold tracking-[-0.01em] text-foreground-muted">{x.body}</span>
              <span className="font-mono text-[11px] leading-snug text-foreground-subtle">{x.specs}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Ortak logosunun asıl ölçüsü (public/ dosyasından): width/height öznitelikleri yer ayırır, boyutu CSS belirler. */
function logoSize(src: string): { width?: number; height?: number } {
  return imageSize(`public${src}`) ?? {};
}

/* ------------------------------------------------------------------ sorun → çözüm */

function Why({ c, locale }: { c: HomeContent; locale: string }) {
  const w = getWhyCompare(locale);
  return (
    <section id="network" className="shell grid scroll-mt-24 gap-14 py-16 sm:py-24">
      <Reveal className="grid max-w-3xl gap-4">
        <Eyebrow>{c.why.eyebrow}</Eyebrow>
        <h2 className={h2}>{c.why.title}</h2>
        <p className="text-lg leading-relaxed text-foreground-muted">{c.why.lead}</p>
      </Reveal>

      <ul className="m-0 grid list-none gap-5 p-0 lg:grid-cols-3 lg:gap-5">
        {c.why.problems.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 0.07} className="grid h-full content-start gap-5 rounded-3xl border border-border bg-background-elevated shadow-e1 dark:border-transparent p-8">
              <h3 className="font-serif text-2xl font-semibold leading-tight tracking-[-0.015em]">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-foreground-muted">{p.body}</p>
              <div className="mt-auto grid gap-2 border-t border-border pt-5">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  <Check size={16} strokeWidth={2.5} aria-hidden />
                  {w.tamga}
                </span>
                <p className="text-[15px] leading-relaxed text-foreground">{w.fixes[i]}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="grid gap-4 rounded-3xl bg-surface p-8 sm:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,4fr)] lg:gap-10">
        <span className="pt-2 text-sm font-semibold text-primary">{c.why.purposeTitle}</span>
        <div className="grid gap-4">
          <p className="text-balance font-serif text-2xl font-semibold leading-snug tracking-[-0.015em] sm:text-[2rem] sm:leading-[1.2]">
            {c.why.purpose[0]}
          </p>
          <p className="max-w-[62ch] text-[17px] leading-relaxed text-foreground-muted">{c.why.purpose[1]}</p>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ nasıl çalışır */

function How({ c, locale }: { c: HomeContent; locale: string }) {
  return (
    <section id="how" className="scroll-mt-24 border-y border-border bg-surface/50">
      <div className="shell grid gap-14 py-16 sm:py-24">
        <Reveal className="grid max-w-3xl gap-4">
          <Eyebrow>{c.how.eyebrow}</Eyebrow>
          <h2 className={h2}>{c.how.title}</h2>
          <p className="text-lg leading-relaxed text-foreground-muted">{c.how.lead}</p>
        </Reveal>
        <Reveal>
          <TrustFlow l={c.how.flow} steps={c.how.steps} legend={c.how.legend} note={journeyNotes(locale).example} />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ beş fikir (+ ilkeler) */

/* İkon karoları rol renklerini izler (role-kit.tsx): belge = kurum (açık Gök), paylaşım = cüzdan (dolu Gök), ispat = doğrulayan
 * (mürekkep), takma ad = Gök ara basamağı, güven zinciri = liste (altın küçük vurgu). */
const IDEA: Record<Topic["id"], { icon: LucideIcon; href: LearnHref; tone: string }> = {
  credential: { icon: FileCheck2, href: "/learn/verifiable-credentials", tone: "bg-dg-accent-soft text-primary" },
  disclosure: { icon: EyeOff, href: "/learn/selective-disclosure", tone: "bg-primary text-primary-contrast" },
  zk: { icon: ShieldCheck, href: "/learn/zero-knowledge-proofs", tone: "bg-foreground text-background" },
  pseudonym: { icon: VenetianMask, href: "/learn/unlinkability", tone: "bg-gok-200 text-gok-800" },
  chain: { icon: ListTree, href: "/learn/trust-lists", tone: "bg-gold/15 text-gold" },
};
type LearnHref =
  | "/learn/verifiable-credentials"
  | "/learn/selective-disclosure"
  | "/learn/zero-knowledge-proofs"
  | "/learn/unlinkability"
  | "/learn/trust-lists";

const tile =
  "group grid h-full content-start gap-5 rounded-3xl border border-border bg-background-elevated shadow-e1 dark:border-transparent p-8 transition-shadow duration-200 hover:shadow-e2";

function Tech({ c }: { c: HomeContent }) {
  return (
    <section id="technology" className="shell grid scroll-mt-24 gap-12 py-16 sm:py-24">
      <Reveal className="grid max-w-3xl gap-4">
        <Eyebrow>{c.tech.eyebrow}</Eyebrow>
        <h2 className={h2}>{c.tech.title}</h2>
        <p className="text-lg leading-relaxed text-foreground-muted">{c.tech.lead}</p>
      </Reveal>

      <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {c.tech.topics.map((t, i) => {
          const { icon: Icon, href, tone } = IDEA[t.id];
          return (
            <li key={t.id}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <Link href={href} className={tile}>
                  <span className="flex items-center justify-between">
                    <span className={`grid size-12 place-items-center rounded-xl ${tone}`} aria-hidden>
                      <Icon size={22} strokeWidth={1.75} />
                    </span>
                    <ArrowRight
                      size={18}
                      aria-hidden
                      className="text-foreground-subtle transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-primary"
                    />
                  </span>
                  <h3 className="font-serif text-xl font-semibold leading-tight tracking-[-0.01em]">{t.title}</h3>
                  <p className="text-[15px] leading-relaxed text-foreground-muted">{t.what}</p>
                </Link>
              </Reveal>
            </li>
          );
        })}
        <li>
          <Reveal delay={0.12} className="h-full">
            <Link href={{ pathname: "/blog/[slug]", params: { slug: "why-we-are-building" } }} className={`${tile} !bg-surface`}>
              <span className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-semibold leading-tight tracking-[-0.01em]">{c.philosophy.title}</h3>
                <ArrowRight
                  size={18}
                  aria-hidden
                  className="text-foreground-subtle transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </span>
              <ul className="m-0 grid list-none gap-2.5 p-0 text-[15px] text-foreground-muted">
                {c.philosophy.items.map((x) => (
                  <li key={x} className="flex items-baseline gap-3">
                    <span className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-gold" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </Link>
          </Reveal>
        </li>
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ sektörler kapısı */

function Sectors({ locale }: { locale: string }) {
  const s = getSectorsContent(locale);
  const { verticals } = getScenariosContent(locale);
  return (
    <section className="border-t border-border bg-surface/50">
      <div className="shell grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="grid content-start gap-4">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className={h2}>{s.title}</h2>
          <p className="text-lg leading-relaxed text-foreground-muted">{s.lead}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/sectors" className={btnSecondary}>
              {s.back} <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </Reveal>
        <Reveal>
          <ul className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 sm:grid-cols-2">
            {verticals.map((v) => (
              <li key={v.id} className="border-t border-border-strong">
                <Link
                  href={{ pathname: "/sectors/[slug]", params: { slug: v.id } }}
                  className="group flex min-h-16 items-center justify-between gap-4 py-4 font-serif text-xl font-semibold tracking-[-0.01em] transition-colors hover:text-primary"
                >
                  {v.name}
                  <ArrowRight
                    size={18}
                    aria-hidden
                    className="shrink-0 text-foreground-subtle transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ kapanış: katılım + geliştiriciler */

function Closing({ c, locale }: { c: HomeContent; locale: string }) {
  const ext =
    "inline-flex items-center gap-1.5 text-[15px] font-semibold text-gok-200 underline-offset-4 hover:text-white hover:underline";
  return (
    <section id="join" className="-mb-24 scroll-mt-24 bg-ink-band text-ink-band-fg">
      <div className="shell grid gap-14 py-16 sm:py-24">
        <Reveal className="grid max-w-3xl gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-gok-300">{c.doors.eyebrow}</span>
          <h2 className={`${h2} text-ink-band-fg`}>{c.doors.title}</h2>
        </Reveal>

        <ul className="m-0 grid list-none gap-10 p-0 lg:grid-cols-3 lg:gap-0">
          {c.doors.items.map((d, i) => (
            <li key={d.kicker} className={`grid ${i ? "lg:border-l lg:border-ink-band-line lg:pl-10" : ""} lg:pr-10`}>
              <Reveal delay={i * 0.07} className="grid h-full content-start gap-3">
                <span className="text-sm font-semibold text-gok-300">{d.kicker}</span>
                <h3 className="font-serif text-2xl font-semibold leading-tight tracking-[-0.015em] text-ink-band-fg">{d.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink-band-muted">{d.body}</p>
                <div className="mt-auto pt-4">
                  {i === 0 ? (
                    <Link
                      href={d.href}
                      className="inline-flex min-h-12 items-center gap-2 rounded-md bg-ink-band-fg px-5 text-[15px] font-semibold text-ink-band transition-colors hover:bg-white"
                    >
                      {d.cta} <ArrowRight size={16} aria-hidden />
                    </Link>
                  ) : (
                    <Link href={d.href} className={ext}>
                      {d.cta} <ArrowRight size={16} aria-hidden />
                    </Link>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div
            id="developers"
            className="grid scroll-mt-24 gap-8 border-t border-ink-band-line pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16"
          >
            <div className="grid gap-3">
              <span className="text-sm font-semibold text-gok-300">{c.dev.eyebrow}</span>
              <h3 className="font-serif text-2xl font-semibold leading-tight tracking-[-0.015em] text-ink-band-fg">{c.dev.title}</h3>
              <p className="text-[13px] leading-relaxed text-ink-band-muted">{c.dev.npmNote}</p>
            </div>
            <div className="grid min-w-0 gap-5">
              <CodeWindow
                code={INSTALL_CMD}
                lang="sh"
                filename="terminal"
                numbers={false}
                dark
                copyLabel={c.dev.copy}
                copiedLabel={c.dev.copied}
              />
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                <a href={docsUrl(locale)} target="_blank" rel="noopener noreferrer" className={ext}>
                  {c.dev.docs} <ArrowUpRight size={16} aria-hidden />
                </a>
                <a href={DEV_LINKS.github} target="_blank" rel="noopener noreferrer" className={ext}>
                  {c.dev.github} <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
