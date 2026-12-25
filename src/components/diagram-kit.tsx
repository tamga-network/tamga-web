/*
 * Şema yapı taşları (2026-12-25). Sitedeki bütün şemalar bu parçalarla çizilir: ana sayfadaki "nasıl çalışır"
 * (diploma-journey.tsx), konu şemaları (topic-diagrams.tsx), senaryo görselleri (scenario-visuals.tsx) ve Öğren sayfalarının
 * kendi şemaları (content/learn/*).
 *
 * Üslup: açık yüzeyli panel + ince çizgi + küçük mono etiket; renkler yalnız tema tokenlarından (koyu ve açık tema kendiliğinden).
 * Hareket yok; tek istisna Connector'ın `live` hâli (çizgi üzerinde giden nokta, yalnız "nasıl çalışır" şemasında).
 * Hepsi sunucu bileşeni. Yerleşim kapsayıcı sorgularıyla (@container) değişir: aynı şema dar bir okuma sütununda alt alta,
 * geniş alanda yan yana durur. Bu yüzden şemalar bir <Canvas> (ya da `@container` sınıflı bir kap) içinde kullanılır.
 */
import { Fragment, type ReactNode } from "react";
import { Check, ChevronDown, ChevronRight, EyeOff } from "lucide-react";

export const dk = {
  panel: "rounded-xl border border-border bg-background-elevated",
  head: "flex items-center gap-3 border-b border-border px-4 py-3.5",
  icon: "grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary",
  mono: "font-mono text-[11px] uppercase tracking-[0.1em] text-foreground-subtle",
  note: "m-0 text-center text-sm text-foreground-muted",
};

/** Şemanın zemini: ince ızgaralı çerçeve. `tone="page"` renkli bölümlerin (bg-surface) içinde, `surface` sayfa zemininde. */
export function Canvas({ children, tone = "surface", className = "" }: { children: ReactNode; tone?: "surface" | "page"; className?: string }) {
  return (
    <div className={`dk-canvas @container rounded-2xl border border-border p-4 sm:p-6 ${tone === "page" ? "bg-background" : "bg-surface/40"} ${className}`}>
      {children}
    </div>
  );
}

/** Şemanın kökü: görünen metin gerçek metindir; uzun açıklama ekran okuyucuya ayrıca verilir. */
export function Diagram({ title, desc, children, className = "" }: { title: string; desc?: string; children: ReactNode; className?: string }) {
  return (
    <div role="group" aria-label={title} className={`grid gap-4 ${className}`}>
      {desc ? <p className="sr-only">{desc}</p> : null}
      {children}
    </div>
  );
}

export function Panel({ children, accent = false, className = "" }: { children: ReactNode; accent?: boolean; className?: string }) {
  return <div className={`${dk.panel} ${accent ? "border-primary/40" : ""} ${className}`}>{children}</div>;
}

/** Panel başlığı: simge kutusu, ad, alt satır; sağda sıra numarası ya da rozet. `bare` alt çizgiyi kaldırır (gövdesiz panel). */
export function PanelHead({
  icon,
  title,
  sub,
  index,
  trailing,
  bare = false,
}: {
  icon?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  index?: number;
  trailing?: ReactNode;
  bare?: boolean;
}) {
  return (
    <div className={bare ? "flex items-center gap-3 px-4 py-3.5" : dk.head}>
      {icon ? <span className={dk.icon}>{icon}</span> : null}
      <div className="grid min-w-0">
        <span className="text-[15px] font-semibold leading-tight text-foreground">{title}</span>
        {sub ? <span className="text-xs text-foreground-muted">{sub}</span> : null}
      </div>
      {index !== undefined ? <span className="ml-auto font-mono text-xs text-foreground-subtle">0{index}</span> : null}
      {trailing ? <span className="ml-auto shrink-0">{trailing}</span> : null}
    </div>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`${dk.mono} ${className}`}>{children}</span>;
}

const CHIP = {
  neutral: "border border-border text-foreground-muted",
  primary: "bg-primary/10 text-primary",
  gold: "bg-gold/15 text-gold",
  ok: "bg-ok/10 text-ok",
};

/** Küçük rozet. Altın yalnız "imzalandı / geçerli" gibi küçük vurgularda. */
export function Chip({ children, tone = "neutral", check = false }: { children: ReactNode; tone?: keyof typeof CHIP; check?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${CHIP[tone]}`}>
      {check ? <Check size={12} aria-hidden /> : null}
      {children}
    </span>
  );
}

/** Özet (hash) gibi kısa teknik değer. */
export function Code({ children }: { children: ReactNode }) {
  return <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-foreground-muted">{children}</span>;
}

/** Düz satır: solda ad, sağda değer. */
export function Row({ k, v, className = "" }: { k: ReactNode; v: ReactNode; className?: string }) {
  return (
    <div className={`flex items-baseline justify-between gap-3 text-sm ${className}`}>
      <span className="text-foreground-muted">{k}</span>
      <span className="text-right font-medium text-foreground">{v}</span>
    </div>
  );
}

/**
 * Kutulu satır: `shared` paylaşılan alan (gök çerçeve + onay), `hidden` gizli kalan alan (kesik çerçeve + kapalı göz).
 * `sr`: durum yalnız simgeyle anlatılıyorsa ekran okuyucu için görünmez metin (ör. "paylaşılıyor", "gizli kalıyor").
 */
export function FieldRow({
  k,
  v,
  tone = "plain",
  sr,
}: {
  k: ReactNode;
  v?: ReactNode;
  tone?: "plain" | "shared" | "hidden";
  sr?: string;
}) {
  const box =
    tone === "shared"
      ? "border-primary/30 bg-primary/5"
      : tone === "hidden"
        ? "border-dashed border-border"
        : "border-border";
  return (
    <div className={`flex min-h-10 items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm ${box}`}>
      <span className="min-w-0 text-foreground-muted">{k}</span>
      {tone === "hidden" ? (
        <span className="flex shrink-0 items-center gap-2 text-foreground-subtle">
          {v} <EyeOff size={14} className="shrink-0" aria-hidden />
          {sr ? <span className="sr-only">{sr}</span> : null}
        </span>
      ) : (
        <span className="flex items-center gap-2 text-right font-medium text-foreground">
          {v} {tone === "shared" ? <Check size={14} className="shrink-0 text-primary" aria-hidden /> : null}
          {sr ? <span className="sr-only">{sr}</span> : null}
        </span>
      )}
    </div>
  );
}

/** Onay satırı (doğrulama adımı). */
export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-center gap-2 text-sm text-foreground-muted">
      <Check size={14} className="shrink-0 text-ok" aria-hidden /> {children}
    </li>
  );
}

/** Kesik çerçeveli not: "şu bilgi karşıya gitmez" gibi tek cümle. */
export function Note({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <p className="m-0 flex items-center justify-center gap-2 rounded-lg border border-dashed border-border px-3 py-2.5 text-center text-[13px] leading-snug text-foreground-muted">
      {icon ? <span className="shrink-0 text-foreground-subtle" aria-hidden>{icon}</span> : null}
      <span>{children}</span>
    </p>
  );
}

/* ------------------------------------------------------------------ bağlayıcı çizgi */

export type Break = "md" | "2xl" | "4xl";
/* Tailwind sınıfları derleme anında okunur; bu yüzden her kırılım için tam sınıf adı yazılıdır. */
const SHOW_X: Record<Break, string> = { md: "hidden @md:flex", "2xl": "hidden @2xl:flex", "4xl": "hidden @4xl:flex" };
const HIDE_Y: Record<Break, string> = { md: "@md:hidden", "2xl": "@2xl:hidden", "4xl": "@4xl:hidden" };

function ConnectorX({ label, className = "", wide = false }: { label?: ReactNode; className?: string; wide?: boolean }) {
  return (
    <div className={`${wide ? "w-24" : "w-9"} shrink-0 flex-col items-center justify-center gap-1.5 ${className}`} aria-hidden>
      {label ? <span className={`${dk.mono} max-w-full text-center normal-case tracking-normal`}>{label}</span> : null}
      <span className="relative h-px w-full bg-border-strong">
        <ChevronRight size={12} className="absolute -right-1.5 top-1/2 -translate-y-1/2 text-foreground-subtle" />
      </span>
    </div>
  );
}

function ConnectorY({ label, className = "" }: { label?: ReactNode; className?: string }) {
  return (
    <div className={`grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5 py-0.5 ${className}`} aria-hidden>
      <span />
      <span className="relative h-6 w-px bg-border-strong">
        <ChevronDown size={12} className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-foreground-subtle" />
      </span>
      {label ? <span className={`${dk.mono} normal-case tracking-normal`}>{label}</span> : <span />}
    </div>
  );
}

/**
 * İki paneli bağlayan ince çizgi ve ok ucu. `at` verilirse dar kapta dikey, o genişlikten sonra yatay olur;
 * verilmezse `dir` ne diyorsa odur. Süs olduğu için ekran okuyucudan gizlidir (anlamı panellerdeki metin taşır).
 */
export function Connector({ label, at, dir = "y", wide = false }: { label?: ReactNode; at?: Break; dir?: "x" | "y"; wide?: boolean }) {
  if (!at) return dir === "x" ? <ConnectorX label={label} wide={wide} className="flex" /> : <ConnectorY label={label} className="grid" />;
  return (
    <>
      <ConnectorY label={label} className={`grid ${HIDE_Y[at]}`} />
      <ConnectorX label={label} wide={wide} className={SHOW_X[at]} />
    </>
  );
}

/**
 * Hareketli bağlayıcı: çizgi üzerinde soldan sağa (dar kapta yukarıdan aşağı) giden tek nokta. Yalnız "nasıl çalışır"
 * şemasında kullanılır; hareket azaltmada nokta görünmez (globals.css `.journey-dot`).
 */
export function LiveConnector({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1 @4xl:w-28 @4xl:flex-col @4xl:py-0" aria-hidden>
      <span className={`${dk.mono} text-center normal-case tracking-normal @4xl:max-w-24`}>{label}</span>
      <span className="journey-line relative h-8 w-px bg-border-strong @4xl:h-px @4xl:w-full">
        <span className="journey-dot absolute size-1.5 rounded-full bg-primary" />
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ hazır dizilişler */

const ROW_AT: Record<Break, string> = { md: "@md:flex-row", "2xl": "@2xl:flex-row", "4xl": "@4xl:flex-row" };

export type Step = { title: ReactNode; sub?: ReactNode; accent?: boolean; mono?: boolean };

/** Adım zinciri: kutular ve aralarında ok. Dar kapta alt alta, `at` genişliğinden sonra yan yana. */
export function Chain({ steps, at = "md", className = "" }: { steps: Step[]; at?: Break; className?: string }) {
  return (
    <div className={`flex flex-col items-stretch ${ROW_AT[at]} ${className}`}>
      {steps.map((s, i) => (
        <Fragment key={i}>
          <div
            className={`grid min-w-0 flex-1 content-center gap-0.5 rounded-lg border px-3 py-2.5 text-center ${
              s.accent ? "border-primary/40 bg-primary/5" : "border-border bg-background-elevated"
            }`}
          >
            <span className={`leading-snug text-foreground ${s.mono ? "break-all font-mono text-xs font-medium" : "text-[13px] font-semibold"}`}>{s.title}</span>
            {s.sub ? <span className="text-xs leading-snug text-foreground-muted">{s.sub}</span> : null}
          </div>
          {i < steps.length - 1 ? <Connector at={at} /> : null}
        </Fragment>
      ))}
    </div>
  );
}

/** Kök ve dalları: üstte tek kutu, altında yan yana dallar (dar kapta alt alta). Çizgiler süs, okuyucudan gizli. */
export function Tree({ root, branches }: { root: ReactNode; branches: ReactNode[] }) {
  const inset = `${100 / (2 * branches.length)}%`;
  return (
    <div className="grid">
      <div className="mx-auto w-full max-w-sm">{root}</div>
      <span aria-hidden className="mx-auto h-4 w-px bg-border-strong" />
      <div className="relative @md:pt-4">
        <span aria-hidden className="absolute top-0 hidden h-px bg-border-strong @md:block" style={{ left: inset, right: inset }} />
        <div className={`grid gap-2 @md:gap-3 ${branches.length === 3 ? "@md:grid-cols-3" : "@md:grid-cols-2"}`}>
          {branches.map((b, i) => (
            <div key={i} className="relative grid">
              <span aria-hidden className="absolute -top-4 left-1/2 hidden h-4 w-px bg-border-strong @md:block" />
              {b}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
