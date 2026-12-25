import type { Locale } from "@/i18n/routing";
import type { EducationContent } from "@/content/education";

/*
 * Kariyer ve işe alım sektörünün ayrıntı sayfası (/sectors/careers): ağın bir işverene, adaya ve kariyer sitesine ne sağladığı.
 * Biçim eğitim sayfasıyla aynıdır (EducationContent); görünüm ortak (src/components/education-view.tsx).
 * Kaynak: tamga-network Education Rulebook §3.2 (varsayılan gizlilik; mezuniyet teyidinde açılan dört alan), §4.5 (gösterim
 * kuralları, aşırı talep uyarısı, doğrulayıcı başına kopya), §4.6 (`job-application-degree` politikası; "doğrulanamadı" kabul
 * değildir), §4.7 (cihaza bağlılık), §6 (iptal, askı); ADR-0017 (aracı doğrulayıcıda asıl site gösterilir), ADR-0026 (kayıt
 * sertifikaları), ADR-0088 (askıdaki kurumun belgeleri); doğrulayıcı kayıt rehberi; Tamga ARF §2 (gerçek ağda katılmış
 * doğrulayıcı kurum yok, yalnız Tamga Verify kayıtlı). Bugün çalışan = sandbox'ta, kurgusal üniversite ve kurgusal işverenle.
 * Ücret, takvim, rakam, kurum ya da ortak adı yazılmaz (kamuya açık depo).
 */

const en: EducationContent = {
  meta: {
    title: "Careers and hiring: verify the degree, not the whole diploma",
    description:
      "What Tamga Network gives employers, recruiting teams and career sites: a candidate's diploma verified in seconds with four fields, without contacting the university. Runs in the sandbox today.",
  },
  eyebrow: "Careers and hiring",
  title: "Verify a candidate's degree in seconds, and see only what you need",
  lead: "The candidate shares the diploma from their own wallet. You get four answers: whether they graduated, the title of the qualification, its level, and the institution that awarded it. The grade and the date of birth are not sent. Today this runs in the sandbox, with a fictional university and a fictional employer.",
  cta: { try: "Try it in the sandbox", join: "Join as a verifier" },
  viewsTitle: "One check, three points of view",
  views: [
    {
      who: "Employer and recruiting team",
      title: "You verify it yourself",
      items: [
        "four fields: graduate, qualification title, EQF level, awarding institution",
        "a result in seconds, without a letter or a call to the university",
        "a revoked diploma, or one from a suspended institution, is rejected",
        "“could not be verified” is its own result; it is never treated as a yes",
      ],
    },
    {
      who: "Candidate",
      title: "You decide what is shared",
      items: [
        "the diploma lives on your phone, in the wallet you choose",
        "you see who is asking, and for what, before you approve",
        "your grade and date of birth are not part of the check",
        "the university does not learn where you applied",
      ],
    },
    {
      who: "Career site",
      title: "You ask on behalf of employers, by the same rules",
      items: [
        "you register as a verifier, or as an intermediary for the employers you serve",
        "the wallet shows the employer's own name and checks the request against its registration",
        "you ask only for the fields in the registered scope",
        "logs carry field names, never field values",
      ],
    },
  ],
  journeyTitle: "One diploma check, step by step",
  journeyLead:
    "Each step below is labelled: what runs end to end in the sandbox today, and what is still design.",
  statusLabels: { today: "Works in the sandbox", later: "Design · not built yet" },
  journey: [
    {
      stage: "Registration",
      title: "The employer is on the trust list",
      body: "A verifier registers its domain, the purpose of the check and the fields it will ask for. In the sandbox a fictional software company is registered for proof of graduation in a job application.",
      status: "today",
    },
    {
      stage: "Request",
      title: "A signed request the candidate can read",
      body: "The request is signed and carries the verifier's registered identity. The wallet shows who is asking, why, and for which fields. If the grade, the thesis title or the date of birth is asked for, the wallet warns the candidate; if they are outside the registered scope, the request is refused.",
      status: "today",
    },
    {
      stage: "Approval",
      title: "Four fields, nothing else",
      body: "The candidate approves and the wallet sends four fields: graduate, qualification title, EQF level and awarding institution. The grade, the thesis title and the date of birth stay closed.",
      status: "today",
    },
    {
      stage: "Verification",
      title: "Signature, issuer, authorisation, status",
      body: "The verifier checks the signature, whether the issuer is on the trust list and authorised to issue diplomas, whether the diploma has been revoked, and whether it is bound to the wallet that presents it. This runs on your own server with the open-source packages, or through Tamga Verify.",
      status: "today",
    },
    {
      stage: "Result",
      title: "Accepted, rejected, or could not be verified",
      body: "A revoked diploma is rejected. So is every diploma of an institution that is suspended, for as long as the suspension lasts. If the check cannot be completed, the result is “could not be verified”; it is not reported as invalid and it is not accepted.",
      status: "today",
    },
    {
      stage: "Next",
      title: "Proof of employment, professional membership, transcripts",
      body: "A “currently employed” credential issued by an employer, a chamber membership or a transcript are not in the public catalogue. They are new credential types, to be designed together with the institutions that would issue them.",
      status: "later",
    },
  ],
  networkTitle: "What the network adds",
  networkLead:
    "Anyone can write software that reads a diploma. The harder questions are whose signature to trust and who may ask for what. Those are the network's job.",
  network: [
    {
      k: "A signed list of issuers",
      v: "You do not need to know the university in advance. Its registration and certificate sit on a signed trust list anyone can read.",
    },
    {
      k: "Verifiers are registered, with a scope",
      v: "Each verifier registers which credential and which fields it asks for, and why. What you may ask is set by that policy, and the candidate sees it before approving.",
    },
    {
      k: "Revocation and suspension",
      v: "A revoked diploma is rejected within minutes through the published status list. The verifier downloads the list; the university never learns who checked.",
    },
    {
      k: "The network does not see the exchange",
      v: "The diploma goes from the candidate's wallet to the verifier. The network keeps no register of people and does not learn who showed what to whom. If you use the hosted verifier, it runs the check for you and writes no field values to its logs.",
    },
    {
      k: "A separate copy for each verifier",
      v: "The wallet shows each verifier its own copy of the diploma, so two employers cannot match a candidate by comparing signatures or keys.",
    },
    {
      k: "Open standards, open source",
      v: "SD-JWT VC, OpenID4VCI and OpenID4VP, X.509 and signed trust lists: the building blocks of the EU wallet. The packages are Apache-2.0.",
    },
  ],
  connectTitle: "How it fits into your hiring process",
  connectLead: "Nothing is replaced. The check is one step, added where you ask for a copy of the diploma today.",
  connectHead: { yours: "On your side", how: "How it connects" },
  connect: [
    {
      k: "Application form or applicant system",
      v: "A “verify your diploma” step that sends a signed request to the candidate's wallet. You keep the outcome instead of a scanned copy.",
    },
    {
      k: "Your own server",
      v: "The open-source verifier package runs the whole check on your side.",
    },
    {
      k: "No server of your own",
      v: "Tamga Verify, the hosted verifier, runs the check for you. The wallet still shows your name and checks your registered scope.",
    },
    {
      k: "A career site serving many employers",
      v: "The site registers as an intermediary and each employer it serves is registered as well. The candidate sees the employer's name, not only the site's.",
    },
    {
      k: "Logs",
      v: "Field names only. Field values and the position in the status list are not written to logs.",
    },
  ],
  startTitle: "Start small",
  startLead: "No contract is needed to see it work.",
  start: [
    {
      k: "1 · Try it",
      v: "In the sandbox a fictional software company checks a diploma issued by a fictional university. Try a valid, a revoked and a suspended example. You need a wallet connected to the sandbox.",
    },
    {
      k: "2 · Decide what to ask",
      v: "Write down the purpose and the fields. For proof of graduation, the four fields above are the reference policy.",
    },
    {
      k: "3 · Register as a verifier",
      v: "Domain, access certificate, purpose, fields and privacy policy. The registration guide lists every item.",
    },
    {
      k: "4 · The real network",
      v: "There are no real diplomas to verify until the first universities join. Until then the sandbox is where the flow can be exercised.",
    },
  ],
  shopLabel: "Open the diploma check",
  statusTitle: "What is ready, what is not",
  readyLabel: "Works in the sandbox today",
  ready: [
    "the diploma check for a job application, end to end, with a fictional university and a fictional employer",
    "the four-field policy: graduate, qualification title, EQF level, awarding institution; grade and date of birth are not sent",
    "a revoked diploma and the diplomas of a suspended institution are rejected",
    "verifier registration with purpose and fields, and the wallet's warning when more is asked",
    "open-source packages for verifying, and the hosted verifier Tamga Verify",
    "asking through an intermediary: the sandbox's hosted verifier opens the request on behalf of the fictional employer, and the wallet shows the employer's name",
  ],
  notYetLabel: "Design, or not there yet",
  notYet: [
    "no university has joined the real network, so there are no real diplomas to verify yet",
    "no employer or career site is registered on the real network; the only registered verifier is Tamga Verify",
    "proof of employment, professional membership and transcripts are not in the public catalogue",
    "Tamga Wallet is not in the app stores",
    "recognition of diplomas through other states' own lists depends on those states joining",
    "Tamga credentials are not officially recognised in the EU",
  ],
  faqTitle: "Common questions",
  faq: [
    {
      q: "Do we still have to contact the university?",
      a: "No. The verifier checks the university's signature, the trust list and the status list itself. The university is not contacted and does not learn that a check took place.",
    },
    {
      q: "How do we know the diploma belongs to the candidate?",
      a: "Each copy of the diploma is bound to a key in the secure hardware of the wallet it was issued to, and the presentation is signed with that key. The check does not send the candidate's name; matching the person in front of you to an identity document remains your own step.",
    },
    {
      q: "Can we also ask for the grade?",
      a: "Only if it is in your registered scope. The grade, the thesis title and the date of birth are closed by default. The wallet warns the candidate when a verifier asks for them, and refuses the request if they are outside the registered scope.",
    },
    {
      q: "What does the network learn about our candidates?",
      a: "Nothing. The trust lists contain institutions, not people, and the network does not learn who showed a diploma to whom.",
    },
    {
      q: "Can we use this in real hiring today?",
      a: "Not yet. No university has joined the real network, so there are no real diplomas to verify. The whole flow can be tried in the sandbox with made-up people.",
    },
    {
      q: "Is this a recruiting product?",
      a: "No. Tamga Network is a trust network: rules, signed trust lists and open-source software. It sells no service and runs no wallet.",
    },
  ],
  closing: {
    title: "Planning to verify diplomas in your hiring?",
    body: "Tell us who you are and what you would like to verify. We reply with what registering as a verifier requires.",
    button: "Write to us",
    mail: "partners@tamga.network",
    subject: "Tamga Network for hiring",
  },
};

const tr: EducationContent = {
  meta: {
    title: "Kariyer ve işe alım: diplomanın tamamını değil, mezuniyeti doğrulayın",
    description:
      "Tamga Network işverenlere, işe alım ekiplerine ve kariyer sitelerine ne sağlar: adayın diploması üniversiteye ulaşmadan, dört alanla, saniyeler içinde doğrulanır. Bugün sandbox'ta çalışıyor.",
  },
  eyebrow: "Kariyer ve işe alım",
  title: "Adayın mezuniyetini saniyeler içinde doğrulayın, yalnız gerekeni görün",
  lead: "Aday diplomasını kendi cüzdanından paylaşır. Siz dört cevap alırsınız: mezun mu, yeterliliğin adı, düzeyi ve belgeyi veren kurum. Not ortalaması ve doğum tarihi gönderilmez. Bu akış bugün sandbox'ta, kurgusal bir üniversite ve kurgusal bir işverenle çalışıyor.",
  cta: { try: "Sandbox'ta deneyin", join: "Doğrulayıcı olarak katılın" },
  viewsTitle: "Tek kontrol, üç bakış",
  views: [
    {
      who: "İşveren ve işe alım ekibi",
      title: "Kendiniz doğrularsınız",
      items: [
        "dört alan: mezun, yeterlilik adı, EQF düzeyi, veren kurum",
        "üniversiteye yazı ya da telefon olmadan, saniyeler içinde sonuç",
        "iptal edilmiş diploma ya da askıdaki bir kurumun diploması reddedilir",
        "“doğrulanamadı” ayrı bir sonuçtur; hiçbir zaman kabul sayılmaz",
      ],
    },
    {
      who: "Aday",
      title: "Neyin paylaşılacağına siz karar verirsiniz",
      items: [
        "diploma telefonunuzda, seçtiğiniz cüzdanda durur",
        "onaylamadan önce kimin ne istediğini görürsünüz",
        "not ortalamanız ve doğum tarihiniz bu kontrolün parçası değildir",
        "üniversite nereye başvurduğunuzu öğrenmez",
      ],
    },
    {
      who: "Kariyer sitesi",
      title: "İşverenler adına, aynı kurallarla sorarsınız",
      items: [
        "doğrulayıcı olarak ya da hizmet verdiğiniz işverenler için aracı olarak kaydolursunuz",
        "cüzdan işverenin kendi adını gösterir ve isteği onun kaydına göre denetler",
        "yalnız kayıtlı kapsamdaki alanları istersiniz",
        "günlüklere alan adları yazılır, alan değerleri yazılmaz",
      ],
    },
  ],
  journeyTitle: "Bir diploma kontrolü, adım adım",
  journeyLead:
    "Aşağıdaki her adımın durumu yazılıdır: bugün sandbox'ta uçtan uca çalışan ile henüz tasarım olan.",
  statusLabels: { today: "Sandbox'ta çalışıyor", later: "Tasarım · henüz yok" },
  journey: [
    {
      stage: "Kayıt",
      title: "İşveren güven listesinde",
      body: "Doğrulayıcı alan adını, kontrolün amacını ve isteyeceği alanları kaydeder. Sandbox'ta kurgusal bir yazılım şirketi, iş başvurusunda mezuniyet teyidi için kayıtlıdır.",
      status: "today",
    },
    {
      stage: "İstek",
      title: "Adayın okuyabildiği imzalı bir istek",
      body: "İstek imzalıdır ve doğrulayıcının kayıtlı kimliğini taşır. Cüzdan kimin, neden ve hangi alanları istediğini gösterir. Not ortalaması, tez adı ya da doğum tarihi istenirse cüzdan adayı uyarır; bunlar kayıtlı kapsamın dışındaysa istek reddedilir.",
      status: "today",
    },
    {
      stage: "Onay",
      title: "Dört alan, başka bir şey yok",
      body: "Aday onaylar ve cüzdan dört alanı gönderir: mezun, yeterlilik adı, EQF düzeyi ve veren kurum. Not ortalaması, tez adı ve doğum tarihi kapalı kalır.",
      status: "today",
    },
    {
      stage: "Doğrulama",
      title: "İmza, veren kurum, yetki, durum",
      body: "Doğrulayıcı imzayı, veren kurumun güven listesinde ve diploma vermeye yetkili olup olmadığını, diplomanın iptal edilip edilmediğini ve belgeyi sunan cüzdana bağlı olduğunu denetler. Bu, açık kaynak paketlerle kendi sunucunuzda ya da Tamga Verify ile yapılır.",
      status: "today",
    },
    {
      stage: "Sonuç",
      title: "Kabul, ret ya da doğrulanamadı",
      body: "İptal edilmiş diploma reddedilir. Askıdaki bir kurumun bütün diplomaları da askı sürdükçe reddedilir. Kontrol tamamlanamazsa sonuç “doğrulanamadı” olur; bu sonuç geçersiz diye bildirilmez, kabul de edilmez.",
      status: "today",
    },
    {
      stage: "Sırada",
      title: "Çalışma belgesi, meslek üyeliği, transkript",
      body: "İşverenin verdiği “çalışıyor” belgesi, meslek odası üyeliği ya da transkript herkese açık katalogda yok. Bunlar, verecek kurumlarla birlikte tasarlanacak yeni belge türleridir.",
      status: "later",
    },
  ],
  networkTitle: "Ağ buna ne katar",
  networkLead:
    "Diploma okuyan bir yazılımı herkes yazabilir. Zor sorular şunlardır: kimin imzasına güvenilecek ve kim neyi isteyebilecek? Ağın işi budur.",
  network: [
    {
      k: "Belge verenlerin imzalı listesi",
      v: "Üniversiteyi önceden tanımanız gerekmez. Kaydı ve sertifikası, herkesin okuyabildiği imzalı bir güven listesinde durur.",
    },
    {
      k: "Doğrulayıcılar kayıtlı ve kapsamı belli",
      v: "Her doğrulayıcı hangi belgeyi, hangi alanları ve ne amaçla istediğini kaydeder. Ne isteyebileceğiniz bu politikayla bellidir ve aday onu onaylamadan önce görür.",
    },
    {
      k: "İptal ve askı",
      v: "İptal edilen diploma, yayımlanan durum listesi sayesinde birkaç dakika içinde reddedilir. Listeyi doğrulayıcı indirir; üniversite kimin kontrol ettiğini öğrenmez.",
    },
    {
      k: "Ağ bu alışverişi görmez",
      v: "Diploma adayın cüzdanından doğrulayıcıya gider. Ağ kişilerin kaydını tutmaz, kimin neyi kime gösterdiğini öğrenmez. Barındırılan doğrulayıcıyı kullanırsanız kontrolü o sizin adınıza yapar ve günlüklerine alan değeri yazmaz.",
    },
    {
      k: "Her doğrulayıcıya ayrı kopya",
      v: "Cüzdan her doğrulayıcıya diplomanın ayrı bir kopyasını gösterir; iki işveren imza ya da anahtar karşılaştırarak adayı eşleştiremez.",
    },
    {
      k: "Açık standart, açık kaynak",
      v: "SD-JWT VC, OpenID4VCI ve OpenID4VP, X.509 ve imzalı güven listeleri: AB cüzdanının yapı taşları. Paketler Apache-2.0 lisanslıdır.",
    },
  ],
  connectTitle: "İşe alım sürecinize nasıl oturur",
  connectLead: "Hiçbir şey değiştirilmez. Kontrol, bugün diploma fotokopisi istediğiniz yere eklenen tek bir adımdır.",
  connectHead: { yours: "Sizde olan", how: "Nasıl bağlanır" },
  connect: [
    {
      k: "Başvuru formu ya da aday takip sistemi",
      v: "Adayın cüzdanına imzalı bir istek gönderen bir “diplomanı doğrula” adımı. Taranmış kopya yerine sonucu saklarsınız.",
    },
    {
      k: "Kendi sunucunuz",
      v: "Açık kaynak doğrulayıcı paketi kontrolün tamamını sizin tarafınızda yapar.",
    },
    {
      k: "Kendi sunucunuz yoksa",
      v: "Barındırılan doğrulayıcı Tamga Verify kontrolü sizin adınıza yapar. Cüzdan yine sizin adınızı gösterir ve kayıtlı kapsamınızı denetler.",
    },
    {
      k: "Birçok işverene hizmet veren kariyer sitesi",
      v: "Site aracı olarak kaydolur; hizmet verdiği her işveren de kayıtlıdır. Aday yalnız sitenin değil, işverenin adını da görür.",
    },
    {
      k: "Günlükler",
      v: "Yalnız alan adları. Alan değerleri ve durum listesindeki sıra günlüklere yazılmaz.",
    },
  ],
  startTitle: "Küçük başlayın",
  startLead: "Çalıştığını görmek için sözleşme gerekmez.",
  start: [
    {
      k: "1 · Deneyin",
      v: "Sandbox'ta kurgusal bir yazılım şirketi, kurgusal bir üniversitenin verdiği diplomayı doğrular. Geçerli, iptal edilmiş ve askıdaki örnekleri deneyin. Denemek için sandbox'a bağlı bir cüzdan gerekir.",
    },
    {
      k: "2 · Ne soracağınıza karar verin",
      v: "Amacı ve alanları yazın. Mezuniyet teyidi için yukarıdaki dört alan, örnek alınacak politikadır.",
    },
    {
      k: "3 · Doğrulayıcı olarak kaydolun",
      v: "Alan adı, erişim sertifikası, amaç, alanlar ve gizlilik politikası. Kayıt rehberi bütün maddeleri sayar.",
    },
    {
      k: "4 · Gerçek ağ",
      v: "İlk üniversiteler katılana kadar gerçek ağda doğrulanacak diploma yok. O güne kadar akış sandbox'ta denenir.",
    },
  ],
  shopLabel: "Diploma kontrolünü açın",
  statusTitle: "Ne hazır, ne değil",
  readyLabel: "Bugün sandbox'ta çalışıyor",
  ready: [
    "iş başvurusunda diploma kontrolü, kurgusal bir üniversite ve kurgusal bir işverenle uçtan uca",
    "dört alanlık politika: mezun, yeterlilik adı, EQF düzeyi, veren kurum; not ortalaması ve doğum tarihi gönderilmez",
    "iptal edilmiş diploma ve askıdaki kurumun diplomaları reddedilir",
    "amaç ve alanlarla doğrulayıcı kaydı; fazlası istendiğinde cüzdanın uyarısı",
    "doğrulama için açık kaynak paketler ve barındırılan doğrulayıcı Tamga Verify",
    "aracı üzerinden sorma: sandbox'taki barındırılan doğrulayıcı isteği kurgusal işveren adına açar, cüzdan işverenin adını gösterir",
  ],
  notYetLabel: "Tasarım ya da henüz yok",
  notYet: [
    "gerçek ağa katılmış bir üniversite yok; bu yüzden doğrulanacak gerçek diploma da yok",
    "gerçek ağda kayıtlı işveren ya da kariyer sitesi yok; tek kayıtlı doğrulayıcı Tamga Verify",
    "çalışma belgesi, meslek üyeliği ve transkript herkese açık katalogda yok",
    "Tamga Wallet uygulama mağazalarında değil",
    "diplomaların diğer devletlerin kendi listeleriyle tanınması, o devletlerin katılımına bağlı",
    "Tamga belgeleri AB'de resmî olarak tanınmıyor",
  ],
  faqTitle: "Sık sorulanlar",
  faq: [
    {
      q: "Üniversiteye yine ulaşmamız gerekir mi?",
      a: "Hayır. Doğrulayıcı üniversitenin imzasını, güven listesini ve durum listesini kendisi denetler. Üniversiteye ulaşılmaz; üniversite bir kontrol yapıldığını da öğrenmez.",
    },
    {
      q: "Diplomanın adaya ait olduğunu nereden biliriz?",
      a: "Diplomanın her kopyası, verildiği cüzdanın güvenli donanımındaki bir anahtara bağlıdır ve gösterim o anahtarla imzalanır. Bu kontrol adayın adını göndermez; karşınızdaki kişiyi bir kimlik belgesiyle eşleştirmek sizin adımınız olarak kalır.",
    },
    {
      q: "Not ortalamasını da isteyebilir miyiz?",
      a: "Yalnız kayıtlı kapsamınızdaysa. Not ortalaması, tez adı ve doğum tarihi varsayılan olarak kapalıdır. Bir doğrulayıcı bunları istediğinde cüzdan adayı uyarır; kayıtlı kapsamın dışındaysa isteği reddeder.",
    },
    {
      q: "Ağ adaylarımız hakkında ne öğrenir?",
      a: "Hiçbir şey. Güven listelerinde kişiler değil kurumlar yer alır; ağ kimin kime diploma gösterdiğini öğrenmez.",
    },
    {
      q: "Bunu bugün gerçek işe alımda kullanabilir miyiz?",
      a: "Henüz değil. Gerçek ağa katılmış bir üniversite olmadığı için doğrulanacak gerçek diploma yok. Akışın tamamı sandbox'ta uydurma kişilerle denenebilir.",
    },
    {
      q: "Bu bir işe alım ürünü mü?",
      a: "Hayır. Tamga Network bir güven ağıdır: kurallar, imzalı güven listeleri ve açık kaynak yazılım. Hizmet satmaz, cüzdan işletmez.",
    },
  ],
  closing: {
    title: "İşe alımda diploma doğrulamayı mı planlıyorsunuz?",
    body: "Kim olduğunuzu ve neyi doğrulamak istediğinizi yazın. Doğrulayıcı olarak kaydın neler gerektirdiğini yazarak dönüyoruz.",
    button: "Bize yazın",
    mail: "partners@tamga.network",
    subject: "İşe alım için Tamga Network",
  },
};

const tk: EducationContent = {
  meta: {
    title: "Karýera we işe almak: tutuş diplomy däl, uçurymlygy barlaň",
    description:
      "Tamga Network iş berijilere, işe alyş toparlaryna we karýera saýtlaryna näme berýär: dalaşgäriň diplomy uniwersitete ýüz tutman, dört meýdan bilen, sekuntlaryň içinde barlanýar. Şu gün sandbox-da işleýär.",
  },
  eyebrow: "Karýera we işe almak",
  title: "Dalaşgäriň uçurymlygyny sekuntlaryň içinde barlaň, diňe gerek zady görüň",
  lead: "Dalaşgär diplomyny öz gapjygyndan paýlaşýar. Siz dört jogap alýarsyňyz: uçurymmy, hünär derejesiniň ady, derejesi we resminamany beren gurama. Ortaça baha we doglan senesi iberilmeýär. Bu akym şu gün sandbox-da, toslama uniwersitet we toslama iş beriji bilen işleýär.",
  cta: { try: "Sandbox-da synap görüň", join: "Barlaýjy hökmünde goşulyň" },
  viewsTitle: "Bir barlag, üç garaýyş",
  views: [
    {
      who: "Iş beriji we işe alyş topary",
      title: "Özüňiz barlaýarsyňyz",
      items: [
        "dört meýdan: uçurym, hünär derejesiniň ady, EQF derejesi, beren gurama",
        "uniwersitete hat ýa-da jaň bolmazdan, sekuntlaryň içinde netije",
        "ýatyrylan diplom ýa-da togtadylan guramanyň diplomy ret edilýär",
        "“barlap bolmady” aýratyn netijedir; hiç haçan kabul hasaplanmaýar",
      ],
    },
    {
      who: "Dalaşgär",
      title: "Nämäniň paýlaşyljagyny siz çözýärsiňiz",
      items: [
        "diplom telefonyňyzda, saýlan gapjygyňyzda durýar",
        "tassyklamazdan öň kimiň näme soraýandygyny görýärsiňiz",
        "ortaça bahaňyz we doglan seneňiz bu barlagyň bölegi däl",
        "uniwersitet nirä ýüz tutandygyňyzy bilmeýär",
      ],
    },
    {
      who: "Karýera saýty",
      title: "Iş berijileriň adyndan, şol bir düzgünler bilen soraýarsyňyz",
      items: [
        "barlaýjy hökmünde ýa-da hyzmat edýän iş berijileriňiz üçin araçy hökmünde hasaba alynýarsyňyz",
        "gapjyk iş berijiniň öz adyny görkezýär we haýyşy onuň ýazgysyna görä barlaýar",
        "diňe hasaba alnan çäkdäki meýdanlary soraýarsyňyz",
        "žurnallara meýdan atlary ýazylýar, meýdan bahalary ýazylmaýar",
      ],
    },
  ],
  journeyTitle: "Bir diplom barlagy, ädimme-ädim",
  journeyLead:
    "Aşakdaky her ädimiň ýagdaýy ýazylan: şu gün sandbox-da başdan-aýak işleýän we entek taslama bolan.",
  statusLabels: { today: "Sandbox-da işleýär", later: "Taslama · entek ýok" },
  journey: [
    {
      stage: "Hasaba alyş",
      title: "Iş beriji ynam sanawynda",
      body: "Barlaýjy domen adyny, barlagyň maksadyny we sorajak meýdanlaryny hasaba aldyrýar. Sandbox-da toslama programma üpjünçiligi kompaniýasy işe ýüz tutmada uçurymlygy tassyklamak üçin hasaba alnan.",
      status: "today",
    },
    {
      stage: "Haýyş",
      title: "Dalaşgäriň okap bilýän gol çekilen haýyşy",
      body: "Haýyş gol çekilen we barlaýjynyň hasaba alnan şahsyýetini göterýär. Gapjyk kimiň, näme üçin we haýsy meýdanlary soraýandygyny görkezýär. Ortaça baha, diplom işiniň ady ýa-da doglan senesi soralsa, gapjyk dalaşgäri duýdurýar; olar hasaba alnan çäkden daşarda bolsa, haýyş ret edilýär.",
      status: "today",
    },
    {
      stage: "Tassyklama",
      title: "Dört meýdan, başga zat ýok",
      body: "Dalaşgär tassyklaýar we gapjyk dört meýdany iberýär: uçurym, hünär derejesiniň ady, EQF derejesi we beren gurama. Ortaça baha, diplom işiniň ady we doglan senesi ýapyk galýar.",
      status: "today",
    },
    {
      stage: "Barlag",
      title: "Gol, beren gurama, ygtyýar, ýagdaý",
      body: "Barlaýjy goly, beren guramanyň ynam sanawyndadygyny we diplom bermäge ygtyýarlydygyny, diplomyň ýatyrylandygyny ýa-da ýatyrylmandygyny we ony görkezýän gapjyga baglydygyny barlaýar. Bu açyk çeşmeli paketler bilen öz serweriňizde ýa-da Tamga Verify bilen edilýär.",
      status: "today",
    },
    {
      stage: "Netije",
      title: "Kabul, ret ýa-da barlap bolmady",
      body: "Ýatyrylan diplom ret edilýär. Togtadylan guramanyň ähli diplomlary hem togtatma dowam edýänçä ret edilýär. Barlag tamamlanyp bilinmese, netije “barlap bolmady” bolýar; bu netije nädogry diýlip habar berilmeýär, kabul hem edilmeýär.",
      status: "today",
    },
    {
      stage: "Nobatda",
      title: "Iş resminamasy, hünär agzalygy, transkript",
      body: "Iş berijiniň berýän “işleýär” resminamasy, hünär birleşiginiň agzalygy ýa-da transkript hemmelere açyk katalogda ýok. Bular berjek guramalar bilen bilelikde taslanjak täze resminama görnüşleridir.",
      status: "later",
    },
  ],
  networkTitle: "Tor muňa näme goşýar",
  networkLead:
    "Diplomy okaýan programmany her kim ýazyp biler. Kyn soraglar şulardyr: kimiň goluna ynanmaly we kim nämäni sorap biler? Toruň işi şudur.",
  network: [
    {
      k: "Berijileriň gol çekilen sanawy",
      v: "Uniwersiteti öňünden tanamagyňyz gerek däl. Onuň ýazgysy we sertifikaty her kimiň okap bilýän gol çekilen ynam sanawynda durýar.",
    },
    {
      k: "Barlaýjylar hasaba alnan we çägi belli",
      v: "Her barlaýjy haýsy resminamany, haýsy meýdanlary we näme maksat bilen soraýandygyny hasaba aldyrýar. Nämäni sorap biljekdigiňiz şu syýasat bilen kesgitlenýär we dalaşgär ony tassyklamazdan öň görýär.",
    },
    {
      k: "Ýatyrmak we togtatmak",
      v: "Ýatyrylan diplom çap edilýän ýagdaý sanawy arkaly birnäçe minudyň içinde ret edilýär. Sanawy barlaýjy göçürip alýar; uniwersitet kimiň barlandygyny bilmeýär.",
    },
    {
      k: "Tor bu alyş-çalşy görmeýär",
      v: "Diplom dalaşgäriň gapjygyndan barlaýja gidýär. Tor adamlaryň ýazgysyny ýöretmeýär, kimiň nämäni kime görkezendigini bilmeýär. Ýerleşdirilen barlaýjyny ulansaňyz, barlagy ol siziň adyňyzdan geçirýär we žurnallaryna meýdan bahasyny ýazmaýar.",
    },
    {
      k: "Her barlaýja aýratyn nusga",
      v: "Gapjyk her barlaýja diplomyň aýratyn nusgasyny görkezýär; iki iş beriji gollary ýa-da açarlary deňeşdirip dalaşgäri gabat getirip bilmeýär.",
    },
    {
      k: "Açyk standart, açyk çeşme",
      v: "SD-JWT VC, OpenID4VCI we OpenID4VP, X.509 we gol çekilen ynam sanawlary: ÝB gapjygynyň gurluş bölekleri. Paketler Apache-2.0 ygtyýarnamalydyr.",
    },
  ],
  connectTitle: "Işe alyş prosesiňize nähili ornaşýar",
  connectLead: "Hiç zat çalşylmaýar. Barlag şu gün diplomyň nusgasyny soraýan ýeriňize goşulýan ýeke ädimdir.",
  connectHead: { yours: "Sizde bar", how: "Nähili birikýär" },
  connect: [
    {
      k: "Ýüz tutma formasy ýa-da dalaşgär ulgamy",
      v: "Dalaşgäriň gapjygyna gol çekilen haýyş iberýän “diplomyňy barla” ädimi. Skanirlenen nusganyň ýerine netijäni saklaýarsyňyz.",
    },
    {
      k: "Öz serweriňiz",
      v: "Açyk çeşmeli barlaýjy paketi barlagyň hemmesini siziň tarapyňyzda geçirýär.",
    },
    {
      k: "Öz serweriňiz ýok bolsa",
      v: "Ýerleşdirilen barlaýjy Tamga Verify barlagy siziň adyňyzdan geçirýär. Gapjyk ýene-de siziň adyňyzy görkezýär we hasaba alnan çägiňizi barlaýar.",
    },
    {
      k: "Köp iş berijä hyzmat edýän karýera saýty",
      v: "Saýt araçy hökmünde hasaba alynýar; hyzmat edýän her iş berijisi hem hasaba alnan. Dalaşgär diňe saýtyň däl, iş berijiniň adyny hem görýär.",
    },
    {
      k: "Žurnallar",
      v: "Diňe meýdan atlary. Meýdan bahalary we ýagdaý sanawyndaky orun žurnallara ýazylmaýar.",
    },
  ],
  startTitle: "Kiçiden başlaň",
  startLead: "Işleýändigini görmek üçin şertnama gerek däl.",
  start: [
    {
      k: "1 · Synap görüň",
      v: "Sandbox-da toslama programma üpjünçiligi kompaniýasy toslama uniwersitetiň beren diplomyny barlaýar. Hakyky, ýatyrylan we togtadylan mysallary synaň. Synamak üçin sandbox-a birikdirilen gapjyk gerek.",
    },
    {
      k: "2 · Näme sorajagyňyzy çözüň",
      v: "Maksady we meýdanlary ýazyň. Uçurymlygy tassyklamak üçin ýokardaky dört meýdan salgylanma syýasatydyr.",
    },
    {
      k: "3 · Barlaýjy hökmünde hasaba alnyň",
      v: "Domen ady, giriş sertifikaty, maksat, meýdanlar we gizlinlik syýasaty. Hasaba alyş gollanmasy ähli maddalary sanaýar.",
    },
    {
      k: "4 · Hakyky tor",
      v: "Ilkinji uniwersitetler goşulýança hakyky torda barlanjak diplom ýok. Şol güne çenli akym sandbox-da synalýar.",
    },
  ],
  shopLabel: "Diplom barlagyny açyň",
  statusTitle: "Näme taýýar, näme däl",
  readyLabel: "Şu gün sandbox-da işleýär",
  ready: [
    "işe ýüz tutmada diplom barlagy, toslama uniwersitet we toslama iş beriji bilen başdan-aýak",
    "dört meýdanly syýasat: uçurym, hünär derejesiniň ady, EQF derejesi, beren gurama; ortaça baha we doglan senesi iberilmeýär",
    "ýatyrylan diplom we togtadylan guramanyň diplomlary ret edilýär",
    "maksat we meýdanlar bilen barlaýjy ýazgysy; artykmaç soralanda gapjygyň duýduryşy",
    "barlamak üçin açyk çeşmeli paketler we ýerleşdirilen barlaýjy Tamga Verify",
    "araçy arkaly soramak: sandbox-daky ýerleşdirilen barlaýjy haýyşy toslama iş berijiniň adyndan açýar, gapjyk iş berijiniň adyny görkezýär",
  ],
  notYetLabel: "Taslama ýa-da entek ýok",
  notYet: [
    "hakyky tora goşulan uniwersitet ýok; şonuň üçin barlanjak hakyky diplom hem ýok",
    "hakyky torda hasaba alnan iş beriji ýa-da karýera saýty ýok; ýeke-täk hasaba alnan barlaýjy Tamga Verify",
    "iş resminamasy, hünär agzalygy we transkript hemmelere açyk katalogda ýok",
    "Tamga Wallet programma dükanlarynda ýok",
    "diplomlaryň beýleki döwletleriň öz sanawlary arkaly ykrar edilmegi şol döwletleriň goşulmagyna bagly",
    "Tamga resminamalary ÝB-de resmi taýdan ykrar edilmeýär",
  ],
  faqTitle: "Köp soralýan soraglar",
  faq: [
    {
      q: "Uniwersitete ýene ýüz tutmaly bolarysmy?",
      a: "Ýok. Barlaýjy uniwersitetiň goluny, ynam sanawyny we ýagdaý sanawyny özi barlaýar. Uniwersitete ýüz tutulmaýar; uniwersitet barlagyň geçirilendigini hem bilmeýär.",
    },
    {
      q: "Diplomyň dalaşgäre degişlidigini nireden bilýäris?",
      a: "Diplomyň her nusgasy berlen gapjygynyň howpsuz enjamyndaky açara bagly we görkeziş şol açar bilen gol çekilýär. Bu barlag dalaşgäriň adyny ibermeýär; garşyňyzdaky adamy şahsyýet resminamasy bilen deňeşdirmek siziň öz ädimiňiz bolup galýar.",
    },
    {
      q: "Ortaça bahany hem sorap bilerismi?",
      a: "Diňe hasaba alnan çägiňizde bar bolsa. Ortaça baha, diplom işiniň ady we doglan senesi başdan ýapykdyr. Barlaýjy olary soranda gapjyk dalaşgäri duýdurýar; hasaba alnan çäkden daşarda bolsa haýyşy ret edýär.",
    },
    {
      q: "Tor biziň dalaşgärlerimiz barada näme bilýär?",
      a: "Hiç zat. Ynam sanawlarynda adamlar däl, guramalar bar; tor kimiň kime diplom görkezendigini bilmeýär.",
    },
    {
      q: "Muny şu gün hakyky işe alyşda ulanyp bilerismi?",
      a: "Entek däl. Hakyky tora goşulan uniwersitet ýoklugy sebäpli barlanjak hakyky diplom ýok. Akymyň hemmesini sandbox-da toslama adamlar bilen synap bolýar.",
    },
    {
      q: "Bu işe alyş önümimi?",
      a: "Ýok. Tamga Network ynam torudyr: düzgünler, gol çekilen ynam sanawlary we açyk çeşmeli programma. Hyzmat satmaýar, gapjyk işletmeýär.",
    },
  ],
  closing: {
    title: "Işe alyşda diplom barlamagy meýilleşdirýärsiňizmi?",
    body: "Kimdigiňizi we nämäni barlamak isleýändigiňizi ýazyň. Barlaýjy hökmünde hasaba alynmagyň nämeleri talap edýändigini ýazyp jogap berýäris.",
    button: "Bize ýazyň",
    mail: "partners@tamga.network",
    subject: "Işe alyş üçin Tamga Network",
  },
};

const az: EducationContent = {
  meta: {
    title: "Karyera və işə qəbul: bütün diplomu yox, məzuniyyəti yoxlayın",
    description:
      "Tamga Network işəgötürənlərə, işə qəbul komandalarına və karyera saytlarına nə verir: namizədin diplomu universitetə müraciət etmədən, dörd sahə ilə, saniyələr ərzində yoxlanılır. Bu gün sandbox-da işləyir.",
  },
  eyebrow: "Karyera və işə qəbul",
  title: "Namizədin məzuniyyətini saniyələr ərzində yoxlayın, yalnız lazım olanı görün",
  lead: "Namizəd diplomunu öz rəqəmsal cüzdanından paylaşır. Siz dörd cavab alırsınız: məzundurmu, ixtisas dərəcəsinin adı, səviyyəsi və sənədi verən qurum. Orta bal və doğum tarixi göndərilmir. Bu axın bu gün sandbox-da, uydurma universitet və uydurma işəgötürənlə işləyir.",
  cta: { try: "Sandbox-da sınayın", join: "Yoxlayan tərəf kimi qoşulun" },
  viewsTitle: "Bir yoxlama, üç baxış",
  views: [
    {
      who: "İşəgötürən və işə qəbul komandası",
      title: "Özünüz yoxlayırsınız",
      items: [
        "dörd sahə: məzun, ixtisas dərəcəsinin adı, EQF səviyyəsi, verən qurum",
        "universitetə məktub və ya zəng olmadan, saniyələr ərzində nəticə",
        "ləğv edilmiş diplom və ya dayandırılmış qurumun diplomu rədd edilir",
        "“yoxlamaq mümkün olmadı” ayrıca nəticədir; heç vaxt qəbul sayılmır",
      ],
    },
    {
      who: "Namizəd",
      title: "Nəyin paylaşılacağına siz qərar verirsiniz",
      items: [
        "diplom telefonunuzda, seçdiyiniz rəqəmsal cüzdanda durur",
        "təsdiqləməzdən əvvəl kimin nə istədiyini görürsünüz",
        "orta balınız və doğum tarixiniz bu yoxlamanın hissəsi deyil",
        "universitet hara müraciət etdiyinizi öyrənmir",
      ],
    },
    {
      who: "Karyera saytı",
      title: "İşəgötürənlərin adından, eyni qaydalarla soruşursunuz",
      items: [
        "yoxlayan tərəf kimi və ya xidmət göstərdiyiniz işəgötürənlər üçün vasitəçi kimi qeydiyyatdan keçirsiniz",
        "rəqəmsal cüzdan işəgötürənin öz adını göstərir və sorğunu onun qeydiyyatına görə yoxlayır",
        "yalnız qeydiyyatdakı əhatəyə daxil olan sahələri istəyirsiniz",
        "jurnallara sahə adları yazılır, sahə dəyərləri yazılmır",
      ],
    },
  ],
  journeyTitle: "Bir diplom yoxlaması, addım-addım",
  journeyLead:
    "Aşağıdakı hər addımın vəziyyəti yazılıb: bu gün sandbox-da başdan-sona işləyən və hələ layihə olan.",
  statusLabels: { today: "Sandbox-da işləyir", later: "Layihə · hələ yoxdur" },
  journey: [
    {
      stage: "Qeydiyyat",
      title: "İşəgötürən etibar siyahısındadır",
      body: "Yoxlayan tərəf domen adını, yoxlamanın məqsədini və istəyəcəyi sahələri qeydiyyata alır. Sandbox-da uydurma proqram təminatı şirkəti iş müraciətində məzuniyyətin təsdiqi üçün qeydiyyatdadır.",
      status: "today",
    },
    {
      stage: "Sorğu",
      title: "Namizədin oxuya bildiyi imzalı sorğu",
      body: "Sorğu imzalıdır və yoxlayan tərəfin qeydiyyatdakı kimliyini daşıyır. Rəqəmsal cüzdan kimin, nə üçün və hansı sahələri istədiyini göstərir. Orta bal, dissertasiyanın adı və ya doğum tarixi istənilərsə, rəqəmsal cüzdan namizədi xəbərdar edir; onlar qeydiyyatdakı əhatədən kənardırsa, sorğu rədd edilir.",
      status: "today",
    },
    {
      stage: "Təsdiq",
      title: "Dörd sahə, başqa heç nə",
      body: "Namizəd təsdiqləyir və rəqəmsal cüzdan dörd sahəni göndərir: məzun, ixtisas dərəcəsinin adı, EQF səviyyəsi və verən qurum. Orta bal, dissertasiyanın adı və doğum tarixi bağlı qalır.",
      status: "today",
    },
    {
      stage: "Yoxlama",
      title: "İmza, verən qurum, səlahiyyət, status",
      body: "Yoxlayan tərəf imzanı, verən qurumun etibar siyahısında olub-olmadığını və diplom verməyə səlahiyyətli olub-olmadığını, diplomun ləğv edilib-edilmədiyini və onu təqdim edən rəqəmsal cüzdana bağlı olduğunu yoxlayır. Bu, açıq mənbəli paketlərlə öz serverinizdə və ya Tamga Verify ilə edilir.",
      status: "today",
    },
    {
      stage: "Nəticə",
      title: "Qəbul, rədd və ya yoxlamaq mümkün olmadı",
      body: "Ləğv edilmiş diplom rədd edilir. Dayandırılmış qurumun bütün diplomları da dayandırma davam etdikcə rədd edilir. Yoxlama tamamlana bilməzsə, nəticə “yoxlamaq mümkün olmadı” olur; bu nəticə etibarsız kimi bildirilmir, qəbul da edilmir.",
      status: "today",
    },
    {
      stage: "Növbədə",
      title: "İş yeri sənədi, peşə üzvlüyü, transkript",
      body: "İşəgötürənin verdiyi “işləyir” sənədi, peşə birliyinin üzvlüyü və ya transkript hər kəsə açıq kataloqda yoxdur. Bunlar onları verəcək qurumlarla birlikdə layihələndiriləcək yeni sənəd növləridir.",
      status: "later",
    },
  ],
  networkTitle: "Şəbəkə buna nə əlavə edir",
  networkLead:
    "Diplomu oxuyan proqramı hər kəs yaza bilər. Çətin suallar bunlardır: kimin imzasına etibar ediləcək və kim nəyi istəyə bilər? Şəbəkənin işi budur.",
  network: [
    {
      k: "Sənəd verənlərin imzalanmış siyahısı",
      v: "Universiteti əvvəlcədən tanımağınız lazım deyil. Onun qeydiyyatı və sertifikatı hər kəsin oxuya bildiyi imzalanmış etibar siyahısında durur.",
    },
    {
      k: "Yoxlayan tərəflər qeydiyyatdadır və əhatəsi bəllidir",
      v: "Hər yoxlayan tərəf hansı sənədi, hansı sahələri və hansı məqsədlə istədiyini qeydiyyata alır. Nəyi istəyə biləcəyiniz bu siyasətlə müəyyən edilir və namizəd onu təsdiqləməzdən əvvəl görür.",
    },
    {
      k: "Ləğv və dayandırma",
      v: "Ləğv edilən diplom dərc olunan status siyahısı sayəsində bir neçə dəqiqə ərzində rədd edilir. Siyahını yoxlayan tərəf yükləyir; universitet kimin yoxladığını öyrənmir.",
    },
    {
      k: "Şəbəkə bu mübadiləni görmür",
      v: "Diplom namizədin rəqəmsal cüzdanından yoxlayan tərəfə gedir. Şəbəkə insanların reyestrini aparmır, kimin nəyi kimə göstərdiyini öyrənmir. Host edilən yoxlayıcıdan istifadə etsəniz, yoxlamanı o sizin adınızdan aparır və jurnallarına sahə dəyəri yazmır.",
    },
    {
      k: "Hər yoxlayan tərəfə ayrı nüsxə",
      v: "Rəqəmsal cüzdan hər yoxlayan tərəfə diplomun ayrı nüsxəsini göstərir; iki işəgötürən imzaları və ya açarları müqayisə edərək namizədi uyğunlaşdıra bilməz.",
    },
    {
      k: "Açıq standart, açıq mənbə",
      v: "SD-JWT VC, OpenID4VCI və OpenID4VP, X.509 və imzalanmış etibar siyahıları: Aİ rəqəmsal cüzdanının tikinti daşları. Paketlər Apache-2.0 lisenziyalıdır.",
    },
  ],
  connectTitle: "İşə qəbul prosesinizə necə oturur",
  connectLead: "Heç nə dəyişdirilmir. Yoxlama bu gün diplomun surətini istədiyiniz yerə əlavə olunan tək bir addımdır.",
  connectHead: { yours: "Sizdə olan", how: "Necə qoşulur" },
  connect: [
    {
      k: "Müraciət forması və ya namizəd sistemi",
      v: "Namizədin rəqəmsal cüzdanına imzalı sorğu göndərən “diplomunu yoxla” addımı. Skan edilmiş surətin yerinə nəticəni saxlayırsınız.",
    },
    {
      k: "Öz serveriniz",
      v: "Açıq mənbəli yoxlayıcı paketi yoxlamanın hamısını sizin tərəfinizdə aparır.",
    },
    {
      k: "Öz serveriniz yoxdursa",
      v: "Host edilən yoxlayıcı Tamga Verify yoxlamanı sizin adınızdan aparır. Rəqəmsal cüzdan yenə də sizin adınızı göstərir və qeydiyyatdakı əhatənizi yoxlayır.",
    },
    {
      k: "Bir çox işəgötürənə xidmət göstərən karyera saytı",
      v: "Sayt vasitəçi kimi qeydiyyatdan keçir; xidmət göstərdiyi hər işəgötürən də qeydiyyatdadır. Namizəd yalnız saytın deyil, işəgötürənin adını da görür.",
    },
    {
      k: "Jurnallar",
      v: "Yalnız sahə adları. Sahə dəyərləri və status siyahısındakı mövqe jurnallara yazılmır.",
    },
  ],
  startTitle: "Kiçikdən başlayın",
  startLead: "İşlədiyini görmək üçün müqavilə lazım deyil.",
  start: [
    {
      k: "1 · Sınayın",
      v: "Sandbox-da uydurma proqram təminatı şirkəti uydurma universitetin verdiyi diplomu yoxlayır. Etibarlı, ləğv edilmiş və dayandırılmış nümunələri sınayın. Sınamaq üçün sandbox-a qoşulmuş rəqəmsal cüzdan lazımdır.",
    },
    {
      k: "2 · Nə soruşacağınıza qərar verin",
      v: "Məqsədi və sahələri yazın. Məzuniyyətin təsdiqi üçün yuxarıdakı dörd sahə istinad siyasətidir.",
    },
    {
      k: "3 · Yoxlayan tərəf kimi qeydiyyatdan keçin",
      v: "Domen adı, giriş sertifikatı, məqsəd, sahələr və məxfilik siyasəti. Qeydiyyat bələdçisi bütün bəndləri sadalayır.",
    },
    {
      k: "4 · Həqiqi şəbəkə",
      v: "İlk universitetlər qoşulana qədər həqiqi şəbəkədə yoxlanılacaq diplom yoxdur. O vaxta qədər axın sandbox-da sınanır.",
    },
  ],
  shopLabel: "Diplom yoxlamasını açın",
  statusTitle: "Nə hazırdır, nə deyil",
  readyLabel: "Bu gün sandbox-da işləyir",
  ready: [
    "iş müraciətində diplom yoxlaması, uydurma universitet və uydurma işəgötürənlə başdan-sona",
    "dörd sahəli siyasət: məzun, ixtisas dərəcəsinin adı, EQF səviyyəsi, verən qurum; orta bal və doğum tarixi göndərilmir",
    "ləğv edilmiş diplom və dayandırılmış qurumun diplomları rədd edilir",
    "məqsəd və sahələrlə yoxlayan tərəf qeydiyyatı; artıq istənildikdə rəqəmsal cüzdanın xəbərdarlığı",
    "yoxlama üçün açıq mənbəli paketlər və host edilən yoxlayıcı Tamga Verify",
    "vasitəçi ilə sorğu: sandbox-dakı host edilən yoxlayıcı sorğunu uydurma işəgötürənin adından açır, rəqəmsal cüzdan işəgötürənin adını göstərir",
  ],
  notYetLabel: "Layihə və ya hələ yoxdur",
  notYet: [
    "həqiqi şəbəkəyə qoşulmuş universitet yoxdur; buna görə yoxlanılacaq həqiqi diplom da yoxdur",
    "həqiqi şəbəkədə qeydiyyatdan keçmiş işəgötürən və ya karyera saytı yoxdur; yeganə qeydiyyatlı yoxlayan tərəf Tamga Verify-dır",
    "iş yeri sənədi, peşə üzvlüyü və transkript hər kəsə açıq kataloqda yoxdur",
    "Tamga Wallet tətbiq mağazalarında deyil",
    "diplomların digər dövlətlərin öz siyahıları ilə tanınması həmin dövlətlərin qoşulmasından asılıdır",
    "Tamga sənədləri Aİ-də rəsmi olaraq tanınmır",
  ],
  faqTitle: "Tez-tez verilən suallar",
  faq: [
    {
      q: "Universitetə yenə müraciət etməliyikmi?",
      a: "Xeyr. Yoxlayan tərəf universitetin imzasını, etibar siyahısını və status siyahısını özü yoxlayır. Universitetə müraciət edilmir; universitet yoxlamanın aparıldığını da öyrənmir.",
    },
    {
      q: "Diplomun namizədə aid olduğunu haradan bilirik?",
      a: "Diplomun hər nüsxəsi verildiyi rəqəmsal cüzdanın təhlükəsiz aparat hissəsindəki açara bağlıdır və təqdimat həmin açarla imzalanır. Bu yoxlama namizədin adını göndərmir; qarşınızdakı şəxsi şəxsiyyət sənədi ilə tutuşdurmaq sizin öz addımınız olaraq qalır.",
    },
    {
      q: "Orta balı da istəyə bilərikmi?",
      a: "Yalnız qeydiyyatdakı əhatənizdədirsə. Orta bal, dissertasiyanın adı və doğum tarixi ilkin olaraq bağlıdır. Yoxlayan tərəf onları istədikdə rəqəmsal cüzdan namizədi xəbərdar edir; qeydiyyatdakı əhatədən kənardırsa, sorğunu rədd edir.",
    },
    {
      q: "Şəbəkə namizədlərimiz haqqında nə öyrənir?",
      a: "Heç nə. Etibar siyahılarında insanlar deyil, qurumlar yer alır; şəbəkə kimin kimə diplom göstərdiyini öyrənmir.",
    },
    {
      q: "Bunu bu gün həqiqi işə qəbulda istifadə edə bilərikmi?",
      a: "Hələ yox. Həqiqi şəbəkəyə qoşulmuş universitet olmadığı üçün yoxlanılacaq həqiqi diplom yoxdur. Axının hamısını sandbox-da uydurma şəxslərlə sınamaq olar.",
    },
    {
      q: "Bu işə qəbul məhsuludur?",
      a: "Xeyr. Tamga Network etibar şəbəkəsidir: qaydalar, imzalanmış etibar siyahıları və açıq mənbəli proqram. Xidmət satmır, rəqəmsal cüzdan işlətmir.",
    },
  ],
  closing: {
    title: "İşə qəbulda diplom yoxlamasını planlaşdırırsınız?",
    body: "Kim olduğunuzu və nəyi yoxlamaq istədiyinizi yazın. Yoxlayan tərəf kimi qeydiyyatın nələr tələb etdiyini yazaraq cavab veririk.",
    button: "Bizə yazın",
    mail: "partners@tamga.network",
    subject: "İşə qəbul üçün Tamga Network",
  },
};

const content: Record<Locale, EducationContent> = { en, tr, tk, az };

export function getCareersContent(locale: string): EducationContent {
  return content[(locale as Locale) in content ? (locale as Locale) : "en"];
}
