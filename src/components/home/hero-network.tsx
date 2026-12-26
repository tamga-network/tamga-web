import type { ListRow } from "@/content/home";

/*
 * Açılış çizimi (2026-12-26): üst üste duran üç levha — listelerin listesi → ülke listeleri → kurumlar. Derinlik hissi
 * izometrik SVG ve yükseklik ölçeğinin 3. basamağıyla verilir (WebGL yok, yeni bağımlılık yok).
 * Yayındaki liste dolu; yer ayrılmış listeler soluk; dış liste (AB) kare. Durum yalnız renkle değil biçimle de ayrılır;
 * ekran okuyucu için aynı bilgi gizli listededir. Alt levhadaki yuvalar boştur: gerçek ağda henüz katılmış kurum yok.
 * Levhalar tonla ayrışır (role-kit.tsx ile aynı kodlama): kök levhada altın halka, liste levhası açık Gök, kurum levhası nötr.
 * Yayındaki bağ dolu Gök ve bir kez çizilir; alt bağ soluk Gök. Döngüsel hareket yoktur.
 */

const CX = 145;
const S = 150;
const STEP = 140;
const BASE = STEP * 2 + 20;
const T = 10;
const H = BASE + S + T + 25;
const KX = 0.866;

/** Levha düzlemindeki (u, v) noktasını z yüksekliğinde ekrana taşır. */
function iso(u: number, v: number, z: number): [number, number] {
  return [CX + (u - v) * KX, BASE + (u + v) * 0.5 - z];
}
const pts = (list: [number, number][]) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function Plate({ z, tint, children }: { z: number; tint?: string; children?: React.ReactNode }) {
  const a = iso(0, 0, z);
  const b = iso(S, 0, z);
  const c = iso(S, S, z);
  const d = iso(0, S, z);
  const down = ([x, y]: [number, number]): [number, number] => [x, y + T];
  return (
    <g className="elev-drop">
      <polygon points={pts([d, c, down(c), down(d)])} className="fill-border-strong" />
      <polygon points={pts([c, b, down(b), down(c)])} className="fill-border" />
      <polygon points={pts([a, b, c, d])} className="fill-background-elevated stroke-border-strong" strokeWidth={1.5} strokeLinejoin="round" />
      {tint && <polygon points={pts([a, b, c, d])} className={tint} strokeWidth={1.5} strokeLinejoin="round" />}
      {children}
    </g>
  );
}

/** Levha üstünde duran yuvarlak düğüm (izometride elips). */
function Disc({ u, v, z, r, className, dash }: { u: number; v: number; z: number; r: number; className: string; dash?: string }) {
  const [x, y] = iso(u, v, z);
  return <ellipse cx={x} cy={y} rx={r * 1.2247} ry={r * 0.7071} className={className} strokeWidth={1.5} strokeDasharray={dash} />;
}

function Code({ u, v, z, children, className }: { u: number; v: number; z: number; children: string; className: string }) {
  const [x, y] = iso(u, v, z);
  return (
    <text x={x} y={y + 5} textAnchor="middle" className={`font-mono text-[14px] font-medium ${className}`}>
      {children}
    </text>
  );
}

export function HeroNetwork({
  rows,
  note,
  layers,
}: {
  rows: ListRow[];
  note: string;
  /** Üstten alta üç levhanın adı. */
  layers: [string, string, string];
}) {
  const live = rows.find((r) => r.live);
  const others = rows.filter((r) => !r.live);
  const reserved = others.find((r) => r.code !== "EU");
  const eu = rows.find((r) => r.code === "EU");
  const mid = S / 2;
  const ring = 50;
  const [topZ, midZ, lowZ] = [STEP * 2, STEP, 0];
  const [lx, ly] = iso(mid, mid, topZ);
  const [mx, my] = iso(mid, mid, midZ);
  const [bx, by] = iso(mid, mid, lowZ);

  return (
    <figure className="m-0 grid gap-6">
      <div className="relative w-full">
        <svg viewBox={`0 0 290 ${H}`} className="h-auto w-[56%] sm:w-[54%]" aria-hidden focusable="false">
          {/* alt levha: kurumlar (boş yuvalar) */}
          <Plate z={lowZ}>
            {[0, 1, 2].flatMap((i) =>
              [0, 1, 2].map((j) => {
                const u = 24 + i * 36;
                const v = 24 + j * 36;
                return (
                  <polygon
                    key={`${i}${j}`}
                    points={pts([iso(u, v, lowZ), iso(u + 30, v, lowZ), iso(u + 30, v + 30, lowZ), iso(u, v + 30, lowZ)])}
                    className="fill-surface stroke-border-strong"
                    strokeWidth={1}
                    strokeLinejoin="round"
                  />
                );
              }),
            )}
          </Plate>
          <line x1={mx} y1={my} x2={bx} y2={by} className="stroke-gok-500 dark:stroke-gok-400" strokeWidth={2} strokeLinecap="round" />
          <circle cx={bx} cy={by} r={3.5} className="fill-gok-500 dark:fill-gok-400" />

          {/* orta levha: ülke listeleri */}
          <Plate z={midZ} tint="fill-dg-accent-soft stroke-gok-300">
            {others.map((r, i) => {
              const a = (Math.PI * 2 * i) / others.length + Math.PI / 12;
              const u = mid + ring * Math.cos(a);
              const v = mid + ring * Math.sin(a);
              return (
                <g key={r.code}>
                  {r.code === "EU" ? (
                    <polygon
                      points={pts([iso(u - 15, v - 15, midZ), iso(u + 15, v - 15, midZ), iso(u + 15, v + 15, midZ), iso(u - 15, v + 15, midZ)])}
                      className="fill-background-elevated stroke-foreground"
                      strokeWidth={1.5}
                      strokeLinejoin="round"
                    />
                  ) : (
                    <Disc u={u} v={v} z={midZ} r={17} className="fill-background-elevated stroke-gok-500" dash="4 3" />
                  )}
                  <Code u={u} v={v} z={midZ} className="fill-foreground-muted">
                    {r.code}
                  </Code>
                </g>
              );
            })}
            {live && (
              <>
                <Disc u={mid} v={mid} z={midZ} r={21} className="fill-primary stroke-primary" />
                <Code u={mid} v={mid} z={midZ} className="fill-primary-contrast">
                  {live.code}
                </Code>
              </>
            )}
          </Plate>
          {live && (
            <line
              x1={lx}
              y1={ly}
              x2={mx}
              y2={my - 15}
              pathLength={1}
              className="hero-draw stroke-primary"
              strokeWidth={2}
              strokeLinecap="round"
            />
          )}
          {live && <circle cx={lx} cy={ly} r={3.5} className="fill-primary" />}

          {/* üst levha: listelerin listesi */}
          <Plate z={topZ}>
            <Disc u={mid} v={mid} z={topZ} r={42} className="fill-gold/15 stroke-gold" />
            <Disc u={mid} v={mid} z={topZ} r={31} className="fill-background-elevated stroke-gold/50" />
            <Code u={mid} v={mid} z={topZ} className="fill-foreground">
              LOTL
            </Code>
          </Plate>
        </svg>

        {/* levha adları: her levhanın hizasında, levhanın rol rengiyle */}
        <ol className="m-0 list-none p-0" aria-hidden>
          {layers.map((name, i) => (
            <li
              key={name}
              className={`absolute left-[60%] right-0 -translate-y-1/2 border-l-[3px] pl-3 text-[13px] font-semibold leading-snug text-foreground sm:left-[58%] sm:text-sm ${
                ["!border-gold", "!border-primary", "!border-foreground-subtle"][i]
              }`}
              style={{ top: `${((BASE + mid - (2 - i) * STEP) / H) * 100}%` }}
            >
              {name}
            </li>
          ))}
        </ol>
      </div>

      {/* tek açıklama satırı: biçim + durum */}
      <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[13px] text-foreground-muted" aria-hidden>
        {live && (
          <li className="inline-flex items-center gap-2">
            <span className="size-3.5 rounded-full bg-primary" />
            {live.status}
          </li>
        )}
        {reserved && (
          <li className="inline-flex items-center gap-2">
            <span className="size-3.5 rounded-full border-2 border-dashed !border-gok-500 bg-background-elevated" />
            {reserved.status}
          </li>
        )}
        {eu && (
          <li className="inline-flex items-center gap-2">
            <span className="size-3.5 rounded-[3px] border-2 !border-foreground bg-background-elevated" />
            {eu.status}
          </li>
        )}
      </ul>
      <figcaption className="max-w-[52ch] text-[13px] leading-relaxed text-foreground-subtle">{note}</figcaption>

      <ul className="sr-only">
        {rows.map((r) => (
          <li key={r.code}>
            {r.name}: {r.status}
          </li>
        ))}
      </ul>
    </figure>
  );
}
