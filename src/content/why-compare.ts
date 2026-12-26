/*
 * "Bugün / Tamga Network ile" karşılaştırması (2026-11-18): ana sayfa "Neden Tamga Network?" bölümü.
 * Sağ sütundaki cümleler sitedeki mevcut anlatımdan derlendi (beş fikir, "Amacımız", Hakkında › konumlanma); yeni iddia yok.
 * Sıra content/home.tsx why.problems ile aynı.
 */
import type { Locale } from "@/i18n/routing";

export type WhyCompare = { today: string; tamga: string; fixes: [string, string, string] };

const data: Record<Locale, WhyCompare> = {
  en: {
    today: "Today",
    tamga: "With Tamga Network",
    fixes: [
      "The verifier checks that the institution is on the state’s signed trust list and is sure within seconds, without contacting the institution.",
      "The credential is signed with the institution’s key. Change a single letter and the signature breaks, so the credential is rejected.",
      "Each field is sealed separately. The person opens only the field that is asked for, and with a zero-knowledge proof can simply answer “yes”.",
    ],
  },
  tr: {
    today: "Bugün",
    tamga: "Tamga Network ile",
    fixes: [
      "Doğrulayan, kurumun devletin imzalı güven listesinde olduğuna bakar ve kuruma sormadan saniyeler içinde emin olur.",
      "Belge kurumun anahtarıyla imzalıdır. Tek harf değişirse imza bozulur ve belge reddedilir.",
      "Her alan ayrı mühürlenir. Kişi yalnız istenen alanı açar; sıfır bilgi ispatıyla yalnızca “evet” de diyebilir.",
    ],
  },
  tk: {
    today: "Häzir",
    tamga: "Tamga Network bilen",
    fixes: [
      "Barlaýjy guramanyň döwletiň gol çekilen ynam sanawyndadygyny barlaýar we gurama soramazdan birnäçe sekuntda ynanýar.",
      "Resminama guramanyň açary bilen gol çekilýär. Bir harp üýtgese, gol bozulýar we resminama ret edilýär.",
      "Her meýdan aýratyn möhürlenýär. Adam diňe soralýan meýdany açýar; nol bilimli subutnama bilen diňe “hawa” diýip hem biler.",
    ],
  },
  az: {
    today: "Bu gün",
    tamga: "Tamga Network ilə",
    fixes: [
      "Yoxlayan tərəf qurumun dövlətin imzalı etibar siyahısında olduğunu yoxlayır və quruma müraciət etmədən bir neçə saniyədə əmin olur.",
      "Sənəd qurumun açarı ilə imzalanır. Bir hərf dəyişsə, imza pozulur və sənəd rədd edilir.",
      "Hər sahə ayrıca möhürlənir. Şəxs yalnız istənilən sahəni açır; sıfır bilik sübutu ilə sadəcə “bəli” də deyə bilər.",
    ],
  },
};

export function getWhyCompare(locale: string): WhyCompare {
  return data[locale as Locale] ?? data.en;
}
