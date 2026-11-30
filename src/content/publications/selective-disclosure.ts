import type { Publication } from "./types";

export const selectiveDisclosure: Publication = {
  id: "selective-disclosure",
  authors: ["berke-karatas"],
  date: "2026-11-19",
  kind: "article",
  venue: {
    en: "Tamga Network Publications",
    tr: "Tamga Network Akademik Çalışmalar",
    tk: "Tamga Network Ylmy işler",
    az: "Tamga Network Elmi işlər",
  },
  license: "CC BY 4.0",
  versions: [
    {
      lang: "tr",
      title: "Seçici Açıklama: Gerekeni Göster, Gerisi Sende Kalsın",
      file: "/files/publications/selective-disclosure-tr.pdf",
      pages: 26,
      sizeKb: 495,
      abstract:
        "Seçici açıklama, kişinin bir belgenin tamamını değil yalnızca istenen alanını göstermesini ve doğrulayanın o alanın belgeyi " +
        "verenin imzaladığı alan olduğundan yine emin olmasını sağlar; veri minimizasyonu ilkesinin teknik karşılığıdır. " +
        "Yazı, SD-JWT'deki tuzlu özet yöntemini gerçek hesaplarla adım adım, ardından ISO mdoc'taki imzalı özet tablosunu ve " +
        "her gösterimde yeni bir ispat türeten BBS imzalarını anlatıp yöntemleri boyut, hız, gizlilik ve standart durumu açısından " +
        "karşılaştırıyor. Son bölüm, seçici açıklamanın tek başına yetmediği yerleri, özellikle aynı belgenin farklı doğrulayanlarca " +
        "birbirine bağlanabilmesini tartışıyor.",
    },
    {
      lang: "en",
      title: "Selective Disclosure: Show What Is Needed, Keep the Rest",
      file: "/files/publications/selective-disclosure-en.pdf",
      pages: 26,
      sizeKb: 485,
      abstract:
        "Selective disclosure lets a person show only the requested field of a credential, while the verifier remains sure that the " +
        "issuer signed that field. It is the technical counterpart of data minimisation. This article works step by step through " +
        "SD-JWT's salted-hash method with real computations, then mdoc's signed digest table and BBS signatures. It compares their " +
        "size, speed, privacy and standard status, and shows where selective disclosure alone falls short, especially linkability " +
        "across verifiers.",
    },
  ],
};
