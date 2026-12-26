/**
 * tamga.network ana sayfası (2026-10-02, ikinci tur): ağın sesi, giriş seviyesinden derine. Üç dil aynı yapıda; Türkçe kaynak.
 * Ürün ve hizmet anlatımı yok (ADR-0037). Kaynakta olmayan iddia, rakam, partner ya da etkinlik yok.
 * Terimler: gündelik sözcükler Türkçe; teknik terim gerektiğinde İngilizcesi parantezde.
 */
import type { Locale } from "@/i18n/routing";
import { NPM_VERSION } from "@/lib/package-version";
import type {
  ChainLabels,
  CredLabels,
  DisclosureLabels,
  FlowLabels,
  PseudoLabels,
  RolesLabels,
  ZkLabels,
} from "@/components/topic-diagrams";

export type ListRow = { code: string; name: string; status: string; live?: boolean };
export type Item = { title: string; body: string };
export type Door = Item & { kicker: string; cta: string; href: "/join" | "/learn/trust-lists" };
export type Topic =
  | { id: "credential"; title: string; what: string; d: CredLabels }
  | { id: "disclosure"; title: string; what: string; d: DisclosureLabels }
  | { id: "zk"; title: string; what: string; d: ZkLabels }
  | { id: "pseudonym"; title: string; what: string; d: PseudoLabels }
  | { id: "chain"; title: string; what: string; d: ChainLabels };

export type HomeContent = {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    listTitle: string;
    rows: ListRow[];
    listNote: string;
  };
  partners: { eyebrow: string; title: string; empty: string; join: string; all: string };
  standards: { eyebrow: string; title: string };
  why: { eyebrow: string; title: string; lead: string; problems: Item[]; purposeTitle: string; purpose: [string, string] };
  /** Beş ilkenin yalnız başlıkları; açıklamaları /blog/why-we-are-building yazısında. */
  philosophy: { title: string; items: string[] };
  how: { eyebrow: string; title: string; lead: string; flow: FlowLabels; steps: Item[]; legend: { looks: string; flows: string } };
  tech: { eyebrow: string; title: string; lead: string; topics: Topic[] };
  doors: { eyebrow: string; title: string; items: Door[] };
  /** Yalnız yönetişim şemasının etiketleri (Öğren sayfaları kullanır). */
  gov: { roles: RolesLabels };
  dev: { eyebrow: string; title: string; npmNote: string; docs: string; github: string; copy: string; copied: string };
};

const tr: HomeContent = {
  hero: {
    eyebrow: "Açık güven ağı · Tamga ARF 1.0",
    title: "Türk dünyası için dijital güven ağı.",
    lead: "Bir belgenin gerçek olduğunu kanıtlamak için telefon, apostil ve haftalar gerekmesin. Tamga Network, kurumların verdiği dijital belgelerin sınır tanımadan, saniyeler içinde ve kişinin mahremiyetini koruyarak doğrulanmasını sağlayan ortak kurallar ve imzalı listelerdir.",
    primary: "Ağa katıl",
    secondary: "Kuralları oku",
    listTitle: "Listelerin listesi · LOTL",
    rows: [
      { code: "TR", name: "Türkiye listesi", status: "Yayında · geçici işletmeci", live: true },
      { code: "AZ", name: "Azerbaycan listesi", status: "Yer ayrıldı" },
      { code: "KZ", name: "Kazakistan listesi", status: "Yer ayrıldı" },
      { code: "KG", name: "Kırgızistan listesi", status: "Yer ayrıldı" },
      { code: "UZ", name: "Özbekistan listesi", status: "Yer ayrıldı" },
      { code: "TM", name: "Türkmenistan listesi", status: "Yer ayrıldı" },
      { code: "EU", name: "AB listeleri (federasyon)", status: "Dış liste olarak okunur" },
    ],
    listNote: "Her devlet kendi listesini kendisi yayınlar. Türkiye listesini, devlet ya da yetkilendirdiği bir kurum devralana kadar Tamga geçici olarak işletir. Henüz hiçbir devletle anlaşma yoktur. Gerçek ağda henüz katılmış kurum yok.",
  },
  partners: {
    eyebrow: "Partnerler",
    title: "Kurumlar ve kuruluşlar",
    empty: "İlk partnerlerimizi yakında duyuracağız.",
    join: "Ağa katıl",
    all: "Partnerler",
  },
  standards: {
    eyebrow: "Açık standartlar",
    title: "Dayandığımız standartlar",
  },
  why: {
    eyebrow: "Neden Tamga Network?",
    title: "Bugün belgeler dijital, güven hâlâ kâğıtta.",
    lead: "Okullar, hastaneler, odalar ve şirketler her gün belge veriyor. Ama bir belgenin gerçek olduğunu başka bir ülkede, hatta başka bir kurumda kanıtlamak hâlâ zor.",
    problems: [
      { title: "Belgeler sınırda takılıyor", body: "Bakü'de verilen bir belgeyi Almatı'daki bir kurum doğrulamak istediğinde telefon, e-posta, apostil ve haftalar gerekiyor." },
      { title: "Sahte belge kolay", body: "Taranmış bir PDF ya da fotokopi kolayca değiştirilebiliyor ve gerçeğini sahtesinden ayırmak uzmanlık istiyor." },
      { title: "Gereğinden fazla veri veriliyor", body: "Yaşını kanıtlamak için kimliğin tamamını, mezuniyetini kanıtlamak için bütün not dökümünü göstermek zorunda kalıyorsun." },
    ],
    purposeTitle: "Amacımız",
    purpose: ["Türk dünyasında bir kurumun verdiği belgenin başka bir ülkede de aynı güvenle kabul edilmesini istiyoruz.", "Bunu tek bir şirketin ya da tek bir devletin elinde olmayan, açık kurallarla işleyen ortak bir ağla yapıyoruz."],
  },
  philosophy: {
    title: "Beş ilke.",
    items: [
      "Kişi merkezde",
      "Ağ kimsenin malı değil",
      "Liste devletin",
      "Kişisel veri ağa yazılmaz",
      "Açık kural, açık kod",
    ],
  },
  how: {
    eyebrow: "Nasıl çalışır",
    title: "Üç taraf, bir güven listesi.",
    lead: "Belgeyi veren kurum, belgeyi taşıyan kişi ve belgeyi kontrol eden taraf aynı imzalı listeye bakar. Bu yüzden kimsenin kimseye telefon açması gerekmez.",
    flow: {
      title: "Tamga Network akışı",
      desc: "Belge veren kurum imzalı belgeyi kişinin cüzdanına verir. Kişi doğrulayana yalnızca istenen alanları gösterir ve üç taraf da imzalı güven listesine bakar.",
      issuer: "Belge veren kurum",
      issuerSub: "üniversite · hastane · oda",
      wallet: "Kişinin cüzdanı",
      walletSub: "belgeler telefonda",
      verifier: "Doğrulayan",
      verifierSub: "işveren · site · kapı",
      signed: "imzalı belge",
      only: "yalnız gerekenler",
      trust: "Güven listesi",
      trustSub: "imzalı · herkese açık",
      checks: "her taraf kurumun gerçek olduğunu buradan kontrol eder",
    },
    legend: { looks: "listeye bakar", flows: "belge akışı" },
    steps: [
      { title: "Kurum belgeyi imzalar", body: "Kurum belgeyi kendi anahtarıyla imzalar ve kişinin cüzdanına gönderir. Kurumun anahtarı ülke listesinde kayıtlıdır." },
      { title: "Kişi belgeyi taşır", body: "Belge telefonda durur. Biri isterse kişi neyin istendiğini görür ve yalnız onayladığı bilgileri gösterir." },
      { title: "Doğrulayan saniyede emin olur", body: "İmzayı ve kurumun listedeki kaydını kontrol eder. Bunun için kaynağa sorması ya da beklemesi gerekmez." },
    ],
  },
  tech: {
    eyebrow: "Teknoloji, sade dille",
    title: "Arkadaki beş fikir.",
    lead: "Tamga Network yeni bir şey icat etmiyor. Avrupa'nın dijital kimlik düzeninde kullanılan ve test edilmiş teknikleri Türk dünyası için bir araya getiriyor.",
    topics: [
      {
        id: "credential",
        title: "Doğrulanabilir belge",
        what: "Kurumun dijital olarak imzaladığı belge (credential). Üzerindeki tek bir harf değişirse imza bozulur.",
        d: {
          title: "Doğrulanabilir belge",
          desc: "Kurumun imzası ve mührüyle bir dijital belge kartı.",
          issuer: "ÖRNEK ÜNİVERSİTESİ",
          type: "Mezuniyet belgesi",
          fields: [
            ["ad soyad", "Ayşe Yılmaz"],
            ["bölüm", "Bilgisayar Müh."],
            ["tarih", "2026"],
          ],
          seal: "kurum imzası",
          sig: "imza: ES256 · kurum sertifikası",
        },
      },
      {
        id: "disclosure",
        title: "Seçici paylaşım",
        what: "Belgenin her alanı ayrı ayrı kilitlenir (selective disclosure). Kişi yalnız istenen alanı açar; diğerleri kapalı kalır.",
        d: {
          title: "Seçici paylaşım",
          desc: "Belgenin her biri kendi özetiyle saklanan dört alanı var. Yalnızca 18 yaş üstü bilgisi açılır, doğum tarihi gizli kalır.",
          card: "belgedeki alanlar",
          shared: "doğrulayanın gördüğü",
          hidden: "gizli",
          fields: [
            { k: "18 yaş üstü", v: "18+: evet", show: true },
            { k: "doğum tarihi", v: "", show: false },
            { k: "ad soyad", v: "", show: false },
            { k: "belge no", v: "", show: false },
          ],
        },
      },
      {
        id: "zk",
        title: "Sıfır bilgi ispatı",
        what: "Bir şeyin doğru olduğunu, o şeyin kendisini göstermeden kanıtlamak (zero-knowledge proof). Örneğin doğum tarihini göstermeden 18 yaşından büyük olduğunu. Bugün yalnız sandbox'ta denenebilir.",
        d: {
          title: "Sıfır bilgi ispatı",
          desc: "Doğum tarihi ispatın girdisidir ve ispattan çıkan tek bilgi kişinin 18 yaşından büyük olduğudur. Doğum tarihinin kendisi doğrulayana gitmez.",
          input: "telefonda",
          inputSub: "Doğum tarihi",
          proof: "ispat",
          output: "18 yaşından|büyük",
          never: "doğum tarihi doğrulayana gitmez",
        },
      },
      {
        id: "pseudonym",
        title: "Site başına takma ad",
        what: "\"Tamga ile giriş yap\" her siteye senin için farklı bir kimlik numarası verir (pseudonym). Site seni tanır ama başka sitelerle eşleştiremez. Bugün yalnız sandbox'ta denenebilir; gerçek ağda, gerçek bir kimlik yolu açılınca gelecek.",
        d: {
          title: "Site başına takma ad",
          desc: "Aynı kişi üç sitede üç farklı kimlikle görünür ve siteler bu kimlikleri birbirine bağlayamaz.",
          person: "Sen",
          sites: [
            ["bilet sitesi", "k7f2…9a"],
            ["kütüphane", "p91a…3c"],
            ["sınav portalı", "z3c8…e1"],
          ],
          cant: "siteler birbirini eşleştiremez",
        },
      },
      {
        id: "chain",
        title: "Güven zinciri",
        what: "Kurumun gerçekten o kurum olduğu, imzalı bir ülke listesinden okunur. Listeler de bir üst listeye, listelerin listesine bağlıdır.",
        d: {
          title: "Güven zinciri",
          desc: "Listelerin listesi ülke listesini, ülke listesi kurum sertifikasını, kurum da belgeyi imzalar.",
          steps: [
            ["Listelerin listesi", "LOTL · trust.tamga.network"],
            ["Türkiye listesi", "liste işletmecisinin imzası"],
            ["Kurum sertifikası", "X.509 · kayıtlı kurum"],
            ["Belge", "kurumun imzası"],
          ],
          signs: "imzalar",
        },
      },
    ],
  },
  doors: {
    eyebrow: "Katılım",
    title: "Ağa üç kapıdan girilir.",
    items: [
      { kicker: "Kurumlar", title: "Belge verin, belge doğrulayın.", body: "Kaydınızı yapın, anahtarınızı listeye ekletin, ilk belgenizi verin. Bilgi işlem ekibiniz hazırlığı katılım aracı tamga-onboard ile yapar.", cta: "Kurum olarak katıl", href: "/join" },
      { kicker: "Cüzdan sağlayıcılar", title: "Cüzdanınızı ağa tanıtın.", body: "Ağ cüzdan seçmez, kurallara uyan cüzdanları tanır. Kurallara uyan ve uyum testlerini geçen her cüzdan listeye girer. Cüzdanınızı önce sandbox'ta deneyebilirsiniz.", cta: "Uyum testlerine başla", href: "/join" },
      { kicker: "Devletler", title: "Listenizi kendiniz yayınlayın.", body: "Kendi güven listenizi yayınladığınızda ağ o listeyi gösterir. Cüzdanlar için değişen tek şey adres olur.", cta: "Federasyonu incele", href: "/learn/trust-lists" },
    ],
  },
  gov: {
    roles: {
      title: "Yönetişim rolleri",
      desc: "Ağın kuralları ortadadır. İşletmeci, kayıt kurumu ve devlet listeleri bu kurallara göre çalışır.",
      operator: "İşletmeci",
      registrar: "Kayıt kurumu",
      states: "Devlet listeleri",
      network: "Ağın kuralları|Tamga ARF",
    },
  },
  dev: {
    eyebrow: "Geliştiriciler",
    title: "İki paket, beş dakika.",
    npmNote: `Paketler npm'de ${NPM_VERSION} deneme sürümüyle yayımlanır; kararlı 1.0.0 hazır olunca gelir. Deneme sürümünde arayüz değişebilir.`,
    docs: "Belgelere git",
    github: "GitHub",
    copy: "Kopyala",
    copied: "Kopyalandı",
  },
};

const en: HomeContent = {
  hero: {
    eyebrow: "Open trust network · Tamga ARF 1.0",
    title: "The digital trust network for the Turkic world.",
    lead: "Proving that a document is real shouldn't take phone calls, apostilles and weeks. Tamga Network is a set of shared rules and signed lists that lets digital credentials issued by institutions be verified across borders, in seconds, while protecting the person's privacy.",
    primary: "Join the network",
    secondary: "Read the rules",
    listTitle: "List of lists · LOTL",
    rows: [
      { code: "TR", name: "Türkiye list", status: "Live · provisional operator", live: true },
      { code: "AZ", name: "Azerbaijan list", status: "Seat reserved" },
      { code: "KZ", name: "Kazakhstan list", status: "Seat reserved" },
      { code: "KG", name: "Kyrgyzstan list", status: "Seat reserved" },
      { code: "UZ", name: "Uzbekistan list", status: "Seat reserved" },
      { code: "TM", name: "Turkmenistan list", status: "Seat reserved" },
      { code: "EU", name: "EU lists (federation)", status: "Read as external lists" },
    ],
    listNote: "Every state publishes its own list. Until the state, or a body it authorises, takes it over, Tamga runs the Türkiye list provisionally. There is no agreement with any state yet. No institution has joined the real network yet.",
  },
  partners: {
    eyebrow: "Partners",
    title: "Institutions and organisations",
    empty: "We will announce our first partners soon.",
    join: "Join the network",
    all: "Partners",
  },
  standards: {
    eyebrow: "Open standards",
    title: "The standards we build on",
  },
  why: {
    eyebrow: "Why Tamga Network?",
    title: "Documents are digital. Trust is still on paper.",
    lead: "Schools, hospitals, chambers and companies issue documents every day. Yet proving that a document is real in another country, or even another institution, is still hard.",
    problems: [
      { title: "Documents get stuck at borders", body: "When an institution in Almaty wants to verify a document issued in Baku, it takes phone calls, emails, apostilles and weeks." },
      { title: "Forgery is easy", body: "A scanned PDF or a photocopy is easy to alter, and telling the real one from a fake takes expertise." },
      { title: "People share too much", body: "To prove your age you show your whole ID; to prove you graduated you show your whole transcript." },
    ],
    purposeTitle: "Our purpose",
    purpose: ["We want a credential issued by an institution in the Turkic world to be accepted with the same confidence in another country.", "We do it with a shared network that no single company or state owns and that runs on open rules."],
  },
  philosophy: {
    title: "Five principles.",
    items: [
      "The person at the centre",
      "Owned by no one",
      "The list belongs to the state",
      "No personal data on the network",
      "Open rules, open code",
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Three parties, one trust list.",
    lead: "The institution that issues a credential, the person who carries it and the party that checks it all look at the same signed list, so nobody has to phone anybody.",
    flow: {
      title: "Tamga Network flow",
      desc: "The issuing institution gives a signed credential to the person's wallet. The person shows the verifier only the requested fields, and all three consult the signed trust list.",
      issuer: "Issuing institution",
      issuerSub: "university · hospital · chamber",
      wallet: "Person's wallet",
      walletSub: "credentials on the phone",
      verifier: "Verifier",
      verifierSub: "employer · website · gate",
      signed: "signed credential",
      only: "only what's needed",
      trust: "Trust list",
      trustSub: "signed · public",
      checks: "every party checks here that the institution is real",
    },
    legend: { looks: "checks the list", flows: "credential flow" },
    steps: [
      { title: "The institution signs", body: "The institution signs the credential with its own key and sends it to the person's wallet. Its key is registered in the national list." },
      { title: "The person carries it", body: "The credential stays on the phone. When someone asks, the person sees what is requested and shows only what they approve." },
      { title: "The verifier is sure in seconds", body: "It checks the signature and the institution's entry in the list without asking the source and without waiting." },
    ],
  },
  tech: {
    eyebrow: "Technology, in plain words",
    title: "Five ideas behind it.",
    lead: "Tamga Network does not invent anything new. It brings together tested techniques from Europe's digital identity framework for the Turkic world.",
    topics: [
      {
        id: "credential",
        title: "Verifiable credential",
        what: "A document digitally signed by the institution (a credential). Change a single letter and the signature breaks.",
        d: {
          title: "Verifiable credential",
          desc: "A digital credential card with the institution's signature and seal.",
          issuer: "EXAMPLE UNIVERSITY",
          type: "Graduation credential",
          fields: [
            ["name", "Ayşe Yılmaz"],
            ["programme", "Computer Eng."],
            ["year", "2026"],
          ],
          seal: "institution signature",
          sig: "signature: ES256 · institution certificate",
        },
      },
      {
        id: "disclosure",
        title: "Selective disclosure",
        what: "Each field of the credential is locked separately. The person opens only the field that is asked for; the rest stay closed.",
        d: {
          title: "Selective disclosure",
          desc: "The credential has four fields, each stored with its own digest. Only the over-18 fact is revealed, and the birth date stays hidden.",
          card: "fields in the credential",
          shared: "what the verifier sees",
          hidden: "hidden",
          fields: [
            { k: "over 18", v: "18+: yes", show: true },
            { k: "birth date", v: "", show: false },
            { k: "full name", v: "", show: false },
            { k: "document no", v: "", show: false },
          ],
        },
      },
      {
        id: "zk",
        title: "Zero-knowledge proof",
        what: "Proving that something is true without showing the thing itself. For example, that you are over 18 without showing your birth date. Today it can be tried only in the sandbox.",
        d: {
          title: "Zero-knowledge proof",
          desc: "The birth date is the input to the proof, and the only thing that comes out is that the person is over 18. The birth date itself never reaches the verifier.",
          input: "on the phone",
          inputSub: "Birth date",
          proof: "proof",
          output: "Over|18",
          never: "the birth date never reaches the verifier",
        },
      },
      {
        id: "pseudonym",
        title: "A pseudonym per site",
        what: "\"Sign in with Tamga\" gives every site a different identifier for you (a pseudonym). The site recognises you but cannot match you with other sites. Today it can be tried only in the sandbox; it comes to the real network once a real identity path opens.",
        d: {
          title: "A pseudonym per site",
          desc: "The same person appears with three different identifiers on three sites, and the sites cannot link them.",
          person: "You",
          sites: [
            ["ticket site", "k7f2…9a"],
            ["library", "p91a…3c"],
            ["exam portal", "z3c8…e1"],
          ],
          cant: "sites cannot match each other",
        },
      },
      {
        id: "chain",
        title: "Chain of trust",
        what: "That an institution really is that institution is read from a signed national list. The lists in turn are linked to a list of lists.",
        d: {
          title: "Chain of trust",
          desc: "The list of lists signs the national list, the national list signs the institution certificate, and the institution signs the credential.",
          steps: [
            ["List of lists", "LOTL · trust.tamga.network"],
            ["Türkiye list", "signed by the list operator"],
            ["Institution certificate", "X.509 · registered institution"],
            ["Credential", "signed by the institution"],
          ],
          signs: "signs",
        },
      },
    ],
  },
  doors: {
    eyebrow: "Join",
    title: "Three doors into the network.",
    items: [
      { kicker: "Institutions", title: "Issue and verify credentials.", body: "Register, get your key on the list, issue your first credential. Your IT team prepares with the onboarding tool tamga-onboard.", cta: "Join as an institution", href: "/join" },
      { kicker: "Wallet providers", title: "Get your wallet recognised.", body: "The network doesn't pick wallets, it recognises the ones that follow the rules. Every wallet that follows the rules and passes the conformance tests is listed. You can test your wallet in the sandbox first.", cta: "Start conformance tests", href: "/join" },
      { kicker: "States", title: "Publish your own list.", body: "When you publish your own trust list, the network points to it. For wallets, only the address changes.", cta: "Explore the federation", href: "/learn/trust-lists" },
    ],
  },
  gov: {
    roles: {
      title: "Governance roles",
      desc: "The network's rules sit in the middle, and the operator, the registrar and the state lists work by those rules.",
      operator: "Operator",
      registrar: "Registrar",
      states: "State lists",
      network: "Network rules|Tamga ARF",
    },
  },
  dev: {
    eyebrow: "Developers",
    title: "Two packages, five minutes.",
    npmNote: `The packages are published on npm as the ${NPM_VERSION} test release; the stable 1.0.0 comes when everything is ready. In test releases the API may change.`,
    docs: "Go to the docs",
    github: "GitHub",
    copy: "Copy",
    copied: "Copied",
  },
};

const tk: HomeContent = {
  hero: {
    eyebrow: "Açyk ynam tory · Tamga ARF 1.0",
    title: "Türki dünýäsi üçin sanly ynam tory.",
    lead: "Resminamanyň hakykydygyny subut etmek üçin jaňlar, apostil we hepdeler gerek bolmaly däl. Tamga Network guramalaryň berýän sanly resminamalaryny serhet tanaman, birnäçe sekuntda we adamyň şahsy durmuşyny goraýan görnüşde barlamaga mümkinçilik berýän umumy düzgünler we gol çekilen sanawlardyr.",
    primary: "Tora goşul",
    secondary: "Düzgünleri oka",
    listTitle: "Sanawlaryň sanawy · LOTL",
    rows: [
      { code: "TR", name: "Türkiýäniň sanawy", status: "Işleýär · wagtlaýyn operator", live: true },
      { code: "AZ", name: "Azerbaýjanyň sanawy", status: "Orun goýuldy" },
      { code: "KZ", name: "Gazagystanyň sanawy", status: "Orun goýuldy" },
      { code: "KG", name: "Gyrgyzystanyň sanawy", status: "Orun goýuldy" },
      { code: "UZ", name: "Özbegistanyň sanawy", status: "Orun goýuldy" },
      { code: "TM", name: "Türkmenistanyň sanawy", status: "Orun goýuldy" },
      { code: "EU", name: "ÝB sanawlary (federasiýa)", status: "Daşky sanaw hökmünde okalýar" },
    ],
    listNote: "Her döwlet öz sanawyny özi çap edýär. Türkiýäniň sanawyny döwlet ýa-da onuň ygtyýarlandyran guramasy öz üstüne alýança Tamga wagtlaýyn işledýär. Häzirlikçe hiç bir döwlet bilen ylalaşyk ýok. Hakyky torda entek goşulan gurama ýok.",
  },
  partners: {
    eyebrow: "Hyzmatdaşlar",
    title: "Guramalar we edaralar",
    empty: "Ilkinji hyzmatdaşlarymyzy ýakyn wagtda yglan ederis.",
    join: "Tora goşul",
    all: "Hyzmatdaşlar",
  },
  standards: {
    eyebrow: "Açyk standartlar",
    title: "Esaslanýan standartlarymyz",
  },
  why: {
    eyebrow: "Näme üçin Tamga Network?",
    title: "Resminamalar sanly, ynam bolsa entek kagyzda.",
    lead: "Mekdepler, hassahanalar, palatalar we kompaniýalar her gün resminama berýär. Emma resminamanyň hakykydygyny başga ýurtda, hatda başga guramada subut etmek henizem kyn.",
    problems: [
      { title: "Resminamalar serhetde saklanýar", body: "Bakuwda berlen resminamany Almatydaky gurama barlamak islände jaňlar, e-poçta, apostil we hepdeler gerek bolýar." },
      { title: "Galp resminama aňsat", body: "Skanirlenen PDF ýa-da nusga aňsat üýtgedilýär we hakykysyny galpyndan aýyrmak tejribe talap edýär." },
      { title: "Gerekdeninden köp maglumat berilýär", body: "Ýaşyňy subut etmek üçin tutuş şahsyýetnamaňy, okuwy gutarandygyňy subut etmek üçin tutuş baha sanawyňy görkezmeli bolýarsyň." },
    ],
    purposeTitle: "Maksadymyz",
    purpose: ["Türki dünýäsinde bir guramanyň beren resminamasynyň başga ýurtda hem şol bir ynam bilen kabul edilmegini isleýäris.", "Muny hiç bir kompaniýanyň ýa-da hiç bir döwletiň elinde bolmadyk, açyk düzgünler bilen işleýän umumy tor arkaly edýäris."],
  },
  philosophy: {
    title: "Bäş ýörelge.",
    items: [
      "Adam merkezde",
      "Tor hiç kimiň eýeçiligi däl",
      "Sanaw döwletiňki",
      "Şahsy maglumat tora ýazylmaýar",
      "Açyk düzgün, açyk kod",
    ],
  },
  how: {
    eyebrow: "Nähili işleýär",
    title: "Üç tarap, bir ynam sanawy.",
    lead: "Resminamany berýän gurama, ony göterýän adam we ony barlaýan tarap şol bir gol çekilen sanawa seredýär. Şonuň üçin hiç kimiň hiç kime jaň etmegi gerek däl.",
    flow: {
      title: "Tamga Network akymy",
      desc: "Resminama beriji gurama gol çekilen resminamany adamyň gapjygyna berýär. Adam barlaýja diňe soralan meýdanlary görkezýär we üç tarap hem gol çekilen ynam sanawyna seredýär.",
      issuer: "Resminama beriji gurama",
      issuerSub: "uniwersitet · hassahana · palata",
      wallet: "Adamyň gapjygy",
      walletSub: "resminamalar telefonda",
      verifier: "Barlaýjy",
      verifierSub: "iş beriji · saýt · gapy",
      signed: "gol çekilen resminama",
      only: "diňe gerekli zat",
      trust: "Ynam sanawy",
      trustSub: "gol çekilen · hemmelere açyk",
      checks: "her tarap guramanyň hakykydygyny şu ýerden barlaýar",
    },
    legend: { looks: "sanawa seredýär", flows: "resminama akymy" },
    steps: [
      { title: "Gurama gol çekýär", body: "Gurama resminama öz açary bilen gol çekýär we ony adamyň gapjygyna iberýär. Onuň açary ýurt sanawynda hasaba alnandyr." },
      { title: "Adam ony göterýär", body: "Resminama telefonda durýar. Kimdir biri sorasa, adam näme soralýandygyny görýär we diňe tassyklan zadyny görkezýär." },
      { title: "Barlaýjy birnäçe sekuntda ynanýar", body: "Goly we guramanyň sanawdaky ýazgysyny barlaýar. Munuň üçin çeşmä soramagy ýa-da garaşmagy gerek däl." },
    ],
  },
  tech: {
    eyebrow: "Tehnologiýa, ýönekeý dilde",
    title: "Arkasyndaky bäş pikir.",
    lead: "Tamga Network täze bir zat oýlap tapmaýar. Ol Ýewropanyň sanly şahsyýet tertibinde ulanylýan we synagdan geçen usullary türki dünýäsi üçin bir ýere jemleýär.",
    topics: [
      {
        id: "credential",
        title: "Barlanyp bilinýän resminama",
        what: "Guramanyň sanly gol çeken resminamasy (credential). Bir harp üýtgese, gol bozulýar.",
        d: {
          title: "Barlanyp bilinýän resminama",
          desc: "Guramanyň goly we möhüri bilen sanly resminama kartoçkasy.",
          issuer: "NUSGA UNIWERSITETI",
          type: "Gutaryş resminamasy",
          fields: [
            ["ady", "Aýşe Ýylmaz"],
            ["hünär", "Kompýuter in."],
            ["ýyl", "2026"],
          ],
          seal: "guramanyň goly",
          sig: "gol: ES256 · guramanyň sertifikaty",
        },
      },
      {
        id: "disclosure",
        title: "Saýlap paýlaşmak",
        what: "Resminamanyň her meýdany aýratyn gulplanýar (selective disclosure). Adam diňe soralan meýdany açýar, galanlary ýapyk galýar.",
        d: {
          title: "Saýlap paýlaşmak",
          desc: "Resminamanyň her biri öz hash-i bilen saklanýan dört meýdany bar. Diňe 18 ýaşdan uly maglumaty açylýar, doglan senesi gizlin galýar.",
          card: "resminamadaky meýdanlar",
          shared: "barlaýjynyň görýäni",
          hidden: "gizlin",
          fields: [
            { k: "18 ýaşdan uly", v: "18+: hawa", show: true },
            { k: "doglan senesi", v: "", show: false },
            { k: "ady", v: "", show: false },
            { k: "resminama №", v: "", show: false },
          ],
        },
      },
      {
        id: "zk",
        title: "Nol bilimli subutnama",
        what: "Bir zadyň dogrudygyny, şol zadyň özüni görkezmezden subut etmek (zero-knowledge proof). Mysal üçin, doglan seneňi görkezmezden 18 ýaşdan uludygyňy. Häzir diňe sandbox-da synap bolýar.",
        d: {
          title: "Nol bilimli subutnama",
          desc: "Doglan senesi subutnamanyň girişidir we subutnamadan çykýan ýeke-täk maglumat adamyň 18 ýaşdan uludygydyr. Doglan senesiniň özi barlaýja ýetmeýär.",
          input: "telefonda",
          inputSub: "Doglan senesi",
          proof: "subutnama",
          output: "18 ýaşdan|uly",
          never: "doglan senesi barlaýja ýetmeýär",
        },
      },
      {
        id: "pseudonym",
        title: "Her saýt üçin lakam",
        what: "\"Tamga bilen gir\" her saýta seniň üçin başga bir kimlik belgisini berýär (pseudonym). Saýt seni tanaýar, emma beýleki saýtlar bilen gabat getirip bilmeýär. Häzir diňe sandbox-da synap bolýar; hakyky torda hakyky şahsyýet ýoly açylanda geler.",
        d: {
          title: "Her saýt üçin lakam",
          desc: "Şol bir adam üç saýtda üç dürli kimlik bilen görünýär we saýtlar olary biri-birine baglap bilmeýär.",
          person: "Sen",
          sites: [
            ["bilet saýty", "k7f2…9a"],
            ["kitaphana", "p91a…3c"],
            ["synag portaly", "z3c8…e1"],
          ],
          cant: "saýtlar biri-birini gabat getirip bilmeýär",
        },
      },
      {
        id: "chain",
        title: "Ynam zynjyry",
        what: "Guramanyň hakykatdan hem şol guramadygy gol çekilen ýurt sanawyndan okalýar. Sanawlar hem sanawlaryň sanawyna baglanýar.",
        d: {
          title: "Ynam zynjyry",
          desc: "Sanawlaryň sanawy ýurt sanawyna, ýurt sanawy guramanyň sertifikatyna, gurama bolsa resminama gol çekýär.",
          steps: [
            ["Sanawlaryň sanawy", "LOTL · trust.tamga.network"],
            ["Türkiýäniň sanawy", "sanaw operatorynyň goly"],
            ["Guramanyň sertifikaty", "X.509 · hasaba alnan gurama"],
            ["Resminama", "guramanyň goly"],
          ],
          signs: "gol çekýär",
        },
      },
    ],
  },
  doors: {
    eyebrow: "Goşulyş",
    title: "Tora üç gapydan girilýär.",
    items: [
      { kicker: "Guramalar", title: "Resminama beriň we barlaň.", body: "Hasaba duruň, açaryňyzy sanawa goşduryň, ilkinji resminamaňyzy beriň. IT toparyňyz taýýarlygy goşulyş guraly tamga-onboard bilen görýär.", cta: "Gurama hökmünde goşul", href: "/join" },
      { kicker: "Gapjyk üpjün edijiler", title: "Gapjygyňyzy tora tanadyň.", body: "Tor gapjyk saýlamaýar, düzgünlere eýerýän gapjyklary ykrar edýär. Düzgünlere eýerýän we laýyklyk synaglaryndan geçen her gapjyk sanawa girýär. Gapjygyňyzy ilki sandbox-da synap bilersiňiz.", cta: "Laýyklyk synaglaryna başla", href: "/join" },
      { kicker: "Döwletler", title: "Sanawyňyzy özüňiz çap ediň.", body: "Öz ynam sanawyňyzy çap edeniňizde tor şol sanawy görkezýär. Gapjyklar üçin diňe salgy üýtgeýär.", cta: "Federasiýany öwren", href: "/learn/trust-lists" },
    ],
  },
  gov: {
    roles: {
      title: "Dolandyryş rollary",
      desc: "Toruň düzgünleri ortada durýar. Operator, hasaba alyş guramasy we döwlet sanawlary şu düzgünlere görä işleýär.",
      operator: "Operator",
      registrar: "Hasaba alyş guramasy",
      states: "Döwlet sanawlary",
      network: "Toruň düzgünleri|Tamga ARF",
    },
  },
  dev: {
    eyebrow: "Işläp düzüjiler",
    title: "Iki paket, bäş minut.",
    npmNote: `Paketler npm-de ${NPM_VERSION} synag wersiýasy bilen çap edilýär; durnukly 1.0.0 taýýar bolanda geler. Synag wersiýasynda interfeýs üýtgäp biler.`,
    docs: "Resminamalara geç",
    github: "GitHub",
    copy: "Göçür",
    copied: "Göçürildi",
  },
};

const az: HomeContent = {
  hero: {
    eyebrow: "Açıq etibar şəbəkəsi · Tamga ARF 1.0",
    title: "Türk dünyası üçün rəqəmsal etibar şəbəkəsi.",
    lead: "Sənədin həqiqi olduğunu sübut etmək üçün telefon zəngləri, apostil və həftələr tələb olunmamalıdır. Tamga Network qurumların verdiyi rəqəmsal sənədlərin sərhədlərdən asılı olmayaraq, saniyələr ərzində və şəxsin məxfiliyini qorumaqla yoxlanılmasına imkan verən ortaq qaydalar və imzalanmış siyahılar toplusudur.",
    primary: "Şəbəkəyə qoşulun",
    secondary: "Qaydaları oxuyun",
    listTitle: "Siyahılar siyahısı · LOTL",
    rows: [
      { code: "TR", name: "Türkiyə siyahısı", status: "Yayımdadır · müvəqqəti operator", live: true },
      { code: "AZ", name: "Azərbaycan siyahısı", status: "Yer ayrılıb" },
      { code: "KZ", name: "Qazaxıstan siyahısı", status: "Yer ayrılıb" },
      { code: "KG", name: "Qırğızıstan siyahısı", status: "Yer ayrılıb" },
      { code: "UZ", name: "Özbəkistan siyahısı", status: "Yer ayrılıb" },
      { code: "TM", name: "Türkmənistan siyahısı", status: "Yer ayrılıb" },
      { code: "EU", name: "Aİ siyahıları (federasiya)", status: "Xarici siyahı kimi oxunur" },
    ],
    listNote: "Hər dövlət öz siyahısını özü dərc edir. Türkiyə siyahısını dövlət və ya onun səlahiyyət verdiyi qurum öz üzərinə götürənə qədər Tamga müvəqqəti olaraq idarə edir. Hələlik heç bir dövlətlə razılaşma yoxdur. Həqiqi şəbəkəyə hələ qoşulmuş qurum yoxdur.",
  },
  partners: {
    eyebrow: "Tərəfdaşlar",
    title: "Qurumlar və təşkilatlar",
    empty: "İlk tərəfdaşlarımızı tezliklə elan edəcəyik.",
    join: "Şəbəkəyə qoşulun",
    all: "Tərəfdaşlar",
  },
  standards: {
    eyebrow: "Açıq standartlar",
    title: "Əsaslandığımız standartlar",
  },
  why: {
    eyebrow: "Nə üçün Tamga Network?",
    title: "Sənədlər rəqəmsaldır, etibar isə hələ də kağız üzərindədir.",
    lead: "Məktəblər, xəstəxanalar, palatalar və şirkətlər hər gün sənəd verir. Lakin sənədin həqiqi olduğunu başqa ölkədə, hətta başqa qurumda sübut etmək hələ də çətindir.",
    problems: [
      { title: "Sənədlər sərhəddə ilişib qalır", body: "Almatıdakı qurum Bakıda verilmiş sənədi yoxlamaq istədikdə telefon zəngləri, e-poçtlar, apostil və həftələr tələb olunur." },
      { title: "Saxtakarlıq asandır", body: "Skan edilmiş PDF və ya surəti asanlıqla dəyişdirmək olar və həqiqisini saxtasından ayırmaq ekspertiza tələb edir." },
      { title: "İnsanlar həddindən artıq məlumat paylaşır", body: "Yaşınızı sübut etmək üçün bütün şəxsiyyət vəsiqənizi, məzun olduğunuzu sübut etmək üçün isə bütün qiymət cədvəlinizi göstərməli olursunuz." },
    ],
    purposeTitle: "Məqsədimiz",
    purpose: ["Türk dünyasında bir qurumun verdiyi rəqəmsal sənədin başqa ölkədə də eyni etimadla qəbul edilməsini istəyirik.", "Bunu heç bir şirkətin və ya dövlətin tək başına sahib olmadığı, açıq qaydalarla işləyən ortaq şəbəkə vasitəsilə edirik."],
  },
  philosophy: {
    title: "Beş prinsip.",
    items: [
      "Şəxs mərkəzdədir",
      "Şəbəkə heç kimin mülkiyyəti deyil",
      "Siyahı dövlətə məxsusdur",
      "Şəbəkədə fərdi məlumat yoxdur",
      "Açıq qaydalar, açıq kod",
    ],
  },
  how: {
    eyebrow: "Necə işləyir",
    title: "Üç tərəf, bir etibar siyahısı.",
    lead: "Sənədi verən qurum, onu daşıyan şəxs və onu yoxlayan tərəf eyni imzalanmış siyahıya baxır. Ona görə heç kimin heç kimə zəng etməsinə ehtiyac qalmır.",
    flow: {
      title: "Tamga Network axını",
      desc: "Sənədi verən qurum imzalanmış rəqəmsal sənədi şəxsin rəqəmsal cüzdanına verir. Şəxs yoxlayan tərəfə yalnız tələb olunan sahələri göstərir və üç tərəfin hamısı imzalanmış etibar siyahısına müraciət edir.",
      issuer: "Sənədi verən qurum",
      issuerSub: "universitet · xəstəxana · palata",
      wallet: "Şəxsin rəqəmsal cüzdanı",
      walletSub: "rəqəmsal sənədlər telefonda",
      verifier: "Yoxlayan tərəf",
      verifierSub: "işəgötürən · sayt · giriş qapısı",
      signed: "imzalanmış rəqəmsal sənəd",
      only: "yalnız lazım olanlar",
      trust: "Etibar siyahısı",
      trustSub: "imzalı · hamıya açıq",
      checks: "hər tərəf qurumun həqiqi olduğunu burada yoxlayır",
    },
    legend: { looks: "siyahıya baxır", flows: "rəqəmsal sənəd axını" },
    steps: [
      { title: "Qurum imzalayır", body: "Qurum rəqəmsal sənədi öz açarı ilə imzalayır və şəxsin rəqəmsal cüzdanına göndərir. Qurumun açarı ölkə siyahısında qeydiyyatdadır." },
      { title: "Şəxs onu daşıyır", body: "Rəqəmsal sənəd telefonda saxlanılır. Kimsə tələb etdikdə şəxs nəyin istənildiyini görür və yalnız təsdiqlədiyi məlumatları göstərir." },
      { title: "Yoxlayan tərəf saniyələr ərzində əmin olur", body: "İmzanı və qurumun siyahıdakı qeydini yoxlayır. Bunun üçün mənbəyə müraciət etməyə və ya gözləməyə ehtiyac yoxdur." },
    ],
  },
  tech: {
    eyebrow: "Texnologiya, sadə dillə",
    title: "Arxasında duran beş ideya.",
    lead: "Tamga Network yeni bir şey icad etmir. Avropanın rəqəmsal şəxsiyyət çərçivəsində istifadə olunan və sınaqdan keçmiş üsulları Türk dünyası üçün bir araya gətirir.",
    topics: [
      {
        id: "credential",
        title: "Yoxlanıla bilən rəqəmsal sənəd",
        what: "Qurumun rəqəmsal imza ilə imzaladığı sənəd (credential). Tək bir hərfi dəyişsəniz, imza pozulur.",
        d: {
          title: "Yoxlanıla bilən rəqəmsal sənəd",
          desc: "Qurumun imzası və möhürü olan rəqəmsal sənəd kartı.",
          issuer: "NÜMUNƏ UNİVERSİTETİ",
          type: "Məzun olma sənədi",
          fields: [
            ["ad soyad", "Ayşe Yılmaz"],
            ["ixtisas", "Kompüter müh."],
            ["il", "2026"],
          ],
          seal: "qurumun imzası",
          sig: "imza: ES256 · qurumun sertifikatı",
        },
      },
      {
        id: "disclosure",
        title: "Seçici paylaşım",
        what: "Rəqəmsal sənədin hər sahəsi ayrıca kilidlənir (selective disclosure). Şəxs yalnız tələb olunan sahəni açır, qalanları qapalı qalır.",
        d: {
          title: "Seçici paylaşım",
          desc: "Rəqəmsal sənədin hər biri öz xülasəsi (digest) ilə saxlanılan dörd sahəsi var. Yalnız 18 yaşdan yuxarı olma faktı açılır, doğum tarixi gizli qalır.",
          card: "rəqəmsal sənəddəki sahələr",
          shared: "yoxlayan tərəfin gördüyü",
          hidden: "gizli",
          fields: [
            { k: "18 yaşdan yuxarı", v: "18+: bəli", show: true },
            { k: "doğum tarixi", v: "", show: false },
            { k: "ad soyad", v: "", show: false },
            { k: "sənəd nömrəsi", v: "", show: false },
          ],
        },
      },
      {
        id: "zk",
        title: "Sıfır bilik sübutu",
        what: "Bir şeyin doğru olduğunu həmin şeyin özünü göstərmədən sübut etmək. Məsələn, doğum tarixinizi göstərmədən 18 yaşdan yuxarı olduğunuzu. Bu gün yalnız sandbox-da sınaqdan keçirilə bilər.",
        d: {
          title: "Sıfır bilik sübutu",
          desc: "Doğum tarixi sübutun girişidir və sübutdan çıxan yeganə məlumat şəxsin 18 yaşdan yuxarı olmasıdır. Doğum tarixinin özü heç vaxt yoxlayan tərəfə çatmır.",
          input: "telefonda",
          inputSub: "Doğum tarixi",
          proof: "sübut",
          output: "18 yaşdan|yuxarı",
          never: "doğum tarixi heç vaxt yoxlayan tərəfə çatmır",
        },
      },
      {
        id: "pseudonym",
        title: "Hər sayt üçün psevdonim",
        what: "\"Tamga ilə daxil olun\" hər sayta Sizin üçün fərqli identifikator verir (pseudonym). Sayt Sizi tanıyır, lakin Sizi digər saytlarla uyğunlaşdıra bilmir. Bu gün yalnız sandbox-da sınaqdan keçirilə bilər; real şəbəkədə real şəxsiyyət yolu açıldıqda gələcək.",
        d: {
          title: "Hər sayt üçün psevdonim",
          desc: "Eyni şəxs üç saytda üç fərqli identifikatorla görünür və saytlar onları bir-biri ilə əlaqələndirə bilmir.",
          person: "Siz",
          sites: [
            ["bilet saytı", "k7f2…9a"],
            ["kitabxana", "p91a…3c"],
            ["imtahan portalı", "z3c8…e1"],
          ],
          cant: "saytlar bir-birini uyğunlaşdıra bilmir",
        },
      },
      {
        id: "chain",
        title: "Etibar zənciri",
        what: "Qurumun həqiqətən həmin qurum olduğu imzalanmış ölkə siyahısından oxunur. Siyahılar da öz növbəsində siyahılar siyahısına bağlıdır.",
        d: {
          title: "Etibar zənciri",
          desc: "Siyahılar siyahısı ölkə siyahısını, ölkə siyahısı qurumun sertifikatını, qurum isə rəqəmsal sənədi imzalayır.",
          steps: [
            ["Siyahılar siyahısı", "LOTL · trust.tamga.network"],
            ["Türkiyə siyahısı", "siyahı operatoru tərəfindən imzalanıb"],
            ["Qurumun sertifikatı", "X.509 · qeydiyyatlı qurum"],
            ["Rəqəmsal sənəd", "qurum tərəfindən imzalanıb"],
          ],
          signs: "imzalayır",
        },
      },
    ],
  },
  doors: {
    eyebrow: "Qoşulma",
    title: "Şəbəkəyə üç qapıdan daxil olunur.",
    items: [
      { kicker: "Qurumlar", title: "Rəqəmsal sənəd verin və yoxlayın.", body: "Qeydiyyatdan keçin, açarınızı siyahıya əlavə etdirin, ilk rəqəmsal sənədinizi verin. İT komandanız hazırlığı qoşulma aləti tamga-onboard ilə görür.", cta: "Qurum kimi qoşulun", href: "/join" },
      { kicker: "Cüzdan provayderləri", title: "Rəqəmsal cüzdanınızı tanıdın.", body: "Şəbəkə rəqəmsal cüzdan seçmir, qaydalara əməl edən cüzdanları tanıyır. Qaydalara əməl edən və uyğunluq testlərindən keçən hər rəqəmsal cüzdan siyahıya daxil edilir. Rəqəmsal cüzdanınızı əvvəlcə sandbox-da sınaya bilərsiniz.", cta: "Uyğunluq testlərinə başlayın", href: "/join" },
      { kicker: "Dövlətlər", title: "Öz siyahınızı dərc edin.", body: "Öz etibar siyahınızı dərc edəndə şəbəkə həmin siyahını göstərir. Rəqəmsal cüzdanlar üçün yalnız ünvan dəyişir.", cta: "Federasiya ilə tanış olun", href: "/learn/trust-lists" },
    ],
  },
  gov: {
    roles: {
      title: "İdarəetmə rolları",
      desc: "Şəbəkənin qaydaları mərkəzdə durur. Operator, qeydiyyat orqanı və dövlət siyahıları bu qaydalara əsasən işləyir.",
      operator: "Operator",
      registrar: "Qeydiyyat orqanı",
      states: "Dövlət siyahıları",
      network: "Şəbəkənin qaydaları|Tamga ARF",
    },
  },
  dev: {
    eyebrow: "Tərtibatçılar",
    title: "İki paket, beş dəqiqə.",
    npmNote: `Paketlər npm-də ${NPM_VERSION} test buraxılışı kimi dərc olunur; sabit 1.0.0 versiyası hər şey hazır olduqda çıxacaq. Test buraxılışlarında API dəyişə bilər.`,
    docs: "Dokumentasiyaya keçin",
    github: "GitHub",
    copy: "Kopyalayın",
    copied: "Kopyalandı",
  },
};

const ALL: Record<Locale, HomeContent> = { en, tr, tk, az };

export function getHomeContent(locale: string): HomeContent {
  return ALL[(["en", "tr", "tk", "az"].includes(locale) ? locale : "en") as Locale];
}

export const INSTALL_CMD = "npm install @tamga-network/verifier @tamga-network/trust";
