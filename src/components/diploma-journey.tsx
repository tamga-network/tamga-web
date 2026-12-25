/*
 * "Nasıl çalışır" — sakin şema (2026-12-25). Önceki etkileşimli sahne `how-it-works.tsx`'te duruyor (geri dönmek tek satır).
 * Üç sütun her an doludur: üniversite diplomayı verir, mezun cüzdanında taşır, işveren doğrular. Üstte güven listesi.
 * Tek hareket: iki bağlantı üzerinde soldan sağa giden küçük nokta (hareket azaltmada durur). Etkileşim yok, istemci kodu yok.
 * Örnek: işveren senaryosu (derece ve kurum açılır; not ortalaması ve doğum tarihi gizli kalır).
 */
import { Building2, Check, EyeOff, ListChecks, ScanLine, Wallet } from "lucide-react";

type Row = { k: string; v: string; shared: boolean };
type Labels = {
  list: string;
  listSub: string;
  listRows: [string, string];
  issuer: string;
  issuerSub: string;
  wallet: string;
  walletSub: string;
  verifier: string;
  verifierSub: string;
  card: string;
  signed: string;
  rows: Row[];
  hidden: string;
  shares: string;
  keeps: string;
  give: string;
  show: string;
  received: string;
  checks: string[];
  verified: string;
  never: string;
  foot: string;
};

const L: Record<"tr" | "en" | "tk" | "az", Labels> = {
  tr: {
    list: "Güven listesi",
    listSub: "imzalı · herkese açık",
    listRows: ["Örnek Üniversite · belge veren", "Örnek İşveren · doğrulayan"],
    issuer: "Üniversite",
    issuerSub: "diplomayı imzalar ve verir",
    wallet: "Mezunun cüzdanı",
    walletSub: "belge telefonda durur",
    verifier: "İşveren",
    verifierSub: "yalnız sorduğunu görür",
    card: "Diploma",
    signed: "imzalandı",
    rows: [
      { k: "Mezun", v: "evet", shared: true },
      { k: "Derece", v: "Lisans, Bilgisayar Müh.", shared: true },
      { k: "Düzey", v: "EQF 6", shared: true },
      { k: "Kurum", v: "Örnek Üniversite", shared: true },
      { k: "Not ortalaması", v: "3,42", shared: false },
      { k: "Doğum tarihi", v: "12.04.2003", shared: false },
    ],
    hidden: "gizli",
    shares: "Paylaşılan",
    keeps: "Telefonda kalan",
    give: "belge",
    show: "yalnız seçilen alanlar",
    received: "Gelen",
    checks: ["İmza geçerli", "Kurum güven listesinde", "Diploma iptal edilmemiş"],
    verified: "Doğrulandı",
    never: "Not ortalaması ve doğum tarihi işverene gitmez.",
    foot: "Belge mezundan işverene doğrudan gider; ağ kimin neyi kime gösterdiğini görmez.",
  },
  en: {
    list: "Trust list",
    listSub: "signed · public",
    listRows: ["Example University · issuer", "Example Employer · verifier"],
    issuer: "University",
    issuerSub: "signs and issues the diploma",
    wallet: "Graduate's wallet",
    walletSub: "the credential stays on the phone",
    verifier: "Employer",
    verifierSub: "sees only what it asked for",
    card: "Diploma",
    signed: "signed",
    rows: [
      { k: "Graduate", v: "yes", shared: true },
      { k: "Degree", v: "BSc Computer Eng.", shared: true },
      { k: "Level", v: "EQF 6", shared: true },
      { k: "Institution", v: "Example University", shared: true },
      { k: "Grade average", v: "3.42", shared: false },
      { k: "Date of birth", v: "12.04.2003", shared: false },
    ],
    hidden: "hidden",
    shares: "Shared",
    keeps: "Stays on the phone",
    give: "credential",
    show: "selected fields only",
    received: "Received",
    checks: ["Signature valid", "Institution on the trust list", "Diploma not revoked"],
    verified: "Verified",
    never: "Grade average and date of birth never reach the employer.",
    foot: "The credential goes from graduate to employer directly; the network does not see who shows what to whom.",
  },
  tk: {
    list: "Ynam sanawy",
    listSub: "gol çekilen · hemmelere açyk",
    listRows: ["Nusga Uniwersiteti · resminama berýän", "Nusga Iş beriji · barlaýjy"],
    issuer: "Uniwersitet",
    issuerSub: "diploma gol çekýär we berýär",
    wallet: "Uçurymyň gapjygy",
    walletSub: "resminama telefonda durýar",
    verifier: "Iş beriji",
    verifierSub: "diňe soranyny görýär",
    card: "Diplom",
    signed: "gol çekildi",
    rows: [
      { k: "Uçurym", v: "hawa", shared: true },
      { k: "Dereje", v: "Bakalawr, Kompýuter in.", shared: true },
      { k: "Dereje (EQF)", v: "6", shared: true },
      { k: "Gurama", v: "Nusga Uniwersiteti", shared: true },
      { k: "Ortaça baha", v: "3,42", shared: false },
      { k: "Doglan senesi", v: "12.04.2003", shared: false },
    ],
    hidden: "gizlin",
    shares: "Paýlaşylýan",
    keeps: "Telefonda galýan",
    give: "resminama",
    show: "diňe saýlanan meýdanlar",
    received: "Gelen",
    checks: ["Gol hakyky", "Gurama ynam sanawynda", "Diplom ýatyrylmadyk"],
    verified: "Barlandy",
    never: "Ortaça baha we doglan senesi iş berijä gitmeýär.",
    foot: "Resminama uçurymdan iş berijä göni gidýär; tor kimiň kime näme görkezýänini görmeýär.",
  },
  az: {
    list: "Etibar siyahısı",
    listSub: "imzalı · hamıya açıq",
    listRows: ["Nümunə Universitet · sənəd verən", "Nümunə İşəgötürən · yoxlayan"],
    issuer: "Universitet",
    issuerSub: "diplomu imzalayır və verir",
    wallet: "Məzunun rəqəmsal cüzdanı",
    walletSub: "sənəd telefonda qalır",
    verifier: "İşəgötürən",
    verifierSub: "yalnız soruşduğunu görür",
    card: "Diplom",
    signed: "imzalandı",
    rows: [
      { k: "Məzun", v: "bəli", shared: true },
      { k: "Dərəcə", v: "Bakalavr, Kompüter müh.", shared: true },
      { k: "Səviyyə", v: "EQF 6", shared: true },
      { k: "Qurum", v: "Nümunə Universitet", shared: true },
      { k: "Orta bal", v: "3,42", shared: false },
      { k: "Doğum tarixi", v: "12.04.2003", shared: false },
    ],
    hidden: "gizli",
    shares: "Paylaşılan",
    keeps: "Telefonda qalan",
    give: "sənəd",
    show: "yalnız seçilən sahələr",
    received: "Gələn",
    checks: ["İmza etibarlıdır", "Qurum etibar siyahısındadır", "Diplom ləğv edilməyib"],
    verified: "Yoxlanıldı",
    never: "Orta bal və doğum tarixi işəgötürənə getmir.",
    foot: "Sənəd məzundan işəgötürənə birbaşa gedir; şəbəkə kimin kimə nə göstərdiyini görmür.",
  },
};

const panel = "rounded-xl border border-border bg-background-elevated";
const head = "flex items-center gap-3 border-b border-border px-4 py-3.5";
const icon = "grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary";
const mono = "font-mono text-[11px] uppercase tracking-[0.1em] text-foreground-subtle";

function Head({ n, title, sub, children }: { n: number; title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className={head}>
      <span className={icon}>{children}</span>
      <div className="grid min-w-0">
        <span className="text-[15px] font-semibold leading-tight text-foreground">{title}</span>
        <span className="text-xs text-foreground-muted">{sub}</span>
      </div>
      <span className="ml-auto font-mono text-xs text-foreground-subtle">0{n}</span>
    </div>
  );
}

function Link({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1 lg:w-28 lg:flex-col lg:py-0" aria-hidden>
      <span className={`${mono} text-center normal-case tracking-normal lg:max-w-24`}>{label}</span>
      <span className="journey-line relative h-8 w-px bg-border-strong lg:h-px lg:w-full">
        <span className="journey-dot absolute size-1.5 rounded-full bg-primary" />
      </span>
    </div>
  );
}

export function DiplomaJourney({ locale }: { locale: string }) {
  const t = L[(locale in L ? locale : "en") as keyof typeof L];
  const shared = t.rows.filter((r) => r.shared);
  const kept = t.rows.filter((r) => !r.shared);
  return (
    <div className="grid gap-6">
      <div className={`${panel} flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3`}>
        <span className="flex items-center gap-2.5">
          <ListChecks size={18} className="text-gold" aria-hidden />
          <span className="text-sm font-semibold text-foreground">{t.list}</span>
          <span className={mono}>{t.listSub}</span>
        </span>
        <span className="flex flex-wrap gap-2 sm:ml-auto">
          {t.listRows.map((r) => (
            <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-foreground-muted">
              <Check size={12} className="text-ok" aria-hidden /> {r}
            </span>
          ))}
        </span>
      </div>

      <div className="grid items-stretch gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0">
        {/* 1 — belge veren */}
        <div className={panel}>
          <Head n={1} title={t.issuer} sub={t.issuerSub}>
            <Building2 size={18} aria-hidden />
          </Head>
          <div className="grid gap-3 p-4">
            <div className="flex items-center justify-between">
              <span className={mono}>{t.card}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold">
                <Check size={12} aria-hidden /> {t.signed}
              </span>
            </div>
            <dl className="m-0 grid gap-2">
              {t.rows.map((r) => (
                <div key={r.k} className="flex items-baseline justify-between gap-3 text-sm">
                  <dt className="text-foreground-muted">{r.k}</dt>
                  <dd className="m-0 text-right font-medium text-foreground">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <Link label={t.give} />

        {/* 2 — cüzdan */}
        <div className={`${panel} border-primary/40`}>
          <Head n={2} title={t.wallet} sub={t.walletSub}>
            <Wallet size={18} aria-hidden />
          </Head>
          <div className="grid gap-4 p-4">
            <div className="grid gap-2">
              <span className={mono}>{t.shares}</span>
              {shared.map((r) => (
                <div key={r.k} className="flex items-center justify-between gap-3 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm">
                  <span className="text-foreground-muted">{r.k}</span>
                  <span className="flex items-center gap-2 text-right font-medium text-foreground">
                    {r.v} <Check size={14} className="shrink-0 text-primary" aria-hidden />
                  </span>
                </div>
              ))}
            </div>
            <div className="grid gap-2">
              <span className={mono}>{t.keeps}</span>
              {kept.map((r) => (
                <div key={r.k} className="flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2 text-sm">
                  <span className="text-foreground-muted">{r.k}</span>
                  <span className="flex items-center gap-2 text-foreground-subtle">
                    {t.hidden} <EyeOff size={14} className="shrink-0" aria-hidden />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Link label={t.show} />

        {/* 3 — doğrulayan */}
        <div className={panel}>
          <Head n={3} title={t.verifier} sub={t.verifierSub}>
            <ScanLine size={18} aria-hidden />
          </Head>
          <div className="grid gap-4 p-4">
            <div className="grid gap-2">
              <span className={mono}>{t.received}</span>
              <dl className="m-0 grid gap-2">
                {shared.map((r) => (
                  <div key={r.k} className="flex items-baseline justify-between gap-3 text-sm">
                    <dt className="text-foreground-muted">{r.k}</dt>
                    <dd className="m-0 text-right font-medium text-foreground">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ul className="m-0 grid list-none gap-1.5 border-t border-border p-0 pt-3">
              {t.checks.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm text-foreground-muted">
                  <Check size={14} className="shrink-0 text-ok" aria-hidden /> {c}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-3 rounded-lg bg-ok/10 px-3 py-2.5">
              <span className="text-sm font-semibold text-ok">{t.verified}</span>
              <Check size={16} className="text-ok" aria-hidden />
            </div>
            <p className="m-0 text-xs leading-relaxed text-foreground-subtle">{t.never}</p>
          </div>
        </div>
      </div>

      <p className="m-0 text-center text-sm text-foreground-muted">{t.foot}</p>
    </div>
  );
}
