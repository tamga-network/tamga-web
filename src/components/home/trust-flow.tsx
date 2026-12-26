import { ArrowDown, ArrowRight, Landmark, ListChecks, ScanLine, Smartphone } from "lucide-react";
import type { FlowLabels } from "@/components/topic-diagrams";
import type { Item } from "@/content/home";

/*
 * "Nasıl çalışır" çizimi (2026-12-26): üstte ortak güven listesi, altında üç taraf. Büyük biçimler, kısa etiketler, tek vurgu
 * (kişinin cüzdanı). Form satırı, ızgara zemini ve döngüsel hareket yok. Metinler HTML'dir (dört dilde taşmadan sarar);
 * yalnız bağ çizgileri SVG'dir. Dar ekranda üç taraf alt alta dizilir.
 */

function Party({
  icon,
  title,
  sub,
  step,
  n,
  accent = false,
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
  step: Item;
  n: number;
  accent?: boolean;
}) {
  return (
    <li className="grid content-start gap-4">
      <div
        className={`flex items-center gap-4 rounded-3xl border px-5 py-5 lg:grid lg:justify-items-center lg:min-h-[13.5rem] lg:content-center lg:gap-3 lg:px-6 lg:py-8 lg:text-center ${
          accent ? "border-primary bg-primary text-primary-contrast shadow-e3" : "border-border bg-background-elevated shadow-e2 dark:border-transparent"
        }`}
      >
        <span
          className={`grid size-14 shrink-0 place-items-center rounded-2xl lg:size-16 ${
            accent ? "bg-primary-contrast/15" : "bg-dg-accent-soft text-primary"
          }`}
          aria-hidden
        >
          {icon}
        </span>
        <span className="grid gap-1">
          <span className="font-serif text-xl font-semibold leading-tight tracking-[-0.01em]">{title}</span>
          <span className={`text-sm ${accent ? "text-primary-contrast/80" : "text-foreground-muted"}`}>{sub}</span>
        </span>
      </div>
      <p className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-[15px] leading-relaxed text-foreground-muted">
        <span className="font-mono text-xs leading-[1.7rem] text-foreground-subtle" aria-hidden>
          {String(n).padStart(2, "0")}
        </span>
        <span>
          <strong className="font-semibold text-foreground">{step.title}.</strong> {step.body}
        </span>
      </p>
    </li>
  );
}

function Hand({ label }: { label: string }) {
  return (
    <li aria-hidden className="grid justify-items-center gap-1.5 py-1 text-foreground-muted lg:w-36 lg:self-start lg:pt-[4.6rem]">
      <span className="text-center text-[13px] font-medium leading-snug">{label}</span>
      <ArrowRight size={22} strokeWidth={1.75} className="hidden text-primary lg:block" />
      <ArrowDown size={22} strokeWidth={1.75} className="text-primary lg:hidden" />
    </li>
  );
}

export function TrustFlow({ l, steps, note }: { l: FlowLabels; steps: Item[]; note: string }) {
  return (
    <figure className="m-0 grid gap-0" role="group" aria-label={l.title}>
      <p className="sr-only">{l.desc}</p>

      {/* ortak güven listesi */}
      <div className="mx-auto grid max-w-xl justify-items-center gap-2 text-center">
        <div className="inline-flex items-center gap-3 rounded-full border border-border bg-background-elevated py-3 pl-4 pr-6 shadow-e2 dark:border-transparent">
          <span className="grid size-10 place-items-center rounded-full bg-gold/15 text-gold" aria-hidden>
            <ListChecks size={20} strokeWidth={1.75} />
          </span>
          <span className="grid text-left">
            <span className="font-serif text-lg font-semibold leading-tight">{l.trust}</span>
            <span className="text-[13px] text-foreground-muted">{l.trustSub}</span>
          </span>
        </div>
        <p className="m-0 text-sm text-foreground-muted">{l.checks}</p>
      </div>

      {/* listeye bakan üç kesik bağ (yalnız geniş ekran) */}
      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="hidden h-14 w-full lg:block"
        aria-hidden
        focusable="false"
      >
        {[13, 50, 87].map((x) => (
          <path
            key={x}
            d={`M50 0 C50 6 ${x} 4 ${x} 10`}
            className="fill-none stroke-border-strong"
            strokeWidth={1.5}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <ol className="m-0 mt-8 grid list-none gap-4 p-0 lg:mt-0 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-2">
        <Party n={1} icon={<Landmark size={28} strokeWidth={1.5} />} title={l.issuer} sub={l.issuerSub} step={steps[0]} />
        <Hand label={l.signed} />
        <Party n={2} accent icon={<Smartphone size={28} strokeWidth={1.5} />} title={l.wallet} sub={l.walletSub} step={steps[1]} />
        <Hand label={l.only} />
        <Party n={3} icon={<ScanLine size={28} strokeWidth={1.5} />} title={l.verifier} sub={l.verifierSub} step={steps[2]} />
      </ol>

      <figcaption className="mt-10 border-t border-border pt-5 text-[13px] text-foreground-subtle">{note}</figcaption>
    </figure>
  );
}
