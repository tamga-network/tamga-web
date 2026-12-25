/** Senaryolar dizini ile ayrıntı sayfalarının ortak kısa etiketleri (dört dil). */
const LABELS = {
  more: { en: "See the details", tr: "Ayrıntıları gör", tk: "Jikme-jigini gör", az: "Ətraflı bax" },
  back: { en: "All scenarios", tr: "Bütün senaryolar", tk: "Ähli ssenariler", az: "Bütün ssenarilər" },
} as const;

export function scenarioLabel(key: keyof typeof LABELS, locale: string): string {
  const row = LABELS[key] as Record<string, string>;
  return row[locale] ?? row.en;
}
