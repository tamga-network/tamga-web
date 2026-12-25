/*
 * Senaryo ve sektör sayfalarının görselleri (2026-12-25 yeniden çizim): cüzdandaki belge kartı ve rol şeridi.
 * Ortak şema parçalarıyla (diagram-kit.tsx) çizilir; telefon çerçevesi, gölge ve sahte düğme yok. Sunucu bileşeni, hareket yok.
 */
import { ScanLine, Wallet } from "lucide-react";
import { Chain, Chip, FieldRow, Label, Panel, PanelHead, Row } from "@/components/diagram-kit";

export type WalletRow = { k: string; v: string; tone?: "disclosed" | "hidden" | "accent" };
export type WalletMockData = {
  app: string;
  cardLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  rows: WalletRow[];
  action: string;
  status: string;
};

/** Cüzdandaki belge: hangi alan gösterilir, hangisi gizli kalır. Temsilî örnek; değerler kurgusaldır. */
export function WalletMock({ data }: { data: WalletMockData }) {
  return (
    <div className="@container mx-auto w-full max-w-sm">
      <Panel accent>
        <div className="flex items-center justify-between gap-3 px-4 pt-3.5">
          <Label>
            {data.app} · {data.cardLabel}
          </Label>
          <Chip tone="gold" check>
            {data.badge}
          </Chip>
        </div>
        <PanelHead
          icon={<Wallet size={18} aria-hidden />}
          title={data.title}
          sub={
            <span className="font-mono text-[11px]" lang="en">
              {data.subtitle}
            </span>
          }
        />
        <div className="grid gap-2 p-4">
          {data.rows.map((row) =>
            row.tone === "disclosed" ? (
              <FieldRow key={row.k} k={row.k} v={row.v} tone="shared" />
            ) : row.tone === "hidden" ? (
              <FieldRow key={row.k} k={row.k} v={row.v} tone="hidden" />
            ) : (
              <Row
                key={row.k}
                className="px-3 py-1"
                k={row.k}
                v={
                  <span className={row.tone === "accent" ? "text-primary" : ""} lang="en">
                    {row.v}
                  </span>
                }
              />
            ),
          )}
        </div>
        <div className="grid gap-1 border-t border-border px-4 py-3">
          <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <ScanLine size={15} className="shrink-0 text-primary" aria-hidden /> {data.action}
          </span>
          <span className="text-xs text-foreground-muted">{data.status}</span>
        </div>
      </Panel>
    </div>
  );
}

export type FlowNode = { label: string; sub: string; icon?: string };

/** Rol şeridi: belge veren → belge sahibi → doğrulayan. Dar alanda alt alta, genişte yan yana. */
export function FlowStrip({ nodes }: { nodes: FlowNode[] }) {
  return (
    <div className="@container">
      <Chain at="md" steps={nodes.map((n) => ({ title: n.label, sub: n.sub }))} />
    </div>
  );
}
