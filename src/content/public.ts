import type { Locale } from "@/i18n/routing";
import type { EducationContent } from "@/content/education";

/*
 * Belediye ve kamu sektörünün ayrıntı sayfası (/sectors/public): ağın bir belediyeye ya da kamu kurumuna, hemşehriye ve hizmet
 * noktasına ne sağlayabileceği. Biçim eğitim sayfasıyla aynıdır (EducationContent); görünüm ortak
 * (src/components/education-view.tsx). Bu sayfa TASARIM ağırlıklıdır: katalogda belediye ya da hak sahipliği belge türü yoktur
 * (Tamga ARF §5.2: öğrenci belgesi, diploma, Tamga kimlik belgesi ve ZK kopyası, sürücü belgesi bilgisi, e-posta ve telefon
 * belgesi, etkinlik bileti; gerçek ağda yeni belge olarak yalnız e-posta belgesi verilir). "Bugün çalışan" yalnız genel yapı
 * taşlarıdır: imzalı belge verme (ARF §2.1), seçici paylaşım ve kayıtlı doğrulayıcı (ARF §2.2), iptal (ARF §5.4), imzalı güven
 * listeleri (ARF §6), Tamga Verify; sandbox'ta "yalnız öğrenci mi" sorusu (kurgusal mağaza) aynı kalıbın örneğidir.
 * Kimlik: kişi kimlik verisi (PID) devlete ayrılmış roldür, Tamga üstlenmez, gerçek ağda boştur (ARF §1.7, §3; ADR-0098);
 * sandbox'taki temsili kimlik makamları test içindir, hiçbir devlet katılmaz ve onaylamaz (ADR-0094 K1–K2). Yeni sektör açma
 * koşulları: sektör şemaları şartnamesi §1. Kurum imza anahtarı kurumda kalır (ARF §3 rol ayrımı kuralı); bilgiler imza anında
 * kurumun kendi sisteminden okunur ve Tamga'da saklanmaz (ARF §2.1, ADR-0020).
 * Hiçbir belediye, kurum, anlaşma ya da görüşme ima edilmez; ücret, takvim, rakam yazılmaz (kamuya açık depo).
 */

const en: EducationContent = {
  meta: {
    title: "Municipal and public services: a design on building blocks that run today",
    description:
      "What Tamga Network could give a municipality or a public body: an answer to “is this person entitled?” without collecting a file. The building blocks run today; a municipal credential type does not exist yet.",
  },
  eyebrow: "Municipal and public services",
  title: "Ask whether someone is entitled, without collecting their file",
  lead: "A municipality or a public body mostly needs one answer: is this person entitled to this service? The building blocks for that answer run today: signed credentials, selective disclosure, revocation, trust lists and registered verifiers. A credential type for municipal services does not exist yet, and no public body has joined. This page keeps the two apart.",
  cta: { try: "Try the building blocks in the sandbox", join: "Join the network" },
  viewsTitle: "One answer, three points of view",
  views: [
    {
      who: "Municipality or public body",
      title: "You would issue from your own records",
      items: [
        "the credential is signed with your own key, which stays with you",
        "the data is read from your system at the moment of signing",
        "when an entitlement ends, you revoke the credential",
        "the credential type itself does not exist yet; it would be designed with you",
      ],
    },
    {
      who: "Resident",
      title: "You would show only the answer",
      items: [
        "the credential lives on your phone, in the wallet you choose",
        "you see who is asking, and for what, before you approve",
        "name, address and ID number are not part of an entitlement check",
        "the network keeps no register of residents",
      ],
    },
    {
      who: "Counter, facility, service point",
      title: "One question, within a registered scope",
      items: [
        "you register as a verifier, with a purpose and the fields you ask for",
        "you ask only “entitled: yes or no”",
        "a revoked credential is rejected",
        "“could not be verified” is its own result; it is never treated as a yes",
      ],
    },
  ],
  journeyTitle: "From your records to the counter, step by step",
  journeyLead:
    "Each step below is labelled. The first five are general building blocks that run in the sandbox today with other credential types. The last three are design.",
  statusLabels: { today: "Works in the sandbox", later: "Design · not built yet" },
  journey: [
    {
      stage: "Signed credential",
      title: "An institution issues into the person's wallet",
      body: "The institution creates a one-time offer; the person opens it with the wallet and receives a credential signed with the institution's key and bound to the phone. In the sandbox this runs with student credentials, diplomas and tickets from fictional institutions.",
      status: "today",
    },
    {
      stage: "Selective disclosure",
      title: "One answer, not the whole document",
      body: "The wallet sends only the fields that are asked for. In the sandbox a fictional shop asks only “is this person a student?”; the name and the student number are not shared. An entitlement check needs the same pattern.",
      status: "today",
    },
    {
      stage: "Registered verifier",
      title: "Who may ask, and for what",
      body: "A verifier registers its domain, its purpose and the fields it will ask for. The wallet shows them before the person approves, warns when more is asked, and refuses a request that carries no registration certificate.",
      status: "today",
    },
    {
      stage: "Revocation",
      title: "An entitlement that ends, ends everywhere",
      body: "When the issuer revokes a credential, verifiers learn it within minutes from the published status list. The verifier downloads the list; the issuer is not contacted at each check.",
      status: "today",
    },
    {
      stage: "Trust list",
      title: "A signed list of institutions",
      body: "Issuers and verifiers are named on signed trust lists that anyone can read and check. The real network publishes its lists today; no municipality or public body is on them.",
      status: "today",
    },
    {
      stage: "Credential type",
      title: "A resident card or an entitlement credential",
      body: "The public catalogue has no credential type for a resident card, a discount entitlement or a facility membership. A new sector opens only after its conditions are met: a reference model, the format, the disclosure policy, derived yes/no fields, validity and revocation, the minimum issuer class and a legal review.",
      status: "later",
    },
    {
      stage: "Identity",
      title: "Identity comes from the state, not from the network",
      body: "Tying an entitlement to a person requires knowing who the person is. The network does not issue identity: a person's identity data comes from the state or from an institution the state authorises. On the real network that role is empty and Tamga does not take it. The sandbox has representative identity authorities for testing with made-up people; no state takes part in them or endorses them.",
      status: "later",
    },
    {
      stage: "Next",
      title: "Public bodies on the list, and recognition between states",
      body: "The trust list has a separate class for public bodies; nobody is registered in it. Recognition of a credential through another state's own list depends on that state joining.",
      status: "later",
    },
  ],
  networkTitle: "What the network adds",
  networkLead:
    "Any office can issue a card with a QR code. The harder questions are whose signature a counter should trust and who may ask a resident for what. Those are the network's job.",
  network: [
    {
      k: "A signed list of institutions",
      v: "A service point does not need to know the issuing office in advance. Its registration and certificate would sit on a signed trust list anyone can read.",
    },
    {
      k: "Verifiers are registered, with a scope",
      v: "Each verifier registers which credential and which fields it asks for, and why. The resident sees that before approving.",
    },
    {
      k: "Revocation",
      v: "A revoked credential is rejected within minutes through the published status list, without a call to the office that issued it.",
    },
    {
      k: "The network does not see the exchange",
      v: "A credential goes from the person's wallet to the verifier. The trust lists contain institutions, not people; the network does not learn who showed what to whom.",
    },
    {
      k: "Identity is not the network's to give",
      v: "Person identification data is a role reserved for the state. The network leaves a place for it on each national list and does not fill it itself.",
    },
    {
      k: "Open standards, open source",
      v: "SD-JWT VC, OpenID4VCI and OpenID4VP, X.509 and signed trust lists: the building blocks of the EU wallet. The packages are Apache-2.0.",
    },
  ],
  connectTitle: "How it would fit your systems",
  connectLead: "Nothing would be replaced. Your records stay the source; the credential is a signed answer taken from them.",
  connectHead: { yours: "On your side", how: "How it would connect" },
  connect: [
    {
      k: "Resident or entitlement records",
      v: "They stay in your system. The data is read from it at the moment of signing and is not stored by Tamga.",
    },
    {
      k: "Signing key",
      v: "It is yours. The network does not hold an institution's signing key, even when the issuing service is hosted.",
    },
    {
      k: "Issuing",
      v: "With the open-source packages on your own server, or through the network's hosted issuing reference service.",
    },
    {
      k: "Counters and facilities",
      v: "The open-source verifier package on your own server, or the hosted verifier Tamga Verify.",
    },
    {
      k: "Logs",
      v: "Field names only. Field values and the position in the status list are not written to logs.",
    },
  ],
  startTitle: "Start small",
  startLead: "No agreement is needed to look at the building blocks.",
  start: [
    {
      k: "1 · See the pattern",
      v: "There is no municipal example in the sandbox. The closest one is the student discount check: a fictional shop asks only whether the person is a student, and gets nothing else. You need a wallet connected to the sandbox.",
    },
    {
      k: "2 · Pick one entitlement",
      v: "One service and one question. Write down what the service point must learn and what it must not.",
    },
    {
      k: "3 · Design the credential type",
      v: "Fields, disclosure policy, validity and revocation. A new credential type is written together with the institution that will issue it.",
    },
    {
      k: "4 · The real network",
      v: "No public body has joined. Where a service needs to know who the person is, that identity has to come from the state; the network does not provide it.",
    },
  ],
  shopLabel: "Open the student check",
  statusTitle: "What is ready, what is not",
  readyLabel: "Runs today: the general building blocks",
  ready: [
    "signed credentials issued into a wallet, tried in the sandbox with fictional institutions",
    "selective disclosure: a single yes or no without the name, as with student status in the sandbox",
    "revocation through a published status list; a revoked credential is rejected",
    "signed trust lists, published for the real network",
    "verifier registration with purpose and fields, and the wallet's warning when more is asked",
    "open-source packages and the hosted verifier Tamga Verify",
  ],
  notYetLabel: "Design, or not there yet",
  notYet: [
    "no credential type for a resident card, an entitlement or a municipal service in the public catalogue",
    "no municipality or public body has joined; no institution has joined the real network, and its only registered verifier is Tamga Verify",
    "no state identity: the network issues no identity credential on the real network, and the state's role is empty",
    "the only new credential issued on the real network today is the email credential",
    "no state has joined; recognition through other states' lists depends on those states",
    "Tamga Wallet is not in the app stores",
    "Tamga credentials are not officially recognised in the EU and do not replace an official document",
  ],
  faqTitle: "Common questions",
  faq: [
    {
      q: "Is there a municipal card on the network today?",
      a: "No. There is no credential type for it in the public catalogue and no municipality has joined. What runs today are the general building blocks, in the sandbox, with other credential types.",
    },
    {
      q: "Who would confirm the person's identity?",
      a: "Not the network. A person's identity data comes from the state or from an institution the state authorises. On the real network that role is empty today.",
    },
    {
      q: "Would the network hold a register of our residents?",
      a: "No. The trust lists contain institutions, not people. The records stay in your system, and the network does not learn who showed what to whom.",
    },
    {
      q: "Would we have to replace our systems?",
      a: "No. Your records stay the source. The data is read from them at signing, and the signing key stays with you.",
    },
    {
      q: "Can it be used for a real public service today?",
      a: "Not yet. The credential type does not exist, no public body has joined, and there is no state identity on the network. The building blocks can be tried in the sandbox with made-up people.",
    },
    {
      q: "Is this a product for municipalities?",
      a: "No. Tamga Network is a trust network: rules, signed trust lists and open-source software. It sells no service and runs no wallet.",
    },
  ],
  closing: {
    title: "Is there a service where one answer would be enough?",
    body: "Tell us who you are and which entitlement you have in mind. We reply with what designing a credential type and joining as an issuer would require.",
    button: "Write to us",
    mail: "partners@tamga.network",
    subject: "Tamga Network for public services",
  },
};

const tr: EducationContent = {
  meta: {
    title: "Belediye ve kamu hizmetleri: bugün çalışan yapı taşları üzerinde bir tasarım",
    description:
      "Tamga Network bir belediyeye ya da kamu kurumuna ne sağlayabilir: dosya toplamadan “bu kişi hak sahibi mi?” sorusunun cevabı. Yapı taşları bugün çalışıyor; belediye belge türü henüz yok.",
  },
  eyebrow: "Belediye ve kamu hizmetleri",
  title: "Kişinin dosyasını toplamadan, hak sahibi olup olmadığını sorun",
  lead: "Bir belediyenin ya da kamu kurumunun çoğu zaman tek bir cevaba ihtiyacı vardır: bu kişi bu hizmetten yararlanabilir mi? Bu cevabın yapı taşları bugün çalışıyor: imzalı belge, seçici paylaşım, iptal, güven listeleri ve kayıtlı doğrulayıcılar. Belediye hizmetleri için bir belge türü ise henüz yok ve ağa katılmış bir kamu kurumu yok. Bu sayfa ikisini ayrı tutar.",
  cta: { try: "Yapı taşlarını sandbox'ta deneyin", join: "Ağa katılın" },
  viewsTitle: "Tek cevap, üç bakış",
  views: [
    {
      who: "Belediye ya da kamu kurumu",
      title: "Belgeyi kendi kayıtlarınızdan verebilirdiniz",
      items: [
        "belge sizin anahtarınızla imzalanır; anahtar sizde kalır",
        "bilgi, imza anında sizin sisteminizden okunur",
        "hak sona erdiğinde belgeyi iptal edersiniz",
        "belge türünün kendisi henüz yok; sizinle birlikte tasarlanabilir",
      ],
    },
    {
      who: "Hemşehri",
      title: "Yalnız cevabı gösterebilirdiniz",
      items: [
        "belge telefonunuzda, seçtiğiniz cüzdanda durur",
        "onaylamadan önce kimin ne istediğini görürsünüz",
        "ad, adres ve kimlik numarası bir hak sahipliği kontrolünün parçası değildir",
        "ağ hemşehrilerin kaydını tutmaz",
      ],
    },
    {
      who: "Gişe, tesis, hizmet noktası",
      title: "Tek soru, kayıtlı kapsam içinde",
      items: [
        "amacı ve isteyeceğiniz alanlarla doğrulayıcı olarak kaydolursunuz",
        "yalnız “hak sahibi: evet ya da hayır” diye sorarsınız",
        "iptal edilmiş belge reddedilir",
        "“doğrulanamadı” ayrı bir sonuçtur; hiçbir zaman kabul sayılmaz",
      ],
    },
  ],
  journeyTitle: "Kayıtlarınızdan gişeye, adım adım",
  journeyLead:
    "Aşağıdaki her adımın durumu yazılıdır. İlk beşi, bugün sandbox'ta başka belge türleriyle çalışan genel yapı taşlarıdır. Son üçü tasarımdır.",
  statusLabels: { today: "Sandbox'ta çalışıyor", later: "Tasarım · henüz yok" },
  journey: [
    {
      stage: "İmzalı belge",
      title: "Kurum, kişinin cüzdanına belge verir",
      body: "Kurum tek kullanımlık bir teklif oluşturur; kişi cüzdanıyla açar ve kurumun anahtarıyla imzalanmış, telefona bağlı bir belge alır. Sandbox'ta bu, kurgusal kurumların öğrenci belgesi, diploma ve biletleriyle çalışıyor.",
      status: "today",
    },
    {
      stage: "Seçici paylaşım",
      title: "Belgenin tamamı değil, tek cevap",
      body: "Cüzdan yalnız istenen alanları gönderir. Sandbox'ta kurgusal bir mağaza yalnız “bu kişi öğrenci mi?” diye sorar; ad ve öğrenci numarası paylaşılmaz. Hak sahipliği kontrolü aynı kalıba ihtiyaç duyar.",
      status: "today",
    },
    {
      stage: "Kayıtlı doğrulayıcı",
      title: "Kim, neyi sorabilir",
      body: "Doğrulayıcı alan adını, amacını ve isteyeceği alanları kaydeder. Cüzdan bunları kişi onaylamadan önce gösterir, fazlası istendiğinde uyarır ve kayıt sertifikası taşımayan isteği reddeder.",
      status: "today",
    },
    {
      stage: "İptal",
      title: "Sona eren hak her yerde sona erer",
      body: "Belgeyi veren kurum iptal ettiğinde doğrulayıcılar bunu yayımlanan durum listesinden birkaç dakika içinde öğrenir. Listeyi doğrulayıcı indirir; her kontrolde kuruma ulaşılmaz.",
      status: "today",
    },
    {
      stage: "Güven listesi",
      title: "Kurumların imzalı listesi",
      body: "Belge verenler ve doğrulayıcılar, herkesin okuyup denetleyebildiği imzalı güven listelerinde yer alır. Gerçek ağ listelerini bugün yayımlıyor; listelerde belediye ya da kamu kurumu yok.",
      status: "today",
    },
    {
      stage: "Belge türü",
      title: "Belediye kartı ya da hak sahipliği belgesi",
      body: "Herkese açık katalogda belediye kartı, indirim hakkı ya da tesis üyeliği için bir belge türü yok. Yeni bir sektör ancak koşulları karşılanınca açılır: referans model, biçim, paylaşım politikası, türetilmiş evet/hayır alanları, geçerlilik ve iptal, asgari belge veren sınıfı ve hukuki inceleme.",
      status: "later",
    },
    {
      stage: "Kimlik",
      title: "Kimlik ağdan değil, devletten gelir",
      body: "Bir hakkı kişiye bağlamak, kişinin kim olduğunu bilmeyi gerektirir. Ağ kimlik vermez: kişinin kimlik verisi devletten ya da devletin yetkilendirdiği kurumdan gelir. Gerçek ağda bu rol boş ve Tamga bu rolü üstlenmiyor. Sandbox'ta, uydurma kişilerle deneme için temsili kimlik makamları var; hiçbir devlet bunlara katılmıyor ve onları onaylamıyor.",
      status: "later",
    },
    {
      stage: "Sırada",
      title: "Listede kamu kurumları ve devletler arası tanıma",
      body: "Güven listesinde kamu kurumları için ayrı bir sınıf var; bu sınıfta kayıtlı kimse yok. Bir belgenin başka bir devletin kendi listesiyle tanınması, o devletin katılımına bağlı.",
      status: "later",
    },
  ],
  networkTitle: "Ağ buna ne katar",
  networkLead:
    "Üstünde karekod olan bir kartı her kurum basabilir. Zor sorular şunlardır: gişe kimin imzasına güvenecek ve hemşehriden kim neyi isteyebilecek? Ağın işi budur.",
  network: [
    {
      k: "Kurumların imzalı listesi",
      v: "Hizmet noktasının belgeyi veren kurumu önceden tanıması gerekmez. Kurumun kaydı ve sertifikası, herkesin okuyabildiği imzalı bir güven listesinde yer alabilir; bu henüz tasarımdır.",
    },
    {
      k: "Doğrulayıcılar kayıtlı ve kapsamı belli",
      v: "Her doğrulayıcı hangi belgeyi, hangi alanları ve ne amaçla istediğini kaydeder. Hemşehri bunu onaylamadan önce görür.",
    },
    {
      k: "İptal",
      v: "İptal edilen belge, yayımlanan durum listesi sayesinde birkaç dakika içinde reddedilir; belgeyi veren kurumu aramak gerekmez.",
    },
    {
      k: "Ağ bu alışverişi görmez",
      v: "Belge kişinin cüzdanından doğrulayıcıya gider. Güven listelerinde kişiler değil kurumlar yer alır; ağ kimin neyi kime gösterdiğini öğrenmez.",
    },
    {
      k: "Kimliği ağ vermez",
      v: "Kişi kimlik verisi devlete ayrılmış bir roldür. Ağ her ulusal listede bu rol için yer ayırır ve o yeri kendisi doldurmaz.",
    },
    {
      k: "Açık standart, açık kaynak",
      v: "SD-JWT VC, OpenID4VCI ve OpenID4VP, X.509 ve imzalı güven listeleri: AB cüzdanının yapı taşları. Paketler Apache-2.0 lisanslıdır.",
    },
  ],
  connectTitle: "Sistemlerinize nasıl oturabilir",
  connectLead: "Hiçbir şeyin değiştirilmesi gerekmezdi. Kayıtlarınız kaynak olarak kalır; belge, onlardan alınan imzalı bir cevaptır.",
  connectHead: { yours: "Sizde olan", how: "Nasıl bağlanabilir" },
  connect: [
    {
      k: "Hemşehri ya da hak sahipliği kayıtları",
      v: "Sizin sisteminizde kalır. Bilgi imza anında oradan okunur ve Tamga'da saklanmaz.",
    },
    {
      k: "İmza anahtarı",
      v: "Sizindir. Belge verme hizmeti barındırılsa bile ağ hiçbir kurumun imza anahtarını tutmaz.",
    },
    {
      k: "Belge verme",
      v: "Açık kaynak paketlerle kendi sunucunuzda ya da ağın barındırılan belge verme referans hizmetiyle.",
    },
    {
      k: "Gişeler ve tesisler",
      v: "Kendi sunucunuzda açık kaynak doğrulayıcı paketi ya da barındırılan doğrulayıcı Tamga Verify.",
    },
    {
      k: "Günlükler",
      v: "Yalnız alan adları. Alan değerleri ve durum listesindeki sıra günlüklere yazılmaz.",
    },
  ],
  startTitle: "Küçük başlayın",
  startLead: "Yapı taşlarına bakmak için anlaşma gerekmez.",
  start: [
    {
      k: "1 · Kalıbı görün",
      v: "Sandbox'ta belediye örneği yok. En yakın örnek öğrenci indirimi kontrolü: kurgusal bir mağaza yalnız kişinin öğrenci olup olmadığını sorar ve başka bir şey almaz. Sandbox'a bağlı bir cüzdan gerekir.",
    },
    {
      k: "2 · Tek bir hak seçin",
      v: "Tek hizmet, tek soru. Hizmet noktasının neyi öğrenmesi, neyi öğrenmemesi gerektiğini yazın.",
    },
    {
      k: "3 · Belge türünü tasarlayın",
      v: "Alanlar, paylaşım politikası, geçerlilik ve iptal. Yeni bir belge türü, onu verecek kurumla birlikte yazılır.",
    },
    {
      k: "4 · Gerçek ağ",
      v: "Ağa katılmış bir kamu kurumu yok. Bir hizmet kişinin kim olduğunu bilmeyi gerektiriyorsa o kimlik devletten gelmelidir; ağ bunu sağlamaz.",
    },
  ],
  shopLabel: "Öğrenci kontrolünü açın",
  statusTitle: "Ne hazır, ne değil",
  readyLabel: "Bugün çalışan: genel yapı taşları",
  ready: [
    "cüzdana verilen imzalı belgeler; sandbox'ta kurgusal kurumlarla deneniyor",
    "seçici paylaşım: ad olmadan tek bir evet ya da hayır, sandbox'taki öğrencilik sorusunda olduğu gibi",
    "yayımlanan durum listesiyle iptal; iptal edilmiş belge reddedilir",
    "imzalı güven listeleri; gerçek ağ için yayımlanıyor",
    "amaç ve alanlarla doğrulayıcı kaydı; fazlası istendiğinde cüzdanın uyarısı",
    "açık kaynak paketler ve barındırılan doğrulayıcı Tamga Verify",
  ],
  notYetLabel: "Tasarım ya da henüz yok",
  notYet: [
    "herkese açık katalogda belediye kartı, hak sahipliği ya da belediye hizmeti için belge türü yok",
    "ağa katılmış belediye ya da kamu kurumu yok; gerçek ağda katılmış kurum yok, tek kayıtlı doğrulayıcı Tamga Verify",
    "devlet kimliği yok: gerçek ağda kimlik belgesi verilmez ve devletin rolü boş",
    "gerçek ağda bugün yeni belge olarak yalnız e-posta belgesi verilir",
    "katılmış bir devlet yok; başka devletlerin listeleriyle tanıma o devletlere bağlı",
    "Tamga Wallet uygulama mağazalarında değil",
    "Tamga belgeleri AB'de resmî olarak tanınmıyor ve resmî bir belgenin yerine geçmez",
  ],
  faqTitle: "Sık sorulanlar",
  faq: [
    {
      q: "Ağda bugün bir belediye kartı var mı?",
      a: "Hayır. Herkese açık katalogda böyle bir belge türü yok ve ağa katılmış bir belediye yok. Bugün çalışan, sandbox'ta başka belge türleriyle denenen genel yapı taşlarıdır.",
    },
    {
      q: "Kişinin kimliğini kim doğrulardı?",
      a: "Ağ değil. Kişinin kimlik verisi devletten ya da devletin yetkilendirdiği kurumdan gelir. Gerçek ağda bu rol bugün boş.",
    },
    {
      q: "Ağ hemşehrilerimizin kaydını tutar mıydı?",
      a: "Hayır. Güven listelerinde kişiler değil kurumlar yer alır. Kayıtlar sizin sisteminizde kalır; ağ kimin neyi kime gösterdiğini öğrenmez.",
    },
    {
      q: "Sistemlerimizi değiştirmemiz gerekir miydi?",
      a: "Hayır. Kayıtlarınız kaynak olarak kalır. Bilgi imza anında oradan okunur ve imza anahtarı sizde kalır.",
    },
    {
      q: "Bugün gerçek bir kamu hizmetinde kullanılabilir mi?",
      a: "Henüz değil. Belge türü yok, ağa katılmış kamu kurumu yok ve ağda devlet kimliği yok. Yapı taşları sandbox'ta uydurma kişilerle denenebilir.",
    },
    {
      q: "Bu belediyeler için bir ürün mü?",
      a: "Hayır. Tamga Network bir güven ağıdır: kurallar, imzalı güven listeleri ve açık kaynak yazılım. Hizmet satmaz, cüzdan işletmez.",
    },
  ],
  closing: {
    title: "Tek cevabın yeteceği bir hizmet var mı?",
    body: "Kim olduğunuzu ve aklınızdaki hakkı yazın. Bir belge türü tasarlamanın ve belge veren olarak katılmanın neler gerektireceğini yazarak dönüyoruz.",
    button: "Bize yazın",
    mail: "partners@tamga.network",
    subject: "Kamu hizmetleri için Tamga Network",
  },
};

const tk: EducationContent = {
  meta: {
    title: "Häkimlik we döwlet hyzmatlary: şu gün işleýän gurluş bölekleriniň üstünde taslama",
    description:
      "Tamga Network häkimlige ýa-da döwlet edarasyna näme berip biler: bukja ýygnamazdan “bu adamyň hukugy barmy?” soragynyň jogaby. Gurluş bölekleri şu gün işleýär; häkimlik resminama görnüşi entek ýok.",
  },
  eyebrow: "Häkimlik we döwlet hyzmatlary",
  title: "Adamyň bukjasyny ýygnamazdan, hukugynyň bardygyny soraň",
  lead: "Häkimlige ýa-da döwlet edarasyna köplenç ýeke jogap gerek: bu adam bu hyzmatdan peýdalanyp bilýärmi? Bu jogabyň gurluş bölekleri şu gün işleýär: gol çekilen resminama, saýlap paýlaşmak, ýatyrmak, ynam sanawlary we hasaba alnan barlaýjylar. Häkimlik hyzmatlary üçin resminama görnüşi bolsa entek ýok we tora goşulan döwlet edarasy ýok. Bu sahypa ikisini aýry saklaýar.",
  cta: { try: "Gurluş böleklerini sandbox-da synap görüň", join: "Tora goşulyň" },
  viewsTitle: "Bir jogap, üç garaýyş",
  views: [
    {
      who: "Häkimlik ýa-da döwlet edarasy",
      title: "Resminamany öz ýazgylaryňyzdan berip bilerdiňiz",
      items: [
        "resminama siziň açaryňyz bilen gol çekilýär; açar sizde galýar",
        "maglumat gol çekilýän pursatda siziň ulgamyňyzdan okalýar",
        "hukuk gutaranda resminamany ýatyrýarsyňyz",
        "resminama görnüşiniň özi entek ýok; siziň bilen bilelikde taslanyp bilner",
      ],
    },
    {
      who: "Ýaşaýjy",
      title: "Diňe jogaby görkezip bilerdiňiz",
      items: [
        "resminama telefonyňyzda, saýlan gapjygyňyzda durýar",
        "tassyklamazdan öň kimiň näme soraýandygyny görýärsiňiz",
        "at, salgy we şahsyýet belgisi hukuk barlagynyň bölegi däl",
        "tor ýaşaýjylaryň ýazgysyny ýöretmeýär",
      ],
    },
    {
      who: "Kassa, desga, hyzmat nokady",
      title: "Bir sorag, hasaba alnan çägiň içinde",
      items: [
        "maksat we sorajak meýdanlaryňyz bilen barlaýjy hökmünde hasaba alynýarsyňyz",
        "diňe “hukugy bar: hawa ýa-da ýok” diýip soraýarsyňyz",
        "ýatyrylan resminama ret edilýär",
        "“barlap bolmady” aýratyn netijedir; hiç haçan kabul hasaplanmaýar",
      ],
    },
  ],
  journeyTitle: "Ýazgylaryňyzdan kassa çenli, ädimme-ädim",
  journeyLead:
    "Aşakdaky her ädimiň ýagdaýy ýazylan. Ilkinji bäşisi şu gün sandbox-da beýleki resminama görnüşleri bilen işleýän umumy gurluş bölekleridir. Soňky üçüsi taslamadyr.",
  statusLabels: { today: "Sandbox-da işleýär", later: "Taslama · entek ýok" },
  journey: [
    {
      stage: "Gol çekilen resminama",
      title: "Gurama adamyň gapjygyna resminama berýär",
      body: "Gurama bir gezeklik teklip döredýär; adam ony gapjygy bilen açýar we guramanyň açary bilen gol çekilen, telefona bagly resminama alýar. Sandbox-da bu toslama guramalaryň talyp resminamasy, diplomy we biletleri bilen işleýär.",
      status: "today",
    },
    {
      stage: "Saýlap paýlaşmak",
      title: "Tutuş resminama däl, ýeke jogap",
      body: "Gapjyk diňe soralan meýdanlary iberýär. Sandbox-da toslama dükan diňe “bu adam talypmy?” diýip soraýar; at we talyp belgisi paýlaşylmaýar. Hukuk barlagyna şol bir galyp gerek.",
      status: "today",
    },
    {
      stage: "Hasaba alnan barlaýjy",
      title: "Kim nämäni sorap biler",
      body: "Barlaýjy domen adyny, maksadyny we sorajak meýdanlaryny hasaba aldyrýar. Gapjyk olary adam tassyklamazdan öň görkezýär, artykmaç soralanda duýdurýar we hasaba alyş sertifikaty bolmadyk haýyşy ret edýär.",
      status: "today",
    },
    {
      stage: "Ýatyrmak",
      title: "Gutaran hukuk hemme ýerde gutarýar",
      body: "Resminamany beren gurama ony ýatyranda barlaýjylar muny çap edilýän ýagdaý sanawyndan birnäçe minudyň içinde bilýär. Sanawy barlaýjy göçürip alýar; her barlagda gurama ýüz tutulmaýar.",
      status: "today",
    },
    {
      stage: "Ynam sanawy",
      title: "Guramalaryň gol çekilen sanawy",
      body: "Berijiler we barlaýjylar her kimiň okap we barlap bilýän gol çekilen ynam sanawlarynda durýar. Hakyky tor sanawlaryny şu gün çap edýär; sanawlarda häkimlik ýa-da döwlet edarasy ýok.",
      status: "today",
    },
    {
      stage: "Resminama görnüşi",
      title: "Ýaşaýjy kartoçkasy ýa-da hukuk resminamasy",
      body: "Hemmelere açyk katalogda ýaşaýjy kartoçkasy, arzanladyş hukugy ýa-da desga agzalygy üçin resminama görnüşi ýok. Täze pudak diňe şertleri ýerine ýetirilenden soň açylýar: salgylanma modeli, format, paýlaşmak syýasaty, getirilip çykarylan hawa/ýok meýdanlary, möhlet we ýatyrmak, berijiniň iň pes synpy we hukuk seljermesi.",
      status: "later",
    },
    {
      stage: "Şahsyýet",
      title: "Şahsyýet tordan däl, döwletden gelýär",
      body: "Hukugy adama baglamak üçin adamyň kimdigini bilmek gerek. Tor şahsyýet bermeýär: adamyň şahsyýet maglumaty döwletden ýa-da döwletiň ygtyýar beren guramasyndan gelýär. Hakyky torda bu rol boş we Tamga bu roly öz üstüne almaýar. Sandbox-da toslama adamlar bilen synag üçin wekilçilikli şahsyýet edaralary bar; hiç bir döwlet olara gatnaşmaýar we olary tassyklamaýar.",
      status: "later",
    },
    {
      stage: "Nobatda",
      title: "Sanawda döwlet edaralary we döwletleriň arasynda ykrar etmek",
      body: "Ynam sanawynda döwlet edaralary üçin aýratyn synp bar; bu synpda hasaba alnan ýok. Resminamanyň başga döwletiň öz sanawy arkaly ykrar edilmegi şol döwletiň goşulmagyna bagly.",
      status: "later",
    },
  ],
  networkTitle: "Tor muňa näme goşýar",
  networkLead:
    "Üstünde QR kody bolan kartoçkany her edara çap edip biler. Kyn soraglar şulardyr: kassa kimiň goluna ynanmaly we ýaşaýjydan kim nämäni sorap biler? Toruň işi şudur.",
  network: [
    {
      k: "Guramalaryň gol çekilen sanawy",
      v: "Hyzmat nokadynyň resminamany beren edarany öňünden tanamagy gerek däl. Onuň ýazgysy we sertifikaty her kimiň okap bilýän gol çekilen ynam sanawynda durup biler; bu entek taslamadyr.",
    },
    {
      k: "Barlaýjylar hasaba alnan we çägi belli",
      v: "Her barlaýjy haýsy resminamany, haýsy meýdanlary we näme maksat bilen soraýandygyny hasaba aldyrýar. Ýaşaýjy muny tassyklamazdan öň görýär.",
    },
    {
      k: "Ýatyrmak",
      v: "Ýatyrylan resminama çap edilýän ýagdaý sanawy arkaly birnäçe minudyň içinde ret edilýär; ony beren edara jaň etmek gerek däl.",
    },
    {
      k: "Tor bu alyş-çalşy görmeýär",
      v: "Resminama adamyň gapjygyndan barlaýja gidýär. Ynam sanawlarynda adamlar däl, guramalar bar; tor kimiň nämäni kime görkezendigini bilmeýär.",
    },
    {
      k: "Şahsyýeti tor bermeýär",
      v: "Adamyň şahsyýet maglumaty döwlete degişli roldur. Tor her milli sanawda bu rol üçin ýer goýýar we ol ýeri özi doldurmaýar.",
    },
    {
      k: "Açyk standart, açyk çeşme",
      v: "SD-JWT VC, OpenID4VCI we OpenID4VP, X.509 we gol çekilen ynam sanawlary: ÝB gapjygynyň gurluş bölekleri. Paketler Apache-2.0 ygtyýarnamalydyr.",
    },
  ],
  connectTitle: "Ulgamlaryňyza nähili ornaşyp biler",
  connectLead: "Hiç zady çalyşmak gerek bolmazdy. Ýazgylaryňyz çeşme bolup galýar; resminama olardan alnan gol çekilen jogapdyr.",
  connectHead: { yours: "Sizde bar", how: "Nähili birigip biler" },
  connect: [
    {
      k: "Ýaşaýjy ýa-da hukuk ýazgylary",
      v: "Siziň ulgamyňyzda galýar. Maglumat gol çekilýän pursatda şol ýerden okalýar we Tamga-da saklanmaýar.",
    },
    {
      k: "Gol açary",
      v: "Siziňkidir. Resminama bermek hyzmaty ýerleşdirilen bolsa-da, tor hiç bir guramanyň gol açaryny saklamaýar.",
    },
    {
      k: "Resminama bermek",
      v: "Açyk çeşmeli paketler bilen öz serweriňizde ýa-da toruň ýerleşdirilen resminama bermek salgylanma hyzmaty bilen.",
    },
    {
      k: "Kassalar we desgalar",
      v: "Öz serweriňizde açyk çeşmeli barlaýjy paketi ýa-da ýerleşdirilen barlaýjy Tamga Verify.",
    },
    {
      k: "Žurnallar",
      v: "Diňe meýdan atlary. Meýdan bahalary we ýagdaý sanawyndaky orun žurnallara ýazylmaýar.",
    },
  ],
  startTitle: "Kiçiden başlaň",
  startLead: "Gurluş böleklerine seretmek üçin ylalaşyk gerek däl.",
  start: [
    {
      k: "1 · Galyby görüň",
      v: "Sandbox-da häkimlik mysaly ýok. Iň ýakyn mysal talyp arzanladyşy barlagy: toslama dükan diňe adamyň talypdygyny ýa-da däldigini soraýar we başga zat almaýar. Sandbox-a birikdirilen gapjyk gerek.",
    },
    {
      k: "2 · Bir hukugy saýlaň",
      v: "Bir hyzmat, bir sorag. Hyzmat nokadynyň nämäni bilmelidigini we nämäni bilmeli däldigini ýazyň.",
    },
    {
      k: "3 · Resminama görnüşini taslaň",
      v: "Meýdanlar, paýlaşmak syýasaty, möhlet we ýatyrmak. Täze resminama görnüşi ony berjek gurama bilen bilelikde ýazylýar.",
    },
    {
      k: "4 · Hakyky tor",
      v: "Tora goşulan döwlet edarasy ýok. Hyzmat adamyň kimdigini bilmegi talap edýän bolsa, şol şahsyýet döwletden gelmelidir; tor muny üpjün etmeýär.",
    },
  ],
  shopLabel: "Talyp barlagyny açyň",
  statusTitle: "Näme taýýar, näme däl",
  readyLabel: "Şu gün işleýär: umumy gurluş bölekleri",
  ready: [
    "gapjyga berilýän gol çekilen resminamalar; sandbox-da toslama guramalar bilen synalýar",
    "saýlap paýlaşmak: atsyz ýeke hawa ýa-da ýok, sandbox-daky talyplyk soragynda bolşy ýaly",
    "çap edilýän ýagdaý sanawy bilen ýatyrmak; ýatyrylan resminama ret edilýär",
    "gol çekilen ynam sanawlary; hakyky tor üçin çap edilýär",
    "maksat we meýdanlar bilen barlaýjy ýazgysy; artykmaç soralanda gapjygyň duýduryşy",
    "açyk çeşmeli paketler we ýerleşdirilen barlaýjy Tamga Verify",
  ],
  notYetLabel: "Taslama ýa-da entek ýok",
  notYet: [
    "hemmelere açyk katalogda ýaşaýjy kartoçkasy, hukuk ýa-da häkimlik hyzmaty üçin resminama görnüşi ýok",
    "tora goşulan häkimlik ýa-da döwlet edarasy ýok; hakyky torda goşulan gurama ýok, ýeke-täk hasaba alnan barlaýjy Tamga Verify",
    "döwlet şahsyýeti ýok: hakyky torda şahsyýet resminamasy berilmeýär we döwletiň roly boş",
    "hakyky torda şu gün täze resminama hökmünde diňe e-poçta resminamasy berilýär",
    "goşulan döwlet ýok; beýleki döwletleriň sanawlary arkaly ykrar etmek şol döwletlere bagly",
    "Tamga Wallet programma dükanlarynda ýok",
    "Tamga resminamalary ÝB-de resmi taýdan ykrar edilmeýär we resmi resminamanyň ornuny tutmaýar",
  ],
  faqTitle: "Köp soralýan soraglar",
  faq: [
    {
      q: "Torda şu gün häkimlik kartoçkasy barmy?",
      a: "Ýok. Hemmelere açyk katalogda şeýle resminama görnüşi ýok we tora goşulan häkimlik ýok. Şu gün işleýän zat sandbox-da beýleki resminama görnüşleri bilen synalýan umumy gurluş bölekleridir.",
    },
    {
      q: "Adamyň şahsyýetini kim tassyklardy?",
      a: "Tor däl. Adamyň şahsyýet maglumaty döwletden ýa-da döwletiň ygtyýar beren guramasyndan gelýär. Hakyky torda bu rol şu gün boş.",
    },
    {
      q: "Tor biziň ýaşaýjylarymyzyň ýazgysyny ýörederdimi?",
      a: "Ýok. Ynam sanawlarynda adamlar däl, guramalar bar. Ýazgylar siziň ulgamyňyzda galýar; tor kimiň nämäni kime görkezendigini bilmeýär.",
    },
    {
      q: "Ulgamlarymyzy çalyşmaly bolardykmy?",
      a: "Ýok. Ýazgylaryňyz çeşme bolup galýar. Maglumat gol çekilýän pursatda şol ýerden okalýar we gol açary sizde galýar.",
    },
    {
      q: "Şu gün hakyky döwlet hyzmatynda ulanyp bolýarmy?",
      a: "Entek däl. Resminama görnüşi ýok, tora goşulan döwlet edarasy ýok we torda döwlet şahsyýeti ýok. Gurluş böleklerini sandbox-da toslama adamlar bilen synap bolýar.",
    },
    {
      q: "Bu häkimlikler üçin önümmi?",
      a: "Ýok. Tamga Network ynam torudyr: düzgünler, gol çekilen ynam sanawlary we açyk çeşmeli programma. Hyzmat satmaýar, gapjyk işletmeýär.",
    },
  ],
  closing: {
    title: "Ýeke jogabyň ýeterlik boljak hyzmaty barmy?",
    body: "Kimdigiňizi we göz öňünde tutýan hukugyňyzy ýazyň. Resminama görnüşini taslamagyň we beriji hökmünde goşulmagyň nämeleri talap etjekdigini ýazyp jogap berýäris.",
    button: "Bize ýazyň",
    mail: "partners@tamga.network",
    subject: "Döwlet hyzmatlary üçin Tamga Network",
  },
};

const az: EducationContent = {
  meta: {
    title: "Bələdiyyə və dövlət xidmətləri: bu gün işləyən tikinti daşları üzərində layihə",
    description:
      "Tamga Network bələdiyyəyə və ya dövlət qurumuna nə verə bilər: sənəd yığmadan “bu şəxsin hüququ varmı?” sualının cavabı. Tikinti daşları bu gün işləyir; bələdiyyə sənəd növü hələ yoxdur.",
  },
  eyebrow: "Bələdiyyə və dövlət xidmətləri",
  title: "Şəxsin sənədlərini yığmadan, hüququnun olub-olmadığını soruşun",
  lead: "Bələdiyyəyə və ya dövlət qurumuna çox vaxt tək bir cavab lazımdır: bu şəxs bu xidmətdən yararlana bilərmi? Bu cavabın tikinti daşları bu gün işləyir: imzalı sənəd, seçici paylaşım, ləğv, etibar siyahıları və qeydiyyatlı yoxlayan tərəflər. Bələdiyyə xidmətləri üçün sənəd növü isə hələ yoxdur və şəbəkəyə qoşulmuş dövlət qurumu yoxdur. Bu səhifə ikisini ayrı saxlayır.",
  cta: { try: "Tikinti daşlarını sandbox-da sınayın", join: "Şəbəkəyə qoşulun" },
  viewsTitle: "Bir cavab, üç baxış",
  views: [
    {
      who: "Bələdiyyə və ya dövlət qurumu",
      title: "Sənədi öz qeydlərinizdən verə bilərdiniz",
      items: [
        "sənəd sizin açarınızla imzalanır; açar sizdə qalır",
        "məlumat imza anında sizin sisteminizdən oxunur",
        "hüquq bitdikdə sənədi ləğv edirsiniz",
        "sənəd növünün özü hələ yoxdur; sizinlə birlikdə layihələndirilə bilər",
      ],
    },
    {
      who: "Sakin",
      title: "Yalnız cavabı göstərə bilərdiniz",
      items: [
        "sənəd telefonunuzda, seçdiyiniz rəqəmsal cüzdanda durur",
        "təsdiqləməzdən əvvəl kimin nə istədiyini görürsünüz",
        "ad, ünvan və şəxsiyyət nömrəsi hüquq yoxlamasının hissəsi deyil",
        "şəbəkə sakinlərin reyestrini aparmır",
      ],
    },
    {
      who: "Kassa, obyekt, xidmət məntəqəsi",
      title: "Bir sual, qeydiyyatdakı əhatə daxilində",
      items: [
        "məqsəd və istəyəcəyiniz sahələrlə yoxlayan tərəf kimi qeydiyyatdan keçirsiniz",
        "yalnız “hüququ var: bəli və ya xeyr” deyə soruşursunuz",
        "ləğv edilmiş sənəd rədd edilir",
        "“yoxlamaq mümkün olmadı” ayrıca nəticədir; heç vaxt qəbul sayılmır",
      ],
    },
  ],
  journeyTitle: "Qeydlərinizdən kassaya, addım-addım",
  journeyLead:
    "Aşağıdakı hər addımın vəziyyəti yazılıb. İlk beşi bu gün sandbox-da başqa sənəd növləri ilə işləyən ümumi tikinti daşlarıdır. Son üçü layihədir.",
  statusLabels: { today: "Sandbox-da işləyir", later: "Layihə · hələ yoxdur" },
  journey: [
    {
      stage: "İmzalı sənəd",
      title: "Qurum şəxsin rəqəmsal cüzdanına sənəd verir",
      body: "Qurum birdəfəlik təklif yaradır; şəxs onu rəqəmsal cüzdanı ilə açır və qurumun açarı ilə imzalanmış, telefona bağlı sənəd alır. Sandbox-da bu, uydurma qurumların tələbə sənədi, diplomu və biletləri ilə işləyir.",
      status: "today",
    },
    {
      stage: "Seçici paylaşım",
      title: "Bütün sənəd yox, tək cavab",
      body: "Rəqəmsal cüzdan yalnız istənilən sahələri göndərir. Sandbox-da uydurma mağaza yalnız “bu şəxs tələbədirmi?” deyə soruşur; ad və tələbə nömrəsi paylaşılmır. Hüquq yoxlamasına eyni qəlib lazımdır.",
      status: "today",
    },
    {
      stage: "Qeydiyyatlı yoxlayan tərəf",
      title: "Kim nəyi soruşa bilər",
      body: "Yoxlayan tərəf domen adını, məqsədini və istəyəcəyi sahələri qeydiyyata alır. Rəqəmsal cüzdan onları şəxs təsdiqləməzdən əvvəl göstərir, artıq istənildikdə xəbərdar edir və qeydiyyat sertifikatı olmayan sorğunu rədd edir.",
      status: "today",
    },
    {
      stage: "Ləğv",
      title: "Bitən hüquq hər yerdə bitir",
      body: "Sənədi verən qurum onu ləğv etdikdə yoxlayan tərəflər bunu dərc olunan ləğv siyahısından bir neçə dəqiqə ərzində öyrənir. Siyahını yoxlayan tərəf yükləyir; hər yoxlamada quruma müraciət edilmir.",
      status: "today",
    },
    {
      stage: "Etibar siyahısı",
      title: "Qurumların imzalanmış siyahısı",
      body: "Sənədi verən qurumlar və yoxlayan tərəflər hər kəsin oxuyub yoxlaya bildiyi imzalanmış etibar siyahılarında yer alır. Həqiqi şəbəkə siyahılarını bu gün dərc edir; siyahılarda bələdiyyə və ya dövlət qurumu yoxdur.",
      status: "today",
    },
    {
      stage: "Sənəd növü",
      title: "Sakin kartı və ya hüquq sənədi",
      body: "Hər kəsə açıq kataloqda sakin kartı, endirim hüququ və ya obyekt üzvlüyü üçün sənəd növü yoxdur. Yeni sektor yalnız şərtləri ödənildikdən sonra açılır: istinad modeli, format, paylaşım siyasəti, törəmə hə/yox sahələri, etibarlılıq və ləğv, sənədi verən qurumun minimum sinfi və hüquqi təhlil.",
      status: "later",
    },
    {
      stage: "Kimlik",
      title: "Kimlik şəbəkədən yox, dövlətdən gəlir",
      body: "Hüququ şəxsə bağlamaq üçün şəxsin kim olduğunu bilmək lazımdır. Şəbəkə kimlik vermir: şəxsin kimlik məlumatı dövlətdən və ya dövlətin səlahiyyət verdiyi qurumdan gəlir. Həqiqi şəbəkədə bu rol boşdur və Tamga bu rolu üzərinə götürmür. Sandbox-da uydurma şəxslərlə sınaq üçün təmsili kimlik orqanları var; heç bir dövlət onlarda iştirak etmir və onları təsdiqləmir.",
      status: "later",
    },
    {
      stage: "Növbədə",
      title: "Siyahıda dövlət qurumları və dövlətlər arasında tanınma",
      body: "Etibar siyahısında dövlət qurumları üçün ayrıca sinif var; bu sinifdə qeydiyyatda olan yoxdur. Sənədin başqa dövlətin öz siyahısı ilə tanınması həmin dövlətin qoşulmasından asılıdır.",
      status: "later",
    },
  ],
  networkTitle: "Şəbəkə buna nə əlavə edir",
  networkLead:
    "Üstündə QR kod olan kartı hər qurum çap edə bilər. Çətin suallar bunlardır: kassa kimin imzasına etibar etməlidir və sakindən kim nəyi istəyə bilər? Şəbəkənin işi budur.",
  network: [
    {
      k: "Qurumların imzalanmış siyahısı",
      v: "Xidmət məntəqəsinin sənədi verən qurumu əvvəlcədən tanıması lazım deyil. Onun qeydiyyatı və sertifikatı hər kəsin oxuya bildiyi imzalanmış etibar siyahısında yer ala bilər; bu hələ layihədir.",
    },
    {
      k: "Yoxlayan tərəflər qeydiyyatdadır və əhatəsi bəllidir",
      v: "Hər yoxlayan tərəf hansı sənədi, hansı sahələri və hansı məqsədlə istədiyini qeydiyyata alır. Sakin bunu təsdiqləməzdən əvvəl görür.",
    },
    {
      k: "Ləğv",
      v: "Ləğv edilən sənəd dərc olunan ləğv siyahısı sayəsində bir neçə dəqiqə ərzində rədd edilir; onu verən quruma zəng etmək lazım deyil.",
    },
    {
      k: "Şəbəkə bu mübadiləni görmür",
      v: "Sənəd şəxsin rəqəmsal cüzdanından yoxlayan tərəfə gedir. Etibar siyahılarında insanlar deyil, qurumlar yer alır; şəbəkə kimin nəyi kimə göstərdiyini öyrənmir.",
    },
    {
      k: "Kimliyi şəbəkə vermir",
      v: "Şəxsin kimlik məlumatı dövlətə ayrılmış roldur. Şəbəkə hər milli siyahıda bu rol üçün yer ayırır və o yeri özü doldurmur.",
    },
    {
      k: "Açıq standart, açıq mənbə",
      v: "SD-JWT VC, OpenID4VCI və OpenID4VP, X.509 və imzalanmış etibar siyahıları: Aİ rəqəmsal cüzdanının tikinti daşları. Paketlər Apache-2.0 lisenziyalıdır.",
    },
  ],
  connectTitle: "Sistemlərinizə necə otura bilər",
  connectLead: "Heç nəyi dəyişdirmək lazım olmazdı. Qeydləriniz mənbə olaraq qalır; sənəd onlardan alınan imzalı cavabdır.",
  connectHead: { yours: "Sizdə olan", how: "Necə qoşula bilər" },
  connect: [
    {
      k: "Sakin və ya hüquq qeydləri",
      v: "Sizin sisteminizdə qalır. Məlumat imza anında oradan oxunur və Tamga-da saxlanılmır.",
    },
    {
      k: "İmza açarı",
      v: "Sizindir. Sənəd vermə xidməti host edilsə belə, şəbəkə heç bir qurumun imza açarını saxlamır.",
    },
    {
      k: "Sənəd vermə",
      v: "Açıq mənbəli paketlərlə öz serverinizdə və ya şəbəkənin host edilən sənəd vermə istinad xidməti ilə.",
    },
    {
      k: "Kassalar və obyektlər",
      v: "Öz serverinizdə açıq mənbəli yoxlayıcı paketi və ya host edilən yoxlayıcı Tamga Verify.",
    },
    {
      k: "Jurnallar",
      v: "Yalnız sahə adları. Sahə dəyərləri və ləğv siyahısındakı mövqe jurnallara yazılmır.",
    },
  ],
  startTitle: "Kiçikdən başlayın",
  startLead: "Tikinti daşlarına baxmaq üçün razılaşma lazım deyil.",
  start: [
    {
      k: "1 · Qəlibi görün",
      v: "Sandbox-da bələdiyyə nümunəsi yoxdur. Ən yaxın nümunə tələbə endirimi yoxlamasıdır: uydurma mağaza yalnız şəxsin tələbə olub-olmadığını soruşur və başqa heç nə almır. Sandbox-a qoşulmuş rəqəmsal cüzdan lazımdır.",
    },
    {
      k: "2 · Bir hüququ seçin",
      v: "Bir xidmət, bir sual. Xidmət məntəqəsinin nəyi öyrənməli, nəyi öyrənməməli olduğunu yazın.",
    },
    {
      k: "3 · Sənəd növünü layihələndirin",
      v: "Sahələr, paylaşım siyasəti, etibarlılıq və ləğv. Yeni sənəd növü onu verəcək qurumla birlikdə yazılır.",
    },
    {
      k: "4 · Həqiqi şəbəkə",
      v: "Şəbəkəyə qoşulmuş dövlət qurumu yoxdur. Xidmət şəxsin kim olduğunu bilməyi tələb edirsə, həmin kimlik dövlətdən gəlməlidir; şəbəkə bunu təmin etmir.",
    },
  ],
  shopLabel: "Tələbə yoxlamasını açın",
  statusTitle: "Nə hazırdır, nə deyil",
  readyLabel: "Bu gün işləyir: ümumi tikinti daşları",
  ready: [
    "rəqəmsal cüzdana verilən imzalı sənədlər; sandbox-da uydurma qurumlarla sınanır",
    "seçici paylaşım: adsız tək bəli və ya xeyr, sandbox-dakı tələbəlik sualında olduğu kimi",
    "dərc olunan ləğv siyahısı ilə ləğv; ləğv edilmiş sənəd rədd edilir",
    "imzalanmış etibar siyahıları; həqiqi şəbəkə üçün dərc olunur",
    "məqsəd və sahələrlə yoxlayan tərəf qeydiyyatı; artıq istənildikdə rəqəmsal cüzdanın xəbərdarlığı",
    "açıq mənbəli paketlər və host edilən yoxlayıcı Tamga Verify",
  ],
  notYetLabel: "Layihə və ya hələ yoxdur",
  notYet: [
    "hər kəsə açıq kataloqda sakin kartı, hüquq və ya bələdiyyə xidməti üçün sənəd növü yoxdur",
    "şəbəkəyə qoşulmuş bələdiyyə və ya dövlət qurumu yoxdur; həqiqi şəbəkədə qoşulmuş qurum yoxdur, yeganə qeydiyyatlı yoxlayan tərəf Tamga Verify-dır",
    "dövlət kimliyi yoxdur: həqiqi şəbəkədə şəxsiyyət sənədi verilmir və dövlətin rolu boşdur",
    "həqiqi şəbəkədə bu gün yeni sənəd kimi yalnız e-poçt sənədi verilir",
    "qoşulmuş dövlət yoxdur; digər dövlətlərin siyahıları ilə tanınma həmin dövlətlərdən asılıdır",
    "Tamga Wallet tətbiq mağazalarında deyil",
    "Tamga sənədləri Aİ-də rəsmi olaraq tanınmır və rəsmi sənədi əvəz etmir",
  ],
  faqTitle: "Tez-tez verilən suallar",
  faq: [
    {
      q: "Şəbəkədə bu gün bələdiyyə kartı varmı?",
      a: "Xeyr. Hər kəsə açıq kataloqda belə sənəd növü yoxdur və şəbəkəyə qoşulmuş bələdiyyə yoxdur. Bu gün işləyən, sandbox-da başqa sənəd növləri ilə sınanan ümumi tikinti daşlarıdır.",
    },
    {
      q: "Şəxsin kimliyini kim təsdiqləyərdi?",
      a: "Şəbəkə yox. Şəxsin kimlik məlumatı dövlətdən və ya dövlətin səlahiyyət verdiyi qurumdan gəlir. Həqiqi şəbəkədə bu rol bu gün boşdur.",
    },
    {
      q: "Şəbəkə sakinlərimizin reyestrini aparardımı?",
      a: "Xeyr. Etibar siyahılarında insanlar deyil, qurumlar yer alır. Qeydlər sizin sisteminizdə qalır; şəbəkə kimin nəyi kimə göstərdiyini öyrənmir.",
    },
    {
      q: "Sistemlərimizi dəyişməli olardıqmı?",
      a: "Xeyr. Qeydləriniz mənbə olaraq qalır. Məlumat imza anında oradan oxunur və imza açarı sizdə qalır.",
    },
    {
      q: "Bu gün həqiqi dövlət xidmətində istifadə edilə bilərmi?",
      a: "Hələ yox. Sənəd növü yoxdur, şəbəkəyə qoşulmuş dövlət qurumu yoxdur və şəbəkədə dövlət kimliyi yoxdur. Tikinti daşlarını sandbox-da uydurma şəxslərlə sınamaq olar.",
    },
    {
      q: "Bu bələdiyyələr üçün məhsuldur?",
      a: "Xeyr. Tamga Network etibar şəbəkəsidir: qaydalar, imzalanmış etibar siyahıları və açıq mənbəli proqram. Xidmət satmır, rəqəmsal cüzdan işlətmir.",
    },
  ],
  closing: {
    title: "Tək cavabın kifayət edəcəyi xidmət varmı?",
    body: "Kim olduğunuzu və nəzərdə tutduğunuz hüququ yazın. Sənəd növünü layihələndirməyin və sənədi verən qurum kimi qoşulmağın nələr tələb edəcəyini yazaraq cavab veririk.",
    button: "Bizə yazın",
    mail: "partners@tamga.network",
    subject: "Dövlət xidmətləri üçün Tamga Network",
  },
};

const content: Record<Locale, EducationContent> = { en, tr, tk, az };

export function getPublicContent(locale: string): EducationContent {
  return content[(locale as Locale) in content ? (locale as Locale) : "en"];
}
