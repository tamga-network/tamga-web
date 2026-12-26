import { ArrowDown, ArrowRight } from "lucide-react";

/*
 * Rol renk kodlaması (2026-12-26, DESIGN.md "Roles & Connectors"): bütün çizimlerde aynı dört rol aynı yüzeyle gösterilir.
 *   root     güven listesi / kök      → altın küçük vurgu (halka, simge karosu); yüzey nötr
 *   issuer   belge veren kurum        → açık Gök yüzey
 *   holder   kişinin cüzdanı          → dolu Gök (sayfadaki tek güçlü vurgu)
 *   verifier doğrulayan               → mürekkep çerçeve, mürekkep simge karosu
 * Renk tek başına anlam taşımaz: her rolün simgesi ve yazılı adı vardır. Renkler yalnız marka token'larıdır.
 */
export type Role = "root" | "issuer" | "holder" | "verifier";

export const ROLE: Record<Role, { card: string; tile: string; sub: string; dot: string }> = {
  root: {
    card: "!border-gold/60 bg-background-elevated text-foreground shadow-e2",
    tile: "bg-gold/15 text-gold",
    sub: "text-foreground-muted",
    dot: "bg-gold",
  },
  issuer: {
    card: "!border-gok-400 bg-dg-accent-soft text-foreground shadow-e1 dark:!border-gok-700",
    tile: "bg-background-elevated text-primary",
    sub: "text-foreground-muted",
    dot: "bg-gok-500 dark:bg-gok-300",
  },
  holder: {
    card: "!border-primary bg-primary text-primary-contrast shadow-e3",
    tile: "bg-primary-contrast/15 text-primary-contrast",
    sub: "text-primary-contrast/85",
    dot: "bg-primary",
  },
  verifier: {
    card: "!border-foreground bg-background-elevated text-foreground shadow-e1",
    tile: "bg-foreground text-background",
    sub: "text-foreground-muted",
    dot: "bg-foreground",
  },
};

/** Rol kartı: simge karosu + ad + tek satır alt yazı. Dar ekranda yatay, genişte ortalı dikey. */
export function RoleCard({
  role,
  icon,
  title,
  sub,
  className = "",
}: {
  role: Role;
  icon: React.ReactNode;
  title: string;
  sub?: string;
  className?: string;
}) {
  const r = ROLE[role];
  return (
    <div
      className={`flex items-center gap-4 rounded-3xl border-2 px-5 py-5 lg:grid lg:min-h-[13.5rem] lg:content-center lg:justify-items-center lg:gap-3 lg:px-6 lg:py-8 lg:text-center ${r.card} ${className}`}
    >
      <span className={`grid size-14 shrink-0 place-items-center rounded-2xl lg:size-16 ${r.tile}`} aria-hidden>
        {icon}
      </span>
      <span className="grid gap-1">
        <span className="font-serif text-xl font-semibold leading-tight tracking-[-0.01em]">{title}</span>
        {sub && <span className={`text-sm ${r.sub}`}>{sub}</span>}
      </span>
    </div>
  );
}

/**
 * Akış bağı (dolu Gök çizgi, düğüm noktası + ok ucu): bir rolden ötekine geçen şey. Genişte yatay, darda aşağı ok.
 * `lift`: genişte kartın dikey ortasına hizalamak için üst boşluk sınıfı.
 */
export function FlowLink({ label, lift = "lg:pt-[4.4rem]" }: { label?: string; lift?: string }) {
  return (
    <li aria-hidden className={`grid justify-items-center gap-2 py-1 lg:w-36 lg:self-start ${lift}`}>
      {label && <span className="text-center text-[13px] font-semibold leading-snug text-primary">{label}</span>}
      <span className="hidden w-full items-center lg:flex">
        <span className="size-2 shrink-0 rounded-full bg-primary" />
        <span className="flow-line h-0.5 flex-1 bg-primary" />
        <ArrowRight size={20} strokeWidth={2} className="-ml-2 shrink-0 text-primary" />
      </span>
      <span className="grid justify-items-center lg:hidden">
        <span className="size-2 rounded-full bg-primary" />
        <span className="h-5 w-0.5 bg-primary" />
        <ArrowDown size={20} strokeWidth={2} className="-mt-2 text-primary" />
      </span>
    </li>
  );
}

/** Lejant: iki bağ türü tek satırda. */
export function LinkLegend({ looks, flows }: { looks: string; flows: string }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-2 p-0 text-[13px] text-foreground-muted" aria-hidden>
      <li className="inline-flex items-center gap-2.5">
        <svg width="34" height="8" viewBox="0 0 34 8" focusable="false">
          <line x1="1" y1="4" x2="33" y2="4" className="stroke-gold" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />
        </svg>
        {looks}
      </li>
      <li className="inline-flex items-center gap-2.5">
        <svg width="34" height="10" viewBox="0 0 34 10" focusable="false">
          <line x1="2" y1="5" x2="27" y2="5" className="stroke-primary" strokeWidth="2" strokeLinecap="round" />
          <path d="M25 1.5 31 5l-6 3.5" className="fill-none stroke-primary" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {flows}
      </li>
    </ul>
  );
}
