import type { Locale } from "@/i18n/routing";

/*
 * Sektör dizini (/sectors): her sektörün kapsamlı sayfası /sectors/<sektör> adresinde. Tek tek örnekler /scenarios'ta durur.
 * Sektörlerin kendisi (ad, durum, giriş) senaryolar içeriğinden gelir (src/content/scenarios.tsx); burada yalnız dizinin metni var.
 */
export type SectorsContent = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lead: string;
  /** Kartın altındaki bağlantı */
  more: string;
  /** Ayrıntı sayfasından dizine dönüş */
  back: string;
  /** Senaryolar sayfasında sektör sayfasına giden bağlantı */
  sectorPage: string;
  /** Dizinden örnekler sayfasına giden düğme */
  examples: string;
};

const content: Record<Locale, SectorsContent> = {
  en: {
    meta: {
      title: "Sectors",
      description:
        "Tamga Network sector by sector: the roles and the status of each. Education first; hiring, tickets and website sign-in work in the sandbox.",
    },
    eyebrow: "Sectors",
    title: "One trust layer, sector by sector",
    lead: "Each sector has its own page with its roles and its status. Education comes first and is the most detailed; hiring, tickets and website sign-in already work in the sandbox; the others show where the same layer can extend.",
    more: "Open the sector page",
    back: "All sectors",
    sectorPage: "Sector page",
    examples: "See the examples one by one",
  },
  tr: {
    meta: {
      title: "Sektörler",
      description:
        "Tamga Network sektör sektör: her birinin rolleri ve durumu. Önce eğitim; işe alım, bilet ve sitelere giriş sandbox'ta çalışıyor.",
    },
    eyebrow: "Sektörler",
    title: "Tek güven katmanı, sektör sektör",
    lead: "Her sektörün kendi sayfası, rolleri ve durumu var. Eğitim önde ve en ayrıntılısı; işe alım, bilet ve sitelere giriş sandbox'ta çalışıyor; ötekiler aynı katmanın nereye uzanabileceğini gösteriyor.",
    more: "Sektör sayfasını aç",
    back: "Bütün sektörler",
    sectorPage: "Sektör sayfası",
    examples: "Örnekleri tek tek gör",
  },
  tk: {
    meta: {
      title: "Pudaklar",
      description:
        "Tamga Network pudak-pudak: her biriniň rollary we ýagdaýy. Ilki bilim; işe almak, bilet we saýtlara giriş sandbox-da işleýär.",
    },
    eyebrow: "Pudaklar",
    title: "Bir ynam gatlagy, pudak-pudak",
    lead: "Her pudagyň öz sahypasy, rollary we ýagdaýy bar. Ilki bilim, ol iň jikme-jigi; işe almak, bilet we saýtlara giriş sandbox-da işleýär; beýlekiler şol bir gatlagyň nirä uzap biljekdigini görkezýär.",
    more: "Pudak sahypasyny aç",
    back: "Ähli pudaklar",
    sectorPage: "Pudak sahypasy",
    examples: "Mysallary ýeke-ýekeden gör",
  },
  az: {
    meta: {
      title: "Sektorlar",
      description:
        "Tamga Network sektor-sektor: hər birinin rolları və vəziyyəti. Əvvəlcə təhsil; işə qəbul, biletlər və saytlara giriş sandbox-da işləyir.",
    },
    eyebrow: "Sektorlar",
    title: "Vahid etibar qatı, sektor-sektor",
    lead: "Hər sektorun öz səhifəsi, rolları və vəziyyəti var. Əvvəlcə təhsil, o ən ətraflısıdır; işə qəbul, biletlər və saytlara giriş sandbox-da işləyir; digərləri eyni qatın hara uzana biləcəyini göstərir.",
    more: "Sektor səhifəsini aç",
    back: "Bütün sektorlar",
    sectorPage: "Sektor səhifəsi",
    examples: "Nümunələrə bir-bir bax",
  },
};

export function getSectorsContent(locale: string): SectorsContent {
  return content[(locale as Locale) in content ? (locale as Locale) : "en"];
}
