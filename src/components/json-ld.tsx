import { headers } from "next/headers";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

/**
 * Arama motorları için yapılandırılmış veri (schema.org, JSON-LD). Çalıştırılan betik değil, veri bloğudur; CSP'nin
 * betik kuralı onu engellemez. Yine de isteğin nonce'unu taşır (src/proxy.ts → `x-nonce`): bütün satır içi <script>
 * etiketleri nonce'lu olsun, denetimde istisna kalmasın. `<` kaçışı, içerikteki metnin bloğu kapatmasını önler.
 */
export async function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "Tamga",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo-512.png`,
    width: 512,
    height: 512,
  },
  sameAs: [
    "https://github.com/tamga-network",
    "https://www.npmjs.com/org/tamga-network",
    "https://www.linkedin.com/company/tamganetwork/",
    "https://www.instagram.com/tamganetwork/",
  ],
};

/** Sitedeki genel iletişim adresi (alt bilgi ve /about#contact). */
const CONTACT_EMAIL = "info@tamga.network";

/**
 * Her sayfada: kurum + site (Google site adı ve bilgi paneli bunlardan okunur). İletişim ve konu bilgisi yalnız burada;
 * ORGANIZATION başka sayfalarda yayıncı olarak tekrarlandığı için sade kalır. Kuruluş tarihi, tüzel işleten, adres ve
 * kâr amacı gütmeyen türü bilinçli olarak yok (yayımlanmış bir kaynağı yok).
 */
export function siteGraph(description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...ORGANIZATION,
        description,
        email: CONTACT_EMAIL,
        contactPoint: { "@type": "ContactPoint", contactType: "general inquiries", email: CONTACT_EMAIL },
        knowsAbout: [
          "eIDAS 2.0",
          "Architecture and Reference Framework (ARF)",
          "Trust lists",
          "Verifiable credentials",
          "SD-JWT VC",
          "ISO/IEC 18013-5 mdoc",
          "OpenID for Verifiable Credential Issuance (OpenID4VCI)",
          "OpenID for Verifiable Presentations (OpenID4VP)",
          "Token Status List",
          "Selective disclosure",
          "Zero-knowledge proofs",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: ["Tamga", "tamga.network"],
        url: SITE_URL,
        inLanguage: ["en", "tr", "tk", "az"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}
