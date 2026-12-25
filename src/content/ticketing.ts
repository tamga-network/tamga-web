import type { Locale } from "@/i18n/routing";
import type { EducationContent } from "@/content/education";

/*
 * Etkinlik ve bilet sektörünün ayrıntı sayfası (/sectors/events): ağın bir organizatöre ya da bilet satıcısına, ziyaretçiye ve
 * kapıya ne sağladığı. Biçim eğitim sayfasıyla aynıdır (EducationContent); görünüm ortak (src/components/education-view.tsx).
 * Kaynak: tamga-network Event Ticket Rulebook §1.1 (bilet kişisel veri taşımaz, cihaza bağlıdır), §2.2–2.3 (alanlar; satıcının
 * bilet numarası yalnız özetiyle), §4.2 (kim verir), §4.3 (kapıda tek kullanım: kayıt, 60 saniyelik geçiş kartı, "kullanıldı"
 * biti, terminal grubu; organizatör hem belge veren hem doğrulayıcı olduğundan ilişkilendirilemezlik bu türde anlamsız), §4.4
 * (`event-ticket` politikası: yalnız etkinlik kodu ve bilet sınıfı; "doğrulanamadı" geçiş değildir), §6 (iptal, devir = iptal +
 * yeniden verme); ADR-0012, ADR-0014, ADR-0065, ADR-0069; Tamga ARF §2.5, §2.6 (sıfır bilgi yaş ispatı: doğrulayıcı hazır,
 * cüzdan tarafı cihazda denenmedi, yalnız sandbox), §2.8 (bilet ve kapı: sandbox'ta; gerçek ağda kapı politikası tanımlı değil;
 * Bluetooth yakın alan cihaz testi bekliyor), §3 (gerçek ağda katılmış kurum yok, yalnız Tamga Verify kayıtlı; kimlik belgesi
 * verilmez). Bugün çalışan = sandbox'ta, kurgusal bilet satıcılarıyla (konser, sinema, maç, konferans).
 * Ücret, takvim, rakam, kurum ya da ortak adı yazılmaz (kamuya açık depo).
 * Adım etiketleri (2026-12-26, proje yönetimi kararı): "sandbox'ta çalışıyor" yalnız uçtan uca sahnede kanıtlı adımlardır (bilet
 * verme, kapıdan geçiş, ikinci geçişin reddi); iptal düzeneği sahnelerde diplomayla sınanır, iptal edilmiş bilet için sandbox
 * portalında hazır örnek vardır (bilet sahnesinde iptal adımı yoktur). Terminalin çevrim dışı doğrulaması, aynı gruptaki
 * kapıların ortak "kullanıldı" listesi, bilet devri ve etkinlikte 18 yaş kontrolü "tasarım · kural kitabında tanımlı"dır
 * (`status: "design"`): kural kitabında yazılıdır, sandbox'ta uçtan uca kanıtlanmamıştır.
 */

const en: EducationContent = {
  meta: {
    title: "Events and ticketing: a ticket that proves itself, not the person",
    description:
      "What Tamga Network gives organisers, ticket sellers and venues: a ticket in the visitor's wallet with no personal data, used once at the gate. Runs in the sandbox today.",
  },
  eyebrow: "Events and ticketing",
  title: "A ticket in the wallet, one pass at the gate, no personal data",
  lead: "The seller issues the ticket into the visitor's wallet. The gate learns two things: which event, and which ticket class. There is no name on the ticket. The first pass uses it up, and a second attempt with the same ticket is refused. Today this runs in the sandbox, with fictional ticket sellers.",
  cta: { try: "Try it in the sandbox", join: "Join the network" },
  viewsTitle: "One ticket, three points of view",
  views: [
    {
      who: "Organiser and ticket seller",
      title: "You issue the ticket yourselves",
      items: [
        "the ticket goes into the visitor's wallet and is bound to that phone",
        "one ticket type covers concerts, cinemas, matches and conferences",
        "a refund or a cancelled event: you revoke the ticket and the gate rejects it",
        "your own ticket number stays in your records; the ticket carries only its hash",
      ],
    },
    {
      who: "Visitor",
      title: "Nothing about you is on the ticket",
      items: [
        "no name, no ID number, no contact details",
        "you see who is asking, and for what, before you show it",
        "an expired screenshot is of no use: the pass lasts 60 seconds, and the ticket is bound to your phone",
        "the ticket lives in the wallet you choose",
      ],
    },
    {
      who: "Gate and venue",
      title: "One question, one pass",
      items: [
        "the gate asks only for the event code and the ticket class",
        "the wallet shows a signed QR pass that lasts 60 seconds and carries no personal data",
        "a second pass with the same ticket is refused",
        "offline checking and a “used” list shared by a gate group are defined in the rulebook; not yet proven in the sandbox",
      ],
    },
  ],
  journeyTitle: "One ticket, from sale to gate",
  journeyLead:
    "Each step below is labelled: what runs end to end in the sandbox today, what is defined in the rulebook but not yet proven there, and what is not there yet.",
  statusLabels: { today: "Works in the sandbox", later: "Not there yet", design: "Design · defined in the rulebook" },
  journey: [
    {
      stage: "Registration",
      title: "The seller and its gates are on the trust list",
      body: "A ticket seller is registered as an issuer that is authorised for the event ticket type. Its gates are defined as a terminal group under a registered verifier. In the sandbox there are fictional sellers for a concert, a cinema, a match and a conference.",
      status: "today",
    },
    {
      stage: "Ticket",
      title: "A ticket with no personal data",
      body: "After the sale the seller issues the ticket into the wallet: event, start and end time, venue, organiser, ticket class and, if there is one, the seat. There is no field for a name or an ID number. The ticket is bound to a key on the phone.",
      status: "today",
    },
    {
      stage: "First showing",
      title: "The gate's verifier checks the ticket once",
      body: "The visitor shows the ticket once to the gate's verifier. The request is signed, and the wallet shows who is asking. Only the event code and the ticket class are requested. The verifier checks the signature, that the seller is on the trust list and authorised for tickets, and that the ticket is neither revoked nor used.",
      status: "today",
    },
    {
      stage: "Gate",
      title: "A 60-second pass at the gate",
      body: "After that check the wallet shows a signed QR pass at the gate. The pass lasts 60 seconds and carries no personal data; an expired screenshot is of no use.",
      status: "today",
    },
    {
      stage: "Single use",
      title: "The first pass uses the ticket up",
      body: "At the pass the ticket is marked as used in the status list. A second attempt with the same ticket is refused, with the same code or with a fresh one. If a check cannot be completed, the result is “could not be verified”, and that is never a pass.",
      status: "today",
    },
    {
      stage: "Refund and cancellation",
      title: "Revoked tickets do not pass",
      body: "When a ticket is refunded or an event is cancelled, the seller revokes the ticket and the gate rejects it. In the sandbox scenes the revocation mechanism is exercised with a diploma; for tickets, the sandbox portal has a ready-made revoked ticket to try.",
      status: "today",
    },
    {
      stage: "Offline and gate groups",
      title: "Offline checking and a shared “used” list",
      body: "The rulebook defines two more things for the gate: the terminal verifies the 60-second pass without a connection, and the gates of the same terminal group keep a shared list of used tickets, so a second pass is stopped at whichever gate it is tried. Neither is proven end to end in the sandbox yet; the check there runs online, with one gate.",
      status: "design",
    },
    {
      stage: "Transfer",
      title: "Handing a ticket over: revoke and issue again",
      body: "A ticket is not forwarded from one phone to another. In the rulebook a transfer is the seller revoking the old ticket and issuing a new one to the new phone. This has not been run as a flow of its own in the sandbox.",
      status: "design",
    },
    {
      stage: "Age check",
      title: "Over 18? A separate question to an identity credential",
      body: "The ticket says nothing about age. An age-restricted event asks an identity credential one question: over 18, yes or no; the date of birth is not shared. In the sandbox that question can be put to an example person's identity credential, but it is not part of the gate check. The real network issues no identity credential. For the zero-knowledge version of the same proof the verifier side is ready; the phone side has not been tested on a device.",
      status: "design",
    },
    {
      stage: "Next",
      title: "The real network, and showing by Bluetooth",
      body: "On the real network no gate policy is defined and no ticket seller has joined. Showing a credential over Bluetooth at close range is coded and waits for device testing. Named tickets would add a separate identity check, and that needs an identity credential the real network does not issue.",
      status: "later",
    },
  ],
  networkTitle: "What the network adds",
  networkLead:
    "Anyone can print a QR code on a ticket. The harder questions are whose tickets a gate should accept and which gate may ask. Those are the network's job.",
  network: [
    {
      k: "A signed list of sellers",
      v: "A gate does not need to know the seller in advance. The seller's registration and certificate sit on a signed trust list anyone can read, and a ticket from a seller that is not on the list does not verify.",
    },
    {
      k: "Gates are registered too",
      v: "A terminal belongs to a terminal group under a registered verifier. The signed list names the institution that runs the gates. A gate whose group has left the list is refused.",
    },
    {
      k: "Revocation and “used” in one list",
      v: "The same published status list carries both: a revoked ticket and a ticket that has already passed. The list is published at a fixed interval, whether or not anything changed.",
    },
    {
      k: "The network does not see the entry",
      v: "The ticket goes from the visitor's wallet to the gate. The trust lists contain institutions, not people; the network keeps no register of visitors and does not learn who entered which event.",
    },
    {
      k: "Bound to the phone, not to a person",
      v: "The ticket is tied to a key on the phone. The organiser issues the ticket and also runs the gate, so it can match a pass to its own sale record; the ticket itself gives it no name to go with it.",
    },
    {
      k: "Open standards, open source",
      v: "SD-JWT VC, OpenID4VCI and OpenID4VP, Token Status List, X.509 and signed trust lists: the building blocks of the EU wallet. The packages are Apache-2.0.",
    },
  ],
  connectTitle: "How it fits into your ticketing",
  connectLead: "Selling the ticket and taking the payment stay where they are. The wallet ticket is a new way to deliver and to check it.",
  connectHead: { yours: "On your side", how: "How it connects" },
  connect: [
    {
      k: "Ticket sales system",
      v: "After the sale you create a one-time offer, as a QR code or a link. The visitor opens it with the wallet and the ticket arrives.",
    },
    {
      k: "Your ticket number",
      v: "It stays in your own records. The ticket carries only its hash, which you match against your record.",
    },
    {
      k: "Gate terminals",
      v: "Terminals are defined as a group under your registered verifier. Each terminal identifies itself with the key issued for its group.",
    },
    {
      k: "Refunds and cancellations",
      v: "You revoke the ticket; the published status list carries the change to every gate.",
    },
    {
      k: "Signing key",
      v: "The key that signs your tickets is yours. The network does not hold an institution's signing key.",
    },
  ],
  startTitle: "Start small",
  startLead: "No contract is needed to see it work.",
  start: [
    {
      k: "1 · Try it",
      v: "In the sandbox, pick an example person, get a ticket from a fictional seller and open the ticket gate. There is a revoked ticket to try as well. You need a wallet connected to the sandbox.",
    },
    {
      k: "2 · Decide classes and gates",
      v: "Write down your ticket classes and which gates check them. At the gate only the event code and the ticket class are requested.",
    },
    {
      k: "3 · Join as an issuer and register your gates",
      v: "The seller joins as an issuer for the ticket type, and the gates are registered under a verifier. The join page lists what is needed.",
    },
    {
      k: "4 · The real network",
      v: "No ticket seller has joined the real network, and no gate policy is defined there. Until then the sandbox is where the flow can be exercised.",
    },
  ],
  shopLabel: "Open the ticket gate",
  statusTitle: "What is ready, what is not",
  readyLabel: "Works in the sandbox today",
  ready: [
    "the event ticket type is in the public catalogue, with its rulebook",
    "tickets with no personal data, issued into the wallet by fictional sellers: concert, cinema, match, conference",
    "the gate check: only the event code and the ticket class; a 60-second pass; a second pass is refused",
    "a revoked ticket is rejected",
    "open-source packages for issuing and verifying",
  ],
  notYetLabel: "Design, or not there yet",
  notYet: [
    "no organiser or ticket seller has joined the real network, so there are no real tickets",
    "no gate policy is defined on the real network; the only registered verifier there is Tamga Verify",
    "the real network issues no identity credential, so an age check or a named ticket cannot be done there",
    "the terminal checking the pass offline, and the “used” list shared by the gates of a group: defined in the rulebook, not proven in the sandbox",
    "ticket transfer (revoke and issue again): defined in the rulebook, not run as a flow of its own",
    "the 18+ check at an event: in the sandbox the age question can be put to an example person's identity credential; it is not tied to the gate",
    "the zero-knowledge age proof: the verifier side is ready, the phone side has not been tested on a device",
    "showing over Bluetooth at close range is coded and waits for device testing",
    "Tamga Wallet is not in the app stores",
  ],
  faqTitle: "Common questions",
  faq: [
    {
      q: "Is the visitor's name on the ticket?",
      a: "No. The ticket has no field for a name, an ID number or contact details. It describes the event, the venue and the ticket class, and it is bound to a key on the phone.",
    },
    {
      q: "What stops someone from sharing a screenshot?",
      a: "The ticket is bound to the phone it was issued to. The pass lasts 60 seconds and the first entry marks the ticket as used; a second entry with the same or a new code is refused. An expired screenshot is of no use.",
    },
    {
      q: "Does the gate need a connection?",
      a: "By the rulebook the terminal verifies the QR pass offline and the gates of a group share a list of used tickets. That part is design: in the sandbox today the check runs online, and a second pass with the same ticket is refused.",
    },
    {
      q: "What about named tickets and age-restricted events?",
      a: "Both are a separate question to an identity credential, not part of the ticket. This is design. In the sandbox the age question can be put to an example person's identity credential; the real network issues no identity credential.",
    },
    {
      q: "What does the network learn about our visitors?",
      a: "Nothing. The trust lists contain institutions, not people, and the network does not learn who entered which event.",
    },
    {
      q: "Can we use this at a real event today?",
      a: "Not yet. No ticket seller has joined the real network and no gate policy is defined there. The whole flow can be tried in the sandbox with made-up people.",
    },
    {
      q: "Is this a ticketing product?",
      a: "No. Tamga Network is a trust network: rules, signed trust lists and open-source software. It sells no tickets and no service, and it runs no wallet.",
    },
  ],
  closing: {
    title: "Planning tickets that live in the wallet?",
    body: "Tell us who you are and what kind of events you run. We reply with what joining as a ticket issuer requires.",
    button: "Write to us",
    mail: "partners@tamga.network",
    subject: "Tamga Network for events",
  },
};

const tr: EducationContent = {
  meta: {
    title: "Etkinlik ve bilet: kişiyi değil, kendini kanıtlayan bilet",
    description:
      "Tamga Network organizatörlere, bilet satıcılarına ve mekânlara ne sağlar: ziyaretçinin cüzdanında, kişisel veri taşımayan ve kapıda bir kez kullanılan bilet. Bugün sandbox'ta çalışıyor.",
  },
  eyebrow: "Etkinlik ve bilet",
  title: "Bilet cüzdanda, kapıda tek geçiş, kişisel veri yok",
  lead: "Satıcı bileti ziyaretçinin cüzdanına verir. Kapı iki şey öğrenir: hangi etkinlik ve hangi bilet sınıfı. Bilette ad yoktur. İlk geçiş bileti tüketir; aynı biletle ikinci deneme reddedilir. Bu akış bugün sandbox'ta, kurgusal bilet satıcılarıyla çalışıyor.",
  cta: { try: "Sandbox'ta deneyin", join: "Ağa katılın" },
  viewsTitle: "Tek bilet, üç bakış",
  views: [
    {
      who: "Organizatör ve bilet satıcısı",
      title: "Bileti kendiniz verirsiniz",
      items: [
        "bilet ziyaretçinin cüzdanına gider ve o telefona bağlıdır",
        "tek bilet türü konseri, sinemayı, maçı ve konferansı karşılar",
        "iade ya da iptal edilen etkinlik: bileti iptal edersiniz, kapı reddeder",
        "kendi bilet numaranız sizin kaydınızda kalır; bilet yalnız özetini taşır",
      ],
    },
    {
      who: "Ziyaretçi",
      title: "Bilette sizinle ilgili hiçbir şey yok",
      items: [
        "ad yok, kimlik numarası yok, iletişim bilgisi yok",
        "göstermeden önce kimin ne istediğini görürsünüz",
        "süresi dolmuş bir ekran görüntüsü işe yaramaz: geçiş kartı 60 saniye geçerlidir, bilet telefonunuza bağlıdır",
        "bilet, seçtiğiniz cüzdanda durur",
      ],
    },
    {
      who: "Kapı ve mekân",
      title: "Tek soru, tek geçiş",
      items: [
        "kapı yalnız etkinlik kodunu ve bilet sınıfını ister",
        "cüzdan 60 saniye geçerli, kişisel veri taşımayan imzalı bir karekod gösterir",
        "aynı biletle ikinci geçiş reddedilir",
        "çevrim dışı doğrulama ve kapı grubunun ortak “kullanıldı” listesi kural kitabında tanımlı; sandbox'ta henüz kanıtlanmadı",
      ],
    },
  ],
  journeyTitle: "Bir bilet, satıştan kapıya",
  journeyLead:
    "Aşağıdaki her adımın durumu yazılıdır: bugün sandbox'ta uçtan uca çalışan, kural kitabında tanımlı olup orada henüz kanıtlanmamış olan ve henüz olmayan.",
  statusLabels: { today: "Sandbox'ta çalışıyor", later: "Henüz yok", design: "Tasarım · kural kitabında tanımlı" },
  journey: [
    {
      stage: "Kayıt",
      title: "Satıcı ve kapıları güven listesinde",
      body: "Bilet satıcısı, etkinlik bileti türüne yetkili bir belge veren olarak kayıtlıdır. Kapıları, kayıtlı bir doğrulayıcının altında terminal grubu olarak tanımlanır. Sandbox'ta konser, sinema, maç ve konferans için kurgusal satıcılar var.",
      status: "today",
    },
    {
      stage: "Bilet",
      title: "Kişisel veri taşımayan bilet",
      body: "Satıştan sonra satıcı bileti cüzdana verir: etkinlik, başlangıç ve bitiş saati, mekân, organizatör, bilet sınıfı ve varsa koltuk. Ad ya da kimlik numarası için alan yoktur. Bilet telefondaki bir anahtara bağlıdır.",
      status: "today",
    },
    {
      stage: "İlk gösterim",
      title: "Kapının doğrulayıcısı bileti bir kez denetler",
      body: "Ziyaretçi bileti kapının doğrulayıcısına bir kez gösterir. İstek imzalıdır ve cüzdan kimin istediğini gösterir. Yalnız etkinlik kodu ve bilet sınıfı istenir. Doğrulayıcı imzayı, satıcının güven listesinde ve bilet vermeye yetkili olduğunu, biletin iptal edilmediğini ve kullanılmadığını denetler.",
      status: "today",
    },
    {
      stage: "Kapı",
      title: "Kapıda 60 saniyelik geçiş kartı",
      body: "Bu denetimden sonra cüzdan kapıda imzalı bir karekod gösterir. Geçiş kartı 60 saniye geçerlidir ve kişisel veri taşımaz; süresi dolmuş bir ekran görüntüsü işe yaramaz.",
      status: "today",
    },
    {
      stage: "Tek kullanım",
      title: "İlk geçiş bileti tüketir",
      body: "Geçişte bilet durum listesinde kullanıldı olarak işaretlenir. Aynı biletle ikinci deneme, aynı karekodla da yeni bir karekodla da reddedilir. Denetim tamamlanamazsa sonuç “doğrulanamadı” olur ve bu hiçbir zaman geçiş sayılmaz.",
      status: "today",
    },
    {
      stage: "İade ve iptal",
      title: "İptal edilen bilet geçmez",
      body: "Bilet iade edildiğinde ya da etkinlik iptal olduğunda satıcı bileti iptal eder ve kapı onu reddeder. İptal düzeneği sandbox sahnelerinde diplomayla sınanır; bilet için sandbox portalında denemeye hazır, iptal edilmiş bir bilet örneği vardır.",
      status: "today",
    },
    {
      stage: "Çevrim dışı ve kapı grubu",
      title: "Çevrim dışı doğrulama ve ortak “kullanıldı” listesi",
      body: "Kural kitabı kapı için iki şey daha tanımlar: terminal 60 saniyelik geçiş kartını bağlantı olmadan doğrular ve aynı terminal grubundaki kapılar ortak bir kullanılan biletler listesi tutar; böylece ikinci geçiş hangi kapıda denenirse denensin durdurulur. İkisi de sandbox'ta henüz uçtan uca kanıtlanmadı; oradaki denetim çevrim içi ve tek kapıyla yapılır.",
      status: "design",
    },
    {
      stage: "Devir",
      title: "Bileti devretmek: iptal ve yeniden verme",
      body: "Bilet bir telefondan ötekine aktarılmaz. Kural kitabında devir, satıcının eski bileti iptal edip yeni telefona yeni bilet vermesidir. Bu, sandbox'ta ayrı bir akış olarak çalıştırılmadı.",
      status: "design",
    },
    {
      stage: "Yaş kontrolü",
      title: "18 yaşından büyük mü? Kimlik belgesine sorulan ayrı bir soru",
      body: "Bilet yaş hakkında bir şey söylemez. Yaş sınırı olan bir etkinlik, kimlik belgesine tek soru sorar: 18 yaşından büyük mü, evet ya da hayır; doğum tarihi paylaşılmaz. Sandbox'ta bu soru örnek kişinin kimlik belgesine sorulabilir, ama kapı denetiminin parçası değildir. Gerçek ağda kimlik belgesi verilmez. Aynı ispatın sıfır bilgi sürümünde doğrulayıcı tarafı hazır; telefon tarafı cihazda denenmedi.",
      status: "design",
    },
    {
      stage: "Sırada",
      title: "Gerçek ağ ve Bluetooth ile gösterim",
      body: "Gerçek ağda kapı politikası tanımlı değil ve katılmış bilet satıcısı yok. Belgeyi yakın mesafede Bluetooth ile gösterme kodlandı, cihaz testi bekliyor. İsimli bilet ayrı bir kimlik kontrolü gerektirir; bunun için gereken kimlik belgesini gerçek ağ vermiyor.",
      status: "later",
    },
  ],
  networkTitle: "Ağ buna ne katar",
  networkLead:
    "Bir biletin üstüne karekod basmayı herkes yapabilir. Zor sorular şunlardır: kapı kimin biletini kabul edecek ve hangi kapı sorabilecek? Ağın işi budur.",
  network: [
    {
      k: "Satıcıların imzalı listesi",
      v: "Kapının satıcıyı önceden tanıması gerekmez. Satıcının kaydı ve sertifikası herkesin okuyabildiği imzalı bir güven listesinde durur; listede olmayan bir satıcının bileti doğrulanmaz.",
    },
    {
      k: "Kapılar da kayıtlı",
      v: "Terminal, kayıtlı bir doğrulayıcının altındaki bir terminal grubuna aittir. İmzalı liste kapıları işleten kurumu yazar. Grubu listeden çıkan kapı reddedilir.",
    },
    {
      k: "İptal ve “kullanıldı” tek listede",
      v: "Yayımlanan aynı durum listesi ikisini de taşır: iptal edilen bileti ve geçişi yapılmış bileti. Liste, değişiklik olmasa da sabit aralıkla yayımlanır.",
    },
    {
      k: "Ağ girişi görmez",
      v: "Bilet ziyaretçinin cüzdanından kapıya gider. Güven listelerinde kişiler değil kurumlar yer alır; ağ ziyaretçilerin kaydını tutmaz, kimin hangi etkinliğe girdiğini öğrenmez.",
    },
    {
      k: "Kişiye değil telefona bağlı",
      v: "Bilet telefondaki bir anahtara bağlıdır. Organizatör bileti verir ve kapıyı da işletir; bu yüzden bir geçişi kendi satış kaydıyla eşleyebilir. Biletin kendisi ona bir ad vermez.",
    },
    {
      k: "Açık standart, açık kaynak",
      v: "SD-JWT VC, OpenID4VCI ve OpenID4VP, Token Status List, X.509 ve imzalı güven listeleri: AB cüzdanının yapı taşları. Paketler Apache-2.0 lisanslıdır.",
    },
  ],
  connectTitle: "Bilet sisteminize nasıl oturur",
  connectLead: "Bilet satışı ve ödeme olduğu yerde kalır. Cüzdandaki bilet, bileti teslim etmenin ve denetlemenin yeni bir yoludur.",
  connectHead: { yours: "Sizde olan", how: "Nasıl bağlanır" },
  connect: [
    {
      k: "Bilet satış sistemi",
      v: "Satıştan sonra karekod ya da bağlantı olarak tek kullanımlık bir teklif oluşturursunuz. Ziyaretçi cüzdanıyla açar ve bilet gelir.",
    },
    {
      k: "Kendi bilet numaranız",
      v: "Sizin kaydınızda kalır. Bilet yalnız özetini taşır; siz onu kendi kaydınızla eşlersiniz.",
    },
    {
      k: "Kapı terminalleri",
      v: "Terminaller, kayıtlı doğrulayıcınızın altında bir grup olarak tanımlanır. Her terminal, grubu için verilmiş anahtarla kendini tanıtır.",
    },
    {
      k: "İade ve iptaller",
      v: "Bileti iptal edersiniz; yayımlanan durum listesi değişikliği bütün kapılara taşır.",
    },
    {
      k: "İmza anahtarı",
      v: "Biletlerinizi imzalayan anahtar sizindir. Ağ hiçbir kurumun imza anahtarını tutmaz.",
    },
  ],
  startTitle: "Küçük başlayın",
  startLead: "Çalıştığını görmek için sözleşme gerekmez.",
  start: [
    {
      k: "1 · Deneyin",
      v: "Sandbox'ta bir örnek kişi seçin, kurgusal bir satıcıdan bilet alın ve bilet kapısını açın. Denemek için iptal edilmiş bir bilet de var. Sandbox'a bağlı bir cüzdan gerekir.",
    },
    {
      k: "2 · Sınıflara ve kapılara karar verin",
      v: "Bilet sınıflarınızı ve hangi kapıların denetleyeceğini yazın. Kapıda yalnız etkinlik kodu ve bilet sınıfı istenir.",
    },
    {
      k: "3 · Belge veren olarak katılın, kapılarınızı kaydedin",
      v: "Satıcı bilet türü için belge veren olarak katılır; kapılar bir doğrulayıcının altında kaydedilir. Gerekenler katılım sayfasında yazıyor.",
    },
    {
      k: "4 · Gerçek ağ",
      v: "Gerçek ağa katılmış bilet satıcısı yok ve orada kapı politikası tanımlı değil. O güne kadar akış sandbox'ta denenir.",
    },
  ],
  shopLabel: "Bilet kapısını açın",
  statusTitle: "Ne hazır, ne değil",
  readyLabel: "Bugün sandbox'ta çalışıyor",
  ready: [
    "etkinlik bileti türü, kural kitabıyla birlikte herkese açık katalogda",
    "kurgusal satıcıların cüzdana verdiği, kişisel veri taşımayan biletler: konser, sinema, maç, konferans",
    "kapı denetimi: yalnız etkinlik kodu ve bilet sınıfı; 60 saniyelik geçiş kartı; ikinci geçiş reddedilir",
    "iptal edilmiş bilet reddedilir",
    "belge verme ve doğrulama için açık kaynak paketler",
  ],
  notYetLabel: "Tasarım ya da henüz yok",
  notYet: [
    "gerçek ağa katılmış organizatör ya da bilet satıcısı yok; bu yüzden gerçek bilet de yok",
    "gerçek ağda kapı politikası tanımlı değil; oradaki tek kayıtlı doğrulayıcı Tamga Verify",
    "gerçek ağda kimlik belgesi verilmez; bu yüzden yaş kontrolü ya da isimli bilet orada yapılamaz",
    "terminalin geçiş kartını çevrim dışı doğrulaması ve aynı gruptaki kapıların ortak “kullanıldı” listesi: kural kitabında tanımlı, sandbox'ta kanıtlanmadı",
    "bilet devri (iptal ve yeniden verme): kural kitabında tanımlı, ayrı bir akış olarak çalıştırılmadı",
    "etkinlikte 18 yaş kontrolü: yaş sorusu sandbox'ta örnek kişinin kimlik belgesine sorulabilir; kapıya bağlı değil",
    "sıfır bilgi yaş ispatı: doğrulayıcı tarafı hazır, telefon tarafı cihazda denenmedi",
    "yakın mesafede Bluetooth ile gösterim kodlandı, cihaz testi bekliyor",
    "Tamga Wallet uygulama mağazalarında değil",
  ],
  faqTitle: "Sık sorulanlar",
  faq: [
    {
      q: "Bilette ziyaretçinin adı var mı?",
      a: "Hayır. Bilette ad, kimlik numarası ya da iletişim bilgisi için alan yoktur. Bilet etkinliği, mekânı ve bilet sınıfını anlatır ve telefondaki bir anahtara bağlıdır.",
    },
    {
      q: "Ekran görüntüsünün paylaşılmasını ne engeller?",
      a: "Bilet verildiği telefona bağlıdır. Geçiş kartı 60 saniye geçerlidir ve ilk geçiş bileti kullanıldı olarak işaretler; aynı kodla ya da yeni kodla ikinci geçiş reddedilir. Süresi dolmuş bir ekran görüntüsü işe yaramaz.",
    },
    {
      q: "Kapının internete ihtiyacı var mı?",
      a: "Kural kitabına göre terminal karekodu çevrim dışı doğrular ve aynı gruptaki kapılar ortak bir kullanılan biletler listesi tutar. Bu kısım tasarımdır: bugün sandbox'ta denetim çevrim içi yapılır ve aynı biletle ikinci geçiş reddedilir.",
    },
    {
      q: "İsimli bilet ve yaş sınırı olan etkinlik ne olacak?",
      a: "İkisi de biletin parçası değil, bir kimlik belgesine sorulan ayrı bir sorudur. Bu bir tasarımdır. Sandbox'ta yaş sorusu örnek kişinin kimlik belgesine sorulabilir; gerçek ağda kimlik belgesi verilmez.",
    },
    {
      q: "Ağ ziyaretçilerimiz hakkında ne öğrenir?",
      a: "Hiçbir şey. Güven listelerinde kişiler değil kurumlar yer alır; ağ kimin hangi etkinliğe girdiğini öğrenmez.",
    },
    {
      q: "Bunu bugün gerçek bir etkinlikte kullanabilir miyiz?",
      a: "Henüz değil. Gerçek ağa katılmış bilet satıcısı yok ve orada kapı politikası tanımlı değil. Akışın tamamı sandbox'ta uydurma kişilerle denenebilir.",
    },
    {
      q: "Bu bir bilet satış ürünü mü?",
      a: "Hayır. Tamga Network bir güven ağıdır: kurallar, imzalı güven listeleri ve açık kaynak yazılım. Bilet ya da hizmet satmaz, cüzdan işletmez.",
    },
  ],
  closing: {
    title: "Cüzdanda duran biletler mi planlıyorsunuz?",
    body: "Kim olduğunuzu ve ne tür etkinlikler düzenlediğinizi yazın. Bilet veren kurum olarak katılımın neler gerektirdiğini yazarak dönüyoruz.",
    button: "Bize yazın",
    mail: "partners@tamga.network",
    subject: "Etkinlikler için Tamga Network",
  },
};

const tk: EducationContent = {
  meta: {
    title: "Çäreler we biletler: adamy däl, özüni subut edýän bilet",
    description:
      "Tamga Network guramaçylara, bilet satyjylaryna we meýdançalara näme berýär: myhmanyň gapjygynda, şahsy maglumatsyz we gapyda bir gezek ulanylýan bilet. Şu gün sandbox-da işleýär.",
  },
  eyebrow: "Çäreler we biletler",
  title: "Bilet gapjykda, gapyda bir geçiş, şahsy maglumat ýok",
  lead: "Satyjy bileti myhmanyň gapjygyna berýär. Gapy iki zady bilýär: haýsy çäre we haýsy bilet synpy. Biletde at ýok. Ilkinji geçiş bileti sarp edýär; şol bir bilet bilen ikinji synanyşyk ret edilýär. Bu akym şu gün sandbox-da, toslama bilet satyjylary bilen işleýär.",
  cta: { try: "Sandbox-da synap görüň", join: "Tora goşulyň" },
  viewsTitle: "Bir bilet, üç garaýyş",
  views: [
    {
      who: "Guramaçy we bilet satyjysy",
      title: "Bileti özüňiz berýärsiňiz",
      items: [
        "bilet myhmanyň gapjygyna barýar we şol telefona bagly",
        "bir bilet görnüşi konserti, kinony, oýny we konferensiýany öz içine alýar",
        "pul gaýtarmak ýa-da ýatyrylan çäre: bileti ýatyrýarsyňyz, gapy ret edýär",
        "öz bilet belgiňiz siziň ýazgyňyzda galýar; bilet diňe onuň heşini göterýär",
      ],
    },
    {
      who: "Myhman",
      title: "Biletde siz barada hiç zat ýok",
      items: [
        "at ýok, şahsyýet belgisi ýok, aragatnaşyk maglumaty ýok",
        "görkezmezden öň kimiň näme soraýandygyny görýärsiňiz",
        "möhleti geçen ekran suraty peýda bermeýär: geçiş karty 60 sekunt güýjünde, bilet telefonyňyza bagly",
        "bilet saýlan gapjygyňyzda durýar",
      ],
    },
    {
      who: "Gapy we meýdança",
      title: "Bir sorag, bir geçiş",
      items: [
        "gapy diňe çäre koduny we bilet synpyny soraýar",
        "gapjyk 60 sekunt güýjünde bolan, şahsy maglumatsyz gol çekilen QR kody görkezýär",
        "şol bir bilet bilen ikinji geçiş ret edilýär",
        "oflaýn barlag we gapy toparynyň umumy “ulanylan” sanawy rulebook-da kesgitlenen; sandbox-da entek subut edilmedi",
      ],
    },
  ],
  journeyTitle: "Bir bilet, satuwdan gapa çenli",
  journeyLead:
    "Aşakdaky her ädimiň ýagdaýy ýazylan: şu gün sandbox-da başdan-aýak işleýän, rulebook-da kesgitlenen, ýöne ol ýerde entek subut edilmedik we entek ýok bolan.",
  statusLabels: { today: "Sandbox-da işleýär", later: "Entek ýok", design: "Taslama · rulebook-da kesgitlenen" },
  journey: [
    {
      stage: "Hasaba alyş",
      title: "Satyjy we onuň gapylary ynam sanawynda",
      body: "Bilet satyjysy çäre bileti görnüşine ygtyýarly beriji hökmünde hasaba alnan. Onuň gapylary hasaba alnan barlaýjynyň astynda terminal topary hökmünde kesgitlenýär. Sandbox-da konsert, kino, oýun we konferensiýa üçin toslama satyjylar bar.",
      status: "today",
    },
    {
      stage: "Bilet",
      title: "Şahsy maglumatsyz bilet",
      body: "Satuwdan soň satyjy bileti gapjyga berýär: çäre, başlanýan we gutarýan wagty, meýdança, guramaçy, bilet synpy we bar bolsa oturgyç. At ýa-da şahsyýet belgisi üçin meýdan ýok. Bilet telefondaky açara bagly.",
      status: "today",
    },
    {
      stage: "Ilkinji görkeziş",
      title: "Gapynyň barlaýjysy bileti bir gezek barlaýar",
      body: "Myhman bileti gapynyň barlaýjysyna bir gezek görkezýär. Haýyş gol çekilen we gapjyk kimiň soraýandygyny görkezýär. Diňe çäre kody we bilet synpy soralýar. Barlaýjy goly, satyjynyň ynam sanawyndadygyny we bilet bermäge ygtyýarlydygyny, biletiň ýatyrylmandygyny we ulanylmandygyny barlaýar.",
      status: "today",
    },
    {
      stage: "Gapy",
      title: "Gapyda 60 sekuntlyk geçiş karty",
      body: "Şol barlagdan soň gapjyk gapyda gol çekilen QR kody görkezýär. Geçiş karty 60 sekunt güýjünde we şahsy maglumat götermeýär; möhleti geçen ekran suraty peýda bermeýär.",
      status: "today",
    },
    {
      stage: "Bir gezek ulanmak",
      title: "Ilkinji geçiş bileti sarp edýär",
      body: "Geçişde bilet ýagdaý sanawynda ulanylan diýlip bellenýär. Şol bir bilet bilen ikinji synanyşyk şol bir QR kod bilen-de, täze QR kod bilen-de ret edilýär. Barlag tamamlanyp bilinmese, netije “barlap bolmady” bolýar we bu hiç haçan geçiş hasaplanmaýar.",
      status: "today",
    },
    {
      stage: "Pul gaýtarmak we ýatyrmak",
      title: "Ýatyrylan bilet geçmeýär",
      body: "Biletiň puly gaýtarylanda ýa-da çäre ýatyrylanda satyjy bileti ýatyrýar we gapy ony ret edýär. Ýatyrmak düzgüni sandbox sahnalarynda diplom bilen synalýar; bilet üçin sandbox portalynda synamaga taýýar ýatyrylan bilet mysaly bar.",
      status: "today",
    },
    {
      stage: "Oflaýn we gapy topary",
      title: "Oflaýn barlag we umumy “ulanylan” sanawy",
      body: "Rulebook gapy üçin ýene iki zady kesgitleýär: terminal 60 sekuntlyk geçiş kartyny birikmesiz barlaýar we şol bir terminal toparynyň gapylary ulanylan biletleriň umumy sanawyny ýöredýär; şeýdip ikinji geçiş haýsy gapyda synalsa-da saklanýar. Ikisi hem sandbox-da entek başdan-aýak subut edilmedi; ol ýerdäki barlag onlaýn we bir gapy bilen geçirilýär.",
      status: "design",
    },
    {
      stage: "Geçirmek",
      title: "Bileti başga birine bermek: ýatyrmak we täzeden bermek",
      body: "Bilet bir telefondan beýlekisine geçirilmeýär. Rulebook-da geçirmek satyjynyň köne bileti ýatyryp, täze telefona täze bilet bermegidir. Bu sandbox-da aýratyn akym hökmünde işledilmedi.",
      status: "design",
    },
    {
      stage: "Ýaş barlagy",
      title: "18 ýaşdan ulumy? Şahsyýet resminamasyna berilýän aýratyn sorag",
      body: "Bilet ýaş barada hiç zat aýtmaýar. Ýaş çägi bolan çäre şahsyýet resminamasyna ýeke sorag berýär: 18 ýaşdan ulumy, hawa ýa-da ýok; doglan senesi paýlaşylmaýar. Sandbox-da bu soragy mysal adamyň şahsyýet resminamasyna berip bolýar, ýöne ol gapy barlagynyň bölegi däl. Hakyky torda şahsyýet resminamasy berilmeýär. Şol subutnamanyň nol bilimli görnüşinde barlaýjy tarapy taýýar; telefon tarapy enjamda synalmady.",
      status: "design",
    },
    {
      stage: "Nobatda",
      title: "Hakyky tor we Bluetooth bilen görkeziş",
      body: "Hakyky torda gapy syýasaty kesgitlenmedik we goşulan bilet satyjysy ýok. Resminamany ýakyn aralykda Bluetooth bilen görkezmek kodlandy, enjam synagyna garaşýar. Atly bilet aýratyn şahsyýet barlagyny talap edýär; munuň üçin gerek şahsyýet resminamasyny hakyky tor bermeýär.",
      status: "later",
    },
  ],
  networkTitle: "Tor muňa näme goşýar",
  networkLead:
    "Biletiň üstüne QR kod çap etmegi her kim başarýar. Kyn soraglar şulardyr: gapy kimiň biletini kabul etmeli we haýsy gapy sorap biler? Toruň işi şudur.",
  network: [
    {
      k: "Satyjylaryň gol çekilen sanawy",
      v: "Gapynyň satyjyny öňünden tanamagy gerek däl. Satyjynyň ýazgysy we sertifikaty her kimiň okap bilýän gol çekilen ynam sanawynda durýar; sanawda ýok satyjynyň bileti barlagdan geçmeýär.",
    },
    {
      k: "Gapylar hem hasaba alnan",
      v: "Terminal hasaba alnan barlaýjynyň astyndaky terminal toparyna degişli. Gol çekilen sanaw gapylary işledýän guramany ýazýar. Topary sanawdan çykan gapy ret edilýär.",
    },
    {
      k: "Ýatyrmak we “ulanylan” bir sanawda",
      v: "Çap edilýän şol bir ýagdaý sanawy ikisini-de göterýär: ýatyrylan bileti we eýýäm geçen bileti. Sanaw üýtgeşme bolmasa-da kesgitli aralyk bilen çap edilýär.",
    },
    {
      k: "Tor girişi görmeýär",
      v: "Bilet myhmanyň gapjygyndan gapa gidýär. Ynam sanawlarynda adamlar däl, guramalar bar; tor myhmanlaryň ýazgysyny ýöretmeýär, kimiň haýsy çärä girendigini bilmeýär.",
    },
    {
      k: "Adama däl, telefona bagly",
      v: "Bilet telefondaky açara bagly. Guramaçy bileti berýär we gapyny hem işledýär; şonuň üçin geçişi öz satuw ýazgysy bilen deňeşdirip bilýär. Biletiň özi oňa at bermeýär.",
    },
    {
      k: "Açyk standart, açyk çeşme",
      v: "SD-JWT VC, OpenID4VCI we OpenID4VP, Token Status List, X.509 we gol çekilen ynam sanawlary: ÝB gapjygynyň gurluş bölekleri. Paketler Apache-2.0 ygtyýarnamalydyr.",
    },
  ],
  connectTitle: "Bilet ulgamyňyza nähili ornaşýar",
  connectLead: "Bilet satuwy we töleg öz ýerinde galýar. Gapjykdaky bilet bileti gowşurmagyň we barlamagyň täze ýoludyr.",
  connectHead: { yours: "Sizde bar", how: "Nähili birikýär" },
  connect: [
    {
      k: "Bilet satuw ulgamy",
      v: "Satuwdan soň QR kod ýa-da baglanyşyk görnüşinde bir gezeklik teklip döredýärsiňiz. Myhman ony gapjygy bilen açýar we bilet gelýär.",
    },
    {
      k: "Öz bilet belgiňiz",
      v: "Siziň ýazgyňyzda galýar. Bilet diňe onuň heşini göterýär; siz ony öz ýazgyňyz bilen deňeşdirýärsiňiz.",
    },
    {
      k: "Gapy terminallary",
      v: "Terminallar hasaba alnan barlaýjyňyzyň astynda topar hökmünde kesgitlenýär. Her terminal topary üçin berlen açar bilen özüni tanadýar.",
    },
    {
      k: "Pul gaýtarmak we ýatyrmak",
      v: "Bileti ýatyrýarsyňyz; çap edilýän ýagdaý sanawy üýtgeşmäni ähli gapylara ýetirýär.",
    },
    {
      k: "Gol açary",
      v: "Biletleriňize gol çekýän açar siziňkidir. Tor hiç bir guramanyň gol açaryny saklamaýar.",
    },
  ],
  startTitle: "Kiçiden başlaň",
  startLead: "Işleýändigini görmek üçin şertnama gerek däl.",
  start: [
    {
      k: "1 · Synap görüň",
      v: "Sandbox-da mysal adam saýlaň, toslama satyjydan bilet alyň we bilet gapysyny açyň. Synamak üçin ýatyrylan bilet hem bar. Sandbox-a birikdirilen gapjyk gerek.",
    },
    {
      k: "2 · Synplary we gapylary çözüň",
      v: "Bilet synplaryňyzy we haýsy gapylaryň barlajakdygyny ýazyň. Gapyda diňe çäre kody we bilet synpy soralýar.",
    },
    {
      k: "3 · Beriji hökmünde goşulyň, gapylaryňyzy hasaba aldyryň",
      v: "Satyjy bilet görnüşi üçin beriji hökmünde goşulýar; gapylar barlaýjynyň astynda hasaba alynýar. Gerek zatlar goşulmak sahypasynda ýazylan.",
    },
    {
      k: "4 · Hakyky tor",
      v: "Hakyky tora goşulan bilet satyjysy ýok we ol ýerde gapy syýasaty kesgitlenmedik. Şol güne çenli akym sandbox-da synalýar.",
    },
  ],
  shopLabel: "Bilet gapysyny açyň",
  statusTitle: "Näme taýýar, näme däl",
  readyLabel: "Şu gün sandbox-da işleýär",
  ready: [
    "çäre bileti görnüşi rulebook-y bilen bilelikde hemmelere açyk katalogda",
    "toslama satyjylaryň gapjyga berýän şahsy maglumatsyz biletleri: konsert, kino, oýun, konferensiýa",
    "gapy barlagy: diňe çäre kody we bilet synpy; 60 sekuntlyk geçiş karty; ikinji geçiş ret edilýär",
    "ýatyrylan bilet ret edilýär",
    "resminama bermek we barlamak üçin açyk çeşmeli paketler",
  ],
  notYetLabel: "Taslama ýa-da entek ýok",
  notYet: [
    "hakyky tora goşulan guramaçy ýa-da bilet satyjysy ýok; şonuň üçin hakyky bilet hem ýok",
    "hakyky torda gapy syýasaty kesgitlenmedik; ol ýerdäki ýeke-täk hasaba alnan barlaýjy Tamga Verify",
    "hakyky torda şahsyýet resminamasy berilmeýär; şonuň üçin ýaş barlagy ýa-da atly bilet ol ýerde edilip bilinmeýär",
    "terminalyň geçiş kartyny oflaýn barlamagy we şol bir toparyň gapylarynyň umumy “ulanylan” sanawy: rulebook-da kesgitlenen, sandbox-da subut edilmedi",
    "bileti geçirmek (ýatyrmak we täzeden bermek): rulebook-da kesgitlenen, aýratyn akym hökmünde işledilmedi",
    "çärede 18 ýaş barlagy: ýaş soragyny sandbox-da mysal adamyň şahsyýet resminamasyna berip bolýar; gapa bagly däl",
    "nol bilimli ýaş subutnamasy: barlaýjy tarapy taýýar, telefon tarapy enjamda synalmady",
    "ýakyn aralykda Bluetooth bilen görkeziş kodlandy, enjam synagyna garaşýar",
    "Tamga Wallet programma dükanlarynda ýok",
  ],
  faqTitle: "Köp soralýan soraglar",
  faq: [
    {
      q: "Biletde myhmanyň ady barmy?",
      a: "Ýok. Biletde at, şahsyýet belgisi ýa-da aragatnaşyk maglumaty üçin meýdan ýok. Bilet çäräni, meýdançany we bilet synpyny beýan edýär we telefondaky açara bagly.",
    },
    {
      q: "Ekran suratyny paýlaşmagyň öňüni näme alýar?",
      a: "Bilet berlen telefonyna bagly. Geçiş karty 60 sekunt güýjünde we ilkinji geçiş bileti ulanylan diýip belleýär; şol bir kod bilen ýa-da täze kod bilen ikinji geçiş ret edilýär. Möhleti geçen ekran suraty peýda bermeýär.",
    },
    {
      q: "Gapa internet gerekmi?",
      a: "Rulebook-a görä terminal QR kody oflaýn barlaýar we şol bir toparyň gapylary ulanylan biletleriň umumy sanawyny ýöredýär. Bu bölek taslamadyr: şu gün sandbox-da barlag onlaýn geçirilýär we şol bir bilet bilen ikinji geçiş ret edilýär.",
    },
    {
      q: "Atly bilet we ýaş çägi bolan çäre näme bolar?",
      a: "Ikisi hem biletiň bölegi däl, şahsyýet resminamasyna berilýän aýratyn sorag. Bu taslamadyr. Sandbox-da ýaş soragyny mysal adamyň şahsyýet resminamasyna berip bolýar; hakyky torda şahsyýet resminamasy berilmeýär.",
    },
    {
      q: "Tor biziň myhmanlarymyz barada näme bilýär?",
      a: "Hiç zat. Ynam sanawlarynda adamlar däl, guramalar bar; tor kimiň haýsy çärä girendigini bilmeýär.",
    },
    {
      q: "Muny şu gün hakyky çärede ulanyp bilerismi?",
      a: "Entek däl. Hakyky tora goşulan bilet satyjysy ýok we ol ýerde gapy syýasaty kesgitlenmedik. Akymyň hemmesini sandbox-da toslama adamlar bilen synap bolýar.",
    },
    {
      q: "Bu bilet satuw önümimi?",
      a: "Ýok. Tamga Network ynam torudyr: düzgünler, gol çekilen ynam sanawlary we açyk çeşmeli programma. Bilet ýa-da hyzmat satmaýar, gapjyk işletmeýär.",
    },
  ],
  closing: {
    title: "Gapjykda durýan biletleri meýilleşdirýärsiňizmi?",
    body: "Kimdigiňizi we nähili çäreler geçirýändigiňizi ýazyň. Bilet berýän gurama hökmünde goşulmagyň nämeleri talap edýändigini ýazyp jogap berýäris.",
    button: "Bize ýazyň",
    mail: "partners@tamga.network",
    subject: "Çäreler üçin Tamga Network",
  },
};

const az: EducationContent = {
  meta: {
    title: "Tədbirlər və biletlər: şəxsi yox, özünü sübut edən bilet",
    description:
      "Tamga Network təşkilatçılara, bilet satıcılarına və məkanlara nə verir: ziyarətçinin rəqəmsal cüzdanında, fərdi məlumat daşımayan və girişdə bir dəfə istifadə olunan bilet. Bu gün sandbox-da işləyir.",
  },
  eyebrow: "Tədbirlər və biletlər",
  title: "Bilet cüzdanda, girişdə tək keçid, fərdi məlumat yoxdur",
  lead: "Satıcı bileti ziyarətçinin rəqəmsal cüzdanına verir. Giriş iki şeyi öyrənir: hansı tədbir və hansı bilet sinfi. Biletdə ad yoxdur. İlk keçid bileti istifadə edir; eyni biletlə ikinci cəhd rədd edilir. Bu axın bu gün sandbox-da, uydurma bilet satıcıları ilə işləyir.",
  cta: { try: "Sandbox-da sınayın", join: "Şəbəkəyə qoşulun" },
  viewsTitle: "Bir bilet, üç baxış",
  views: [
    {
      who: "Təşkilatçı və bilet satıcısı",
      title: "Bileti özünüz verirsiniz",
      items: [
        "bilet ziyarətçinin rəqəmsal cüzdanına gedir və həmin telefona bağlıdır",
        "bir bilet növü konserti, kinonu, oyunu və konfransı əhatə edir",
        "geri qaytarma və ya ləğv edilmiş tədbir: bileti ləğv edirsiniz, giriş rədd edir",
        "öz bilet nömrəniz sizin qeydlərinizdə qalır; bilet yalnız onun heşini daşıyır",
      ],
    },
    {
      who: "Ziyarətçi",
      title: "Biletdə sizin haqqınızda heç nə yoxdur",
      items: [
        "ad yoxdur, şəxsiyyət nömrəsi yoxdur, əlaqə məlumatı yoxdur",
        "göstərməzdən əvvəl kimin nə istədiyini görürsünüz",
        "vaxtı keçmiş ekran görüntüsü fayda vermir: keçid kartı 60 saniyə etibarlıdır, bilet telefonunuza bağlıdır",
        "bilet seçdiyiniz rəqəmsal cüzdanda durur",
      ],
    },
    {
      who: "Giriş və məkan",
      title: "Bir sual, bir keçid",
      items: [
        "giriş yalnız tədbir kodunu və bilet sinfini istəyir",
        "rəqəmsal cüzdan 60 saniyə etibarlı olan, fərdi məlumat daşımayan imzalı QR kod göstərir",
        "eyni biletlə ikinci keçid rədd edilir",
        "oflayn yoxlama və giriş qrupunun ortaq “istifadə olunub” siyahısı rulebook-da müəyyən edilib; sandbox-da hələ sübut olunmayıb",
      ],
    },
  ],
  journeyTitle: "Bir bilet, satışdan girişə qədər",
  journeyLead:
    "Aşağıdakı hər addımın vəziyyəti yazılıb: bu gün sandbox-da başdan-sona işləyən, rulebook-da müəyyən edilən, lakin orada hələ sübut olunmayan və hələ olmayan.",
  statusLabels: { today: "Sandbox-da işləyir", later: "Hələ yoxdur", design: "Layihə · rulebook-da müəyyən edilib" },
  journey: [
    {
      stage: "Qeydiyyat",
      title: "Satıcı və girişləri etibar siyahısındadır",
      body: "Bilet satıcısı tədbir bileti növünə səlahiyyətli sənədi verən qurum kimi qeydiyyatdadır. Onun girişləri qeydiyyatlı yoxlayan tərəfin altında terminal qrupu kimi müəyyən edilir. Sandbox-da konsert, kino, oyun və konfrans üçün uydurma satıcılar var.",
      status: "today",
    },
    {
      stage: "Bilet",
      title: "Fərdi məlumatsız bilet",
      body: "Satışdan sonra satıcı bileti rəqəmsal cüzdana verir: tədbir, başlama və bitmə vaxtı, məkan, təşkilatçı, bilet sinfi və varsa yer. Ad və ya şəxsiyyət nömrəsi üçün sahə yoxdur. Bilet telefondakı açara bağlıdır.",
      status: "today",
    },
    {
      stage: "İlk təqdimat",
      title: "Girişin yoxlayan tərəfi bileti bir dəfə yoxlayır",
      body: "Ziyarətçi bileti girişin yoxlayan tərəfinə bir dəfə göstərir. Sorğu imzalıdır və rəqəmsal cüzdan kimin istədiyini göstərir. Yalnız tədbir kodu və bilet sinfi istənilir. Yoxlayan tərəf imzanı, satıcının etibar siyahısında olduğunu və bilet verməyə səlahiyyətli olduğunu, biletin ləğv edilmədiyini və istifadə olunmadığını yoxlayır.",
      status: "today",
    },
    {
      stage: "Giriş",
      title: "Girişdə 60 saniyəlik keçid kartı",
      body: "Həmin yoxlamadan sonra rəqəmsal cüzdan girişdə imzalı QR kod göstərir. Keçid kartı 60 saniyə etibarlıdır və fərdi məlumat daşımır; vaxtı keçmiş ekran görüntüsü fayda vermir.",
      status: "today",
    },
    {
      stage: "Birdəfəlik istifadə",
      title: "İlk keçid bileti istifadə edir",
      body: "Keçid zamanı bilet ləğv siyahısında istifadə olunmuş kimi qeyd edilir. Eyni biletlə ikinci cəhd həm eyni QR kodla, həm də yeni QR kodla rədd edilir. Yoxlama tamamlana bilməzsə, nəticə “yoxlamaq mümkün olmadı” olur və bu heç vaxt keçid sayılmır.",
      status: "today",
    },
    {
      stage: "Geri qaytarma və ləğv",
      title: "Ləğv edilmiş bilet keçmir",
      body: "Bilet geri qaytarıldıqda və ya tədbir ləğv edildikdə satıcı bileti ləğv edir və giriş onu rədd edir. Ləğv mexanizmi sandbox səhnələrində diplomla sınanır; bilet üçün sandbox portalında sınamağa hazır ləğv edilmiş bilet nümunəsi var.",
      status: "today",
    },
    {
      stage: "Oflayn və giriş qrupu",
      title: "Oflayn yoxlama və ortaq “istifadə olunub” siyahısı",
      body: "Rulebook giriş üçün daha iki şeyi müəyyən edir: terminal 60 saniyəlik keçid kartını bağlantı olmadan yoxlayır və eyni terminal qrupunun girişləri istifadə olunmuş biletlərin ortaq siyahısını aparır; beləliklə ikinci keçid hansı girişdə sınansa da dayandırılır. Hər ikisi sandbox-da hələ başdan-sona sübut olunmayıb; oradakı yoxlama onlayn və bir girişlə aparılır.",
      status: "design",
    },
    {
      stage: "Ötürmə",
      title: "Bileti başqasına vermək: ləğv və yenidən vermə",
      body: "Bilet bir telefondan digərinə ötürülmür. Rulebook-da ötürmə satıcının köhnə bileti ləğv edib yeni telefona yeni bilet verməsidir. Bu, sandbox-da ayrıca axın kimi işlədilməyib.",
      status: "design",
    },
    {
      stage: "Yaş yoxlaması",
      title: "18 yaşdan böyükdür? Şəxsiyyət sənədinə verilən ayrıca sual",
      body: "Bilet yaş haqqında heç nə demir. Yaş məhdudiyyəti olan tədbir şəxsiyyət sənədinə tək sual verir: 18 yaşdan böyükdür, bəli və ya xeyr; doğum tarixi paylaşılmır. Sandbox-da bu sualı nümunə şəxsin şəxsiyyət sənədinə vermək olar, lakin o, giriş yoxlamasının hissəsi deyil. Həqiqi şəbəkədə şəxsiyyət sənədi verilmir. Eyni sübutun sıfır bilik versiyasında yoxlayan tərəf hazırdır; telefon tərəfi cihazda sınanmayıb.",
      status: "design",
    },
    {
      stage: "Növbədə",
      title: "Həqiqi şəbəkə və Bluetooth ilə təqdimat",
      body: "Həqiqi şəbəkədə giriş siyasəti müəyyən edilməyib və qoşulmuş bilet satıcısı yoxdur. Sənədi yaxın məsafədə Bluetooth ilə göstərmək kodlaşdırılıb, cihaz sınağını gözləyir. Adlı bilet ayrıca kimlik yoxlaması tələb edir; bunun üçün lazım olan şəxsiyyət sənədini həqiqi şəbəkə vermir.",
      status: "later",
    },
  ],
  networkTitle: "Şəbəkə buna nə əlavə edir",
  networkLead:
    "Biletin üstünə QR kod çap etməyi hər kəs bacarır. Çətin suallar bunlardır: giriş kimin biletini qəbul etməlidir və hansı giriş soruşa bilər? Şəbəkənin işi budur.",
  network: [
    {
      k: "Satıcıların imzalanmış siyahısı",
      v: "Girişin satıcını əvvəlcədən tanıması lazım deyil. Satıcının qeydiyyatı və sertifikatı hər kəsin oxuya bildiyi imzalanmış etibar siyahısında durur; siyahıda olmayan satıcının bileti yoxlamadan keçmir.",
    },
    {
      k: "Girişlər də qeydiyyatdadır",
      v: "Terminal qeydiyyatlı yoxlayan tərəfin altındakı terminal qrupuna aiddir. İmzalanmış siyahı girişləri idarə edən qurumu göstərir. Qrupu siyahıdan çıxan giriş rədd edilir.",
    },
    {
      k: "Ləğv və “istifadə olunub” bir siyahıda",
      v: "Dərc olunan eyni ləğv siyahısı hər ikisini daşıyır: ləğv edilmiş bileti və artıq keçmiş bileti. Siyahı dəyişiklik olmasa da sabit aralıqla dərc olunur.",
    },
    {
      k: "Şəbəkə girişi görmür",
      v: "Bilet ziyarətçinin rəqəmsal cüzdanından girişə gedir. Etibar siyahılarında insanlar deyil, qurumlar yer alır; şəbəkə ziyarətçilərin reyestrini aparmır, kimin hansı tədbirə girdiyini öyrənmir.",
    },
    {
      k: "Şəxsə yox, telefona bağlıdır",
      v: "Bilet telefondakı açara bağlıdır. Təşkilatçı bileti verir və girişi də idarə edir; buna görə keçidi öz satış qeydi ilə tutuşdura bilər. Biletin özü ona ad vermir.",
    },
    {
      k: "Açıq standart, açıq mənbə",
      v: "SD-JWT VC, OpenID4VCI və OpenID4VP, Token Status List, X.509 və imzalanmış etibar siyahıları: Aİ rəqəmsal cüzdanının tikinti daşları. Paketlər Apache-2.0 lisenziyalıdır.",
    },
  ],
  connectTitle: "Bilet sisteminizə necə oturur",
  connectLead: "Bilet satışı və ödəniş olduğu yerdə qalır. Cüzdandakı bilet bileti çatdırmağın və yoxlamağın yeni yoludur.",
  connectHead: { yours: "Sizdə olan", how: "Necə qoşulur" },
  connect: [
    {
      k: "Bilet satış sistemi",
      v: "Satışdan sonra QR kod və ya keçid şəklində birdəfəlik təklif yaradırsınız. Ziyarətçi onu rəqəmsal cüzdanı ilə açır və bilet gəlir.",
    },
    {
      k: "Öz bilet nömrəniz",
      v: "Sizin qeydlərinizdə qalır. Bilet yalnız onun heşini daşıyır; siz onu öz qeydinizlə tutuşdurursunuz.",
    },
    {
      k: "Giriş terminalları",
      v: "Terminallar qeydiyyatlı yoxlayan tərəfinizin altında qrup kimi müəyyən edilir. Hər terminal qrupu üçün verilmiş açarla özünü tanıdır.",
    },
    {
      k: "Geri qaytarma və ləğv",
      v: "Bileti ləğv edirsiniz; dərc olunan ləğv siyahısı dəyişikliyi bütün girişlərə çatdırır.",
    },
    {
      k: "İmza açarı",
      v: "Biletlərinizi imzalayan açar sizindir. Şəbəkə heç bir qurumun imza açarını saxlamır.",
    },
  ],
  startTitle: "Kiçikdən başlayın",
  startLead: "İşlədiyini görmək üçün müqavilə lazım deyil.",
  start: [
    {
      k: "1 · Sınayın",
      v: "Sandbox-da nümunə şəxs seçin, uydurma satıcıdan bilet alın və bilet girişini açın. Sınamaq üçün ləğv edilmiş bilet də var. Sandbox-a qoşulmuş rəqəmsal cüzdan lazımdır.",
    },
    {
      k: "2 · Siniflərə və girişlərə qərar verin",
      v: "Bilet siniflərinizi və hansı girişlərin yoxlayacağını yazın. Girişdə yalnız tədbir kodu və bilet sinfi istənilir.",
    },
    {
      k: "3 · Sənədi verən qurum kimi qoşulun, girişlərinizi qeydiyyata alın",
      v: "Satıcı bilet növü üçün sənədi verən qurum kimi qoşulur; girişlər yoxlayan tərəfin altında qeydiyyata alınır. Lazım olanlar qoşulma səhifəsində yazılıb.",
    },
    {
      k: "4 · Həqiqi şəbəkə",
      v: "Həqiqi şəbəkəyə qoşulmuş bilet satıcısı yoxdur və orada giriş siyasəti müəyyən edilməyib. O vaxta qədər axın sandbox-da sınanır.",
    },
  ],
  shopLabel: "Bilet girişini açın",
  statusTitle: "Nə hazırdır, nə deyil",
  readyLabel: "Bu gün sandbox-da işləyir",
  ready: [
    "tədbir bileti növü rulebook-u ilə birlikdə hər kəsə açıq kataloqdadır",
    "uydurma satıcıların rəqəmsal cüzdana verdiyi fərdi məlumatsız biletlər: konsert, kino, oyun, konfrans",
    "giriş yoxlaması: yalnız tədbir kodu və bilet sinfi; 60 saniyəlik keçid kartı; ikinci keçid rədd edilir",
    "ləğv edilmiş bilet rədd edilir",
    "sənəd vermək və yoxlamaq üçün açıq mənbəli paketlər",
  ],
  notYetLabel: "Layihə və ya hələ yoxdur",
  notYet: [
    "həqiqi şəbəkəyə qoşulmuş təşkilatçı və ya bilet satıcısı yoxdur; buna görə həqiqi bilet də yoxdur",
    "həqiqi şəbəkədə giriş siyasəti müəyyən edilməyib; oradakı yeganə qeydiyyatlı yoxlayan tərəf Tamga Verify-dır",
    "həqiqi şəbəkədə şəxsiyyət sənədi verilmir; buna görə yaş yoxlaması və ya adlı bilet orada mümkün deyil",
    "terminalın keçid kartını oflayn yoxlaması və eyni qrupun girişlərinin ortaq “istifadə olunub” siyahısı: rulebook-da müəyyən edilib, sandbox-da sübut olunmayıb",
    "biletin ötürülməsi (ləğv və yenidən vermə): rulebook-da müəyyən edilib, ayrıca axın kimi işlədilməyib",
    "tədbirdə 18 yaş yoxlaması: yaş sualını sandbox-da nümunə şəxsin şəxsiyyət sənədinə vermək olar; girişə bağlı deyil",
    "sıfır bilik yaş sübutu: yoxlayan tərəf hazırdır, telefon tərəfi cihazda sınanmayıb",
    "yaxın məsafədə Bluetooth ilə təqdimat kodlaşdırılıb, cihaz sınağını gözləyir",
    "Tamga Wallet tətbiq mağazalarında deyil",
  ],
  faqTitle: "Tez-tez verilən suallar",
  faq: [
    {
      q: "Biletdə ziyarətçinin adı varmı?",
      a: "Xeyr. Biletdə ad, şəxsiyyət nömrəsi və ya əlaqə məlumatı üçün sahə yoxdur. Bilet tədbiri, məkanı və bilet sinfini təsvir edir və telefondakı açara bağlıdır.",
    },
    {
      q: "Ekran görüntüsünün paylaşılmasının qarşısını nə alır?",
      a: "Bilet verildiyi telefona bağlıdır. Keçid kartı 60 saniyə etibarlıdır və ilk keçid bileti istifadə olunmuş kimi qeyd edir; eyni kodla və ya yeni kodla ikinci keçid rədd edilir. Vaxtı keçmiş ekran görüntüsü fayda vermir.",
    },
    {
      q: "Girişə internet lazımdırmı?",
      a: "Rulebook-a görə terminal QR kodu oflayn yoxlayır və eyni qrupun girişləri istifadə olunmuş biletlərin ortaq siyahısını aparır. Bu hissə layihədir: bu gün sandbox-da yoxlama onlayn aparılır və eyni biletlə ikinci keçid rədd edilir.",
    },
    {
      q: "Adlı bilet və yaş məhdudiyyətli tədbir necə olacaq?",
      a: "Hər ikisi biletin hissəsi deyil, şəxsiyyət sənədinə verilən ayrıca sualdır. Bu layihədir. Sandbox-da yaş sualını nümunə şəxsin şəxsiyyət sənədinə vermək olar; həqiqi şəbəkədə şəxsiyyət sənədi verilmir.",
    },
    {
      q: "Şəbəkə ziyarətçilərimiz haqqında nə öyrənir?",
      a: "Heç nə. Etibar siyahılarında insanlar deyil, qurumlar yer alır; şəbəkə kimin hansı tədbirə girdiyini öyrənmir.",
    },
    {
      q: "Bunu bu gün həqiqi tədbirdə istifadə edə bilərikmi?",
      a: "Hələ yox. Həqiqi şəbəkəyə qoşulmuş bilet satıcısı yoxdur və orada giriş siyasəti müəyyən edilməyib. Axının hamısını sandbox-da uydurma şəxslərlə sınamaq olar.",
    },
    {
      q: "Bu bilet satışı məhsuludur?",
      a: "Xeyr. Tamga Network etibar şəbəkəsidir: qaydalar, imzalanmış etibar siyahıları və açıq mənbəli proqram. Bilet və ya xidmət satmır, rəqəmsal cüzdan işlətmir.",
    },
  ],
  closing: {
    title: "Rəqəmsal cüzdanda duran biletlər planlaşdırırsınız?",
    body: "Kim olduğunuzu və hansı tədbirləri keçirdiyinizi yazın. Bilet verən qurum kimi qoşulmağın nələr tələb etdiyini yazaraq cavab veririk.",
    button: "Bizə yazın",
    mail: "partners@tamga.network",
    subject: "Tədbirlər üçün Tamga Network",
  },
};

const content: Record<Locale, EducationContent> = { en, tr, tk, az };

export function getTicketingContent(locale: string): EducationContent {
  return content[(locale as Locale) in content ? (locale as Locale) : "en"];
}
