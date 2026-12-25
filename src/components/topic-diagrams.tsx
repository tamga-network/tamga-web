/*
 * Konu şemaları (2026-12-25 yeniden çizim): ana sayfadaki beş fikir, yönetişim rolleri ve Öğren sayfalarının hazır şemaları.
 * Önceki çizim (koyu "pencere" içinde SVG, akan kesik çizgiler, dönen halkalar) 2026-12-26'da silindi.
 * Üslup "nasıl çalışır" şemasıyla aynı: ortak parçalar (diagram-kit.tsx), açık yüzey, ince çizgi, küçük etiket; HAREKET YOK.
 * Etiketler dile göre dışarıdan gelir (content/home.tsx) ve biçimleri (tipler) bu dosyada tanımlıdır.
 * Şemalar çerçevesizdir: zemini çağıran yer verir (<Canvas> ya da Öğren sayfasındaki <Figure>).
 */
import { ArrowDown, Building2, Check, EyeOff, FileText, ListChecks, ScanLine, Smartphone, Unlink, User, Wallet } from "lucide-react";
import { Chip, Code, Connector, Diagram, dk, FieldRow, Label, Note, Panel, PanelHead, Tree } from "@/components/diagram-kit";
/* Etiket biçimleri (dile göre içerik content/home.tsx'ten gelir). */
export type FlowLabels = {
  title: string;
  desc: string;
  issuer: string;
  issuerSub: string;
  wallet: string;
  walletSub: string;
  verifier: string;
  verifierSub: string;
  signed: string;
  only: string;
  trust: string;
  trustSub: string;
  checks: string;
};
export type CredLabels = { title: string; desc: string; issuer: string; type: string; fields: [string, string][]; seal: string; sig: string };
export type DisclosureLabels = { title: string; desc: string; card: string; shared: string; hidden: string; fields: { k: string; v: string; show: boolean }[] };
export type ZkLabels = { title: string; desc: string; input: string; inputSub: string; proof: string; output: string; never: string };
export type PseudoLabels = { title: string; desc: string; person: string; sites: [string, string][]; cant: string };
export type ChainLabels = { title: string; desc: string; steps: [string, string][]; signs: string };
export type RolesLabels = { title: string; desc: string; operator: string; registrar: string; states: string; network: string };

/* Örnek özetler (hash): yalnız "her alanın kendi özeti var" fikrini gösterir. */
const HASH = ["3a1f…c9", "7c21…0e", "e04b…5a", "19d6…b2", "a3f9…44"];

/* ------------------------------------------------------------------ akış (Öğren) */

/** Üç taraf ve güven listesi: belge veren → cüzdan → doğrulayan; hepsi aynı imzalı listeye bakar. */
export function FlowDiagram({ l }: { l: FlowLabels }) {
  return (
    <Diagram title={l.title} desc={l.desc}>
      <Panel className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-4 py-3">
        <span className="flex items-center gap-2.5">
          <ListChecks size={18} className="text-gold" aria-hidden />
          <span className="text-sm font-semibold text-foreground">{l.trust}</span>
          <Label>{l.trustSub}</Label>
        </span>
        <span className="text-xs leading-snug text-foreground-muted @2xl:ml-auto">{l.checks}</span>
      </Panel>
      <div className="grid items-stretch gap-1 @4xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] @4xl:gap-0">
        <Panel>
          <PanelHead bare index={1} title={l.issuer} sub={l.issuerSub} icon={<Building2 size={18} aria-hidden />} />
        </Panel>
        <Connector at="4xl" wide label={l.signed} />
        <Panel accent>
          <PanelHead bare index={2} title={l.wallet} sub={l.walletSub} icon={<Wallet size={18} aria-hidden />} />
        </Panel>
        <Connector at="4xl" wide label={l.only} />
        <Panel>
          <PanelHead bare index={3} title={l.verifier} sub={l.verifierSub} icon={<ScanLine size={18} aria-hidden />} />
        </Panel>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 01 doğrulanabilir belge */

/** Doğrulanabilir belge: alanlar, her alanın kendi özeti ve bütününü bağlayan kurum imzası. */
export function CredentialDiagram({ l }: { l: CredLabels }) {
  return (
    <Diagram title={l.title} desc={l.desc}>
      <Panel accent>
        {/* Mühür başlıkta kalır; dar genişlikte başlığın altına iner (sıkışıp dört satıra bölünmesin). */}
        <div className={`${dk.head} flex-wrap gap-y-2`}>
          <span className={dk.icon}>
            <FileText size={18} aria-hidden />
          </span>
          <div className="grid min-w-[8rem] flex-1">
            <span className="text-[15px] font-semibold leading-tight text-foreground">{l.type}</span>
            <span className="font-mono text-[11px] tracking-[0.06em] text-foreground-muted">{l.issuer}</span>
          </div>
          <Chip tone="gold" check>
            {l.seal}
          </Chip>
        </div>
        <dl className="m-0 grid px-4 py-1">
          {l.fields.map(([k, v], i) => (
            <div key={k} className={`grid grid-cols-[minmax(0,5.5rem)_minmax(0,1fr)_auto] items-center gap-3 py-2.5 text-sm ${i > 0 ? "border-t border-border" : ""}`}>
              <dt className="text-foreground-muted">{k}</dt>
              <dd className="m-0 font-medium text-foreground">{v}</dd>
              <dd className="m-0" aria-hidden>
                <Code>#{HASH[i % HASH.length]}</Code>
              </dd>
            </div>
          ))}
        </dl>
        <p className="m-0 border-t border-border px-4 py-3 font-mono text-[11px] text-foreground-muted">{l.sig}</p>
      </Panel>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 02 seçici paylaşım */

/** Seçici paylaşım: solda belgedeki alanlar, sağda doğrulayanın gördüğü; yalnız seçilen alan karşıya geçer. */
export function DisclosureDiagram({ l }: { l: DisclosureLabels }) {
  return (
    <Diagram title={l.title} desc={l.desc}>
      <div className="grid items-stretch gap-1 @md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @md:gap-0">
        <Panel className="grid content-start gap-2 p-4">
          <Label>{l.card}</Label>
          {l.fields.map((f, i) => (
            <FieldRow key={f.k} k={<span className={f.show ? "font-medium text-foreground" : ""}>{f.k}</span>} v={<Code>#{HASH[i % HASH.length].slice(0, 4)}</Code>} />
          ))}
        </Panel>
        <Connector at="md" />
        <Panel accent className="grid content-start gap-2 p-4">
          <Label>{l.shared}</Label>
          {l.fields.map((f) =>
            f.show ? (
              <div key={f.k} className="flex min-h-10 items-center justify-between gap-3 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm">
                <span className="font-semibold text-foreground">{f.v}</span>
                <Check size={14} className="shrink-0 text-primary" aria-hidden />
              </div>
            ) : (
              <div key={f.k} className="flex min-h-10 items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2 text-sm text-foreground-subtle">
                <span>{l.hidden}</span>
                <EyeOff size={14} className="shrink-0" aria-hidden />
              </div>
            ),
          )}
        </Panel>
      </div>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 03 sıfır bilgi ispatı */

/** Sıfır bilgi ispatı: doğum tarihi telefonda kalır → ispat → karşıya yalnız "18 yaşından büyük" gider. */
export function ZkDiagram({ l }: { l: ZkLabels }) {
  const output = l.output.replace("|", " ");
  return (
    <Diagram title={l.title} desc={l.desc}>
      <div className="grid items-stretch gap-1 @md:grid-cols-[minmax(0,1fr)_auto_auto_auto_minmax(0,1fr)] @md:gap-0">
        <Panel className="grid content-center gap-1.5 p-4">
          <Label className="flex items-center gap-1.5">
            <Smartphone size={13} aria-hidden /> {l.input}
          </Label>
          <span className="text-[15px] font-semibold leading-tight text-foreground">{l.inputSub}</span>
        </Panel>
        <Connector at="md" />
        <div className="grid content-center justify-items-center gap-0.5 rounded-xl border border-primary/40 bg-primary/5 px-4 py-3">
          <span className="font-mono text-sm font-semibold text-primary">ZK</span>
          <span className="text-xs text-foreground-muted">{l.proof}</span>
        </div>
        <Connector at="md" />
        <Panel accent className="flex items-center gap-2.5 p-4">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ok/10 text-ok">
            <Check size={14} aria-hidden />
          </span>
          <span className="text-[15px] font-semibold leading-tight text-foreground">{output}</span>
        </Panel>
      </div>
      <Note icon={<EyeOff size={14} />}>{l.never}</Note>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 04 site başına takma ad */

/** Site başına takma ad: bir kişi, her sitede başka bir kimlik; siteler bunları birbirine bağlayamaz. */
export function PseudonymDiagram({ l }: { l: PseudoLabels }) {
  return (
    <Diagram title={l.title} desc={l.desc}>
      <div className="grid items-stretch gap-1 @md:grid-cols-[auto_auto_minmax(0,1fr)] @md:gap-0">
        <Panel accent className="flex items-center justify-center gap-3 px-6 py-4 @md:flex-col">
          <span className={dk.icon}>
            <User size={18} aria-hidden />
          </span>
          <span className="text-[15px] font-semibold text-foreground">{l.person}</span>
        </Panel>
        <Connector at="md" />
        <ul className="m-0 grid list-none gap-2 p-0">
          {l.sites.map(([site, id]) => (
            <li key={site} className={`${dk.panel} flex items-center justify-between gap-3 px-4 py-3`}>
              <span className="text-sm text-foreground">{site}</span>
              <span className="font-mono text-xs text-primary">{id}</span>
            </li>
          ))}
        </ul>
      </div>
      <Note icon={<Unlink size={14} />}>{l.cant}</Note>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ 05 güven zinciri */

/** Güven zinciri: listelerin listesi → ülke listesi → kurum sertifikası → belge; her halka bir alttakini imzalar. */
export function TrustChainDiagram({ l }: { l: ChainLabels }) {
  const n = l.steps.length;
  return (
    <Diagram title={l.title} desc={l.desc}>
      <ol className="m-0 grid list-none p-0">
        {l.steps.map(([t, s], i) => {
          const first = i === 0;
          const last = i === n - 1;
          return (
            <li key={t} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3">
              <span className="flex flex-col items-center" aria-hidden>
                <span className={`w-px bg-border-strong ${first ? "h-5 opacity-0" : "h-5"}`} />
                {last ? (
                  <span className="grid size-4 shrink-0 place-items-center rounded-full bg-ok text-background">
                    <Check size={11} strokeWidth={3} />
                  </span>
                ) : (
                  <span className={`shrink-0 rounded-full ${first ? "size-3 bg-gold" : "my-0.5 size-2 bg-primary"}`} />
                )}
                {last ? null : <span className="w-px flex-1 bg-border-strong" />}
              </span>
              <div className="grid">
                <Panel accent={first} className="grid gap-0.5 px-4 py-3">
                  <span className="text-[15px] font-semibold leading-tight text-foreground">{t}</span>
                  <span className="font-mono text-[11px] text-foreground-subtle">{s}</span>
                </Panel>
                {last ? null : (
                  <span className={`${dk.mono} flex items-center gap-1.5 py-2 pl-1 normal-case tracking-normal`}>
                    <ArrowDown size={12} aria-hidden /> {l.signs}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Diagram>
  );
}

/* ------------------------------------------------------------------ yönetişim rolleri */

/** Yönetişim: üstte ağın kuralları, altında ona bağlı üç rol (işletmeci, kayıt kurumu, devlet listeleri). */
export function RolesDiagram({ l }: { l: RolesLabels }) {
  const [rule, sub] = l.network.split("|");
  return (
    <Diagram title={l.title} desc={l.desc}>
      <Tree
        root={
          <Panel accent className="grid justify-items-center gap-1 px-4 py-4 text-center">
            <span className="text-[15px] font-semibold leading-tight text-foreground">{rule}</span>
            {sub ? <span className="font-mono text-[11px] text-primary">{sub}</span> : null}
          </Panel>
        }
        branches={[l.operator, l.registrar, l.states].map((t) => (
          <Panel key={t} className="grid h-full place-items-center px-3 py-3 text-center text-[13px] leading-snug text-foreground">
            {t}
          </Panel>
        ))}
      />
    </Diagram>
  );
}
