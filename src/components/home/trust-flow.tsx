import { Landmark, ListChecks, ScanLine, Smartphone } from "lucide-react";
import type { FlowLabels } from "@/components/topic-diagrams";
import type { Item } from "@/content/home";
import { FlowLink, LinkLegend, ROLE, RoleCard, type Role } from "@/components/role-kit";

/*
 * "Nasıl çalışır" çizimi (2026-12-26): üstte ortak güven listesi, altında üç taraf. Roller renkle ve simgeyle ayrılır
 * (role-kit.tsx): liste altın vurgu, kurum açık Gök, cüzdan dolu Gök, doğrulayan mürekkep. İki bağ türü vardır: listeye
 * bakan kesikli altın çizgi ve belgenin akışını gösteren dolu Gök ok. Metinler HTML'dir (dört dilde taşmadan sarar);
 * yalnız "bakar" bağları SVG'dir. Dar ekranda üç taraf alt alta dizilir. Döngüsel hareket yok.
 */

function Party({ role, icon, title, sub, step, n }: { role: Role; icon: React.ReactNode; title: string; sub: string; step: Item; n: number }) {
  return (
    <li className="grid content-start gap-4">
      <RoleCard role={role} icon={icon} title={title} sub={sub} />
      <p className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-[15px] leading-relaxed text-foreground-muted">
        <span className={`mt-[0.6rem] size-2 rounded-full ${ROLE[role].dot}`} aria-hidden />
        <span>
          <span className="sr-only">{n}. </span>
          <strong className="font-semibold text-foreground">{step.title}.</strong> {step.body}
        </span>
      </p>
    </li>
  );
}

export function TrustFlow({
  l,
  steps,
  note,
  legend,
}: {
  l: FlowLabels;
  steps: Item[];
  note: string;
  legend: { looks: string; flows: string };
}) {
  return (
    <figure className="m-0 grid gap-0" role="group" aria-label={l.title}>
      <p className="sr-only">{l.desc}</p>

      {/* ortak güven listesi */}
      <div className="mx-auto grid max-w-xl justify-items-center gap-2 text-center">
        <div className={`inline-flex items-center gap-3 rounded-full border-2 py-3 pl-4 pr-7 ${ROLE.root.card}`}>
          <span className={`grid size-11 place-items-center rounded-full ${ROLE.root.tile}`} aria-hidden>
            <ListChecks size={21} strokeWidth={1.75} />
          </span>
          <span className="grid text-left">
            <span className="font-serif text-lg font-semibold leading-tight">{l.trust}</span>
            <span className="text-[13px] text-foreground-muted">{l.trustSub}</span>
          </span>
        </div>
        <p className="m-0 text-sm text-foreground-muted">{l.checks}</p>
      </div>

      {/* dar ekranda tek kesikli altın bağ: liste → taraflar */}
      <svg width="12" height="34" viewBox="0 0 12 34" className="mx-auto mt-3 lg:hidden" aria-hidden focusable="false">
        <line x1="6" y1="1" x2="6" y2="24" className="stroke-gold" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />
        <circle cx="6" cy="29" r="4" className="fill-gold" />
      </svg>

      {/* listeye bakan üç kesikli altın bağ (yalnız geniş ekran) */}
      <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="hidden h-16 w-full lg:block" aria-hidden focusable="false">
        {[13, 50, 87].map((x) => (
          <path
            key={x}
            d={`M50 0 C50 6 ${x} 4 ${x} 10`}
            className="fill-none stroke-gold"
            strokeWidth={2}
            strokeDasharray="6 6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="relative hidden lg:block" aria-hidden>
        {[13, 50, 87].map((x) => (
          <span key={x} className="absolute -top-1.5 size-3 -translate-x-1/2 rounded-full border-2 border-background bg-gold" style={{ left: `${x}%` }} />
        ))}
      </div>

      <ol className="m-0 mt-3 grid list-none gap-3 p-0 lg:mt-0 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-2">
        <Party n={1} role="issuer" icon={<Landmark size={28} strokeWidth={1.5} />} title={l.issuer} sub={l.issuerSub} step={steps[0]} />
        <FlowLink label={l.signed} />
        <Party n={2} role="holder" icon={<Smartphone size={28} strokeWidth={1.5} />} title={l.wallet} sub={l.walletSub} step={steps[1]} />
        <FlowLink label={l.only} />
        <Party n={3} role="verifier" icon={<ScanLine size={28} strokeWidth={1.5} />} title={l.verifier} sub={l.verifierSub} step={steps[2]} />
      </ol>

      <figcaption className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-border pt-5 text-[13px] text-foreground-muted">
        <LinkLegend looks={legend.looks} flows={legend.flows} />
        <span>{note}</span>
      </figcaption>
    </figure>
  );
}
