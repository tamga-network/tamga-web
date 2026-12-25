import type { Locale } from "@/i18n/routing";

/*
 * Eğitim sektörünün ayrıntı sayfası (/sectors/education): ağın bir üniversiteye, öğrenciye ve doğrulayana ne sağladığı, tek sayfada. Ürün sayfası değildir: ağ hizmet
 * satmaz, cüzdan işletmez (ADR-0037, ADR-0042). Kaynak: tamga-network ADR-0012 (yakın alanda QR geçiş), ADR-0016 (barındırılan
 * belge verme), ADR-0020 (yetkili kaynak kurumda), ADR-0026 (kayıt sertifikaları), ADR-0041 (sandbox'ta test kurumu), ADR-0065
 * (kapı terminali anahtarı), ADR-0088 (askıdaki kurumun belgeleri); belge türleri şema kataloğundan (bugün öğrenci belgesi ve
 * diploma). Adımların durumu /scenarios ile aynı ölçüyle yazılır: sandbox'ta çalışan ile sonraki ayrıdır.
 * Ücret, takvim, kurum adı ve iş bilgisi yazılmaz (kamuya açık depo); örnek kurum yalnız sandbox'taki kurgusal üniversitedir.
 */

/** "design": kural kitabında tanımlı ama sandbox'ta uçtan uca sahneyle kanıtlanmamış adım (etiketi isteğe bağlı `statusLabels.design`). */
export type EduStatus = "today" | "later" | "design";
type KV = { k: string; v: string };

export type EducationContent = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lead: string;
  cta: { try: string; join: string };
  viewsTitle: string;
  views: { who: string; title: string; items: string[] }[];
  journeyTitle: string;
  journeyLead: string;
  statusLabels: { today: string; later: string; design?: string };
  journey: { stage: string; title: string; body: string; status: EduStatus }[];
  networkTitle: string;
  networkLead: string;
  network: KV[];
  connectTitle: string;
  connectLead: string;
  connectHead: { yours: string; how: string };
  connect: KV[];
  startTitle: string;
  startLead: string;
  start: KV[];
  shopLabel: string;
  statusTitle: string;
  readyLabel: string;
  ready: string[];
  notYetLabel: string;
  notYet: string[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  closing: { title: string; body: string; button: string; mail: string; subject: string };
};

const en: EducationContent = {
  meta: {
    title: "Education: from the first student credential to the diploma",
    description:
      "What Tamga Network gives a university, a student and an employer: credentials the university signs, the student carries and anyone can verify, with shared trust lists behind them.",
  },
  eyebrow: "Education",
  title: "A credential your university issues, trusted everywhere",
  lead: "The university issues, the student carries it in their own wallet, an employer or a library verifies it in seconds. Tamga Network is the trust layer that introduces the three to each other. It sells no wallet and stores no personal data.",
  cta: { try: "Try it in the sandbox", join: "Join as an institution" },
  viewsTitle: "One system, three points of view",
  views: [
    {
      who: "University",
      title: "You issue, you stay in control",
      items: [
        "student credentials and diplomas signed with your own key",
        "revoke or suspend a diploma; a student credential simply expires (90 days at most)",
        "no more confirmation letters and phone calls",
        "your records stay in your systems",
      ],
    },
    {
      who: "Student and graduate",
      title: "Your credentials travel with you",
      items: [
        "they live on your phone, in the wallet you choose",
        "you share only the field that is asked for",
        "you see who asked for what before you approve",
        "the university does not learn where you showed them",
      ],
    },
    {
      who: "Employer, library, gate",
      title: "You verify it yourself",
      items: [
        "a result in seconds, without contacting the university",
        "the signed trust list tells you whether the issuer is real",
        "a revoked or suspended credential is rejected",
        "what you ask for is registered; if you ask for more, the person is warned",
      ],
    },
  ],
  journeyTitle: "From the first day to the first job",
  journeyLead:
    "A credential is useful long before graduation. Each step below is labelled: what runs end to end in the sandbox today, and what comes later.",
  statusLabels: { today: "Works in the sandbox", later: "Later" },
  journey: [
    {
      stage: "Enrolment",
      title: "A student credential in the wallet",
      body: "After enrolment the university issues a student credential to the student's wallet. It is short-lived (at most 90 days) and is renewed while the person remains a student.",
      status: "today",
    },
    {
      stage: "Campus",
      title: "Through the turnstile with a QR pass",
      body: "At the gate the wallet shows a signed pass that lives for 60 seconds. The pass carries no personal data; an expired code, or one shown again at the same gate, is rejected.",
      status: "today",
    },
    {
      stage: "Daily life",
      title: "Discounts and the library: only “I am a student here”",
      body: "A museum, a transport operator or a library asks one thing: is this person a student here? The wallet answers only that. Name, programme and birth date stay hidden.",
      status: "today",
    },
    {
      stage: "Graduation",
      title: "A diploma that cannot be forged",
      body: "At graduation the university issues the diploma as a signed credential. Change one letter and the signature breaks; a diploma from an institution that is not on the trust list does not verify.",
      status: "today",
    },
    {
      stage: "Career",
      title: "Show the degree, keep the grades",
      body: "The graduate shows the degree and the institution; the grade stays hidden. The employer verifies in seconds, on its own server or with Tamga Verify, and never contacts the university.",
      status: "today",
    },
    {
      stage: "Next",
      title: "Transcripts, course and club credentials, study abroad",
      body: "The public catalogue has the student credential and the diploma today. Transcripts and smaller achievements are new credential types designed together with the institution. Recognition by other states' own lists depends on those states joining.",
      status: "later",
    },
  ],
  networkTitle: "What the network adds",
  networkLead:
    "Any institution can install issuing software. The harder question is why an employer in another city, or an institution in another country, should trust the result. That is the network's job.",
  network: [
    {
      k: "One shared trust list",
      v: "The university's registration and certificate sit on a signed list anyone can read. A verifier does not need to know the university in advance.",
    },
    {
      k: "Verifiers are registered too",
      v: "Each verifier registers which credential and which fields it asks for, and why. If it asks for more, the wallet warns the person.",
    },
    {
      k: "Revocation and suspension",
      v: "A revoked diploma is rejected within minutes through the published status list; the university never learns who checked. While an institution is suspended, none of its credentials are accepted.",
    },
    {
      k: "Data stays with the institution",
      v: "The network does not access the university's database and does not store people's data. Details are read through an endpoint the university controls and signed with its own key.",
    },
    {
      k: "Any conforming wallet",
      v: "The network runs no wallet; it lists wallet providers that follow its rules. Tamga Wallet is the first one and is not in the app stores yet.",
    },
    {
      k: "Open standards, open source",
      v: "SD-JWT VC, OpenID4VCI and OpenID4VP, X.509 and signed trust lists: the building blocks of the EU wallet. The packages are Apache-2.0.",
    },
  ],
  connectTitle: "How it connects to what you already have",
  connectLead: "Nothing is replaced. The university keeps its systems and adds one narrow connection.",
  connectHead: { yours: "On your side", how: "How it connects" },
  connect: [
    {
      k: "Student information system",
      v: "A query endpoint in front of your records, following a published OpenAPI contract. Details are read from it at the moment of issuance.",
    },
    {
      k: "No integration yet",
      v: "Try it first with made-up records in a sandbox test institution. On the real network, details are read from your query endpoint.",
    },
    {
      k: "Signing key",
      v: "Generated in your own key vault (KMS or HSM). Only a certificate request leaves it.",
    },
    {
      k: "Turnstiles and gates",
      v: "A gate sends the 60-second pass to the verification service and identifies itself with a terminal key the institution creates in the Console.",
    },
    {
      k: "Where it runs",
      v: "Hosted issuance, or the open-source packages on your own server.",
    },
  ],
  startTitle: "Start small",
  startLead: "No contract is needed to see it work.",
  start: [
    {
      k: "1 · Try it",
      v: "The sandbox has a fictional university and made-up people. Issue, verify, revoke end to end; the demo shop shows what a verifier actually receives. You need a wallet connected to the sandbox.",
    },
    {
      k: "2 · Open a test institution",
      v: "Open your own test institution in the sandbox under a made-up name and issue with made-up data; everything is deleted every night.",
    },
    {
      k: "3 · Scope and paperwork",
      v: "Which credentials, which group, who is responsible. Participation agreement, a data processing agreement if you use hosted issuance, and an updated privacy notice.",
    },
    { k: "4 · Pilot, then everyone", v: "A small group first, on the real network; then the rest." },
  ],
  shopLabel: "Open the demo shop",
  statusTitle: "What is ready, what is not",
  readyLabel: "Ready today",
  ready: [
    "every “works in the sandbox” step above, end to end, with a fictional university",
    "signed trust lists, published and readable by anyone",
    "two education credential types in the public catalogue: student credential and diploma",
    "open-source packages for issuing and verifying",
  ],
  notYetLabel: "Not yet",
  notYet: [
    "no university has joined the real network",
    "Tamga Wallet is not in the app stores",
    "transcripts and course or club credentials are not in the catalogue",
    "the campus pass works in the sandbox only; on the real network the gate policy is not defined yet",
    "Tamga credentials are not officially recognised in the EU",
  ],
  faqTitle: "Common questions",
  faq: [
    {
      q: "Is this a wallet product?",
      a: "No. Tamga Network is a trust network: rules, signed trust lists and open-source software. It sells no service and runs no wallet. Students use a wallet from a listed wallet provider.",
    },
    {
      q: "Where does the student's data live?",
      a: "The credential lives on the student's phone; the records stay at the university. The network stores no personal data, and the university does not learn where a credential was shown.",
    },
    {
      q: "How does an employer verify a diploma?",
      a: "The graduate shares it from the wallet. The employer checks the signature, the trust list and the status list on its own server or with Tamga Verify. Nobody calls the university.",
    },
    {
      q: "What if a diploma is withdrawn?",
      a: "The university revokes it from the API or the Institution Console. Verifiers learn it from the published status list within minutes.",
    },
    {
      q: "Do we have to change our student system?",
      a: "No. You add a query endpoint in front of it; before integrating you can try the flow in the sandbox.",
    },
  ],
  closing: {
    title: "Planning something for your university?",
    body: "Tell us the name of your institution and what you would like to issue or verify. We reply with the full requirements guide.",
    button: "Write to us",
    mail: "partners@tamga.network",
    subject: "Tamga Network for education",
  },
};

const tr: EducationContent = {
  meta: {
    title: "Eğitim: ilk öğrenci belgesinden diplomaya",
    description:
      "Tamga Network bir üniversiteye, öğrenciye ve işverene ne sağlar: üniversitenin imzaladığı, öğrencinin taşıdığı, herkesin doğrulayabildiği belgeler ve arkalarındaki ortak güven listeleri.",
  },
  eyebrow: "Eğitim",
  title: "Üniversitenizin verdiği belgeye her yerde güvenilsin",
  lead: "Üniversite verir, öğrenci kendi cüzdanında taşır, işveren ya da kütüphane saniyeler içinde doğrular. Tamga Network bu üçünü birbirine tanıtan güven katmanıdır. Cüzdan satmaz, kişisel veri saklamaz.",
  cta: { try: "Sandbox'ta deneyin", join: "Kurum olarak katılın" },
  viewsTitle: "Tek düzen, üç bakış",
  views: [
    {
      who: "Üniversite",
      title: "Siz verirsiniz, kontrol sizde kalır",
      items: [
        "kendi anahtarınızla imzalanan öğrenci belgesi ve diploma",
        "diplomayı iptal edebilir ya da askıya alabilirsiniz; öğrenci belgesi en çok 90 günde kendiliğinden biter",
        "teyit yazıları ve telefonlar biter",
        "kayıtlarınız kendi sisteminizde kalır",
      ],
    },
    {
      who: "Öğrenci ve mezun",
      title: "Belgeleriniz sizinle gelir",
      items: [
        "telefonunuzda, seçtiğiniz cüzdanda durur",
        "yalnız istenen alanı paylaşırsınız",
        "onaylamadan önce kimin ne istediğini görürsünüz",
        "üniversite belgeyi nerede gösterdiğinizi öğrenmez",
      ],
    },
    {
      who: "İşveren, kütüphane, kapı",
      title: "Kendiniz doğrularsınız",
      items: [
        "üniversiteye ulaşmadan, saniyeler içinde sonuç",
        "belgeyi verenin gerçek olduğunu imzalı güven listesi söyler",
        "iptal edilmiş ya da askıdaki belge reddedilir",
        "ne istediğiniz kayıtlıdır; fazlasını isterseniz kişi uyarılır",
      ],
    },
  ],
  journeyTitle: "İlk günden ilk işe",
  journeyLead:
    "Bir belge mezuniyetten çok önce işe yarar. Aşağıdaki her adımın durumu yazılıdır: bugün sandbox'ta uçtan uca çalışan ile sonraya kalan.",
  statusLabels: { today: "Sandbox'ta çalışıyor", later: "Sonra" },
  journey: [
    {
      stage: "Kayıt",
      title: "Cüzdanda öğrenci belgesi",
      body: "Kayıttan sonra üniversite öğrencinin cüzdanına bir öğrenci belgesi verir. Belge kısa ömürlüdür (en çok 90 gün) ve öğrencilik sürdükçe yenilenir.",
      status: "today",
    },
    {
      stage: "Kampüs",
      title: "Turnikeden QR geçişle",
      body: "Kapıda cüzdan 60 saniye yaşayan imzalı bir geçiş gösterir. Geçişte kişisel veri yoktur; süresi dolmuş ya da aynı kapıda yeniden gösterilen kod reddedilir.",
      status: "today",
    },
    {
      stage: "Günlük hayat",
      title: "İndirim ve kütüphane: yalnız “burada öğrenciyim”",
      body: "Müze, ulaşım işletmesi ya da kütüphane tek bir şey sorar: bu kişi burada öğrenci mi? Cüzdan yalnız bunu cevaplar. Ad, program ve doğum tarihi gizli kalır.",
      status: "today",
    },
    {
      stage: "Mezuniyet",
      title: "Sahtesi yapılamayan diploma",
      body: "Mezuniyette üniversite diplomayı imzalı bir belge olarak verir. Tek harf değişirse imza bozulur; güven listesinde olmayan bir kurumun diploması doğrulanmaz.",
      status: "today",
    },
    {
      stage: "Kariyer",
      title: "Dereceyi göster, notları gizle",
      body: "Mezun derecesini ve kurumunu gösterir; not ortalaması gizli kalır. İşveren saniyeler içinde, kendi sunucusunda ya da Tamga Verify ile doğrular; üniversiteye ulaşmaz.",
      status: "today",
    },
    {
      stage: "Sırada",
      title: "Transkript, ders ve kulüp belgeleri, yurt dışı",
      body: "Herkese açık katalogda bugün öğrenci belgesi ve diploma var. Transkript ve küçük kazanımlar, kurumla birlikte tasarlanan yeni belge türleridir. Diğer devletlerin kendi listeleriyle tanınma, o devletlerin katılımına bağlıdır.",
      status: "later",
    },
  ],
  networkTitle: "Ağ buna ne katar",
  networkLead:
    "Belge verme yazılımını her kurum kurabilir. Zor soru şudur: başka şehirdeki bir işveren ya da başka ülkedeki bir kurum bu belgeye neye dayanarak güvenecek? Ağın işi budur.",
  network: [
    {
      k: "Ortak bir güven listesi",
      v: "Üniversitenin kaydı ve sertifikası, herkesin okuyabildiği imzalı bir listede durur. Doğrulayanın üniversiteyi önceden tanıması gerekmez.",
    },
    {
      k: "Doğrulayanlar da kayıtlı",
      v: "Her doğrulayıcı hangi belgeyi, hangi alanları ve ne amaçla istediğini kaydeder. Fazlasını isterse cüzdan kişiyi uyarır.",
    },
    {
      k: "İptal ve askı",
      v: "İptal edilen diploma, yayımlanan durum listesi sayesinde birkaç dakika içinde reddedilir; üniversite kimin kontrol ettiğini öğrenmez. Bir kurum askıdayken hiçbir belgesi kabul edilmez.",
    },
    {
      k: "Veri kurumda kalır",
      v: "Ağ üniversitenin veritabanına erişmez, kişilerin bilgilerini saklamaz. Bilgiler üniversitenin kontrol ettiği bir uçtan okunur ve kendi anahtarıyla imzalanır.",
    },
    {
      k: "Kurallara uyan her cüzdan",
      v: "Ağ cüzdan işletmez; kurallarına uyan cüzdan sağlayıcılarını listeler. Tamga Wallet ilk cüzdandır ve henüz uygulama mağazalarında değildir.",
    },
    {
      k: "Açık standart, açık kaynak",
      v: "SD-JWT VC, OpenID4VCI ve OpenID4VP, X.509 ve imzalı güven listeleri: AB cüzdanının yapı taşları. Paketler Apache-2.0 lisanslıdır.",
    },
  ],
  connectTitle: "Sizdeki sistemlere nasıl bağlanır",
  connectLead: "Hiçbir şey değiştirilmez. Üniversite kendi sistemlerini korur, yalnız dar bir bağlantı ekler.",
  connectHead: { yours: "Sizde olan", how: "Nasıl bağlanır" },
  connect: [
    {
      k: "Öğrenci bilgi sistemi",
      v: "Kayıtlarınızın önüne, yayımlanmış OpenAPI sözleşmesine uyan bir sorgu ucu konur. Bilgiler belge verilirken buradan okunur.",
    },
    {
      k: "Henüz entegrasyon yoksa",
      v: "Önce sandbox'ta bir test kurumu açıp Kurum Konsolu'nda uydurma kayıtlarla deneyin. Gerçek ağda bilgiler kurumun sorgu ucundan okunur.",
    },
    {
      k: "İmza anahtarı",
      v: "Kendi anahtar kasanızda (KMS ya da HSM) üretilir. Dışarı yalnız sertifika isteği çıkar.",
    },
    {
      k: "Turnikeler ve kapılar",
      v: "Kapı, 60 saniyelik geçişi doğrulama servisine gönderir ve kendini kurumun Konsol'dan oluşturduğu terminal anahtarıyla tanıtır.",
    },
    {
      k: "Nerede çalışır",
      v: "Barındırılan belge verme ya da açık kaynak paketlerle kendi sunucunuz.",
    },
  ],
  startTitle: "Küçük başlayın",
  startLead: "Çalıştığını görmek için sözleşme gerekmez.",
  start: [
    {
      k: "1 · Deneyin",
      v: "Sandbox'ta kurgusal bir üniversite ve uydurma kişiler var. Belge verme, doğrulama ve iptali uçtan uca deneyin; demo dükkân doğrulayanın eline tam olarak neyin geçtiğini gösterir. Denemek için sandbox'a bağlı bir cüzdan gerekir.",
    },
    {
      k: "2 · Test kurumunuzu açın",
      v: "Sandbox'ta uydurma bir adla kendi test kurumunuzu açın ve deneme verisiyle belge verin; her şey her gece silinir.",
    },
    {
      k: "3 · Kapsam ve evrak",
      v: "Hangi belgeler, hangi grup, kim sorumlu. Katılım sözleşmesi, barındırılan hizmette veri işleme sözleşmesi ve güncellenmiş aydınlatma metni.",
    },
    { k: "4 · Pilot, sonra herkes", v: "Önce gerçek ağda küçük bir grup; sonra geri kalanı." },
  ],
  shopLabel: "Demo dükkânı açın",
  statusTitle: "Ne hazır, ne değil",
  readyLabel: "Bugün hazır",
  ready: [
    "yukarıda “sandbox'ta çalışıyor” yazan her adım, kurgusal bir üniversiteyle uçtan uca",
    "yayımlanan ve herkesin okuyabildiği imzalı güven listeleri",
    "herkese açık katalogda iki eğitim belgesi türü: öğrenci belgesi ve diploma",
    "belge verme ve doğrulama için açık kaynak paketler",
  ],
  notYetLabel: "Henüz değil",
  notYet: [
    "gerçek ağa katılmış bir üniversite yok",
    "Tamga Wallet uygulama mağazalarında değil",
    "transkript ile ders ve kulüp belgeleri katalogda yok",
    "kampüs geçişi bugün yalnız sandbox'ta; gerçek ağda kapı politikası henüz tanımlı değil",
    "Tamga belgeleri AB'de resmî olarak tanınmıyor",
  ],
  faqTitle: "Sık sorulanlar",
  faq: [
    {
      q: "Bu bir cüzdan ürünü mü?",
      a: "Hayır. Tamga Network bir güven ağıdır: kurallar, imzalı güven listeleri ve açık kaynak yazılım. Hizmet satmaz, cüzdan işletmez. Öğrenciler listedeki bir cüzdan sağlayıcının cüzdanını kullanır.",
    },
    {
      q: "Öğrencinin verisi nerede durur?",
      a: "Belge öğrencinin telefonunda, kayıtlar üniversitede durur. Ağ kişisel veri saklamaz; üniversite de belgenin nerede gösterildiğini öğrenmez.",
    },
    {
      q: "İşveren diplomayı nasıl doğrular?",
      a: "Mezun diplomayı cüzdanından paylaşır. İşveren imzayı, güven listesini ve durum listesini kendi sunucusunda ya da Tamga Verify ile denetler. Kimse üniversiteyi aramaz.",
    },
    {
      q: "Diploma geri alınırsa ne olur?",
      a: "Üniversite diplomayı API'den ya da Kurum Konsolu'ndan iptal eder. Doğrulayanlar bunu yayımlanan durum listesinden birkaç dakika içinde öğrenir.",
    },
    {
      q: "Öğrenci sistemimizi değiştirmemiz gerekir mi?",
      a: "Hayır. Sisteminizin önüne bir sorgu ucu eklersiniz; entegrasyondan önce akışı sandbox'ta deneyebilirsiniz.",
    },
  ],
  closing: {
    title: "Üniversiteniz için bir şey mi planlıyorsunuz?",
    body: "Kurumunuzun adını ve neyi vermek ya da doğrulamak istediğinizi yazın. Eksiksiz gereksinim rehberiyle dönüyoruz.",
    button: "Bize yazın",
    mail: "partners@tamga.network",
    subject: "Eğitim için Tamga Network",
  },
};

const tk: EducationContent = {
  meta: {
    title: "Bilim: ilkinji talyp resminamasyndan diploma çenli",
    description:
      "Tamga Network uniwersitete, talyba we iş berijä näme berýär: uniwersitetiň gol çeken, talybyň göterýän, her kimiň barlap bilýän resminamalary we olaryň arkasyndaky umumy ynam sanawlary.",
  },
  eyebrow: "Bilim",
  title: "Uniwersitetiňiziň beren resminamasyna hemme ýerde ynanylsyn",
  lead: "Uniwersitet berýär, talyp öz gapjygynda göterýär, iş beriji ýa-da kitaphana sekuntlaryň içinde barlaýar. Tamga Network bu üçüsini biri-biri bilen tanyşdyrýan ynam gatlagydyr. Gapjyk satmaýar, şahsy maglumat saklamaýar.",
  cta: { try: "Sandbox-da synap görüň", join: "Gurama hökmünde goşulyň" },
  viewsTitle: "Bir düzgün, üç garaýyş",
  views: [
    {
      who: "Uniwersitet",
      title: "Siz berýärsiňiz, gözegçilik sizde galýar",
      items: [
        "öz açaryňyz bilen gol çekilen talyp resminamasy we diplom",
        "diplomy ýatyryp ýa-da togtadyp bilersiňiz; talyp resminamasy iň köp 90 günde öz-özünden gutarýar",
        "tassyklaýyş hatlary we jaňlar gutarýar",
        "ýazgylaryňyz öz ulgamyňyzda galýar",
      ],
    },
    {
      who: "Talyp we uçurym",
      title: "Resminamalaryňyz siziň bilen gidýär",
      items: [
        "telefonyňyzda, saýlan gapjygyňyzda durýar",
        "diňe soralan meýdany paýlaşýarsyňyz",
        "tassyklamazdan öň kimiň näme soraýandygyny görýärsiňiz",
        "uniwersitet resminamany nirede görkezendigiňizi bilmeýär",
      ],
    },
    {
      who: "Iş beriji, kitaphana, gapy",
      title: "Özüňiz barlaýarsyňyz",
      items: [
        "uniwersitete ýüz tutman, sekuntlaryň içinde netije",
        "resminamany bereniň hakykydygyny gol çekilen ynam sanawy aýdýar",
        "ýatyrylan ýa-da togtadylan resminama ret edilýär",
        "näme soraýandygyňyz hasaba alnan; artykmaç sorasaňyz adam duýdurylýar",
      ],
    },
  ],
  journeyTitle: "Ilkinji günden ilkinji işe çenli",
  journeyLead:
    "Resminama uçurym bolmazdan has öň peýdaly bolýar. Aşakdaky her ädimiň ýagdaýy ýazylan: şu gün sandbox-da başdan-aýak işleýän we soňa galan.",
  statusLabels: { today: "Sandbox-da işleýär", later: "Soňra" },
  journey: [
    {
      stage: "Hasaba alyş",
      title: "Gapjykda talyp resminamasy",
      body: "Hasaba alnandan soň uniwersitet talybyň gapjygyna talyp resminamasyny berýär. Ol gysga möhletlidir (iň köp 90 gün) we talyplyk dowam edýänçä täzelenýär.",
      status: "today",
    },
    {
      stage: "Kampus",
      title: "Turniketden QR geçiş bilen",
      body: "Gapyda gapjyk 60 sekunt ýaşaýan gol çekilen geçişi görkezýär. Geçişde şahsy maglumat ýok; möhleti geçen ýa-da şol bir gapyda gaýtadan görkezilen kod ret edilýär.",
      status: "today",
    },
    {
      stage: "Gündelik durmuş",
      title: "Arzanladyş we kitaphana: diňe “şu ýerde talyp”",
      body: "Muzeý, ulag kärhanasy ýa-da kitaphana bir zady soraýar: bu adam şu ýerde talypmy? Gapjyk diňe şoňa jogap berýär. At, okuw maksatnamasy we doglan senesi gizlin galýar.",
      status: "today",
    },
    {
      stage: "Uçurym bolmak",
      title: "Galplaşdyryp bolmaýan diplom",
      body: "Uçurym bolanda uniwersitet diplomy gol çekilen resminama hökmünde berýär. Bir harp üýtgese gol bozulýar; ynam sanawynda bolmadyk guramanyň diplomy barlagdan geçmeýär.",
      status: "today",
    },
    {
      stage: "Karýera",
      title: "Derejäni görkez, bahalary gizle",
      body: "Uçurym derejesini we guramasyny görkezýär; ortaça bahasy gizlin galýar. Iş beriji sekuntlaryň içinde, öz serwerinde ýa-da Tamga Verify bilen barlaýar; uniwersitete ýüz tutmaýar.",
      status: "today",
    },
    {
      stage: "Indiki",
      title: "Transkript, sapak we klub resminamalary, daşary ýurt",
      body: "Hemmelere açyk katalogda şu gün talyp resminamasy we diplom bar. Transkript we kiçi üstünlikler gurama bilen bilelikde taslanýan täze resminama görnüşleridir. Beýleki döwletleriň öz sanawlary bilen ykrar edilmek şol döwletleriň goşulmagyna bagly.",
      status: "later",
    },
  ],
  networkTitle: "Tor muňa näme goşýar",
  networkLead:
    "Resminama berýän programmany her gurama gurup biler. Kyn sorag şudur: başga şäherdäki iş beriji ýa-da başga ýurtdaky gurama bu resminama nämä esaslanyp ynanar? Toruň işi şudur.",
  network: [
    {
      k: "Umumy ynam sanawy",
      v: "Uniwersitetiň ýazgysy we sertifikaty her kimiň okap bilýän gol çekilen sanawynda durýar. Barlaýjynyň uniwersiteti öňünden tanamagy gerek däl.",
    },
    {
      k: "Barlaýjylar hem hasaba alnan",
      v: "Her barlaýjy haýsy resminamany, haýsy meýdanlary we näme maksat bilen soraýandygyny hasaba aldyrýar. Artykmaç sorasa gapjyk adama duýduryş berýär.",
    },
    {
      k: "Ýatyrmak we togtatmak",
      v: "Ýatyrylan diplom çap edilýän ýagdaý sanawy arkaly birnäçe minudyň içinde ret edilýär; uniwersitet kimiň barlandygyny bilmeýär. Gurama togtadylan wagty onuň hiç bir resminamasy kabul edilmeýär.",
    },
    {
      k: "Maglumat guramada galýar",
      v: "Tor uniwersitetiň maglumat binýadyna girmeýär, adamlaryň maglumatlaryny saklamaýar. Maglumatlar uniwersitetiň dolandyrýan nokadyndan okalýar we öz açary bilen gol çekilýär.",
    },
    {
      k: "Düzgünlere laýyk her gapjyk",
      v: "Tor gapjyk işletmeýär; düzgünlerine laýyk gelýän gapjyk üpjün edijileri sanawa alýar. Tamga Wallet ilkinji gapjykdyr we entek programma dükanlarynda ýok.",
    },
    {
      k: "Açyk standart, açyk çeşme",
      v: "SD-JWT VC, OpenID4VCI we OpenID4VP, X.509 we gol çekilen ynam sanawlary: ÝB gapjygynyň gurluş bölekleri. Paketler Apache-2.0 ygtyýarnamalydyr.",
    },
  ],
  connectTitle: "Sizdäki ulgamlara nähili birikýär",
  connectLead: "Hiç zat çalşylmaýar. Uniwersitet öz ulgamlaryny saklaýar, diňe dar bir birikme goşýar.",
  connectHead: { yours: "Sizde bar", how: "Nähili birikýär" },
  connect: [
    {
      k: "Talyp maglumat ulgamy",
      v: "Ýazgylaryňyzyň öňüne çap edilen OpenAPI şertnamasyna laýyk sorag nokady goýulýar. Maglumatlar resminama berlende şol ýerden okalýar.",
    },
    {
      k: "Entek integrasiýa ýok bolsa",
      v: "Ilki sandbox-da synag guramasyny açyp, Gurama Konsolynda toslama ýazgylar bilen synaň. Hakyky torda maglumatlar guramanyň sorag nokadyndan okalýar.",
    },
    {
      k: "Gol açary",
      v: "Öz açar ammaryňyzda (KMS ýa-da HSM) döredilýär. Daşary diňe sertifikat haýyşy çykýar.",
    },
    {
      k: "Turniketler we gapylar",
      v: "Gapy 60 sekuntlyk geçişi barlag hyzmatyna iberýär we özüni guramanyň Konsoldan döreden terminal açary bilen tanadýar.",
    },
    {
      k: "Nirede işleýär",
      v: "Ýerleşdirilen resminama bermek ýa-da açyk çeşmeli paketler bilen öz serweriňiz.",
    },
  ],
  startTitle: "Kiçiden başlaň",
  startLead: "Işleýändigini görmek üçin şertnama gerek däl.",
  start: [
    {
      k: "1 · Synap görüň",
      v: "Sandbox-da toslama uniwersitet we toslama adamlar bar. Bermek, barlamak we ýatyrmagy başdan-aýak synaň; demo dükan barlaýjynyň eline anyk nämäniň düşýändigini görkezýär. Synamak üçin sandbox-a birikdirilen gapjyk gerek.",
    },
    {
      k: "2 · Synag guramaňyzy açyň",
      v: "Sandbox-da toslama at bilen öz synag guramaňyzy açyň we synag maglumatlary bilen resminama beriň; hemme zat her gije pozulýar.",
    },
    {
      k: "3 · Çäk we resminamalar",
      v: "Haýsy resminamalar, haýsy topar, kim jogapkär. Gatnaşyk şertnamasy, ýerleşdirilen hyzmatda maglumat işlemek şertnamasy we täzelenen gizlinlik habarnamasy.",
    },
    { k: "4 · Pilot, soň hemmeler", v: "Ilki hakyky torda kiçi topar; soň galanlary." },
  ],
  shopLabel: "Demo dükany açyň",
  statusTitle: "Näme taýýar, näme däl",
  readyLabel: "Şu gün taýýar",
  ready: [
    "ýokarda “sandbox-da işleýär” diýlen her ädim, toslama uniwersitet bilen başdan-aýak",
    "çap edilýän we her kimiň okap bilýän gol çekilen ynam sanawlary",
    "hemmelere açyk katalogda iki bilim resminama görnüşi: talyp resminamasy we diplom",
    "bermek we barlamak üçin açyk çeşmeli paketler",
  ],
  notYetLabel: "Entek däl",
  notYet: [
    "hakyky tora goşulan uniwersitet ýok",
    "Tamga Wallet programma dükanlarynda ýok",
    "transkript, sapak we klub resminamalary katalogda ýok",
    "kampus geçişi şu gün diňe sandbox-da; hakyky torda gapy syýasaty entek kesgitlenmedi",
    "Tamga resminamalary ÝB-de resmi taýdan ykrar edilmeýär",
  ],
  faqTitle: "Köp soralýan soraglar",
  faq: [
    {
      q: "Bu gapjyk önümimi?",
      a: "Ýok. Tamga Network ynam torudyr: düzgünler, gol çekilen ynam sanawlary we açyk çeşmeli programma. Hyzmat satmaýar, gapjyk işletmeýär. Talyplar sanawdaky gapjyk üpjün edijiniň gapjygyny ulanýarlar.",
    },
    {
      q: "Talybyň maglumaty nirede durýar?",
      a: "Resminama talybyň telefonynda, ýazgylar uniwersitetde durýar. Tor şahsy maglumat saklamaýar; uniwersitet hem resminamanyň nirede görkezilendigini bilmeýär.",
    },
    {
      q: "Iş beriji diplomy nähili barlaýar?",
      a: "Uçurym diplomy gapjygyndan paýlaşýar. Iş beriji goly, ynam sanawyny we ýagdaý sanawyny öz serwerinde ýa-da Tamga Verify bilen barlaýar. Hiç kim uniwersitete jaň etmeýär.",
    },
    {
      q: "Diplom yzyna alynsa näme bolýar?",
      a: "Uniwersitet diplomy API-den ýa-da Gurama Konsolyndan ýatyrýar. Barlaýjylar muny çap edilýän ýagdaý sanawyndan birnäçe minudyň içinde bilýärler.",
    },
    {
      q: "Talyp ulgamymyzy üýtgetmeli bolarysmy?",
      a: "Ýok. Ulgamyňyzyň öňüne sorag nokadyny goşýarsyňyz; integrasiýadan öň akymy sandbox-da synap bilersiňiz.",
    },
  ],
  closing: {
    title: "Uniwersitetiňiz üçin bir zat meýilleşdirýärsiňizmi?",
    body: "Guramaňyzyň adyny we nämäni bermek ýa-da barlamak isleýändigiňizi ýazyň. Doly talaplar gollanmasy bilen jogap berýäris.",
    button: "Bize ýazyň",
    mail: "partners@tamga.network",
    subject: "Bilim üçin Tamga Network",
  },
};

const az: EducationContent = {
  meta: {
    title: "Təhsil: ilk tələbə sənədindən diploma qədər",
    description:
      "Tamga Network universitetə, tələbəyə və işəgötürənə nə verir: universitetin imzaladığı, tələbənin daşıdığı, hər kəsin yoxlaya bildiyi sənədlər və onların arxasındakı ortaq etibar siyahıları.",
  },
  eyebrow: "Təhsil",
  title: "Universitetinizin verdiyi sənədə hər yerdə etibar edilsin",
  lead: "Universitet verir, tələbə öz rəqəmsal cüzdanında daşıyır, işəgötürən və ya kitabxana saniyələr ərzində yoxlayır. Tamga Network bu üçünü bir-birinə tanıdan etibar qatıdır. Rəqəmsal cüzdan satmır, şəxsi məlumat saxlamır.",
  cta: { try: "Sandbox-da sınayın", join: "Qurum kimi qoşulun" },
  viewsTitle: "Bir düzən, üç baxış",
  views: [
    {
      who: "Universitet",
      title: "Siz verirsiniz, nəzarət sizdə qalır",
      items: [
        "öz açarınızla imzalanan tələbə sənədi və diplom",
        "diplomu ləğv edə və ya dayandıra bilərsiniz; tələbə sənədi ən çox 90 gündə öz-özünə bitir",
        "təsdiq məktubları və zənglər bitir",
        "qeydləriniz öz sisteminizdə qalır",
      ],
    },
    {
      who: "Tələbə və məzun",
      title: "Sənədləriniz sizinlə gedir",
      items: [
        "telefonunuzda, seçdiyiniz rəqəmsal cüzdanda durur",
        "yalnız istənilən sahəni paylaşırsınız",
        "təsdiqləməzdən əvvəl kimin nə istədiyini görürsünüz",
        "universitet sənədi harada göstərdiyinizi öyrənmir",
      ],
    },
    {
      who: "İşəgötürən, kitabxana, qapı",
      title: "Özünüz yoxlayırsınız",
      items: [
        "universitetə müraciət etmədən, saniyələr ərzində nəticə",
        "sənədi verən qurumun həqiqi olduğunu imzalanmış etibar siyahısı deyir",
        "ləğv edilmiş və ya dayandırılmış sənəd rədd edilir",
        "nə istədiyiniz qeydiyyatdadır; artığını istəsəniz şəxs xəbərdar edilir",
      ],
    },
  ],
  journeyTitle: "İlk gündən ilk işə",
  journeyLead:
    "Sənəd məzuniyyətdən xeyli əvvəl işə yarayır. Aşağıdakı hər addımın vəziyyəti yazılıb: bu gün sandbox-da başdan-sona işləyən və sonraya qalan.",
  statusLabels: { today: "Sandbox-da işləyir", later: "Sonra" },
  journey: [
    {
      stage: "Qeydiyyat",
      title: "Rəqəmsal cüzdanda tələbə sənədi",
      body: "Qeydiyyatdan sonra universitet tələbənin rəqəmsal cüzdanına tələbə sənədi verir. Sənəd qısamüddətlidir (ən çox 90 gün) və tələbəlik davam etdikcə yenilənir.",
      status: "today",
    },
    {
      stage: "Kampus",
      title: "Turniketdən QR keçidlə",
      body: "Qapıda rəqəmsal cüzdan 60 saniyə yaşayan imzalanmış keçid göstərir. Keçiddə şəxsi məlumat yoxdur; vaxtı keçmiş və ya eyni qapıda yenidən göstərilən kod rədd edilir.",
      status: "today",
    },
    {
      stage: "Gündəlik həyat",
      title: "Endirim və kitabxana: yalnız “burada tələbəyəm”",
      body: "Muzey, nəqliyyat müəssisəsi və ya kitabxana bir şey soruşur: bu şəxs burada tələbədirmi? Rəqəmsal cüzdan yalnız buna cavab verir. Ad, proqram və doğum tarixi gizli qalır.",
      status: "today",
    },
    {
      stage: "Məzuniyyət",
      title: "Saxtası düzəldilə bilməyən diplom",
      body: "Məzuniyyətdə universitet diplomu imzalanmış sənəd kimi verir. Bir hərf dəyişsə imza pozulur; etibar siyahısında olmayan qurumun diplomu yoxlamadan keçmir.",
      status: "today",
    },
    {
      stage: "Karyera",
      title: "Dərəcəni göstər, qiymətləri gizlət",
      body: "Məzun dərəcəsini və qurumunu göstərir; orta bal gizli qalır. İşəgötürən saniyələr ərzində, öz serverində və ya Tamga Verify ilə yoxlayır; universitetə müraciət etmir.",
      status: "today",
    },
    {
      stage: "Növbədə",
      title: "Transkript, dərs və klub sənədləri, xaricdə təhsil",
      body: "Hər kəsə açıq kataloqda bu gün tələbə sənədi və diplom var. Transkript və kiçik nailiyyətlər qurumla birlikdə hazırlanan yeni sənəd növləridir. Digər dövlətlərin öz siyahıları ilə tanınma həmin dövlətlərin qoşulmasından asılıdır.",
      status: "later",
    },
  ],
  networkTitle: "Şəbəkə buna nə əlavə edir",
  networkLead:
    "Sənədi verən proqramı hər qurum qura bilər. Çətin sual budur: başqa şəhərdəki işəgötürən və ya başqa ölkədəki qurum bu sənədə nəyə əsasən etibar edəcək? Şəbəkənin işi budur.",
  network: [
    {
      k: "Ortaq etibar siyahısı",
      v: "Universitetin qeydi və sertifikatı hər kəsin oxuya bildiyi imzalanmış siyahıda durur. Yoxlayanın universiteti əvvəlcədən tanıması lazım deyil.",
    },
    {
      k: "Yoxlayanlar da qeydiyyatdadır",
      v: "Hər yoxlayan tərəf hansı sənədi, hansı sahələri və nə məqsədlə istədiyini qeyd etdirir. Artığını istəsə, rəqəmsal cüzdan şəxsi xəbərdar edir.",
    },
    {
      k: "Ləğv və dayandırma",
      v: "Ləğv edilən diplom dərc olunan ləğv siyahısı sayəsində bir neçə dəqiqə ərzində rədd edilir; universitet kimin yoxladığını öyrənmir. Qurum dayandırılmış olduqda heç bir sənədi qəbul edilmir.",
    },
    {
      k: "Məlumat qurumda qalır",
      v: "Şəbəkə universitetin məlumat bazasına daxil olmur, insanların məlumatlarını saxlamır. Məlumatlar universitetin idarə etdiyi nöqtədən oxunur və öz açarı ilə imzalanır.",
    },
    {
      k: "Qaydalara uyğun hər rəqəmsal cüzdan",
      v: "Şəbəkə rəqəmsal cüzdan işlətmir; qaydalarına uyğun rəqəmsal cüzdan provayderlərini siyahıya alır. Tamga Wallet ilk rəqəmsal cüzdandır və hələ tətbiq mağazalarında deyil.",
    },
    {
      k: "Açıq standart, açıq mənbə",
      v: "SD-JWT VC, OpenID4VCI və OpenID4VP, X.509 və imzalanmış etibar siyahıları: Aİ rəqəmsal cüzdanının tikinti daşları. Paketlər Apache-2.0 lisenziyalıdır.",
    },
  ],
  connectTitle: "Sizdəki sistemlərə necə qoşulur",
  connectLead: "Heç nə dəyişdirilmir. Universitet öz sistemlərini saxlayır, yalnız dar bir bağlantı əlavə edir.",
  connectHead: { yours: "Sizdə olan", how: "Necə qoşulur" },
  connect: [
    {
      k: "Tələbə məlumat sistemi",
      v: "Qeydlərinizin önünə dərc edilmiş OpenAPI müqaviləsinə uyğun sorğu nöqtəsi qoyulur. Məlumatlar sənəd verilərkən oradan oxunur.",
    },
    {
      k: "Hələ inteqrasiya yoxdursa",
      v: "Əvvəlcə sandbox-da test qurumu açıb Qurum Konsolunda uydurma qeydlərlə sınayın. Həqiqi şəbəkədə məlumatlar qurumun sorğu nöqtəsindən oxunur.",
    },
    {
      k: "İmza açarı",
      v: "Öz açar anbarınızda (KMS və ya HSM) yaradılır. Xaricə yalnız sertifikat sorğusu çıxır.",
    },
    {
      k: "Turniketlər və qapılar",
      v: "Qapı 60 saniyəlik keçidi yoxlama xidmətinə göndərir və özünü qurumun Konsoldan yaratdığı terminal açarı ilə tanıdır.",
    },
    {
      k: "Harada işləyir",
      v: "Host edilən sənəd vermə və ya açıq mənbəli paketlərlə öz serveriniz.",
    },
  ],
  startTitle: "Kiçikdən başlayın",
  startLead: "İşlədiyini görmək üçün müqavilə lazım deyil.",
  start: [
    {
      k: "1 · Sınayın",
      v: "Sandbox-da uydurma universitet və uydurma şəxslər var. Vermə, yoxlama və ləğvi başdan-sona sınayın; demo mağaza yoxlayanın əlinə dəqiq nəyin keçdiyini göstərir. Sınamaq üçün sandbox-a qoşulmuş rəqəmsal cüzdan lazımdır.",
    },
    {
      k: "2 · Test qurumunuzu açın",
      v: "Sandbox-da uydurma adla öz test qurumunuzu açın və sınaq məlumatı ilə sənəd verin; hər şey hər gecə silinir.",
    },
    {
      k: "3 · Əhatə və sənədləşmə",
      v: "Hansı sənədlər, hansı qrup, kim məsuldur. İştirak müqaviləsi, host edilən xidmətdə məlumat emalı müqaviləsi və yenilənmiş məxfilik bildirişi.",
    },
    { k: "4 · Pilot, sonra hamı", v: "Əvvəlcə həqiqi şəbəkədə kiçik bir qrup; sonra qalanları." },
  ],
  shopLabel: "Demo mağazanı açın",
  statusTitle: "Nə hazırdır, nə deyil",
  readyLabel: "Bu gün hazırdır",
  ready: [
    "yuxarıda “sandbox-da işləyir” yazılan hər addım, uydurma universitetlə başdan-sona",
    "dərc olunan və hər kəsin oxuya bildiyi imzalanmış etibar siyahıları",
    "hər kəsə açıq kataloqda iki təhsil sənədi növü: tələbə sənədi və diplom",
    "vermə və yoxlama üçün açıq mənbəli paketlər",
  ],
  notYetLabel: "Hələ yox",
  notYet: [
    "həqiqi şəbəkəyə qoşulmuş universitet yoxdur",
    "Tamga Wallet tətbiq mağazalarında deyil",
    "transkript, dərs və klub sənədləri kataloqda yoxdur",
    "kampus keçidi bu gün yalnız sandbox-da; həqiqi şəbəkədə qapı siyasəti hələ müəyyən edilməyib",
    "Tamga sənədləri Aİ-də rəsmi olaraq tanınmır",
  ],
  faqTitle: "Tez-tez verilən suallar",
  faq: [
    {
      q: "Bu rəqəmsal cüzdan məhsuludur?",
      a: "Xeyr. Tamga Network etibar şəbəkəsidir: qaydalar, imzalanmış etibar siyahıları və açıq mənbəli proqram. Xidmət satmır, rəqəmsal cüzdan işlətmir. Tələbələr siyahıdakı rəqəmsal cüzdan provayderinin rəqəmsal cüzdanından istifadə edir.",
    },
    {
      q: "Tələbənin məlumatı harada durur?",
      a: "Sənəd tələbənin telefonunda, qeydlər universitetdə durur. Şəbəkə şəxsi məlumat saxlamır; universitet də sənədin harada göstərildiyini öyrənmir.",
    },
    {
      q: "İşəgötürən diplomu necə yoxlayır?",
      a: "Məzun diplomu rəqəmsal cüzdanından paylaşır. İşəgötürən imzanı, etibar siyahısını və ləğv siyahısını öz serverində və ya Tamga Verify ilə yoxlayır. Heç kim universitetə zəng etmir.",
    },
    {
      q: "Diplom geri alınarsa nə olur?",
      a: "Universitet diplomu API-dən və ya Qurum Konsolundan ləğv edir. Yoxlayanlar bunu dərc olunan ləğv siyahısından bir neçə dəqiqə ərzində öyrənir.",
    },
    {
      q: "Tələbə sistemimizi dəyişməliyikmi?",
      a: "Xeyr. Sisteminizin önünə sorğu nöqtəsi əlavə edirsiniz; inteqrasiyadan əvvəl axını sandbox-da sınaya bilərsiniz.",
    },
  ],
  closing: {
    title: "Universitetiniz üçün nəsə planlaşdırırsınız?",
    body: "Qurumunuzun adını və nəyi vermək və ya yoxlamaq istədiyinizi yazın. Tam tələblər bələdçisi ilə cavab veririk.",
    button: "Bizə yazın",
    mail: "partners@tamga.network",
    subject: "Təhsil üçün Tamga Network",
  },
};

const content: Record<Locale, EducationContent> = { en, tr, tk, az };

export function getEducationContent(locale: string): EducationContent {
  return content[locale as Locale] ?? en;
}
