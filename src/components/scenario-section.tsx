import { Reveal } from "@/components/reveal";
import { WalletMock, FlowStrip } from "@/components/scenario-visuals";
import type { Vertical, VerticalTone, StepStatus } from "@/content/scenarios";

// Durum etiketlerinin rengi: ana senaryo ve bugün çalışan Gök, karar aşaması altın, vizyon/araştırma nötr.
export const TONE: Record<VerticalTone, string> = {
  main: "border-primary bg-primary text-primary-contrast",
  today: "border-primary/50 bg-primary/10 text-primary",
  proposed: "border-gold/60 bg-gold/10 text-gold",
  vision: "border-border-strong bg-surface text-foreground-muted",
  research: "border-border-strong bg-surface text-foreground-muted",
};
const STEP: Record<StepStatus, string> = {
  today: "border-primary/40 text-primary",
  pilot: "border-gold/60 text-gold",
  later: "border-border-strong text-foreground-subtle",
};

export function VerticalSection({
  v,
  labels,
  flip = false,
  last = true,
  bare = false,
}: {
  v: Vertical;
  labels: Record<StepStatus, string>;
  flip?: boolean;
  last?: boolean;
  /** Ayrıntı sayfasında başlık ve giriş sayfa başlığında durur; bölüm yalnız adımları ve görselleri verir. */
  bare?: boolean;
}) {
  return (
    <section
      id={v.id}
      className={`scroll-mt-20 ${flip ? "bg-background-elevated/40" : ""} ${
        last ? "" : "border-b border-border"
      }`}
    >
      <div className="shell py-16 sm:py-20">
{!bare && (
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{v.name}</h2>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide ${TONE[v.tone]}`}
            >
              {v.badge}
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground-muted">
            {v.intro}
          </p>
        </Reveal>
        )}

        <div className={`${bare ? "" : "mt-10 "}grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]`}>
          {/* scenarios */}
          <div className={`space-y-4 ${flip ? "lg:order-2" : ""}`}>
            {v.scenarios.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="rounded-xl border border-border bg-surface/50 p-5 transition-colors hover:border-border-strong">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-[11px] text-primary">
                      {i + 1}
                    </span>
                    <div>
                      {s.status && (
                        <span
                          className={`mb-1.5 inline-block rounded-full border px-2 py-px font-mono text-[0.65rem] uppercase tracking-wide ${STEP[s.status]}`}
                        >
                          {labels[s.status]}
                        </span>
                      )}
                      <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                        {s.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
            {v.callout && (
              <Reveal delay={v.scenarios.length * 0.06}>
                <aside className="rounded-r-xl border border-border border-l-[3px] border-l-primary bg-primary/5 p-5">
                  <h3 className="text-base font-semibold text-foreground">{v.callout.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{v.callout.body}</p>
                </aside>
              </Reveal>
            )}
          </div>

          {/* visuals: wallet mockup + role flow */}
          <div className={`space-y-6 ${flip ? "lg:order-1" : ""}`}>
            <Reveal delay={0.08}>
              <WalletMock data={v.wallet} />
            </Reveal>
            <Reveal delay={0.12}>
              <FlowStrip nodes={v.flow} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
