import type { Locale } from "@/i18n/routing";

/*
 * Changelog — ağın sürümleri (sade dille). Sürüm numaraları ağın yayınlarıdır (paket sürümleri npm'de ayrıdır).
 * Kaynak: tamga-network CHANGELOG.md (1.0.0 = 2026-10-02 ilk yayın; öncesi özel arşivde). Yeni sürüm en üste; her metin üç dilde.
 * Duyuruya kadar sürüm 1.0.0 kalır; aynı sürüm içindeki tarihli güncellemeler ayrı kayıt olur ve `id` ile ayrılır.
 */

type L = Record<Locale, string>;
type LL = Record<Locale, string[]>;

export type ReleaseKind = "feature" | "security" | "fix";
export type SectionKind = "added" | "changed" | "fixed" | "security";

export type Release = {
  /** Bağlantı çapası; aynı sürümde birden çok kayıt varsa (ör. "v1.0.0-2026-10-06") */
  id?: string;
  version: string;
  date: string;
  kind: ReleaseKind;
  title: L;
  sections: Partial<Record<SectionKind, LL>>;
  note?: L;
};

export const RELEASE_LABELS: Record<Locale, Record<ReleaseKind, string>> = {
  en: { feature: "Feature", security: "Security", fix: "Fix" },
  tr: { feature: "Özellik", security: "Güvenlik", fix: "Düzeltme" },
  tk: { feature: "Aýratynlyk", security: "Howpsuzlyk", fix: "Düzediş" },
  az: { feature: "Yenilik", security: "Təhlükəsizlik", fix: "Düzəliş" },
};

export const SECTION_LABELS: Record<Locale, Record<SectionKind, string>> = {
  en: {
    added: "Added",
    changed: "Changed",
    fixed: "Fixed",
    security: "Security",
  },
  tr: {
    added: "Eklendi",
    changed: "Değiştirildi",
    fixed: "Düzeltildi",
    security: "Güvenlik",
  },
  tk: {
    added: "Goşuldy",
    changed: "Üýtgedildi",
    fixed: "Düzedildi",
    security: "Howpsuzlyk",
  },
  az: {
    added: "Əlavə edildi",
    changed: "Dəyişdirildi",
    fixed: "Düzəldildi",
    security: "Təhlükəsizlik",
  },
};

export const CHANGELOG_PAGE: Record<
  Locale,
  {
    title: string;
    description: string;
    eyebrow: string;
    lead: string;
    more: string;
    latest: string;
  }
> = {
  en: {
    title: "Release notes",
    description:
      "Tamga Network releases: rules, documentation, open packages, trust lists and services.",
    eyebrow: "Release notes",
    lead: "This page lists every release of the network, with the newest at the top. Package versions are listed separately on npm, and Tamga Wallet keeps its own release notes.",
    more: "Package changelog on GitHub",
    latest: "Latest",
  },
  tr: {
    title: "Sürüm notları",
    description:
      "Tamga Network sürümleri: kurallar, belgeler, açık paketler, güven listeleri ve servisler.",
    eyebrow: "Sürüm notları",
    lead: "Bu sayfada ağın bütün sürümleri, en yenisi üstte olacak şekilde sıralanır. Paket sürümleri npm'de ayrıca listelenir, Tamga Wallet da kendi sürüm notlarını ayrı tutar.",
    more: "GitHub'da paket değişiklikleri",
    latest: "Son sürüm",
  },
  tk: {
    title: "Wersiýa bellikleri",
    description:
      "Tamga Network wersiýalary: düzgünler, resminamalar, açyk paketler, ynam sanawlary we hyzmatlar.",
    eyebrow: "Wersiýa bellikleri",
    lead: "Bu sahypada toruň ähli wersiýalary iň täzesi ýokarda bolar ýaly sanalýar. Paket wersiýalary npm-de aýratyn görkezilýär, Tamga Wallet hem öz wersiýa belliklerini aýratyn saklaýar.",
    more: "GitHub-da paket üýtgeşmeleri",
    latest: "Iň soňky",
  },
  az: {
    title: "Buraxılış qeydləri",
    description:
      "Tamga Network buraxılışları: qaydalar, sənədlər, açıq paketlər, etibar siyahıları və xidmətlər.",
    eyebrow: "Buraxılış qeydləri",
    lead: "Bu səhifədə şəbəkənin bütün buraxılışları ən yenisi yuxarıda olmaqla sıralanır. Paket versiyaları npm-də ayrıca göstərilir, Tamga Wallet isə öz buraxılış qeydlərini ayrıca aparır.",
    more: "GitHub-da paket dəyişiklikləri",
    latest: "Ən son",
  },
};

export const RELEASES: Release[] = [
  {
    id: "v1.0.0-2026-12-24-packages-0-14-0",
    version: "v1.0.0",
    date: "2026-12-24",
    kind: "feature",
    title: {
      en: "Packages 0.14.0: older compatibility code removed",
      tr: "Paketler 0.14.0: eski uyumluluk kodu kaldırıldı",
      tk: "Paketler 0.14.0: köne utgaşyklyk kody aýryldy",
      az: "Paketlər 0.14.0: köhnə uyğunluq kodu çıxarıldı",
    },
    sections: {
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.14.0 test release, published from CI with provenance. It is breaking: compatibility code from before the beta is removed. In the verifier package, createPresentationRequest no longer takes the initialRequestObject option and always returns a presentation session. In the wallet core, fetchVerifiedTrust is removed (use fetchTrustSource) and the old wallet store format is no longer read. Integrators should read the package changelog before updating.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.14.0 deneme sürümünde; sürüm, kaynağı kanıtlanarak CI'dan yayımlandı. Kırıcıdır: beta öncesinden kalan uyumluluk kodu kaldırıldı. Doğrulayıcı paketinde createPresentationRequest artık initialRequestObject seçeneğini almıyor ve her zaman bir sunum oturumu döndürüyor. Cüzdan çekirdeğinde fetchVerifiedTrust kaldırıldı (yerine fetchTrustSource kullanılır) ve eski cüzdan deposu biçimi artık okunmuyor. Entegratörler güncellemeden önce paket sürüm notlarını okumalı.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.14.0 synag wersiýasynda; wersiýa gelip çykyşy subut edilip CI-dan çap edildi. Öňki wersiýalar bilen gabat gelmeýär: betadan öňki utgaşyklyk kody aýryldy. Barlaýjy paketinde createPresentationRequest indi initialRequestObject sazlamasyny kabul etmeýär we elmydama görkeziş sessiýasyny gaýtarýar. Gapjyk özeninde fetchVerifiedTrust aýryldy (ýerine fetchTrustSource ulanylýar) we köne gapjyk ammary formaty indi okalmaýar. Integratorlar täzelemezden öň paketiň wersiýa belliklerini okamaly.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.14.0 sınaq buraxılışındadır; buraxılış mənşəyi sübut edilərək CI-dan dərc olunub. Əvvəlki versiyalarla uyğun deyil: betadan əvvəlki uyğunluq kodu çıxarılıb. Yoxlayıcı paketində createPresentationRequest artıq initialRequestObject seçimini qəbul etmir və həmişə təqdimat sessiyası qaytarır. Cüzdan nüvəsində fetchVerifiedTrust çıxarılıb (əvəzinə fetchTrustSource istifadə olunur) və köhnə cüzdan anbarı formatı artıq oxunmur. İnteqratorlar yeniləmədən əvvəl paketin buraxılış qeydlərini oxumalıdır.",
        ],
      },
      fixed: {
        en: [
          "The mdoc package now rejects an integer outside the safe range when encoding. Such a value used to become bytes that the package's own decoder refuses.",
        ],
        tr: [
          "mdoc paketi kodlarken güvenli aralığın dışındaki tamsayıyı artık reddediyor. Böyle bir değer önceden paketin kendi çözücüsünün kabul etmediği baytlara dönüşüyordu.",
        ],
        tk: [
          "mdoc paketi kodlanda howpsuz aralykdan daşardaky bitin sany indi ret edýär. Öň şeýle san paketiň öz okaýjysynyň kabul etmeýän baýtlaryna öwrülýärdi.",
        ],
        az: [
          "mdoc paketi kodlaşdırarkən təhlükəsiz aralıqdan kənar tam ədədi artıq rədd edir. Əvvəllər belə ədəd paketin öz oxuyucusunun qəbul etmədiyi baytlara çevrilirdi.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-12-08-packages-0-13-0",
    version: "v1.0.0",
    date: "2026-12-08",
    kind: "security",
    title: {
      en: "Packages 0.13.0 and a safer sign-in example",
      tr: "Paketler 0.13.0 ve daha güvenli giriş örneği",
      tk: "Paketler 0.13.0 we has howpsuz giriş mysaly",
      az: "Paketlər 0.13.0 və daha təhlükəsiz giriş nümunəsi",
    },
    sections: {
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.13.0 test release, published from CI with provenance. It is breaking for verifiers that sign requests themselves: the signing key is no longer passed directly but through a signing function, so that keys can later live in hardware. Integrators should read the package changelog before updating.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.13.0 deneme sürümünde; sürüm, kaynağı kanıtlanarak CI'dan yayımlandı. İstekleri kendisi imzalayan doğrulayıcılar için kırıcıdır: imza anahtarı artık doğrudan verilmiyor, bir imzalama işlevi üzerinden kullanılıyor; böylece anahtarlar ileride donanımda durabilecek. Entegratörler güncellemeden önce paket sürüm notlarını okumalı.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.13.0 synag wersiýasynda; wersiýa gelip çykyşy subut edilip CI-dan çap edildi. Haýyşlara özi gol çekýän barlaýjylar üçin öňki wersiýalar bilen gabat gelmeýär: gol açary indi gönüden-göni berilmeýär, gol çekiş funksiýasy arkaly ulanylýar; şeýlelikde açarlar geljekde enjamda saklanyp biler. Integratorlar täzelemezden öň paketiň wersiýa belliklerini okamaly.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.13.0 sınaq buraxılışındadır; buraxılış mənşəyi sübut edilərək CI-dan dərc olunub. Sorğuları özü imzalayan yoxlayıcılar üçün əvvəlki versiyalarla uyğun deyil: imza açarı artıq birbaşa verilmir, imzalama funksiyası vasitəsilə istifadə olunur; beləliklə açarlar gələcəkdə avadanlıqda saxlanıla bilər. İnteqratorlar yeniləmədən əvvəl paketin buraxılış qeydlərini oxumalıdır.",
        ],
      },
      security: {
        en: [
          "The blog article on adding verification to your site now keeps the presentation id in the server session of the browser that opened it, as the code examples already did. Its earlier sign-in example took the id from the page's request; because the id is inside the QR code, a site built from that example could let someone who saw the screen sign in as the person who scanned it. If you built sign-in from the article, read the id only from your server session.",
        ],
        tr: [
          "Sitenize doğrulama eklemeyi anlatan blog yazısı artık sunum kimliğini, sunumu açan tarayıcının sunucu oturumunda tutuyor; kod örnekleri zaten böyleydi. Yazının önceki giriş örneği kimliği sayfanın isteğinden alıyordu; kimlik QR kodun içinde olduğundan, bu örnekle kurulan bir site ekranı gören birinin, kodu okutan kişi olarak giriş yapmasına yol açabilirdi. Girişi bu yazıya göre kurduysanız kimliği yalnız sunucu oturumunuzdan okuyun.",
        ],
        tk: [
          "Saýdyňyza barlag goşmak baradaky blog makalasy indi görkezişiň belgisini ony açan brauzeriň serwer sessiýasynda saklaýar; kod mysallary eýýäm şeýledi. Makalanyň öňki giriş mysaly belgini sahypanyň haýyşyndan alýardy; belgi QR koduň içinde bolany üçin, bu mysal bilen gurlan saýt ekrany gören biriniň kody okadan adamyň ornunda girmegine ýol açyp bilerdi. Girişi bu makala boýunça guran bolsaňyz, belgini diňe serwer sessiýaňyzdan okaň.",
        ],
        az: [
          "Saytınıza yoxlama əlavə etmək haqqında bloq məqaləsi indi təqdimat identifikatorunu onu açan brauzerin server sessiyasında saxlayır; kod nümunələri artıq belə idi. Məqalənin əvvəlki giriş nümunəsi identifikatoru səhifənin sorğusundan götürürdü; identifikator QR kodun içində olduğundan, bu nümunə ilə qurulmuş sayt ekranı görən birinin kodu oxudan şəxs kimi daxil olmasına yol aça bilərdi. Girişi bu məqaləyə görə qurmusunuzsa, identifikatoru yalnız server sessiyanızdan oxuyun.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-12-08-packages-0-12-0",
    version: "v1.0.0",
    date: "2026-12-08",
    kind: "feature",
    title: {
      en: "Packages 0.10.0–0.12.0, revised whitepaper and manifesto",
      tr: "Paketler 0.10.0–0.12.0, whitepaper ve manifestonun gözden geçirilmiş baskısı",
      tk: "Paketler 0.10.0–0.12.0, whitepaper-iň we manifestiň täzeden seredilen neşiri",
      az: "Paketlər 0.10.0–0.12.0, whitepaper və manifestin yenidən baxılmış nəşri",
    },
    sections: {
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.12.0 test release; 0.10.0, 0.11.0 and 0.12.0 were breaking (0.11.0 does not run on mobile, use 0.11.1 or later). The wallet core approves a request only after the registration certificate check, a credential of an issuer revoked because its key was compromised is rejected whatever its date, and the verifier package picks the registration certificate a request carries. Integrators should read the package changelog before updating.",
          "Whitepaper and manifesto reprinted (December 2026): the signed lists stay the source of trust when a ledger is set up and the ledger is only a witness; no identity document is issued on the real network; moving the network signing keys to hardware is decided (implementation pending); packages 0.12.0.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.12.0 deneme sürümünde; 0.10.0, 0.11.0 ve 0.12.0 kırıcıydı (0.11.0 mobilde çalışmaz, 0.11.1 ya da sonrasını kullanın). Cüzdan çekirdeği isteği ancak kayıt sertifikası denetiminden sonra onaylıyor, anahtarı ele geçirildiği için iptal edilen kurumun belgesi tarihi ne olursa olsun reddediliyor ve doğrulayıcı paketi isteğin taşıyacağı kayıt sertifikasını seçiyor. Entegratörler güncellemeden önce paket sürüm notlarını okumalı.",
          "Whitepaper ve manifesto yeniden basıldı (Aralık 2026): defter kurulduğunda da güvenin kaynağı imzalı listeler kalır, defter yalnız tanıktır; gerçek ağda kimlik belgesi verilmiyor; ağın imza anahtarlarının donanıma taşınması kararlaştırıldı (uygulama bekliyor); paketler 0.12.0.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.12.0 synag wersiýasynda; 0.10.0, 0.11.0 we 0.12.0 öňki wersiýalar bilen gabat gelmeýärdi (0.11.0 mobilde işlemeýär, 0.11.1 ýa-da ondan soňkusyny ulanyň). Gapjyk ýadrosy haýyşy diňe hasaba alyş şahadatnamasy barlanandan soň tassyklaýar, açary ele geçirilendigi sebäpli ýatyrylan guramanyň resminamasy senesine garamazdan ret edilýär we barlaýjy paketi haýyşyň göterjek hasaba alyş şahadatnamasyny saýlaýar. Integratorlar täzelemezden öň paketiň wersiýa belliklerini okamaly.",
          "Whitepaper we manifest täzeden çap edildi (Dekabr 2026): umumy kitap gurlanda-da ynamyň çeşmesi gol çekilen sanawlar bolup galýar, kitap diňe şaýatdyr; hakyky torda şahsyýet resminamasy berilmeýär; toruň gol açarlaryny enjama geçirmek karar edildi (ýerine ýetirilmegine garaşylýar); paketler 0.12.0.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.12.0 sınaq buraxılışındadır; 0.10.0, 0.11.0 və 0.12.0 əvvəlki versiyalarla uyğun deyildi (0.11.0 mobildə işləmir, 0.11.1 və ya sonrakını istifadə edin). Cüzdan nüvəsi sorğunu yalnız qeydiyyat sertifikatı yoxlandıqdan sonra təsdiqləyir, açarı ələ keçirildiyi üçün ləğv edilmiş təşkilatın sənədi tarixindən asılı olmayaraq rədd edilir, yoxlayıcı paketi isə sorğunun daşıyacağı qeydiyyat sertifikatını seçir. İnteqratorlar yeniləmədən əvvəl paketin buraxılış qeydlərini oxumalıdır.",
          "Whitepaper və manifest yenidən çap edildi (Dekabr 2026): reyestr qurulduqda da etibarın mənbəyi imzalı siyahılar qalır, reyestr yalnız şahiddir; real şəbəkədə şəxsiyyət sənədi verilmir; şəbəkənin imza açarlarının avadanlığa köçürülməsi qərara alınıb (icrası gözlənilir); paketlər 0.12.0.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-22-packages-0-9-0",
    version: "v1.0.0",
    date: "2026-11-22",
    kind: "feature",
    title: {
      en: "Several national trust lists and representative PID in the sandbox, packages 0.9.0",
      tr: "Birden çok ülke güven listesi ve sandbox'ta temsili PID, paketler 0.9.0",
      tk: "Birnäçe ýurt ynam sanawy we sandbox-da wekilçilikli PID, paketler 0.9.0",
      az: "Bir neçə ölkə etibar siyahısı və sandbox-da təmsili PID, paketlər 0.9.0",
    },
    sections: {
      added: {
        en: [
          "Wallets and verifiers can load every active national list named by the signed list of lists. An institution's identity comes from the list of its own state; if another state's list cannot be loaded, only that state's institutions answer \"unknown\".",
          "Sandbox: national lists for Azerbaijan and Kazakhstan with fictional institutions, next to Türkiye.",
          "Sandbox: representative providers of person identification data (EU PID) for Türkiye, Azerbaijan and Kazakhstan, in SD-JWT and ISO mdoc formats. They are test services; the states do not take part in or endorse them.",
          "Sandbox: fictional source institutions for the phone number and e-mail address credentials (Sinyalnet Mobil, Postakuş). The real network is unchanged.",
        ],
        tr: [
          "Cüzdanlar ve doğrulayıcılar, imzalı listeler listesinin gösterdiği bütün etkin ülke listelerini yükleyebiliyor. Bir kurumun kimliği kendi ülkesinin listesinden geliyor; başka bir ülkenin listesi yüklenemezse yalnız o ülkenin kurumları \"bilinmiyor\" yanıtı veriyor.",
          "Sandbox: Türkiye'nin yanında Azerbaycan ve Kazakistan için kurgusal kurumlu ülke listeleri.",
          "Sandbox: Türkiye, Azerbaycan ve Kazakistan için temsili kişi kimlik verisi (AB PID) sağlayıcıları, SD-JWT ve ISO mdoc biçiminde. Bunlar deneme hizmetidir; devletler katılmıyor ve onaylamıyor.",
          "Sandbox: telefon numarası ve e-posta adresi belgeleri için kurgusal kaynak kurumlar (Sinyalnet Mobil, Postakuş). Gerçek ağ değişmedi.",
        ],
        tk: [
          "Gapjyklar we barlaýjylar gol çekilen sanawlaryň sanawynyň görkezýän ähli işjeň ýurt sanawlaryny ýükläp bilýär. Guramanyň şahsyýeti öz ýurdunyň sanawyndan gelýär; başga ýurduň sanawy ýüklenip bilinmese, diňe şol ýurduň guramalary \"näbelli\" jogabyny berýär.",
          "Sandbox: Türkiýäniň ýanynda Azerbaýjan we Gazagystan üçin toslama guramaly ýurt sanawlary.",
          "Sandbox: Türkiýe, Azerbaýjan we Gazagystan üçin şahsyýet maglumatlarynyň (ÝB PID) wekilçilikli üpjün edijileri, SD-JWT we ISO mdoc görnüşinde. Olar synag hyzmatlarydyr; döwletler olara gatnaşmaýar we olary tassyklamaýar.",
          "Sandbox: telefon belgisi we e-poçta salgysy resminamalary üçin toslama çeşme guramalary (Sinyalnet Mobil, Postakuş). Hakyky tor üýtgemedi.",
        ],
        az: [
          "Cüzdanlar və yoxlayıcılar imzalı siyahılar siyahısının göstərdiyi bütün aktiv ölkə siyahılarını yükləyə bilir. Təşkilatın şəxsiyyəti öz ölkəsinin siyahısından gəlir; başqa ölkənin siyahısı yüklənə bilmirsə, yalnız həmin ölkənin təşkilatları \"naməlum\" cavabı verir.",
          "Sandbox: Türkiyənin yanında Azərbaycan və Qazaxıstan üçün uydurma təşkilatlı ölkə siyahıları.",
          "Sandbox: Türkiyə, Azərbaycan və Qazaxıstan üçün şəxsiyyət məlumatlarının (AB PID) təmsili təminatçıları, SD-JWT və ISO mdoc formatında. Bunlar sınaq xidmətləridir; dövlətlər onlarda iştirak etmir və onları təsdiq etmir.",
          "Sandbox: telefon nömrəsi və e-poçt ünvanı sənədləri üçün uydurma mənbə təşkilatları (Sinyalnet Mobil, Postakuş). Real şəbəkə dəyişməyib.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.9.0 test release. It changes how trust lists are built and how the issuer's identity is resolved: integrators should read the package changelog before updating.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.9.0 deneme sürümünde. Güven listelerinin kurulma ve kurum kimliğinin bulunma biçimi değişti; entegratörler güncellemeden önce paket sürüm notunu okumalı.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.9.0 synag wersiýasynda. Ynam sanawlarynyň gurluşy we guramanyň şahsyýetiniň tapylyş usuly üýtgedi; integratorlar täzelemezden öň paketiň wersiýa belligini okamaly.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.9.0 sınaq buraxılışındadır. Etibar siyahılarının qurulma və təşkilat şəxsiyyətinin müəyyənləşdirilmə qaydası dəyişdi; inteqratorlar yeniləmədən əvvəl paketin buraxılış qeydlərini oxumalıdır.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-19-packages-0-8-9",
    version: "v1.0.0",
    date: "2026-11-19",
    kind: "security",
    title: {
      en: "Safer package defaults and EU alignment, packages 0.8.9",
      tr: "Daha güvenli paket varsayılanları ve AB uyumu, paketler 0.8.9",
      tk: "Has howpsuz paket bellenen sazlamalary we ÝB bilen gabat gelmek, paketler 0.8.9",
      az: "Daha təhlükəsiz paket standartları və AB uyğunluğu, paketlər 0.8.9",
    },
    sections: {
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.8.9 test release. It changes how the packages are called: integrators should read the package changelog before updating.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.8.9 deneme sürümünde. Paketlerin çağrılış biçimi değişti; entegratörler güncellemeden önce paket sürüm notunu okumalı.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.8.9 synag wersiýasynda. Paketleriň çagyrylyş usuly üýtgedi; integratorlar täzelemezden öň paketiň wersiýa belligini okamaly.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.8.9 sınaq buraxılışındadır. Paketlərin çağırılma qaydası dəyişdi; inteqratorlar yeniləmədən əvvəl paketin buraxılış qeydlərini oxumalıdır.",
        ],
      },
      security: {
        en: [
          "A wallet accepts a credential only from an issuer that the signed trust list authorises for that credential type.",
          "When several copies of one credential arrive together, they must be identical apart from their keys; otherwise the wallet rejects all of them, as the EU framework requires.",
          "Presentation requests and the addresses in them must use https; plain http is allowed only for local development.",
          "A wallet provider's revocation list is accepted only when it is signed by a key of that same provider.",
        ],
        tr: [
          "Cüzdan bir belgeyi yalnız imzalı güven listesinin o belge türü için yetkilendirdiği kurumdan kabul ediyor.",
          "Aynı belgenin birkaç kopyası birlikte geldiğinde, anahtarları dışında birbirinin aynı olmalı; değilse cüzdan hepsini reddediyor (AB çerçevesindeki gibi).",
          "Sunum istekleri ve içlerindeki adresler https olmalı; düz http yalnız yerel geliştirmede kabul ediliyor.",
          "Bir cüzdan sağlayıcısının iptal listesi yalnız aynı sağlayıcının anahtarıyla imzalıysa kabul ediliyor.",
        ],
        tk: [
          "Gapjyk resminamany diňe gol çekilen ynam sanawynyň şol resminama görnüşi üçin ygtyýar beren guramasyndan kabul edýär.",
          "Bir resminamanyň birnäçe nusgasy bilelikde gelende, açarlaryndan başga ähli zatda birmeňzeş bolmaly; bolmasa gapjyk olaryň hemmesini ret edýär (ÝB çarçuwasyndaky ýaly).",
          "Görkezme haýyşlary we olardaky salgylar https bolmaly; ýönekeý http diňe ýerli işläp düzmekde kabul edilýär.",
          "Gapjyk üpjün edijisiniň ýatyrma sanawy diňe şol üpjün edijiniň açary bilen gol çekilen bolsa kabul edilýär.",
        ],
        az: [
          "Cüzdan sənədi yalnız imzalı etibar siyahısının həmin sənəd növü üçün səlahiyyət verdiyi təşkilatdan qəbul edir.",
          "Eyni sənədin bir neçə nüsxəsi birlikdə gəldikdə, açarlarından başqa hər şeydə eyni olmalıdır; əks halda cüzdan hamısını rədd edir (AB çərçivəsində olduğu kimi).",
          "Təqdimat sorğuları və onlardakı ünvanlar https olmalıdır; adi http yalnız yerli inkişafda qəbul edilir.",
          "Cüzdan təminatçısının ləğv siyahısı yalnız həmin təminatçının açarı ilə imzalanıbsa qəbul edilir.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-18-packages-0-8-8",
    version: "v1.0.0",
    date: "2026-11-18",
    kind: "feature",
    title: {
      en: "Place of birth in the identity credential, rulebook links, packages 0.8.8",
      tr: "Kimlik belgesinde doğum yeri, kural kitabı bağlantıları, paketler 0.8.8",
      tk: "Şahsyýet resminamasynda doglan ýeri, düzgünler kitabyna salgylar, paketler 0.8.8",
      az: "Şəxsiyyət sənədində doğum yeri, qaydalar kitabına keçidlər, paketlər 0.8.8",
    },
    sections: {
      added: {
        en: [
          "The identity credential now carries the place of birth, only when the verified document shows it, and the name of the issuing organisation, as in the EU person identification data.",
          "Each entry in the credential type catalogue links to the rulebook for that type.",
        ],
        tr: [
          "Kimlik belgesi artık doğum yerini (yalnız doğrulanan belgede yazılıysa) ve belgeyi veren kurumun adını taşıyor; AB kişi kimlik verisindeki gibi.",
          "Belge türü kataloğundaki her kayıt, o türün kural kitabına bağlantı veriyor.",
        ],
        tk: [
          "Şahsyýet resminamasy indi doglan ýerini (diňe barlanan resminamada ýazylan bolsa) we resminamany berýän guramanyň adyny saklaýar; ÝB şahsy şahsyýet maglumatlaryndaky ýaly.",
          "Resminama görnüşleriniň katalogyndaky her ýazgy şol görnüşiň düzgünler kitabyna salgy berýär.",
        ],
        az: [
          "Şəxsiyyət sənədi artıq doğum yerini (yalnız yoxlanılan sənəddə yazılıbsa) və sənədi verən təşkilatın adını daşıyır; AB şəxsi identifikasiya məlumatlarında olduğu kimi.",
          "Sənəd növləri kataloqundakı hər qeyd həmin növün qaydalar kitabına keçid verir.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.8.8 test release. The identity credential type hash changed: wallets should update and renew their identity credential.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.8.8 deneme sürümünde. Kimlik belgesi türünün özeti değişti; cüzdanlar güncellenmeli ve kimlik belgesini yenilemeli.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.8.8 synag wersiýasynda. Şahsyýet resminamasy görnüşiniň heşi üýtgedi; gapjyklar täzelenmeli we şahsyýet resminamasyny täzelemeli.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.8.8 sınaq buraxılışındadır. Şəxsiyyət sənədi növünün heşi dəyişdi; cüzdanlar yenilənməli və şəxsiyyət sənədini yeniləməlidir.",
        ],
      },
      security: {
        en: [
          "The wallet encrypts each save of its local store under a fresh key derived for that save.",
          "A presentation request that asks the wallet to sign transaction data is refused until such a transaction type is defined; when one is, the wallet signs only the items it showed to the person.",
        ],
        tr: [
          "Cüzdan, yerel deposunun her kaydını o kayıt için türetilen yeni bir anahtarla şifreliyor.",
          "Cüzdandan işlem verisi imzalamasını isteyen sunum isteği, böyle bir işlem türü tanımlanana kadar reddediliyor; tanımlandığında cüzdan yalnız kişiye gösterdiği öğeleri imzalayacak.",
        ],
        tk: [
          "Gapjyk ýerli ammarynyň her ýazgysyny şol ýazgy üçin alnan täze açar bilen şifrleýär.",
          "Gapjykdan amal maglumatlaryna gol çekmegi soraýan görkezme haýyşy şeýle amal görnüşi kesgitlenýänçä ret edilýär; kesgitlenende gapjyk diňe adama görkezen bölümlerine gol çeker.",
        ],
        az: [
          "Cüzdan yerli anbarının hər yazısını həmin yazı üçün törədilən yeni açarla şifrələyir.",
          "Cüzdandan əməliyyat məlumatlarını imzalamağı istəyən təqdimat sorğusu belə bir əməliyyat növü müəyyən edilənə qədər rədd edilir; müəyyən edildikdə cüzdan yalnız şəxsə göstərdiyi elementləri imzalayacaq.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-17-packages-0-8-7",
    version: "v1.0.0",
    date: "2026-11-17",
    kind: "security",
    title: {
      en: "Identity number check for driving licences, longer migration passwords, packages 0.8.7",
      tr: "Sürücü belgesinde kimlik numarası denetimi, daha uzun taşıma parolası, paketler 0.8.7",
      tk: "Sürüjilik şahadatnamasynda şahsyýet belgisiniň barlagy, has uzyn göçürme açar sözi, paketler 0.8.7",
      az: "Sürücülük vəsiqəsində şəxsiyyət nömrəsinin yoxlanması, daha uzun köçürmə parolu, paketlər 0.8.7",
    },
    sections: {
      changed: {
        en: [
          "When the wallet requests a driving licence credential, it also shares the identity number from the identity credential, if there is one, and only with the identity service. The service compares it with the number on the card as a keyed digest; it does not store the number or write it into the driving licence.",
          "The @tamga-network/* packages are on npm as the 0.8.7 test release. Credential type hashes did not change; wallets that request driving licences should update.",
        ],
        tr: [
          "Cüzdan sürücü belgesi isterken kimlik belgesinde varsa kimlik numarasını da paylaşıyor, yalnız kimlik servisiyle. Servis numarayı karttaki numarayla anahtarlı bir özet üzerinden karşılaştırıyor; numarayı saklamıyor, sürücü belgesine yazmıyor.",
          "@tamga-network/* paketleri npm'de 0.8.7 deneme sürümünde. Belge türü özetleri değişmedi; sürücü belgesi isteyen cüzdanlar güncellemeli.",
        ],
        tk: [
          "Gapjyk sürüjilik şahadatnamasyny soranda, şahsyýet resminamasynda bar bolsa, şahsyýet belgisini hem paýlaşýar, diňe şahsyýet hyzmaty bilen. Hyzmat belgini kartdaky belgi bilen açarly heş arkaly deňeşdirýär; belgini saklamaýar we sürüjilik şahadatnamasyna ýazmaýar.",
          "@tamga-network/* paketleri npm-de 0.8.7 synag wersiýasynda. Resminama görnüşleriniň heşleri üýtgemedi; sürüjilik şahadatnamasyny soraýan gapjyklar täzelenmeli.",
        ],
        az: [
          "Cüzdan sürücülük vəsiqəsi istəyərkən şəxsiyyət sənədində varsa şəxsiyyət nömrəsini də paylaşır, yalnız şəxsiyyət xidməti ilə. Xidmət nömrəni kartdakı nömrə ilə açarlı heş vasitəsilə müqayisə edir; nömrəni saxlamır və sürücülük vəsiqəsinə yazmır.",
          "@tamga-network/* paketləri npm-də 0.8.7 sınaq buraxılışındadır. Sənəd növlərinin heşləri dəyişmədi; sürücülük vəsiqəsi istəyən cüzdanlar yenilənməlidir.",
        ],
      },
      security: {
        en: [
          "A wallet migration file must now be protected with a password of at least 12 characters. Older files protected with 8 or more characters can still be opened.",
          "Apps can now choose to load external trust lists only from the network's copy, so that the external list server never sees their IP address or fetch time.",
        ],
        tr: [
          "Cüzdan taşıma dosyası artık en az 12 karakterli bir parolayla korunmalı. 8 ve daha uzun parolayla korunmuş eski dosyalar açılmaya devam ediyor.",
          "Uygulamalar dış güven listelerini yalnız ağın kopyasından yüklemeyi seçebiliyor; böylece dış listenin sunucusu IP adreslerini ve çekme zamanını hiç görmüyor.",
        ],
        tk: [
          "Gapjyk göçürme faýly indi azyndan 12 nyşanly açar sözi bilen goralmaly. 8 we has köp nyşanly açar sözi bilen goralan köne faýllar açylmagyny dowam edýär.",
          "Programmalar daşarky ynam sanawlaryny diňe toruň nusgasyndan ýüklemegi saýlap bilýär; şeýlelikde daşarky sanawyň serweri olaryň IP salgysyny we alnan wagtyny hiç görmeýär.",
        ],
        az: [
          "Cüzdanın köçürmə faylı artıq ən azı 12 simvollu parolla qorunmalıdır. 8 və daha çox simvollu parolla qorunan köhnə fayllar açılmağa davam edir.",
          "Tətbiqlər xarici etibar siyahılarını yalnız şəbəkənin nüsxəsindən yükləməyi seçə bilər; beləliklə xarici siyahının serveri onların IP ünvanını və yükləmə vaxtını heç görmür.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-16-packages-0-8-6",
    version: "v1.0.0",
    date: "2026-11-16",
    kind: "security",
    title: {
      en: "Suspended issuers, identity credential renewal, future-dated credentials, packages 0.8.6",
      tr: "Askıdaki kurumlar, kimlik belgesinin yenilenmesi, ileri tarihli belgeler, paketler 0.8.6",
      tk: "Togtadylan guramalar, şahsyýet resminamasynyň täzelenmegi, geljekki senede başlaýan resminamalar, paketler 0.8.6",
      az: "Dayandırılmış qurumlar, şəxsiyyət sənədinin yenilənməsi, gələcək tarixli sənədlər, paketlər 0.8.6",
    },
    sections: {
      changed: {
        en: [
          "While an institution is suspended in the trust list, its credentials are not accepted, including those issued before the suspension. When the suspension is lifted, the earlier credentials are accepted again. Apps should show this as \"temporarily not accepted\", not \"invalid\".",
          "The wallet now gets the mdoc copy of the identity credential through the standard OpenID4VCI path, and renews the identity credential's short-lived copies regularly.",
          "A credential whose validity starts at a later date is kept in the wallet but is not offered for presentation until that date.",
          "The @tamga-network/* packages are on npm as the 0.8.6 test release. Credential type hashes changed; issuers and verifiers should use the current catalog and trust list. Apps using the zero-knowledge prover should be rebuilt after updating.",
        ],
        tr: [
          "Bir kurum güven listesinde askıdayken belgeleri kabul edilmiyor; askıdan önce verilenler de. Askı kalkınca önceki belgeler yeniden kabul ediliyor. Uygulamalar bunu \"geçersiz\" değil \"geçici olarak kabul edilmiyor\" diye göstermeli.",
          "Cüzdan, kimlik belgesinin mdoc kopyasını artık standart OpenID4VCI yolundan alıyor ve kimlik belgesinin kısa ömürlü kopyalarını düzenli olarak yeniliyor.",
          "Geçerliliği ileri bir tarihte başlayan belge cüzdanda saklanıyor, ama o tarihe kadar paylaşım için sunulmuyor.",
          "@tamga-network/* paketleri npm'de 0.8.6 deneme sürümünde. Belge türü özetleri değişti; belge verenler ve doğrulayıcılar güncel katalog ve güven listesini kullanmalı. Sıfır bilgi ispatçısını kullanan uygulamalar güncellemeden sonra yeniden derlenmeli.",
        ],
        tk: [
          "Gurama ynam sanawynda togtadylan wagtynda onuň resminamalary kabul edilmeýär; togtadylmazdan öň berlenler hem. Togtatma aýrylanda öňki resminamalar ýene kabul edilýär. Programmalar muny \"nädogry\" däl-de, \"wagtlaýyn kabul edilmeýär\" diýip görkezmeli.",
          "Gapjyk şahsyýet resminamasynyň mdoc nusgasyny indi standart OpenID4VCI ýoly bilen alýar we şahsyýet resminamasynyň gysga möhletli nusgalaryny yzygiderli täzeleýär.",
          "Hereket ediş möhleti geljekki bir senede başlaýan resminama gapjykda saklanýar, ýöne şol sene çenli paýlaşmak üçin hödürlenmeýär.",
          "@tamga-network/* paketleri npm-de 0.8.6 synag wersiýasynda. Resminama görnüşleriniň heşleri üýtgedi; resminama berijiler we barlaýjylar häzirki katalogy we ynam sanawyny ulanmaly. Nol bilim subutnamasyny düzüjini ulanýan programmalar täzelenenden soň täzeden düzülmeli.",
        ],
        az: [
          "Qurum etibar siyahısında dayandırılmış olduğu müddətdə onun sənədləri qəbul edilmir; dayandırılmadan əvvəl verilənlər də. Dayandırma götürüldükdə əvvəlki sənədlər yenidən qəbul edilir. Tətbiqlər bunu \"etibarsız\" deyil, \"müvəqqəti qəbul edilmir\" kimi göstərməlidir.",
          "Cüzdan şəxsiyyət sənədinin mdoc nüsxəsini artıq standart OpenID4VCI yolu ilə alır və şəxsiyyət sənədinin qısamüddətli nüsxələrini müntəzəm yeniləyir.",
          "Etibarlılığı gələcək bir tarixdə başlayan sənəd cüzdanda saxlanılır, lakin həmin tarixə qədər təqdim üçün göstərilmir.",
          "@tamga-network/* paketləri npm-də 0.8.6 sınaq buraxılışındadır. Sənəd növlərinin heşləri dəyişdi; sənəd verənlər və yoxlayıcılar cari kataloq və etibar siyahısından istifadə etməlidir. Sıfır bilikli sübut generatorundan istifadə edən tətbiqlər yenilənmədən sonra yenidən yığılmalıdır.",
        ],
      },
      security: {
        en: [
          "The zero-knowledge prover and verifier are rebuilt with an updated compression library that fixes a known vulnerability (RUSTSEC-2026-0344). The verifier no longer crashes its host when a prover process stops unexpectedly, and a malformed trust list is reported with the same error as any other bad list.",
        ],
        tr: [
          "Sıfır bilgi ispatçısı ve doğrulayıcısı, bilinen bir açığı kapatan güncel sıkıştırma kütüphanesiyle yeniden derlendi (RUSTSEC-2026-0344). İspatçı süreci beklenmedik biçimde durduğunda doğrulayıcı artık çalıştığı uygulamayı çökertmiyor; bozuk bir güven listesi de öteki bozuk listelerle aynı hatayla bildiriliyor.",
        ],
        tk: [
          "Nol bilim subutnamasyny düzüji we barlaýjy belli bir gowşaklygy düzedýän täzelenen gysyş kitaphanasy bilen täzeden düzüldi (RUSTSEC-2026-0344). Subutnama düzüji prosesi garaşylmadyk ýagdaýda duranda barlaýjy indi işleýän programmasyny ýykmaýar; nädogry ynam sanawy hem beýleki nädogry sanawlar ýaly şol bir ýalňyşlyk bilen habar berilýär.",
        ],
        az: [
          "Sıfır bilikli sübut generatoru və yoxlayıcısı məlum bir boşluğu aradan qaldıran yenilənmiş sıxılma kitabxanası ilə yenidən yığıldı (RUSTSEC-2026-0344). Sübut prosesi gözlənilmədən dayandıqda yoxlayıcı artıq işlədiyi tətbiqi çökdürmür; xətalı etibar siyahısı da digər xətalı siyahılar kimi eyni xəta ilə bildirilir.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-15-packages-0-8-5",
    version: "v1.0.0",
    date: "2026-11-15",
    kind: "security",
    title: {
      en: "Single-use consent, request fetched by POST, access certificate revocation, packages 0.8.5",
      tr: "Tek kullanımlık onay, isteğin POST ile alınması, erişim sertifikası iptali, paketler 0.8.5",
      tk: "Bir gezeklik tassyklama, haýyşyň POST bilen alynmagy, giriş sertifikatynyň ýatyrylmagy, paketler 0.8.5",
      az: "Birdəfəlik təsdiq, sorğunun POST ilə alınması, giriş sertifikatının ləğvi, paketlər 0.8.5",
    },
    sections: {
      added: {
        en: [
          "The wallet core can fetch a verifier's request with POST and a fresh one-time value from the wallet (OpenID4VP 1.0). The verifier must return the same value in its signed request, so an old request cannot be replayed to the wallet. The existing GET path keeps working.",
          "When a verifier's registration is suspended, revoked or expires, its access certificate is put on a revocation list in the same publication. Live in the sandbox today.",
        ],
        tr: [
          "Cüzdan çekirdeği doğrulayıcının isteğini POST ile ve cüzdandan gelen yeni, tek seferlik bir değerle alabiliyor (OpenID4VP 1.0). Doğrulayıcı aynı değeri imzalı isteğinde geri vermek zorunda; böylece eski bir istek cüzdana yeniden oynatılamıyor. Var olan GET yolu aynen çalışıyor.",
          "Bir doğrulayıcının kaydı askıya alınınca, iptal edilince ya da süresi dolunca erişim sertifikası aynı yayında iptal listesine giriyor. Bugün sandbox'ta açık.",
        ],
        tk: [
          "Gapjyk ýadrosy barlaýjynyň haýyşyny POST bilen we gapjykdan gelýän täze, bir gezeklik baha bilen alyp bilýär (OpenID4VP 1.0). Barlaýjy şol bahany gol çekilen haýyşynda yzyna bermeli; şeýlelikde köne haýyş gapjyga gaýtadan iberilip bilinmeýär. Bar bolan GET ýoly öňküsi ýaly işleýär.",
          "Barlaýjynyň hasaba alnyşy togtadylanda, ýatyrylanda ýa-da möhleti gutaranda onuň giriş sertifikaty şol bir neşirde ýatyrylanlaryň sanawyna girýär. Häzir sandboksda açyk.",
        ],
        az: [
          "Cüzdan nüvəsi yoxlayıcının sorğusunu POST ilə və cüzdandan gələn yeni, birdəfəlik dəyərlə ala bilir (OpenID4VP 1.0). Yoxlayıcı eyni dəyəri imzalı sorğusunda geri qaytarmalıdır; beləliklə köhnə sorğu cüzdana təkrar göndərilə bilməz. Mövcud GET yolu əvvəlki kimi işləyir.",
          "Yoxlayıcının qeydiyyatı dayandırıldıqda, ləğv edildikdə və ya müddəti bitdikdə onun giriş sertifikatı eyni nəşrdə ləğv siyahısına düşür. Hazırda sandbox-da açıqdır.",
        ],
      },
      security: {
        en: [
          "A consent the person gives in the wallet can be used only once and is bound to that request: the wallet will not send the answer if the request's state or encryption key changed after the consent screen.",
        ],
        tr: [
          "Kişinin cüzdanda verdiği onay yalnız bir kez kullanılabiliyor ve o isteğe bağlı: onay ekranından sonra isteğin durumu ya da şifreleme anahtarı değişirse cüzdan yanıtı göndermiyor.",
        ],
        tk: [
          "Adamyň gapjykda beren tassyklamasy diňe bir gezek ulanylyp bilner we şol haýyşa baglanýar: tassyklama ekranyndan soň haýyşyň ýagdaýy ýa-da şifrleme açary üýtgese, gapjyk jogaby ibermeýär.",
        ],
        az: [
          "Şəxsin cüzdanda verdiyi təsdiq yalnız bir dəfə istifadə oluna bilər və həmin sorğuya bağlıdır: təsdiq ekranından sonra sorğunun vəziyyəti və ya şifrələmə açarı dəyişərsə, cüzdan cavabı göndərmir.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.8.5 test release. The zero-knowledge prover's Android libraries are rebuilt for 16 KB memory pages (a Google Play requirement); apps using it should be rebuilt after updating.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.8.5 deneme sürümünde. Sıfır bilgi ispatçısının Android kütüphaneleri 16 KB bellek sayfasına göre yeniden derlendi (Google Play şartı); kullanan uygulamalar güncellemeden sonra yeniden derlenmeli.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.8.5 synag wersiýasynda. Nol bilim subutnamasyny düzüjiniň Android kitaphanalary 16 KB ýat sahypasyna görä täzeden düzüldi (Google Play talaby); ony ulanýan programmalar täzelenenden soň täzeden düzülmeli.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.8.5 sınaq buraxılışındadır. Sıfır bilikli sübut generatorunun Android kitabxanaları 16 KB yaddaş səhifəsinə görə yenidən yığıldı (Google Play tələbi); ondan istifadə edən tətbiqlər yenilənmədən sonra yenidən yığılmalıdır.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-13-packages-0-8-4",
    version: "v1.0.0",
    date: "2026-11-13",
    kind: "feature",
    title: {
      en: "Copies in face-to-face presentation, a final “is this you?” check, packages 0.8.4",
      tr: "Yüz yüze gösterimde kopya yönetimi, kimlikte son “bu sen misin?” onayı, paketler 0.8.4",
      tk: "Ýüzbe-ýüz görkezişde nusgalary dolandyrmak, kimlikde soňky “bu senmi?” tassyklamasy, paketler 0.8.4",
      az: "Üzbəüz təqdimatda nüsxələrin idarəsi, kimlikdə son “bu sənsən?” təsdiqi, paketlər 0.8.4",
    },
    sections: {
      added: {
        en: [
          "Every face-to-face presentation still uses a fresh copy of the document, so two readers cannot link the person. The wallet core now reports how many copies are left and what to do when they run out: refresh first when online, or reuse the last copy only after the person accepts a clear warning when offline. The copy is marked as used before anything is sent.",
          "When a document is issued after identity verification, the identity service can show the wallet a masked summary of the verified person (initials and birth year). The wallet asks “is this you?” and the document is issued only after the person confirms. This protects against a verification link that someone else forwarded.",
          "Before the consent screen the wallet core can tell which fields the person already shared with this verifier and which are asked for the first time. Only field names and dates are used; values never leave the device.",
        ],
        tr: [
          "Her yüz yüze gösterim yine belgenin yeni bir kopyasını kullanıyor; böylece iki okuyucu kişiyi eşleştiremiyor. Cüzdan çekirdeği artık kaç kopya kaldığını ve bitince ne yapılacağını söylüyor: internet varsa önce yenile, yoksa son kopyayı yalnız kişi açık bir uyarıyı kabul ederse yeniden kullan. Kopya, bir şey gönderilmeden önce kullanıldı olarak kaydediliyor.",
          "Kimlik doğrulamasından sonra belge verilirken kimlik servisi cüzdana doğrulanan kişinin maskeli bir özetini (baş harfler ve doğum yılı) gösterebiliyor. Cüzdan “bu sen misin?” diye soruyor; belge ancak kişi onaylarsa veriliyor. Bu, başkasının ilettiği bir doğrulama bağlantısına karşı koruyor.",
          "Onay ekranından önce cüzdan çekirdeği, kişinin bu doğrulayıcıyla daha önce hangi alanları paylaştığını ve hangilerinin ilk kez istendiğini söyleyebiliyor. Yalnız alan adları ve tarihler kullanılıyor; değerler cihazdan çıkmıyor.",
        ],
        tk: [
          "Her ýüzbe-ýüz görkeziş ýene resminamanyň täze nusgasyny ulanýar; şeýlelikde iki okaýjy adamy baglanyşdyryp bilmeýär. Gapjyk ýadrosy indi näçe nusga galandygyny we gutaranda näme etmelidigini aýdýar: internet bar bolsa ilki täzele, ýok bolsa soňky nusgany diňe adam aýdyň duýduryşy kabul etse gaýtadan ulan. Nusga hiç zat iberilmezden öň ulanyldy diýip bellenilýär.",
          "Kimlik barlagyndan soň resminama berlende kimlik hyzmaty gapjyga barlanan adamyň gizlenen gysgaça maglumatyny (baş harplary we doglan ýyly) görkezip bilýär. Gapjyk “bu senmi?” diýip soraýar; resminama diňe adam tassyklasa berilýär. Bu başga biriniň iberen barlag baglanyşygyndan goraýar.",
          "Tassyklama ekranyndan öň gapjyk ýadrosy adamyň bu barlaýjy bilen öň haýsy meýdançalary paýlaşandygyny we haýsylarynyň ilkinji gezek soralýandygyny aýdyp bilýär. Diňe meýdança atlary we seneler ulanylýar; bahalar enjamdan çykmaýar.",
        ],
        az: [
          "Hər üzbəüz təqdimat yenə sənədin yeni nüsxəsindən istifadə edir; beləliklə iki oxuyucu şəxsi əlaqələndirə bilmir. Cüzdan nüvəsi artıq neçə nüsxə qaldığını və bitəndə nə ediləcəyini bildirir: internet varsa əvvəlcə yenilə, yoxdursa son nüsxəni yalnız şəxs açıq xəbərdarlığı qəbul edərsə yenidən istifadə et. Nüsxə heç nə göndərilməmişdən əvvəl istifadə olunmuş kimi qeyd edilir.",
          "Kimlik yoxlamasından sonra sənəd verilərkən kimlik xidməti cüzdana yoxlanılan şəxsin maskalanmış xülasəsini (baş hərflər və doğum ili) göstərə bilir. Cüzdan “bu sənsən?” deyə soruşur; sənəd yalnız şəxs təsdiqləyərsə verilir. Bu, başqasının yönləndirdiyi yoxlama keçidinə qarşı qoruyur.",
          "Təsdiq ekranından əvvəl cüzdan nüvəsi şəxsin bu yoxlayıcı ilə əvvəllər hansı sahələri paylaşdığını və hansılarının ilk dəfə istənildiyini bildirə bilir. Yalnız sahə adları və tarixlər istifadə olunur; dəyərlər cihazdan çıxmır.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.8.4 test release. All additions are optional; without them the behaviour is that of 0.8.3.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.8.4 deneme sürümünde. Eklemelerin hepsi isteğe bağlı; kullanılmazsa davranış 0.8.3 ile aynı.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.8.4 synag wersiýasynda. Goşulanlaryň hemmesi islege bagly; ulanylmasa özüni alyp barşy 0.8.3 bilen birmeňzeş.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.8.4 sınaq buraxılışındadır. Bütün əlavələr ixtiyaridir; istifadə edilməsə davranış 0.8.3 ilə eynidir.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-12-packages-0-8-3",
    version: "v1.0.0",
    date: "2026-11-12",
    kind: "security",
    title: {
      en: "The verifier returns only what was asked for, the wallet core ties registration to the signer, packages 0.8.3",
      tr: "Doğrulayıcı yalnız istenen alanları döndürüyor, cüzdan çekirdeği kaydı imzalayana bağlıyor, paketler 0.8.3",
      tk: "Barlaýjy diňe soralan meýdançalary gaýtarýar, gapjyk ýadrosy hasaba alşy gol çekene baglaýar, paketler 0.8.3",
      az: "Yoxlayıcı yalnız istənən sahələri qaytarır, cüzdan nüvəsi qeydiyyatı imzalayana bağlayır, paketlər 0.8.3",
    },
    sections: {
      security: {
        en: [
          "The verifier now returns only the fields the verification policy asks for. The technical fields of a document and anything the wallet disclosed beyond the request are no longer in the result.",
          "The verifier limits how far a revocation list may run ahead of its last anchor. When the list is newer than the latest anchor by more than one hour (the default), the result is “undetermined” instead of a decision. A site that verifies on its own server should reload the anchors more often than that.",
          "The wallet core can tie a verifier's registration certificate to the certificate that signed the request. A self-signed certificate that copies a registered organisation's identifier no longer counts as that organisation.",
          "The wallet core refuses http addresses by default, both in a document offer and in the address it returns to after a presentation. Local development needs an explicit option.",
          "The trust list publisher stops when a record of the previously published list is missing from the new one or when a history row was changed. A removal goes through only with an approved entry that is bound to one list version.",
        ],
        tr: [
          "Doğrulayıcı artık yalnız doğrulama politikasının istediği alanları döndürüyor. Belgenin teknik alanları ve cüzdanın istenenden fazla açtığı alanlar sonuçta yer almıyor.",
          "Doğrulayıcı, bir iptal listesinin son çapasının ne kadar önüne geçebileceğini sınırlıyor. Liste son çapadan bir saatten (varsayılan) daha yeniyse sonuç karar yerine “belirsiz” oluyor. Kendi sunucusunda doğrulama yapan bir site çapaları bundan daha sık yenilemeli.",
          "Cüzdan çekirdeği, doğrulayıcının kayıt sertifikasını isteği imzalayan sertifikaya bağlayabiliyor. Kayıtlı bir kurumun kimliğini kopyalayan, kendinden imzalı bir sertifika artık o kurum sayılmıyor.",
          "Cüzdan çekirdeği http adreslerini varsayılan olarak reddediyor; hem belge teklifinde hem de sunumdan sonra dönülen adreste. Yerel geliştirme için açık bir seçenek gerekiyor.",
          "Güven listesi yayıncısı, önceki yayımlanan listedeki bir kayıt yeni listede yoksa ya da bir geçmiş satırı değiştirilmişse duruyor. Bir kaydın çıkarılması ancak tek bir liste sürümüne bağlı, onaylı bir girdiyle geçiyor.",
        ],
        tk: [
          "Barlaýjy indi diňe barlag syýasatynyň soraýan meýdançalaryny gaýtarýar. Resminamanyň tehniki meýdançalary we gapjygyň soralandan artyk açan meýdançalary netijede ýok.",
          "Barlaýjy ýatyrylyş sanawynyň soňky labyryndan näçe öňe geçip biljekdigini çäklendirýär. Sanaw soňky labyrdan bir sagatdan (deslapky baha) köp täze bolsa, netije karar däl-de, “näbelli” bolýar. Öz serwerinde barlag geçirýän saýt labyrlary mundan ýygy-ýygydan täzelemeli.",
          "Gapjyk ýadrosy barlaýjynyň hasaba alyş sertifikatyny haýyşa gol çeken sertifikata baglap bilýär. Hasaba alnan guramanyň kimligini göçürýän, öz-özüne gol çekilen sertifikat indi şol gurama hasaplanmaýar.",
          "Gapjyk ýadrosy http salgylaryny deslapky ýagdaýda ret edýär; resminama teklibinde hem, görkezişden soň gaýdylýan salgyda hem. Ýerli işläp düzmek üçin aýdyň saýlaw gerek.",
          "Ynam sanawynyň neşirçisi öň çap edilen sanawdaky bir ýazgy täze sanawda ýok bolsa ýa-da taryh setiri üýtgedilen bolsa durýar. Ýazgyny aýyrmak diňe bir sanaw wersiýasyna baglanan, tassyklanan ýazgy bilen geçýär.",
        ],
        az: [
          "Yoxlayıcı artıq yalnız yoxlama siyasətinin istədiyi sahələri qaytarır. Sənədin texniki sahələri və cüzdanın istəniləndən artıq açdığı sahələr nəticədə yer almır.",
          "Yoxlayıcı ləğv siyahısının son lövbərindən nə qədər irəli keçə biləcəyini məhdudlaşdırır. Siyahı son lövbərdən bir saatdan (standart dəyər) çox yenidirsə, nəticə qərar əvəzinə “qeyri-müəyyən” olur. Öz serverində yoxlama aparan sayt lövbərləri bundan daha tez-tez yeniləməlidir.",
          "Cüzdan nüvəsi yoxlayıcının qeydiyyat sertifikatını sorğunu imzalayan sertifikata bağlaya bilir. Qeydiyyatlı qurumun identifikatorunu kopyalayan, özü-özünü imzalamış sertifikat artıq həmin qurum sayılmır.",
          "Cüzdan nüvəsi http ünvanlarını standart olaraq rədd edir; həm sənəd təklifində, həm də təqdimatdan sonra qayıdılan ünvanda. Lokal tərtibat üçün açıq seçim lazımdır.",
          "Etibar siyahısının naşiri əvvəl dərc olunmuş siyahıdakı bir qeyd yeni siyahıda yoxdursa və ya tarixçə sətri dəyişdirilibsə dayanır. Qeydin çıxarılması yalnız tək bir siyahı versiyasına bağlı, təsdiqlənmiş girişlə keçir.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.8.3 test release; the stable 1.0.0 comes when everything is ready.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.8.3 deneme sürümünde; kararlı 1.0.0 her şey hazır olunca gelir.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.8.3 synag wersiýasynda; durnukly 1.0.0 hemme zat taýýar bolanda geler.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.8.3 sınaq buraxılışı kimi mövcuddur; sabit 1.0.0 hər şey hazır olduqda çıxacaq.",
        ],
      },
    },
    note: {
      en: "Applications built on the wallet core have to be updated, not only the package. For a local development server pass allowLocalDevHost. To get the registration certificate check pass signerTrust, and do not accept a result that says signerTrusted: false. When a document is issued after an identity presentation and the result comes back to the app's own address, pass that address as callbackUri. The steps are in the package changelog, in the 0.8.3 section.",
      tr: "Cüzdan çekirdeğini kullanan uygulamaların da güncellenmesi gerekiyor, yalnız paketi yükseltmek yetmiyor. Yerel geliştirme sunucusu için allowLocalDevHost verin. Kayıt sertifikası denetimi için signerTrust verin ve signerTrusted: false dönen sonucu geçerli saymayın. Belge bir kimlik sunumundan sonra veriliyorsa ve sonuç uygulamanın kendi adresine dönüyorsa bu adresi callbackUri olarak verin. Adımlar paket değişiklik kaydının 0.8.3 bölümünde.",
      tk: "Gapjyk ýadrosyny ulanýan programmalary hem täzelemeli, diňe paketi ýokarlandyrmak ýeterlik däl. Ýerli işläp düzüş serweri üçin allowLocalDevHost beriň. Hasaba alyş sertifikatynyň barlagy üçin signerTrust beriň we signerTrusted: false gaýtarýan netijäni dogry hasaplamaň. Resminama kimlik görkezişinden soň berilýän bolsa we netije programmanyň öz salgysyna gaýdýan bolsa, şol salgyny callbackUri hökmünde beriň. Ädimler paket üýtgeşme ýazgysynyň 0.8.3 bölüminde.",
      az: "Cüzdan nüvəsindən istifadə edən tətbiqlər də yenilənməlidir, yalnız paketi yüksəltmək kifayət etmir. Lokal tərtibat serveri üçün allowLocalDevHost verin. Qeydiyyat sertifikatının yoxlanması üçün signerTrust verin və signerTrusted: false qaytaran nəticəni etibarlı saymayın. Sənəd kimlik təqdimatından sonra verilirsə və nəticə tətbiqin öz ünvanına qayıdırsa, bu ünvanı callbackUri kimi verin. Addımlar paket dəyişiklik qeydinin 0.8.3 bölməsindədir.",
    },
  },
  {
    id: "v1.0.0-2026-11-05-packages-0-8-2",
    version: "v1.0.0",
    date: "2026-11-05",
    kind: "feature",
    title: {
      en: "The onboarding tool is on npm, the wallet core refuses ambiguous verifiers, packages 0.8.2",
      tr: "Katılım aracı npm'de, cüzdan çekirdeği belirsiz doğrulayıcıyı kabul etmiyor, paketler 0.8.2",
      tk: "Goşulyş guraly npm-de, gapjyk ýadrosy düşnüksiz barlaýjyny kabul etmeýär, paketler 0.8.2",
      az: "Qoşulma aləti npm-də, cüzdan nüvəsi qeyri-müəyyən yoxlayıcını qəbul etmir, paketlər 0.8.2",
    },
    sections: {
      added: {
        en: [
          "The onboarding tool @tamga-network/onboard is on npm for the first time. An institution's IT team uses it to prepare the registration application and check it against the registration rules, to create the institution's keys on its own computer, to check its own setup and, after joining, to check how the institution appears in the signed trust list. It writes nothing to the network or to the list and asks for no personal data.",
          "The same tool works as a local MCP server, so the institution's own AI assistant can run the steps. It also has the steps for a state or an operator that will run a node of the shared ledger: creating the node key on its own machine, the declaration sent to the operator and a read-only check of the running node.",
        ],
        tr: [
          "Katılım aracı @tamga-network/onboard ilk kez npm'de. Kurumun bilgi işlem ekibi bu araçla başvuru dosyasını hazırlıyor ve kayıt kurallarına göre denetliyor, kurumun anahtarlarını kendi bilgisayarında üretiyor, kendi kurulumunu denetliyor ve katıldıktan sonra kurumun imzalı güven listesinde nasıl göründüğüne bakıyor. Araç ağa ve listeye hiçbir şey yazmıyor, kişisel veri istemiyor.",
          "Aynı araç yerel bir MCP sunucusu olarak da çalışıyor; kurumun kendi yapay zekâ asistanı adımları yürütebiliyor. Ortak defterde düğüm çalıştıracak bir devlet ya da işletmeci için de adımları var: düğüm anahtarını kendi makinesinde üretmek, işletmeciye gidecek bildirimi yazmak ve çalışan düğümü yalnız okuyarak denetlemek.",
        ],
        tk: [
          "Goşulyş guraly @tamga-network/onboard ilkinji gezek npm-de. Guramanyň IT topary bu gural bilen hasaba alyş arzasyny taýýarlaýar we ony hasaba alyş düzgünlerine görä barlaýar, guramanyň açarlaryny öz kompýuterinde döredýär, öz gurnamasyny barlaýar we goşulandan soň guramanyň gol çekilen ynam sanawynda nähili görünýändigine seredýär. Gural tora we sanawa hiç zat ýazmaýar, şahsy maglumat soramaýar.",
          "Şol bir gural ýerli MCP serweri hökmünde hem işleýär; guramanyň öz emeli aň kömekçisi ädimleri ýerine ýetirip bilýär. Umumy sanaw kitabynda düwün işletjek döwlet ýa-da operator üçin hem ädimleri bar: düwün açaryny öz maşynynda döretmek, operatora iberiljek beýannamany ýazmak we işleýän düwüni diňe okap barlamak.",
        ],
        az: [
          "Qoşulma aləti @tamga-network/onboard ilk dəfə npm-dədir. Qurumun İT komandası bu alətlə qeydiyyat müraciətini hazırlayır və onu qeydiyyat qaydalarına görə yoxlayır, qurumun açarlarını öz kompüterində yaradır, öz quraşdırmasını yoxlayır və qoşulduqdan sonra qurumun imzalanmış etibar siyahısında necə göründüyünə baxır. Alət şəbəkəyə və siyahıya heç nə yazmır, şəxsi məlumat istəmir.",
          "Eyni alət lokal MCP serveri kimi də işləyir; qurumun öz süni intellekt köməkçisi addımları icra edə bilir. Ortaq reyestrdə qovşaq işlədəcək dövlət və ya operator üçün də addımları var: qovşaq açarını öz maşınında yaratmaq, operatora göndəriləcək bəyannaməni yazmaq və işləyən qovşağı yalnız oxuyaraq yoxlamaq.",
        ],
      },
      security: {
        en: [
          "In the wallet core, a verifier whose name appears in more than one country's list without a recorded move is now treated as unregistered on every lookup path, also when the request names the verifier by its certificate. The person sees the “not found in the trust list” warning, and a request that needs a registration is refused.",
        ],
        tr: [
          "Cüzdan çekirdeğinde, adı birden çok ülkenin listesinde görünen ve taşınması kayıtlı olmayan bir doğrulayıcı artık her arama yolunda kayıtsız sayılıyor; istek doğrulayıcıyı sertifikasıyla andığında da. Kişi “güven listesinde bulunamadı” uyarısını görüyor; kayıt gerektiren istek reddediliyor.",
        ],
        tk: [
          "Gapjyk ýadrosynda ady birnäçe ýurduň sanawynda görünýän we geçişi ýazga geçirilmedik barlaýjy indi her gözleg ýolunda hasaba alynmadyk hasaplanýar; haýyş barlaýjyny sertifikaty bilen görkezende hem. Adam “ynam sanawynda tapylmady” duýduryşyny görýär; hasaba alyşy talap edýän haýyş ret edilýär.",
        ],
        az: [
          "Cüzdan nüvəsində adı birdən çox ölkənin siyahısında görünən və keçidi qeydə alınmamış yoxlayıcı artıq hər axtarış yolunda qeydiyyatsız sayılır; sorğu yoxlayıcını sertifikatı ilə göstərdikdə də. Şəxs “etibar siyahısında tapılmadı” xəbərdarlığını görür; qeydiyyat tələb edən sorğu rədd edilir.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.8.2 test release, now ten packages; the stable 1.0.0 comes when everything is ready.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.8.2 deneme sürümünde, artık on paket; kararlı 1.0.0 her şey hazır olunca gelir.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.8.2 synag wersiýasynda, indi on paket; durnukly 1.0.0 hemme zat taýýar bolanda geler.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.8.2 sınaq buraxılışı kimi mövcuddur, artıq on paket; sabit 1.0.0 hər şey hazır olduqda çıxacaq.",
        ],
      },
    },
    note: {
      en: "Install the onboarding tool with npm install -g @tamga-network/onboard. Its first release was published by hand without provenance; later releases come from the automated release workflow. No other package changed its API; details in the package CHANGELOG under “Behaviour changes in 0.8.2”.",
      tr: "Katılım aracını npm install -g @tamga-network/onboard ile kurabilirsiniz. İlk sürümü elle ve kaynak kanıtı (provenance) olmadan yayımlandı; sonraki sürümler otomatik yayın akışından gelecek. Başka hiçbir paketin arayüzü değişmedi; ayrıntılar paket CHANGELOG'unda “Behaviour changes in 0.8.2” başlığında.",
      tk: "Goşulyş guralyny npm install -g @tamga-network/onboard bilen gurnap bilersiňiz. Onuň ilkinji wersiýasy el bilen we gelip çykyş subutnamasy (provenance) bolmazdan çap edildi; indiki wersiýalar awtomatik çap ediş akymyndan geler. Başga hiç bir paketiň interfeýsi üýtgemedi; jikme-jiklikler paketiň CHANGELOG-ynda “Behaviour changes in 0.8.2” bölüminde.",
      az: "Qoşulma alətini npm install -g @tamga-network/onboard ilə quraşdıra bilərsiniz. İlk versiyası əl ilə və mənşə sübutu (provenance) olmadan dərc olundu; sonrakı versiyalar avtomatik dərc axınından gələcək. Başqa heç bir paketin interfeysi dəyişmədi; təfərrüatlar paketin CHANGELOG-unda “Behaviour changes in 0.8.2” başlığındadır.",
    },
  },
  {
    id: "v1.0.0-2026-11-05-packages-0-8-1",
    version: "v1.0.0",
    date: "2026-11-05",
    kind: "security",
    title: {
      en: "A fake answer cannot block the real wallet, ambiguous identities fail closed, packages 0.8.1",
      tr: "Sahte yanıt gerçek cüzdanı engelleyemez, belirsiz kimlikler kapalı kalır, paketler 0.8.1",
      tk: "Ýasama jogap hakyky gapjygy päsgel berip bilmeýär, düşnüksiz kimlikler ýapyk galýar, paketler 0.8.1",
      az: "Saxta cavab əsl cüzdanı əngəlləyə bilmir, qeyri-müəyyən kimliklər bağlı qalır, paketlər 0.8.1",
    },
    sections: {
      security: {
        en: [
          "A site that verifies on its own server now locks each copy of a presentation request separately and accepts an answer in one single step. A slow or fake answer on one copy can no longer hold up the real wallet's answer, and when two answers arrive at the same moment only one of them is accepted.",
          "When a presentation comes through the browser (the Digital Credentials API), the intended audience is taken from the page's own address. An answer meant for another site is refused at the very first step, with a clear message.",
          "When a wallet receives a document, the package now tells it if the issuing institution's registration status could not be checked, so the wallet can warn the person instead of staying silent.",
          "For mdoc documents, what an institution is registered to ask for is checked together with its namespace: a field with the same name in another namespace no longer counts as allowed.",
          "When the same identity (a verifier's name or a gate group) appears in more than one country's list, it is treated as unknown and closed. A move from one country to another is accepted only when the old country's signed list records the move in a structured form.",
        ],
        tr: [
          "Kendi sunucusunda doğrulama yapan bir site artık sunum isteğinin her kopyasını ayrı kilitliyor ve bir yanıtı tek adımda kabul ediyor. Bir kopyadaki yavaş ya da sahte yanıt gerçek cüzdanın yanıtını artık bekletemiyor; aynı anda iki yanıt gelirse yalnız biri kabul ediliyor.",
          "Sunum tarayıcı üzerinden (Digital Credentials API) geldiğinde hedef kitle sayfanın kendi adresinden alınıyor. Başka bir site için hazırlanmış yanıt daha ilk adımda, açık bir mesajla reddediliyor.",
          "Cüzdan bir belge alırken, belgeyi veren kurumun kayıt durumu denetlenemezse paket bunu cüzdana bildiriyor; cüzdan sessiz kalmak yerine kişiyi uyarabiliyor.",
          "mdoc belgelerde bir kurumun isteyebileceği alanlar ad alanıyla birlikte denetleniyor: başka bir ad alanındaki aynı adlı alan artık izinli sayılmıyor.",
          "Aynı kimlik (bir doğrulayıcının adı ya da bir kapı grubu) birden çok ülkenin listesinde görünürse bilinmiyor sayılıyor ve kapalı kalıyor. Bir ülkeden ötekine taşınma ancak eski ülkenin imzalı listesi bu taşınmayı yapılı biçimde kaydettiyse kabul ediliyor.",
        ],
        tk: [
          "Öz serwerinde barlag geçirýän saýt indi görkeziş haýyşynyň her nusgasyny aýratyn gulplaýar we jogaby bir ädimde kabul edýär. Bir nusgadaky haýal ýa-da ýasama jogap hakyky gapjygyň jogabyny indi saklap bilmeýär; bir wagtda iki jogap gelse diňe biri kabul edilýär.",
          "Görkeziş brauzer arkaly (Digital Credentials API) gelende niýetlenen alyjy sahypanyň öz salgysyndan alynýar. Başga saýt üçin taýýarlanan jogap ilkinji ädimde, aýdyň habar bilen ret edilýär.",
          "Gapjyk resminama alanda, resminamany berýän guramanyň hasaba alyş ýagdaýyny barlap bolmasa, paket muny gapjyga habar berýär; gapjyk dymmagyň ýerine adamy duýduryp bilýär.",
          "mdoc resminamalarynda guramanyň sorap biljek meýdançalary at giňişligi bilen bilelikde barlanýar: başga at giňişligindäki şol bir atly meýdança indi rugsat berlen hasaplanmaýar.",
          "Şol bir kimlik (barlaýjynyň ady ýa-da gapy topary) birnäçe ýurduň sanawynda görünse, ol näbelli hasaplanýar we ýapyk galýar. Bir ýurtdan beýlekisine geçiş diňe köne ýurduň gol çekilen sanawy bu geçişi düzümleýin görnüşde ýazga geçiren bolsa kabul edilýär.",
        ],
        az: [
          "Öz serverində yoxlama aparan sayt artıq təqdimat sorğusunun hər nüsxəsini ayrıca kilidləyir və cavabı tək addımda qəbul edir. Bir nüsxədəki yavaş və ya saxta cavab əsl cüzdanın cavabını artıq gözlədə bilmir; eyni anda iki cavab gəlsə, yalnız biri qəbul olunur.",
          "Təqdimat brauzer vasitəsilə (Digital Credentials API) gəldikdə nəzərdə tutulan alıcı səhifənin öz ünvanından götürülür. Başqa sayt üçün hazırlanmış cavab elə ilk addımda, aydın mesajla rədd edilir.",
          "Cüzdan sənəd alarkən sənədi verən qurumun qeydiyyat statusu yoxlana bilmirsə, paket bunu cüzdana bildirir; cüzdan susmaq əvəzinə şəxsi xəbərdar edə bilir.",
          "mdoc sənədlərində qurumun istəyə biləcəyi sahələr ad sahəsi ilə birlikdə yoxlanılır: başqa ad sahəsindəki eyni adlı sahə artıq icazəli sayılmır.",
          "Eyni kimlik (yoxlayıcının adı və ya keçid qrupu) birdən çox ölkənin siyahısında görünərsə, naməlum sayılır və bağlı qalır. Bir ölkədən digərinə keçid yalnız köhnə ölkənin imzalı siyahısı bu keçidi strukturlaşdırılmış formada qeyd edibsə qəbul olunur.",
        ],
      },
      added: {
        en: [
          "The trust lists' anchor log knows new kinds of lines, in preparation for a later mirror of the lists on a ledger. The ledger itself stays switched off.",
        ],
        tr: [
          "Güven listelerinin çapa günlüğü yeni satır türlerini tanıyor; bu, listelerin ileride bir defterde yansıtılmasına hazırlık. Defterin kendisi kapalı kalıyor.",
        ],
        tk: [
          "Ynam sanawlarynyň labyr žurnaly setirleriň täze görnüşlerini tanaýar; bu sanawlaryň geljekde bir sanaw kitabynda şekillendirilmegine taýýarlyk. Kitabyň özi öçük galýar.",
        ],
        az: [
          "Etibar siyahılarının lövbər jurnalı yeni sətir növlərini tanıyır; bu, siyahıların gələcəkdə bir reyestrdə əks olunmasına hazırlıqdır. Reyestrin özü bağlı qalır.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.8.1 test release; the stable 1.0.0 comes when everything is ready.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.8.1 deneme sürümünde; kararlı 1.0.0 her şey hazır olunca gelir.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.8.1 synag wersiýasynda; durnukly 1.0.0 hemme zat taýýar bolanda geler.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.8.1 sınaq buraxılışı kimi mövcuddur; sabit 1.0.0 hər şey hazır olduqda çıxacaq.",
        ],
      },
    },
    note: {
      en: "Some behaviours changed in the safer direction. Developers who verify on their own server should accept an answer with tryConsume(): the old pattern that ended with consume() now throws PresentationAlreadyConsumedError instead of accepting a second answer. On the browser path, pass the page origin and leave aud out. Every change and its migration step are in the package changelog, under “Behaviour changes in 0.8.1”.",
      tr: "Bazı davranışlar daha güvenli yönde değişti. Kendi sunucusunda doğrulama yapan geliştiriciler bir yanıtı tryConsume() ile kabul etmeli: consume() ile biten eski kalıp artık ikinci bir yanıtı kabul etmek yerine PresentationAlreadyConsumedError hatası veriyor. Tarayıcı yolunda sayfanın kökenini verin, aud vermeyin. Bütün değişiklikler ve geçiş adımları paket değişiklik kaydında, “Behaviour changes in 0.8.1” başlığı altında.",
      tk: "Käbir hereketler has howpsuz tarapa üýtgedi. Öz serwerinde barlag geçirýän işläp düzüjiler jogaby tryConsume() bilen kabul etmeli: consume() bilen gutarýan köne nusga indi ikinji jogaby kabul etmegiň ýerine PresentationAlreadyConsumedError ýalňyşlygyny berýär. Brauzer ýolunda sahypanyň gelip çykyşyny beriň, aud bermäň. Ähli üýtgeşmeler we geçiş ädimleri paket üýtgeşme ýazgysynda, “Behaviour changes in 0.8.1” bölüminde.",
      az: "Bəzi davranışlar daha təhlükəsiz istiqamətdə dəyişdi. Öz serverində yoxlama aparan tərtibatçılar cavabı tryConsume() ilə qəbul etməlidir: consume() ilə bitən köhnə nümunə artıq ikinci cavabı qəbul etmək əvəzinə PresentationAlreadyConsumedError xətası verir. Brauzer yolunda səhifənin mənşəyini verin, aud verməyin. Bütün dəyişikliklər və keçid addımları paket dəyişiklik qeydində, “Behaviour changes in 0.8.1” başlığı altındadır.",
    },
  },
  {
    id: "v1.0.0-2026-11-04-whitepaper",
    version: "v1.0.0",
    date: "2026-11-04",
    kind: "feature",
    title: {
      en: "Expanded whitepaper in four languages, revised manifesto, roadmap by conditions",
      tr: "Dört dilde genişletilmiş whitepaper, gözden geçirilmiş manifesto, koşullara göre yol haritası",
      tk: "Dört dilde giňeldilen whitepaper, gaýtadan seredilen manifest, şertlere görä ýol kartasy",
      az: "Dörd dildə genişləndirilmiş whitepaper, yenidən baxılmış manifest, şərtlərə görə yol xəritəsi",
    },
    sections: {
      added: {
        en: [
          "The whitepaper's expanded edition (still version 1.0, November 2026) in English, Turkish, Turkmen and Azerbaijani: twenty-four chapters on how the network works, why each major choice was made and where it is going, with every decision, the declared residual risks and the open questions in one place. The PDFs are on the whitepaper page.",
        ],
        tr: [
          "Whitepaper'ın genişletilmiş baskısı (sürüm 1.0 kaldı, Kasım 2026) İngilizce, Türkçe, Türkmence ve Azerbaycan Türkçesiyle: ağın nasıl çalıştığını, her önemli seçimin neden yapıldığını ve nereye gittiğini yirmi dört bölümde anlatıyor; bütün kararlar, beyan edilen artık riskler ve açık sorular bir arada. PDF'ler whitepaper sayfasında.",
        ],
        tk: [
          "Whitepaper-iň giňeldilen neşiri (1.0 wersiýa galdy, 2026-njy ýylyň noýabry) iňlis, türk, türkmen we azerbaýjan dillerinde: toruň nähili işleýändigini, her möhüm saýlawyň näme üçin edilendigini we nirä barýandygyny ýigrimi dört bölümde düşündirýär; ähli kararlar, yglan edilen galyndy töwekgelçilikler we açyk soraglar bir ýerde. PDF-ler whitepaper sahypasynda.",
        ],
        az: [
          "Whitepaper-in genişləndirilmiş nəşri (versiya 1.0 qaldı, noyabr 2026) ingilis, türk, türkmən və Azərbaycan dillərində: şəbəkənin necə işlədiyini, hər mühüm seçimin niyə edildiyini və hara getdiyini iyirmi dörd fəsildə izah edir; bütün qərarlar, bəyan edilmiş qalıq risklər və açıq suallar bir yerdə. PDF-lər whitepaper səhifəsindədir.",
        ],
      },
      changed: {
        en: [
          "The manifesto was revised in all four languages and its PDFs were rebuilt.",
          "The roadmap now follows the whitepaper: stages tied to conditions rather than dates (list stage, preparation, foundation, ledger, state participation, institutional expansion) plus research directions. The scenarios page says the same: institution credentials reach the real network as the first institutions join.",
        ],
        tr: [
          "Manifesto dört dilde gözden geçirildi ve PDF'leri yeniden basıldı.",
          "Yol haritası artık whitepaper'ı izliyor: tarihlere değil koşullara bağlı aşamalar (liste aşaması, hazırlık, vakıf, defter, devlet katılımı, kurumsal genişleme) ve araştırma yönleri. Senaryolar sayfası da aynısını söylüyor: kurum belgeleri gerçek ağa ilk kurumlar katıldıkça gelecek.",
        ],
        tk: [
          "Manifest dört dilde gaýtadan seredildi we PDF-leri täzeden guruldy.",
          "Ýol kartasy indi whitepaper-e eýerýär: senelere däl, şertlere bagly tapgyrlar (sanaw tapgyry, taýýarlyk, gazna, kitap, döwletiň goşulmagy, institusional giňelme) we gözleg ugurlary. Ssenariler sahypasy hem şony aýdýar: gurama resminamalary hakyky tora ilkinji guramalar goşuldygyça geler.",
        ],
        az: [
          "Manifest dörd dildə yenidən baxıldı və PDF-ləri yenidən quruldu.",
          "Yol xəritəsi artıq whitepaper-i izləyir: tarixlərə deyil, şərtlərə bağlı mərhələlər (siyahı mərhələsi, hazırlıq, fond, reyestr, dövlətin qoşulması, institusional genişlənmə) və tədqiqat istiqamətləri. Ssenarilər səhifəsi də eyni şeyi deyir: qurum sənədləri real şəbəkəyə ilk qurumlar qoşulduqca gələcək.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-11-03-packages-0-8-0",
    version: "v1.0.0",
    date: "2026-11-03",
    kind: "security",
    title: {
      en: "Safer defaults: a fresh request for every fetch, status checks that fail closed, packages 0.8.0",
      tr: "Daha güvenli varsayılanlar: her çekime yeni istek, kapalı kalan durum denetimleri, paketler 0.8.0",
      tk: "Has howpsuz deslapky sazlamalar: her alnyşa täze haýyş, ýapyk galýan ýagdaý barlaglary, paketler 0.8.0",
      az: "Daha təhlükəsiz standartlar: hər çəkilişə yeni sorğu, bağlı qalan status yoxlamaları, paketlər 0.8.0",
    },
    sections: {
      security: {
        en: [
          "A site that verifies documents with our packages now gets the safe mode without asking for it: every time a wallet fetches the presentation request, it receives its own fresh request. The old single shared request is produced only when a developer asks for it explicitly, and it will be removed in a later release.",
          "A wallet reads the status of its own wallet unit strictly: only a clear “valid” lets it use the unit; a suspended unit is not used but is not deleted either, because suspension is temporary; a revoked unit, or a value the wallet does not recognise, counts as revoked.",
          "A gate group is active only while the institution behind it is active. When that institution is suspended, revoked or leaves the trust list, its gates close together with the list.",
          "On the real network, Tamga Verify takes the keys of gate terminals only from the signed trust list; a key set in the server's environment stops the service from starting. The sandbox is unchanged.",
        ],
        tr: [
          "Paketlerimizle belge doğrulayan bir site artık güvenli kipi istemeden alıyor: cüzdan sunum isteğini her çektiğinde kendine ait yeni bir istek alıyor. Eski, herkesin paylaştığı tek istek yalnız geliştirici açıkça isterse üretiliyor ve ileriki bir sürümde kaldırılacak.",
          "Cüzdan kendi cüzdan biriminin durumunu sıkı okuyor: birimi yalnız açık bir “geçerli” durumunda kullanıyor; askıya alınmış birim kullanılmıyor ama silinmiyor da, çünkü askı geçicidir; iptal edilmiş birim ya da cüzdanın tanımadığı bir değer iptal sayılıyor.",
          "Bir kapı grubu, arkasındaki kurum etkin olduğu sürece etkin. O kurum askıya alınır, iptal edilir ya da güven listesinden çıkarsa kapıları listeyle birlikte kapanıyor.",
          "Gerçek ağda Tamga Verify kapı terminallerinin anahtarlarını yalnız imzalı güven listesinden alıyor; sunucu ortamına yazılmış bir anahtar varsa servis başlamıyor. Sandbox'ta değişiklik yok.",
        ],
        tk: [
          "Paketlerimiz bilen resminama barlaýan saýt indi howpsuz tertibi soramazdan alýar: gapjyk görkeziş haýyşyny her gezek alanda özüne degişli täze haýyş alýar. Köne, hemmeler üçin umumy ýeke haýyş diňe işläp düzüji aç-açan sorasa döredilýär we geljekki wersiýada aýrylar.",
          "Gapjyk öz gapjyk biriminiň ýagdaýyny berk okaýar: birimi diňe aýdyň “dogry” ýagdaýynda ulanýar; togtadylan birim ulanylmaýar, emma pozulmaýar hem, sebäbi togtatma wagtlaýyndyr; ýatyrylan birim ýa-da gapjygyň tanamaýan bahasy ýatyrylan hasaplanýar.",
          "Gapy topary onuň aňyrsyndaky gurama işjeň bolsa işjeňdir. Şol gurama togtadylsa, ýatyrylsa ýa-da ynam sanawyndan çyksa, onuň gapylary sanaw bilen bilelikde ýapylýar.",
          "Hakyky torda Tamga Verify gapy terminallarynyň açarlaryny diňe gol çekilen ynam sanawyndan alýar; serweriň gurşawyna ýazylan açar bar bolsa hyzmat başlamaýar. Sandbox-da üýtgeşme ýok.",
        ],
        az: [
          "Paketlərimizlə sənəd yoxlayan sayt artıq təhlükəsiz rejimi istəmədən alır: cüzdan təqdimat sorğusunu hər dəfə çəkəndə özünə məxsus yeni sorğu alır. Köhnə, hamının paylaşdığı tək sorğu yalnız tərtibatçı açıq şəkildə istədikdə yaradılır və sonrakı buraxılışda çıxarılacaq.",
          "Cüzdan öz cüzdan vahidinin statusunu sərt oxuyur: vahidi yalnız aydın “etibarlı” statusunda istifadə edir; dayandırılmış vahid istifadə olunmur, amma silinmir də, çünki dayandırma müvəqqətidir; ləğv edilmiş vahid və ya cüzdanın tanımadığı dəyər ləğv edilmiş sayılır.",
          "Keçid qrupu arxasındakı qurum aktiv olduğu müddətdə aktivdir. Həmin qurum dayandırılarsa, ləğv edilərsə və ya etibar siyahısından çıxarsa, onun keçidləri siyahı ilə birlikdə bağlanır.",
          "Real şəbəkədə Tamga Verify keçid terminallarının açarlarını yalnız imzalı etibar siyahısından götürür; server mühitində açar yazılıbsa xidmət başlamır. Sandbox-da dəyişiklik yoxdur.",
        ],
      },
      fixed: {
        en: [
          "The limit on how often a wallet may answer now applies to each request separately, so someone flooding their own copy of a request can no longer slow down the real person's answer.",
          "A request copy is replaced only after the new one has been signed, and several fetches at the same moment can no longer go past the limit.",
          "The wallet never swaps a registration-certificate status list for an older one, so a revocation, once seen, cannot disappear.",
          "When a registrar moves its status list to a new address, the entries of the old list keep being followed and are closed with the publication.",
        ],
        tr: [
          "Cüzdanın ne sıklıkla yanıt verebileceğine dair sınır artık her isteğe ayrı uygulanıyor; kendi istek kopyasını yanıtla dolduran biri gerçek kişinin yanıtını artık yavaşlatamıyor.",
          "Bir istek kopyası ancak yenisi imzalandıktan sonra değiştiriliyor; aynı anda gelen birden çok çekim artık sınırı aşamıyor.",
          "Cüzdan bir kayıt sertifikası durum listesini asla daha eskisiyle değiştirmiyor; bir kez görülen iptal kaybolamıyor.",
          "Bir kayıt kuruluşu durum listesini yeni bir adrese taşıdığında eski listedeki girdiler izlenmeye devam ediyor ve yayınla birlikte kapatılıyor.",
        ],
        tk: [
          "Gapjygyň näçe gezek jogap berip biljekdigine degişli çäk indi her haýyşa aýratyn ulanylýar; öz haýyş nusgasyny jogaplar bilen dolduran biri hakyky adamyň jogabyny indi haýalladyp bilmeýär.",
          "Haýyş nusgasy diňe täzesine gol çekilenden soň çalşylýar; bir wagtda gelen birnäçe alnyş indi çäkden geçip bilmeýär.",
          "Gapjyk hasaba alyş sertifikatynyň ýagdaý sanawyny hiç haçan köneräk sanaw bilen çalyşmaýar; bir gezek görlen ýatyrylyş ýitip bilmeýär.",
          "Hasaba alyş guramasy ýagdaý sanawyny täze salga geçirende köne sanawdaky ýazgylar yzarlanmagyny dowam edýär we çap etmek bilen ýapylýar.",
        ],
        az: [
          "Cüzdanın nə qədər tez-tez cavab verə biləcəyinə dair hədd artıq hər sorğuya ayrıca tətbiq olunur; öz sorğu nüsxəsini cavablarla dolduran biri əsl şəxsin cavabını artıq ləngidə bilmir.",
          "Sorğu nüsxəsi yalnız yenisi imzalandıqdan sonra dəyişdirilir; eyni anda gələn bir neçə çəkiliş artıq həddi keçə bilmir.",
          "Cüzdan qeydiyyat sertifikatının status siyahısını heç vaxt daha köhnəsi ilə əvəz etmir; bir dəfə görülən ləğv itə bilmir.",
          "Qeydiyyat qurumu status siyahısını yeni ünvana köçürəndə köhnə siyahıdakı qeydlər izlənməyə davam edir və dərc ilə birlikdə bağlanır.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.8.0 test release; the stable 1.0.0 comes when everything is ready.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.8.0 deneme sürümünde; kararlı 1.0.0 her şey hazır olunca gelir.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.8.0 synag wersiýasynda; durnukly 1.0.0 hemme zat taýýar bolanda geler.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.8.0 sınaq buraxılışı kimi mövcuddur; sabit 1.0.0 hər şey hazır olduqda çıxacaq.",
        ],
      },
    },
    note: {
      en: "0.8.0 has one breaking change for developers who verify on their own server: createPresentationRequest no longer returns one shared request object by default, so requestJwt is empty. Instead, give each presentation a BranchSet and let it serve a fresh request on every fetch; passing initialRequestObject: true keeps the old shape for one more release. Wallet developers should use a wallet unit only when its status is valid and delete it only when it is revoked. Every change and its migration step are in the package changelog, under “Breaking / behaviour changes in 0.8.0”.",
      tr: "0.8.0, kendi sunucusunda doğrulama yapan geliştiriciler için geriye uyumlu olmayan bir değişiklik içeriyor: createPresentationRequest artık varsayılan olarak herkesin paylaştığı tek bir istek nesnesi döndürmüyor, bu yüzden requestJwt boş geliyor. Bunun yerine her sunuma bir BranchSet verin ve her çekimde yeni bir istek sunmasını sağlayın; initialRequestObject: true vermek eski biçimi bir sürüm daha korur. Cüzdan geliştiricileri bir cüzdan birimini yalnız durumu geçerliyse kullanmalı, yalnız iptal edildiyse silmeli. Bütün değişiklikler ve geçiş adımları paket değişiklik kaydında, “Breaking / behaviour changes in 0.8.0” başlığı altında.",
      tk: "0.8.0 öz serwerinde barlag geçirýän işläp düzüjiler üçin yza gabat gelmeýän bir üýtgeşmäni öz içine alýar: createPresentationRequest indi deslapky ýagdaýda hemmeler üçin umumy ýeke haýyş obýektini gaýtarmaýar, şonuň üçin requestJwt boş gelýär. Onuň ýerine her görkezişe BranchSet beriň we her alnyşda täze haýyş bermegini üpjün ediň; initialRequestObject: true bermek köne görnüşi ýene bir wersiýa saklaýar. Gapjyk işläp düzüjileri gapjyk birimini diňe ýagdaýy dogry bolsa ulanmaly we diňe ýatyrylan bolsa pozmaly. Ähli üýtgeşmeler we geçiş ädimleri paket üýtgeşme ýazgysynda, “Breaking / behaviour changes in 0.8.0” bölüminde.",
      az: "0.8.0 öz serverində yoxlama aparan tərtibatçılar üçün geriyə uyğun olmayan bir dəyişiklik ehtiva edir: createPresentationRequest artıq standart olaraq hamının paylaşdığı tək sorğu obyektini qaytarmır, buna görə requestJwt boş gəlir. Bunun əvəzinə hər təqdimata BranchSet verin və hər çəkilişdə yeni sorğu təqdim etməsini təmin edin; initialRequestObject: true vermək köhnə formanı daha bir buraxılış saxlayır. Cüzdan tərtibatçıları cüzdan vahidini yalnız statusu etibarlıdırsa istifadə etməli, yalnız ləğv edilibsə silməlidir. Bütün dəyişikliklər və keçid addımları paket dəyişiklik qeydində, “Breaking / behaviour changes in 0.8.0” başlığı altındadır.",
    },
  },
  {
    id: "v1.0.0-2026-10-29-packages-0-7-4",
    version: "v1.0.0",
    date: "2026-10-29",
    kind: "security",
    title: {
      en: "Protection against forged declines, registration-certificate status, gate groups, packages 0.7.4",
      tr: "Sahte ret koruması, kayıt sertifikası durumu, kapı grupları, paketler 0.7.4",
      tk: "Ýasama retden gorag, hasaba alyş sertifikatynyň ýagdaýy, gapy toparlary, paketler 0.7.4",
      az: "Saxta imtinadan qoruma, qeydiyyat sertifikatının statusu, keçid qrupları, paketlər 0.7.4",
    },
    sections: {
      security: {
        en: [
          "Every fetch of a presentation request now gets its own request with a fresh state, nonce and encryption key, and a decline closes only its own branch. Someone who sees the QR code can no longer cancel the real person's presentation with a forged decline.",
          "Every Tamga Verify page runs under a strict Content Security Policy with no inline script or style, and the docs site, the ARF site and Tamga Verify serve their fonts from our own servers, so no visitor's address goes to a third-party font host.",
          "New property and fuzz tests led to three hardening fixes in the packages: a payload key named __proto__ is rejected, status lists with 4 and 8 bits per entry are read correctly, and a malformed request query is rejected cleanly.",
        ],
        tr: [
          "Bir sunum isteğinin her çekimi artık yeni bir state, nonce ve şifreleme anahtarıyla kendi isteğini alıyor ve bir ret yalnız kendi dalını kapatıyor. QR kodu gören biri, gerçek kişinin sunumunu sahte bir retle artık iptal edemiyor.",
          "Tamga Verify'ın bütün sayfaları satır içi betik ve stil içermeyen sıkı bir içerik güvenliği politikasıyla (CSP) çalışıyor; docs sitesi, ARF sitesi ve Tamga Verify yazı tiplerini kendi sunucularımızdan veriyor, ziyaretçinin adresi üçüncü taraf bir yazı tipi sunucusuna gitmiyor.",
          "Yeni özellik ve fuzz testleri paketlerde üç sağlamlaştırma getirdi: __proto__ adlı bir yük anahtarı reddediliyor, girdi başına 4 ve 8 bitlik durum listeleri doğru okunuyor, bozuk bir istek sorgusu düzgün biçimde reddediliyor.",
        ],
        tk: [
          "Görkeziş haýyşynyň her alnyşy indi täze state, nonce we şifrlemek açary bilen öz haýyşyny alýar, ret bolsa diňe öz şahasyny ýapýar. QR kody gören biri hakyky adamyň görkezişini ýasama ret bilen indi ýatyryp bilmeýär.",
          "Tamga Verify-yň ähli sahypalary içerki skript we stil bolmadyk berk mazmun howpsuzlyk syýasaty (CSP) bilen işleýär; docs saýty, ARF saýty we Tamga Verify şriftlerini öz serwerlerimizden berýär, şonuň üçin myhmanyň salgysy üçünji tarapyň şrift serwerine gitmeýär.",
          "Täze häsiýet we fuzz synaglary paketlerde üç berkitme düzedişine getirdi: __proto__ atly ýük açary ret edilýär, ýazgy başyna 4 we 8 bitli ýagdaý sanawlary dogry okalýar, nädogry haýyş soragy arassa ret edilýär.",
        ],
        az: [
          "Təqdimat sorğusunun hər çəkilişi indi yeni state, nonce və şifrələmə açarı ilə öz sorğusunu alır, imtina isə yalnız öz qolunu bağlayır. QR kodu görən biri əsl şəxsin təqdimatını saxta imtina ilə artıq ləğv edə bilmir.",
          "Tamga Verify-ın bütün səhifələri daxili skript və üslub olmayan sərt məzmun təhlükəsizliyi siyasəti (CSP) ilə işləyir; docs saytı, ARF saytı və Tamga Verify şriftləri öz serverlərimizdən verir, ziyarətçinin ünvanı üçüncü tərəfin şrift serverinə getmir.",
          "Yeni xassə və fuzz testləri paketlərdə üç möhkəmləndirmə düzəlişinə gətirdi: __proto__ adlı yük açarı rədd edilir, qeyd başına 4 və 8 bitlik status siyahıları düzgün oxunur, səhv sorğu sualı səliqəli şəkildə rədd edilir.",
        ],
      },
      added: {
        en: [
          "Registration certificates on the real network and in the sandbox now name their policy (a Tamga identifier and the registration certificate policy page on arf.tamga.network) and point to a one-bit status list that is re-signed every hour. A wallet refuses a revoked certificate and warns the person when the status cannot be checked.",
          "Gate groups are published in the trust list: each group names the institution that runs the gates and the pass types they may accept. An institution manages the terminal keys of its own gates in the Institution Console, and a gate is refused when its group leaves the list or the list is out of date.",
          "The sandbox publishes its Türkiye list also in the ETSI TS 119 612 XML format, signed and with the same version as the signed list (trust.sandbox.tamga.network/tl-tr.xml). The real network's XML list follows once the foundation that will operate the list exists.",
        ],
        tr: [
          "Gerçek ağda ve sandbox'ta kayıt sertifikaları artık kendi politikalarını adlandırıyor (Tamga'nın tanımlayıcısı ve arf.tamga.network'teki kayıt sertifikası politikası sayfası) ve saatte bir yeniden imzalanan bir bitlik bir durum listesine işaret ediyor. Cüzdan iptal edilmiş bir sertifikayı reddediyor, durum denetlenemiyorsa kişiyi uyarıyor.",
          "Kapı grupları güven listesinde yayımlanıyor: her grup, kapıları işleten kurumu ve kapıların kabul edebileceği geçiş türlerini söylüyor. Kurum kendi kapılarının terminal anahtarlarını Kurum Konsolu'ndan yönetiyor; grubu listeden çıkan ya da listesi güncel olmayan kapı reddediliyor.",
          "Sandbox Türkiye listesini ETSI TS 119 612 XML biçiminde de, imzalı ve imzalı listeyle aynı sürümle yayımlıyor (trust.sandbox.tamga.network/tl-tr.xml). Gerçek ağın XML listesi, listeyi işletecek vakıf kurulunca gelecek.",
        ],
        tk: [
          "Hakyky torda we sandbox-da hasaba alyş sertifikatlary indi öz syýasatyny atlandyrýar (Tamga-nyň belgisi we arf.tamga.network-däki hasaba alyş sertifikatynyň syýasaty sahypasy) we her sagatda täzeden gol çekilýän bir bitlik ýagdaý sanawyna salgylanýar. Gapjyk ýatyrylan sertifikaty ret edýär, ýagdaýy barlap bolmasa adamy duýdurýar.",
          "Gapy toparlary ynam sanawynda çap edilýär: her topar gapylary işledýän guramany we gapylaryň kabul edip biljek geçiş görnüşlerini görkezýär. Gurama öz gapylarynyň terminal açarlaryny Gurama Konsolynda dolandyrýar; topary sanawdan çykan ýa-da sanawy köne bolan gapy ret edilýär.",
          "Sandbox Türkiýäniň sanawyny ETSI TS 119 612 XML görnüşinde hem, gol çekilen we gol çekilen sanaw bilen şol bir wersiýada çap edýär (trust.sandbox.tamga.network/tl-tr.xml). Hakyky toruň XML sanawy sanawy işletjek gazna döredilenden soň geler.",
        ],
        az: [
          "Real şəbəkədə və sandbox-da qeydiyyat sertifikatları artıq öz siyasətini adlandırır (Tamga-nın identifikatoru və arf.tamga.network-dəki qeydiyyat sertifikatı siyasəti səhifəsi) və saatda bir yenidən imzalanan bir bitlik status siyahısına istinad edir. Cüzdan ləğv edilmiş sertifikatı rədd edir, status yoxlana bilmirsə şəxsi xəbərdar edir.",
          "Keçid qrupları etibar siyahısında dərc olunur: hər qrup keçidləri idarə edən qurumu və keçidlərin qəbul edə biləcəyi keçid növlərini göstərir. Qurum öz keçidlərinin terminal açarlarını Qurum Konsolunda idarə edir; qrupu siyahıdan çıxan və ya siyahısı köhnə olan keçid rədd edilir.",
          "Sandbox Türkiyə siyahısını ETSI TS 119 612 XML formatında da, imzalı və imzalı siyahı ilə eyni versiyada dərc edir (trust.sandbox.tamga.network/tl-tr.xml). Real şəbəkənin XML siyahısı siyahını idarə edəcək fond yaradıldıqdan sonra gələcək.",
        ],
      },
      fixed: {
        en: [
          "An independent test with an open-source EU test wallet in strict mode found five defects, all fixed the same day: registration certificates now state the format of each use, the browser path no longer requires a state value, a proof shared from a web page is bound to the page's origin, list signatures carry their signing time in the standard field, and a wrapped registration certificate is read.",
        ],
        tr: [
          "Açık kaynak bir AB test cüzdanıyla sıkı kipte yapılan bağımsız test beş hata buldu, hepsi aynı gün düzeltildi: kayıt sertifikaları artık her kullanımın biçimini söylüyor, tarayıcı yolu artık state değeri istemiyor, bir web sayfasından paylaşılan kanıt sayfanın kökenine bağlanıyor, liste imzaları imza zamanını standart alanda taşıyor ve sarmalanmış bir kayıt sertifikası okunuyor.",
        ],
        tk: [
          "Açyk çeşmeli ÝB synag gapjygy bilen berk tertipde geçirilen garaşsyz synag bäş ýalňyşlyk tapdy, hemmesi şol gün düzedildi: hasaba alyş sertifikatlary indi her ulanylyşyň görnüşini görkezýär, brauzer ýoly indi state bahasyny talap etmeýär, web sahypasyndan paýlaşylan subutnama sahypanyň gelip çykyşyna baglanýar, sanaw gollary gol wagtyny standart meýdanda göterýär we örtülen hasaba alyş sertifikaty okalýar.",
        ],
        az: [
          "Açıq mənbəli Aİ test cüzdanı ilə sərt rejimdə aparılan müstəqil test beş xəta tapdı, hamısı həmin gün düzəldildi: qeydiyyat sertifikatları artıq hər istifadənin formatını göstərir, brauzer yolu artıq state dəyəri tələb etmir, veb səhifədən paylaşılan sübut səhifənin mənşəyinə bağlanır, siyahı imzaları imza vaxtını standart sahədə daşıyır və bükülmüş qeydiyyat sertifikatı oxunur.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.7.4 test release; the stable 1.0.0 comes when everything is ready.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.7.4 deneme sürümünde; kararlı 1.0.0 her şey hazır olunca gelir.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.7.4 synag wersiýasynda; durnukly 1.0.0 hemme zat taýýar bolanda geler.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.7.4 sınaq buraxılışı kimi mövcuddur; sabit 1.0.0 hər şey hazır olduqda çıxacaq.",
        ],
      },
    },
    note: {
      en: "0.7.4 has breaking changes for developers. The most important: a proof shared over the browser's Digital Credentials API is now bound to the page's origin, so wallets and verifiers that use that path move to 0.7.4 together; registered uses for mdoc and zero-knowledge requests must name their format; the ETSI XML list signer has its own field in the list of lists (xml_signing_keys). Every change and its migration step are in the package changelog, under “Breaking / behaviour changes in 0.7.4”.",
      tr: "0.7.4 geliştiriciler için geriye uyumlu olmayan değişiklikler içeriyor. En önemlileri: tarayıcının Digital Credentials API'si üzerinden paylaşılan kanıt artık sayfanın kökenine bağlı, bu yolu kullanan cüzdan ve doğrulayıcılar 0.7.4'e birlikte geçer; mdoc ve sıfır bilgi istekleri için kayıtlı kullanımlar biçimlerini belirtmeli; ETSI XML liste imzacısının listelerin listesinde kendi alanı var (xml_signing_keys). Bütün değişiklikler ve geçiş adımları paket değişiklik kaydında, “Breaking / behaviour changes in 0.7.4” başlığı altında.",
      tk: "0.7.4 işläp düzüjiler üçin yza gabat gelmeýän üýtgeşmeleri öz içine alýar. Iň möhümleri: brauzeriň Digital Credentials API-si arkaly paýlaşylan subutnama indi sahypanyň gelip çykyşyna bagly, şol ýoly ulanýan gapjyklar we barlaýjylar 0.7.4-e bilelikde geçýär; mdoc we nol bilim haýyşlary üçin hasaba alnan ulanylyşlar öz görnüşini görkezmeli; ETSI XML sanaw gol çekijisiniň sanawlaryň sanawynda öz meýdany bar (xml_signing_keys). Ähli üýtgeşmeler we geçiş ädimleri paket üýtgeşme ýazgysynda, “Breaking / behaviour changes in 0.7.4” bölüminde.",
      az: "0.7.4 tərtibatçılar üçün geriyə uyğun olmayan dəyişikliklər ehtiva edir. Ən vacibləri: brauzerin Digital Credentials API-si ilə paylaşılan sübut artıq səhifənin mənşəyinə bağlıdır, bu yoldan istifadə edən cüzdanlar və doğrulayıcılar 0.7.4-ə birlikdə keçir; mdoc və sıfır bilik sorğuları üçün qeydiyyatdakı istifadələr öz formatını göstərməlidir; ETSI XML siyahı imzalayanının siyahılar siyahısında öz sahəsi var (xml_signing_keys). Bütün dəyişikliklər və keçid addımları paket dəyişiklik qeydində, “Breaking / behaviour changes in 0.7.4” başlığı altındadır.",
    },
  },
  {
    id: "v1.0.0-2026-10-27-packages-0-7-3",
    version: "v1.0.0",
    date: "2026-10-27",
    kind: "fix",
    title: {
      en: "Verifier self-test fixes, packages 0.7.3",
      tr: "Doğrulayıcı öz-testi düzeltmeleri, paketler 0.7.3",
      tk: "Barlaýjy öz-synagynyň düzedişleri, paketler 0.7.3",
      az: "Doğrulayıcı öz-sınağı düzəlişləri, paketlər 0.7.3",
    },
    sections: {
      fixed: {
        en: [
          "Fixes from the first verifier round of the OpenID conformance self-test: the signed presentation request no longer carries a non-standard purpose field, because the purpose a wallet shows comes from the verifier's registration certificate; the response endpoint answers with only the redirect address; display language tags in issuer metadata are written in canonical BCP 47 form, one entry per language.",
        ],
        tr: [
          "OpenID uyum öz-testinin ilk doğrulayıcı turundan gelen düzeltmeler: imzalı sunum isteğinde standart dışı amaç alanı artık yok, çünkü cüzdanın gösterdiği amaç doğrulayıcının kayıt sertifikasından geliyor; yanıt ucu yalnız yönlendirme adresiyle cevap veriyor; belge veren bilgilerindeki dil etiketleri kanonik BCP 47 biçiminde yazılıyor ve her dil için tek kayıt var.",
        ],
        tk: [
          "OpenID laýyklyk öz-synagynyň ilkinji barlaýjy tapgyryndan gelen düzedişler: gol çekilen görkeziş haýyşynda standart däl maksat meýdany indi ýok, sebäbi gapjygyň görkezýän maksady barlaýjynyň hasaba alyş şahadatnamasyndan gelýär; jogap nokady diňe gönükdirme salgysy bilen jogap berýär; resminama berijiniň maglumatlaryndaky dil bellikleri kanoniki BCP 47 görnüşinde ýazylýar we her dil üçin bir ýazgy bar.",
        ],
        az: [
          "OpenID uyğunluq öz-sınağının ilk doğrulayıcı turundan gələn düzəlişlər: imzalı təqdimat sorğusunda standart olmayan məqsəd sahəsi artıq yoxdur, çünki cüzdanın göstərdiyi məqsəd doğrulayıcının qeydiyyat sertifikatından gəlir; cavab ucu yalnız yönləndirmə ünvanı ilə cavab verir; sənəd verənin məlumatlarındakı dil teqləri kanonik BCP 47 formasında yazılır və hər dil üçün bir qeyd var.",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.7.3 test release; the stable 1.0.0 comes when everything is ready.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.7.3 deneme sürümünde; kararlı 1.0.0 her şey hazır olunca gelir.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.7.3 synag wersiýasynda; durnukly 1.0.0 hemme zat taýýar bolanda geler.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.7.3 sınaq buraxılışı kimi mövcuddur; sabit 1.0.0 hər şey hazır olduqda çıxacaq.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-10-27",
    version: "v1.0.0",
    date: "2026-10-27",
    kind: "security",
    title: {
      en: "OpenID self-test fixes, gate terminal keys, packages 0.7.2",
      tr: "OpenID öz-testi düzeltmeleri, kapı terminali anahtarları, paketler 0.7.2",
      tk: "OpenID öz-synagynyň düzedişleri, gapy terminal açarlary, paketler 0.7.2",
      az: "OpenID öz-sınağı düzəlişləri, keçid terminalı açarları, paketlər 0.7.2",
    },
    sections: {
      fixed: {
        en: [
          "Fixes from the OpenID conformance self-test: the issuer's authorization server metadata, DPoP key binding, standard error codes, and revocation lists of external issuers are now checked as the standards require.",
        ],
        tr: [
          "OpenID uyum öz-testinden gelen düzeltmeler: belge verenin yetkilendirme sunucusu bilgileri, DPoP anahtar bağı, standart hata kodları ve dış kurumların iptal listeleri artık standartların istediği gibi denetleniyor.",
        ],
        tk: [
          "OpenID laýyklyk öz-synagyndan gelen düzedişler: resminama berijiniň ygtyýarlandyryş serweriniň maglumatlary, DPoP açar baglanyşygy, standart ýalňyşlyk kodlary we daşary guramalaryň ýatyrylyş sanawlary indi standartlaryň talap edişi ýaly barlanýar.",
        ],
        az: [
          "OpenID uyğunluq öz-sınağından gələn düzəlişlər: sənəd verənin avtorizasiya serveri məlumatları, DPoP açar bağlantısı, standart xəta kodları və xarici qurumların ləğv siyahıları artıq standartların tələb etdiyi kimi yoxlanılır.",
        ],
      },
      security: {
        en: [
          "Gate terminals now prove who they are with an operator-issued terminal key; a photographed single-use ticket can no longer be spent by someone else. The packages are on npm as the 0.7.2 test release.",
        ],
        tr: [
          "Kapı terminalleri artık işletmecinin verdiği terminal anahtarıyla kimlik gösteriyor; fotoğrafı çekilen tek kullanımlık bilet başkası tarafından harcanamaz. Paketler npm'de 0.7.2 deneme sürümünde.",
        ],
        tk: [
          "Gapy terminallary indi operatoryň beren terminal açary bilen özlerini tanadýarlar; suraty alnan bir gezeklik bilet başga biri tarapyndan ulanylyp bilinmez. Paketler npm-de 0.7.2 synag wersiýasynda.",
        ],
        az: [
          "Keçid terminalları artıq operatorun verdiyi terminal açarı ilə özlərini təsdiqləyir; şəkli çəkilmiş birdəfəlik bilet başqası tərəfindən istifadə edilə bilməz. Paketlər npm-də 0.7.2 sınaq buraxılışı kimi mövcuddur.",
        ],
      },
      changed: {
        en: [
          "Whitepaper and manifesto revised (still version 1.0, edition dated 27 October 2026) and rewritten in plain language in all four languages. The whitepaper now describes the network and Tamga Wallet as separate structures, the ledger code as written and tested but switched off, the OpenID self-test, the two age flags, gate terminal keys and remote signing for hosted issuance; the PDFs were rebuilt.",
        ],
        tr: [
          "Whitepaper ve manifesto gözden geçirildi (sürüm 1.0 kaldı, baskı tarihi 27 Ekim 2026) ve dört dilde sade dille yeniden yazıldı. Whitepaper artık ağ ile Tamga Wallet'ı ayrı yapılar olarak, defter kodunu yazılmış ve test edilmiş ama kapalı olarak anlatıyor; OpenID öz-testi, iki yaş alanı, kapı terminali anahtarları ve barındırılan belge vermede uzaktan imza eklendi; PDF'ler yeniden üretildi.",
        ],
        tk: [
          "Whitepaper we manifest gaýtadan seredildi (1.0 wersiýa galdy, neşir senesi 2026-njy ýylyň 27-nji oktýabry) we dört dilde sada dil bilen täzeden ýazyldy. Whitepaper indi tory we Tamga Wallet-i aýry gurluşlar hökmünde, kitabyň koduny ýazylan we synagdan geçen, ýöne ýapyk hökmünde düşündirýär; OpenID öz-synagy, iki ýaş meýdany, gapy terminal açarlary we ýerleşdirilen resminama berişde uzakdan gol goşuldy; PDF-ler täzeden guruldy.",
        ],
        az: [
          "Whitepaper və manifest yenidən baxıldı (versiya 1.0 qaldı, nəşr tarixi 27 oktyabr 2026) və dörd dildə sadə dillə yenidən yazıldı. Whitepaper artıq şəbəkə ilə Tamga Wallet-i ayrı strukturlar kimi, reyestr kodunu yazılmış və test edilmiş, lakin söndürülmüş kimi izah edir; OpenID öz-sınağı, iki yaş sahəsi, keçid terminalı açarları və hostinqli sənəd vermədə uzaqdan imza əlavə olundu; PDF-lər yenidən quruldu.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-10-21",
    version: "v1.0.0",
    date: "2026-10-21",
    kind: "feature",
    title: {
      en: "Browser sharing with ISO mdoc, stable pseudonyms, packages 0.7.1",
      tr: "Tarayıcıdan ISO mdoc paylaşımı, sabit takma adlar, paketler 0.7.1",
      tk: "Brauzerden ISO mdoc paýlaşmak, durnukly lakamlar, paketler 0.7.1",
      az: "Brauzerdən ISO mdoc paylaşımı, sabit təxəllüslər, paketlər 0.7.1",
    },
    sections: {
      added: {
        en: [
          "The wallet core now answers the browser's ISO/IEC 18013-7 Annex C request (org-iso-mdoc) through the Digital Credentials API; the request must be signed by the reader for the calling site and carry a registration certificate.",
          "Sandbox: a Digital Credentials API test page on the reference verifier (verify.sandbox.tamga.network/dc-api-test).",
        ],
        tr: [
          "Cüzdan çekirdeği artık tarayıcının ISO/IEC 18013-7 Ek C isteğini (org-iso-mdoc) Digital Credentials API üzerinden yanıtlar; istek, çağıran site için okuyucu tarafından imzalanmış olmalı ve kayıt sertifikası taşımalıdır.",
          "Sandbox: referans doğrulayıcıda Digital Credentials API deneme sayfası (verify.sandbox.tamga.network/dc-api-test).",
        ],
        tk: [
          "Gapjyk ýadrosy indi brauzeriň ISO/IEC 18013-7 C goşundysy boýunça haýyşyna (org-iso-mdoc) Digital Credentials API arkaly jogap berýär; haýyş çagyrýan saýt üçin okaýjy tarapyndan gol çekilen bolmaly we hasaba alyş şahadatnamasyny götermeli.",
          "Sandbox: salgylanma barlaýjyda Digital Credentials API synag sahypasy (verify.sandbox.tamga.network/dc-api-test).",
        ],
        az: [
          "Rəqəmsal cüzdan nüvəsi artıq brauzerin ISO/IEC 18013-7 Əlavə C sorğusuna (org-iso-mdoc) Digital Credentials API vasitəsilə cavab verir; sorğu çağıran sayt üçün oxuyucu tərəfindən imzalanmalı və qeydiyyat sertifikatı daşımalıdır.",
          "Sandbox: istinad yoxlayıcısında Digital Credentials API sınaq səhifəsi (verify.sandbox.tamga.network/dc-api-test).",
        ],
      },
      changed: {
        en: [
          "A per-site pseudonym is now always derived from the site's registered domain, never from its access certificate, so renewing a certificate does not change anyone's pseudonym. The packages are on npm as the 0.7.1 test release.",
        ],
        tr: [
          "Siteye özel takma ad artık her zaman sitenin kayıtlı alan adından türetilir, erişim sertifikasından değil; sertifika yenilense de kimsenin takma adı değişmez. Paketler npm'de 0.7.1 deneme sürümünde.",
        ],
        tk: [
          "Saýta degişli lakam indi elmydama saýtyň hasaba alnan domen adyndan alynýar, giriş şahadatnamasyndan däl; şahadatnama täzelense-de hiç kimiň lakamy üýtgemeýär. Paketler npm-de 0.7.1 synag wersiýasynda.",
        ],
        az: [
          "Sayta xas təxəllüs artıq həmişə saytın qeydiyyatdakı domen adından törədilir, giriş sertifikatından yox; sertifikat yenilənsə də heç kimin təxəllüsü dəyişmir. Paketlər npm-də 0.7.1 sınaq buraxılışı kimi mövcuddur.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-10-20",
    version: "v1.0.0",
    date: "2026-10-20",
    kind: "security",
    title: {
      en: "Safe package defaults, packages 0.7.0",
      tr: "Paketlerde güvenli varsayılanlar, paketler 0.7.0",
      tk: "Paketlerde howpsuz deslapky sazlamalar, paketler 0.7.0",
      az: "Paketlərdə təhlükəsiz standart parametrlər, paketlər 0.7.0",
    },
    sections: {
      security: {
        en: [
          "The @tamga-network/* packages now require every security input that affects the decision (trust anchors, status checks, the relying party's registration, the wallet's approval); a forgotten input is a rejection, and skipping a check has to be written explicitly.",
          "Requests without a registration certificate are now refused by the wallet, remotely and in person (the warning period until 2028 is removed).",
        ],
        tr: [
          "@tamga-network/* paketleri artık karara etki eden her güvenlik girdisini zorunlu ister (güven çapaları, iptal denetimi, güvenen tarafın kaydı, cüzdanın onayı); unutulan girdi ret demektir, bir denetimi atlamak açıkça yazılmalıdır.",
          "Kayıt sertifikası olmayan istekleri cüzdan artık reddeder, uzaktan ve yüz yüze (2028'e kadarki uyarı dönemi kaldırıldı).",
        ],
        tk: [
          "@tamga-network/* paketleri indi karara täsir edýän her bir howpsuzlyk girişini hökmany talap edýär (ynam çapalary, ýatyrma barlagy, ynanýan tarapyň hasaba alnyşy, gapjygyň tassyklamasy); ýatdan çykan giriş ret diýmekdir, barlagy geçmek aç-açan ýazylmalydyr.",
          "Hasaba alyş şahadatnamasy bolmadyk haýyşlary gapjyk indi ret edýär, uzakdan we ýüzbe-ýüz (2028-e çenli duýduryş döwri aýryldy).",
        ],
        az: [
          "@tamga-network/* paketləri artıq qərara təsir edən hər bir təhlükəsizlik girişini məcburi tələb edir (etibar ankerləri, ləğv yoxlaması, etibar edən tərəfin qeydiyyatı, rəqəmsal cüzdanın təsdiqi); unudulmuş giriş rədd deməkdir, yoxlamanı ötürmək isə açıq şəkildə yazılmalıdır.",
          "Qeydiyyat sertifikatı olmayan sorğuları rəqəmsal cüzdan artıq rədd edir, həm uzaqdan, həm də üz-üzə (2028-ci ilədək olan xəbərdarlıq dövrü ləğv edildi).",
        ],
      },
      changed: {
        en: [
          "The @tamga-network/* packages are on npm as the 0.7.0 test release; code written for 0.6.0 needs the new inputs.",
        ],
        tr: [
          "@tamga-network/* paketleri npm'de 0.7.0 deneme sürümünde; 0.6.0'a göre yazılmış kod yeni girdileri vermelidir.",
        ],
        tk: [
          "@tamga-network/* paketleri npm-de 0.7.0 synag wersiýasynda; 0.6.0 üçin ýazylan kod täze girişleri bermelidir.",
        ],
        az: [
          "@tamga-network/* paketləri npm-də 0.7.0 sınaq buraxılışı kimi mövcuddur; 0.6.0 üçün yazılmış kod yeni girişləri verməlidir.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-10-14",
    version: "v1.0.0",
    date: "2026-10-14",
    kind: "feature",
    title: {
      en: "Tamga Wallet listed, EU alignment, packages 0.6.0",
      tr: "Tamga Wallet listede, AB uyumu, paketler 0.6.0",
      tk: "Tamga Wallet sanawda, ÝB laýyklygy, paketler 0.6.0",
      az: "Tamga Wallet siyahıda, Avropa İttifaqı (Aİ) ilə uyğunlaşma, paketlər 0.6.0",
    },
    sections: {
      added: {
        en: [
          "Tamga Wallet's wallet provider is listed as active in the trust lists of the network and the sandbox, which makes it the first listed wallet. The network lists wallets and runs none of them.",
          "Browser verification on iPhone and Mac Safari (ISO/IEC 18013-7 Annex C); on desktop the browser path is the default and the QR code stays as a fallback.",
        ],
        tr: [
          "Tamga Wallet'ın cüzdan sağlayıcısı ağın ve sandbox'ın güven listelerinde etkin olarak listelendi ve böylece listedeki ilk cüzdan oldu. Ağ cüzdanları listeler, hiçbirini işletmez.",
          "iPhone ve Mac Safari'de tarayıcıdan doğrulama (ISO/IEC 18013-7 Ek C); masaüstünde varsayılan yol tarayıcı, QR yedekte kalır.",
        ],
        tk: [
          "Tamga Wallet-iň gapjyk üpjün edijisi toruň we sandbox-yň ynam sanawlarynda işjeň hökmünde sanawa goşuldy we şeýlelikde sanawdaky ilkinji gapjyk boldy. Tor gapjyklary sanawa goşýar, hiç birini işletmeýär.",
          "iPhone we Mac Safari-de brauzerden barlag (ISO/IEC 18013-7 C goşundy); stolüsti kompýuterde esasy ýol brauzer, QR ätiýaçda galýar.",
        ],
        az: [
          "Tamga Wallet-un cüzdan provayderi şəbəkənin və sandbox-un etibar siyahılarında aktiv kimi siyahıya alındı və beləliklə siyahıdakı ilk rəqəmsal cüzdan oldu. Şəbəkə rəqəmsal cüzdanları siyahıya alır, heç birini idarə etmir.",
          "iPhone və Mac Safari-də brauzer vasitəsilə yoxlama (ISO/IEC 18013-7 Əlavə C); masaüstü kompüterdə əsas yol brauzerdir, QR kod isə ehtiyat variant kimi qalır.",
        ],
      },
      changed: {
        en: [
          "Identity-service credentials can no longer be suspended, only revoked (EU rule for identity credentials); mdoc credentials use the EU status-list format (CWT).",
          'Requests without a registration certificate show a warning and default to "don\'t share"; from 2028-08-11 they are refused.',
          "The @tamga-network/* packages are on npm as the 0.6.0 test release.",
        ],
        tr: [
          "Kimlik servisinin belgeleri artık askıya alınamaz, yalnız iptal edilir (AB'nin kimlik belgesi kuralı); mdoc belgeleri AB iptal listesi biçimini (CWT) kullanır.",
          'Kayıt sertifikası olmayan istekler uyarı gösterir ve "paylaşma" ile başlar; 2028-08-11\'den sonra reddedilir.',
          "@tamga-network/* paketleri npm'de 0.6.0 deneme sürümünde.",
        ],
        tk: [
          "Şahsyýet hyzmatynyň resminamalary indi togtadylyp bilinmeýär, diňe ýatyrylýar (ÝB-niň şahsyýet resminamasy düzgüni); mdoc resminamalary ÝB ýatyrma sanawy görnüşini (CWT) ulanýar.",
          'Hasaba alyş şahadatnamasy bolmadyk haýyşlar duýduryş görkezýär we "paýlaşma" bilen başlaýar; 2028-08-11-den soň ret edilýär.',
          "@tamga-network/* paketleri npm-de 0.6.0 synag wersiýasynda.",
        ],
        az: [
          "Şəxsiyyət xidmətinin rəqəmsal sənədləri artıq dayandırıla bilməz, yalnız ləğv edilə bilər (şəxsiyyət sənədləri üçün Aİ qaydası); mdoc rəqəmsal sənədləri Aİ status siyahısı formatından (CWT) istifadə edir.",
          'Qeydiyyat sertifikatı olmayan sorğular xəbərdarlıq göstərir və "paylaşmayın" seçimi ilə başlayır; 2028-08-11-dən etibarən rədd edilir.',
          "@tamga-network/* paketləri npm-də 0.6.0 sınaq buraxılışı kimi mövcuddur.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-10-13",
    version: "v1.0.0",
    date: "2026-10-13",
    kind: "security",
    title: {
      en: "EU format alignment and security fixes, packages 0.5.2",
      tr: "AB biçim uyumu ve güvenlik düzeltmeleri, paketler 0.5.2",
      tk: "ÝB görnüş laýyklygy we howpsuzlyk düzedişleri, paketler 0.5.2",
      az: "Aİ format uyğunluğu və təhlükəsizlik düzəlişləri, paketlər 0.5.2",
    },
    sections: {
      changed: {
        en: [
          "Presentation requests follow the EU profile: issued-at time in the signed header, the certificate chain without the root, and one registration certificate per request.",
          "Wallet attestations are read only in the standard EU form.",
        ],
        tr: [
          "Sunum istekleri AB profiline uyar: imzalı başlıkta düzenlenme zamanı, kök sertifikasız zincir ve istek başına tek kayıt sertifikası.",
          "Cüzdan kanıtları yalnız standart AB biçiminde okunur.",
        ],
        tk: [
          "Görkeziş haýyşlary ÝB profiline laýyk: gol çekilen sözbaşyda berlen wagty, kök şahadatnamasyz zynjyr we her haýyşa bir hasaba alyş şahadatnamasy.",
          "Gapjyk subutnamalary diňe standart ÝB görnüşinde okalýar.",
        ],
        az: [
          "Təqdimat sorğuları Aİ profilinə uyğundur: imzalanmış başlıqda verilmə vaxtı, kök sertifikat olmadan sertifikat zənciri və hər sorğu üçün bir qeydiyyat sertifikatı.",
          "Rəqəmsal cüzdan attestasiyaları yalnız standart Aİ formasında oxunur.",
        ],
      },
      security: {
        en: [
          "Revocation-list fetching re-checks every redirect and connects only to the checked address; issuer-controlled addresses can no longer reach internal networks.",
        ],
        tr: [
          "İptal listesi alınırken her yönlendirme yeniden denetlenir ve yalnız denetlenen adrese bağlanılır; belge verenin denetlediği adresler artık iç ağlara ulaşamaz.",
        ],
        tk: [
          "Ýatyrma sanawy alnanda her gönükdirme gaýtadan barlanýar we diňe barlanan salga birikilýär; resminama berijiniň dolandyrýan salgylary indi içki torlara ýetip bilmeýär.",
        ],
        az: [
          "Ləğv siyahısı alınarkən hər yönləndirmə yenidən yoxlanılır və yalnız yoxlanılmış ünvana qoşulma həyata keçirilir; sənədi verən qurumun idarə etdiyi ünvanlar artıq daxili şəbəkələrə çata bilmir.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-10-12",
    version: "v1.0.0",
    date: "2026-10-12",
    kind: "feature",
    title: {
      en: "EU PID names, short-lived ZK copies, embedded disclosure policy, packages 0.4.0 and 0.5.0",
      tr: "AB kimlik alan adları, kısa ömürlü ZK kopyaları, gömülü paylaşım kuralı, paketler 0.4.0 ve 0.5.0",
      tk: "ÝB şahsyýet meýdan atlary, gysga ömürli ZK nusgalary, goşulan paýlaşma düzgüni, paketler 0.4.0 we 0.5.0",
      az: "Aİ PID adları, qısamüddətli ZK nüsxələri, daxili paylaşım siyasəti, paketlər 0.4.0 və 0.5.0",
    },
    sections: {
      added: {
        en: [
          "Institutions can set who may receive a credential type (embedded disclosure policy, ADR-0046). The wallet checks it offline; if it doesn't match, it warns and starts with \"don't share\".",
          "Zero-knowledge over-18 checks use short-lived copies (at most 24 hours, refreshed silently by the wallet); a revoked identity gets no new copies (ADR-0044).",
          "The trust packages read the EU's trusted-list format (ETSI TS 119 612, XML) and the Attestation Revocation List; the rulebooks follow the EU attestation rulebook template.",
        ],
        tr: [
          'Kurumlar bir belge türünü kimlerin alabileceğini belirleyebilir (gömülü paylaşım kuralı, ADR-0046). Cüzdan bunu internete çıkmadan denetler; uymazsa uyarır ve "paylaşma" ile başlar.',
          "Sıfır bilgi ispatıyla 18+ kontrolü kısa ömürlü kopyalarla yapılır (en çok 24 saat, cüzdan sessizce yeniler); iptal edilen kimlik yeni kopya alamaz (ADR-0044).",
          "Güven paketleri AB güven listesi biçimini (ETSI TS 119 612, XML) ve AB iptal listesini (Attestation Revocation List) okur; kural kitapları AB belge kural kitabı şablonuna uyar.",
        ],
        tk: [
          'Guramalar bir resminama görnüşini kimleriň alyp biljekdigini kesgitläp bilýär (goşulan paýlaşma düzgüni, ADR-0046). Gapjyk muny internete çykman barlaýar; gabat gelmese duýdurýar we "paýlaşma" bilen başlaýar.',
          "Nol bilimli subutnama bilen 18+ barlagy gysga ömürli nusgalar bilen geçirilýär (iň köp 24 sagat, gapjyk sessiz täzeleýär); ýatyrylan şahsyýet täze nusga alyp bilmeýär (ADR-0044).",
          "Ynam paketleri ÝB ynam sanawy görnüşini (ETSI TS 119 612, XML) we ÝB ýatyrma sanawyny (Attestation Revocation List) okaýar; düzgünnamalar ÝB resminama düzgünnamasy şablonyna laýyk.",
        ],
        az: [
          'Qurumlar bir rəqəmsal sənəd növünü kimlərin ala biləcəyini müəyyən edə bilər (daxili paylaşım siyasəti, ADR-0046). Rəqəmsal cüzdan bunu oflayn yoxlayır; uyğun gəlmədikdə xəbərdarlıq edir və "paylaşmayın" seçimi ilə başlayır.',
          "Sıfır bilik sübutu ilə 18 yaşdan yuxarı yoxlamaları qısamüddətli nüsxələrlə aparılır (ən çoxu 24 saat, rəqəmsal cüzdan onları səssizcə yeniləyir); ləğv edilmiş şəxsiyyət yeni nüsxə almır (ADR-0044).",
          "Etibar paketləri Aİ-nin etibar siyahısı formatını (ETSI TS 119 612, XML) və Attestation Revocation List-i oxuyur; qaydalar kitabları Aİ attestasiya qaydalar kitabı şablonuna uyğundur.",
        ],
      },
      changed: {
        en: [
          "The identity credential uses the EU PID attribute names: birthdate, and nationalities as a list (ADR-0045).",
        ],
        tr: [
          "Kimlik belgesi AB kimlik (PID) alan adlarını kullanır: birthdate ve liste olarak nationalities (ADR-0045).",
        ],
        tk: [
          "Şahsyýet resminamasy ÝB şahsyýet (PID) meýdan atlaryny ulanýar: birthdate we sanaw hökmünde nationalities (ADR-0045).",
        ],
        az: [
          "Şəxsiyyət rəqəmsal sənədi Aİ PID atribut adlarından istifadə edir: birthdate və siyahı şəklində nationalities (ADR-0045).",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-10-09",
    version: "v1.0.0",
    date: "2026-10-09",
    kind: "fix",
    title: {
      en: "OpenID4VCI/VP Final and HAIP alignment, packages 0.3.0 and 0.3.1",
      tr: "OpenID4VCI/VP Final ve HAIP uyumu, paketler 0.3.0 ve 0.3.1",
      tk: "OpenID4VCI/VP Final we HAIP laýyklygy, paketler 0.3.0 we 0.3.1",
      az: "OpenID4VCI/VP Final və HAIP uyğunluğu, paketlər 0.3.0 və 0.3.1",
    },
    sections: {
      changed: {
        en: [
          "Issuance follows OpenID4VCI 1.0 Final: key attestations use the type key-attestation+jwt, error codes match the standard, and the nonce comes only from the nonce endpoint.",
          "Revocation lists stay valid for 6 hours and are republished every 2 minutes: a revocation shows within minutes, and a short server outage does not stop checks. The revocation list endpoints keep no access log.",
        ],
        tr: [
          "Belge verme OpenID4VCI 1.0 Final'e uyar: anahtar kanıtının türü key-attestation+jwt, hata kodları standarttaki gibi, tek kullanımlık değer (nonce) yalnız kendi ucundan alınır.",
          "İptal listeleri 6 saat geçerli, 2 dakikada bir yenilenir: iptal birkaç dakikada görünür, sunucunun kısa kesintisi kontrolleri durdurmaz. İptal listesi uçları erişim kaydı tutmaz.",
        ],
        tk: [
          "Resminama bermek OpenID4VCI 1.0 Final-a laýyk: açar subutnamasynyň görnüşi key-attestation+jwt, ýalňyşlyk kodlary standartdaky ýaly, birgezeklik baha (nonce) diňe öz nokadyndan alynýar.",
          "Ýatyrma sanawlary 6 sagat güýjüne eýe we her 2 minutda täzelenýär: ýatyrma birnäçe minutda görünýär, serweriň gysga kesilmesi barlaglary saklamaýar. Ýatyrma sanawlarynyň nokatlary giriş ýazgysyny saklamaýar.",
        ],
        az: [
          "Rəqəmsal sənədlərin verilməsi OpenID4VCI 1.0 Final-a uyğundur: açar attestasiyaları key-attestation+jwt növündən istifadə edir, xəta kodları standarta uyğundur və nonce yalnız nonce endpoint-indən alınır.",
          "Ləğv siyahıları 6 saat etibarlı qalır və hər 2 dəqiqədən bir yenidən dərc edilir: ləğv bir neçə dəqiqə ərzində görünür, serverin qısa fasiləsi yoxlamaları dayandırmır. Ləğv siyahısı endpoint-ləri giriş jurnalı saxlamır.",
        ],
      },
    },
  },
  {
    id: "v1.0.0-2026-10-06",
    version: "v1.0.0",
    date: "2026-10-06",
    kind: "feature",
    title: {
      en: "Network and wallets separated",
      tr: "Ağ ve cüzdanlar ayrıldı",
      tk: "Tor we gapjyklar aýryldy",
      az: "Şəbəkə və rəqəmsal cüzdanlar ayrıldı",
    },
    sections: {
      changed: {
        en: [
          "Tamga Network runs no wallet (ADR-0042). It lists wallets in its trust list; Tamga Wallet, the network's first wallet, is a separate product and runs its own wallet provider.",
          "One sandbox for everyone: wallet, institution and verifier developers test on sandbox.tamga.network.",
        ],
        tr: [
          "Tamga Network cüzdan işletmez (ADR-0042). Cüzdanları güven listesinde listeler; ağın ilk cüzdanı Tamga Wallet ayrı bir üründür ve kendi cüzdan sağlayıcısını işletir.",
          "Herkes için tek sandbox: cüzdan, kurum ve doğrulayıcı geliştiricileri sandbox.tamga.network'te dener.",
        ],
        tk: [
          "Tamga Network gapjyk işletmeýär (ADR-0042). Gapjyklary ynam sanawynda görkezýär; toruň ilkinji gapjygy Tamga Wallet aýry önüm we öz gapjyk üpjün edijisini işledýär.",
          "Hemmeler üçin bir sandbox: gapjyk, gurama we barlaýjy işläp düzüjileri sandbox.tamga.network-da synaýar.",
        ],
        az: [
          "Tamga Network rəqəmsal cüzdan idarə etmir (ADR-0042). Şəbəkə rəqəmsal cüzdanları öz etibar siyahısına daxil edir; şəbəkənin ilk rəqəmsal cüzdanı olan Tamga Wallet ayrıca məhsuldur və öz cüzdan provayderini idarə edir.",
          "Hamı üçün bir sandbox: rəqəmsal cüzdan, qurum və yoxlayan tərəf tərtibatçıları sandbox.tamga.network-da sınaq aparır.",
        ],
      },
      added: {
        en: [
          "New open package @tamga-network/zk: the wallet side of zero-knowledge proofs for mdoc credentials, made on the device (ADR-0032).",
        ],
        tr: [
          "Yeni açık paket @tamga-network/zk: mdoc belgeleri için sıfır bilgi ispatının cüzdan tarafı, cihazda üretilir (ADR-0032).",
        ],
        tk: [
          "Täze açyk paket @tamga-network/zk: mdoc resminamalary üçin nol bilimli subutnamanyň gapjyk tarapy, enjamda döredilýär (ADR-0032).",
        ],
        az: [
          "Yeni açıq paket @tamga-network/zk: mdoc rəqəmsal sənədləri üçün sıfır bilik sübutlarının cüzdan tərəfi, sübutlar cihazda yaradılır (ADR-0032).",
        ],
      },
    },
  },
  {
    version: "v1.0.0",
    date: "2026-10-02",
    kind: "feature",
    title: {
      en: "First release",
      tr: "İlk yayın",
      tk: "Ilkinji çykyş",
      az: "İlk buraxılış",
    },
    sections: {
      added: {
        en: [
          "Rules: Tamga ARF 1.0 (the Architecture and Reference Framework), the Trust Framework, the Tamga Rulebook and the credential-type rulebooks (Education, Identity, Event Ticket).",
          "Developer documentation in English and Turkish: guides, concepts, specifications, decisions and a glossary.",
          "Open packages: @tamga-network/* on npm as test releases (0.x).",
          "Services: the trust list publisher, Tamga Verify and the network's reference services.",
          "Federation: reading external trust lists (ETSI TS 119 602).",
        ],
        tr: [
          "Kurallar: Tamga ARF 1.0 (Mimari ve Referans Çerçevesi), Trust Framework, Tamga Rulebook ve belge türü rulebook'ları (Education, Identity, Event Ticket).",
          "İngilizce ve Türkçe geliştirici belgeleri: rehberler, kavramlar, şartnameler, kararlar ve sözlük.",
          "Açık paketler: npm'de @tamga-network/*, deneme sürümleri (0.x).",
          "Servisler: güven listesi yayıncısı, Tamga Verify ve ağın referans hizmetleri.",
          "Federasyon: dış güven listelerini okuma (ETSI TS 119 602).",
        ],
        tk: [
          "Düzgünler: Tamga ARF 1.0 (Arhitektura we salgylanma çarçuwasy), Trust Framework, Tamga Rulebook we resminama görnüşleriniň rulebook-lary (Education, Identity, Event Ticket).",
          "Iňlis we türk dillerinde işläp düzüjiler üçin resminamalar: gollanmalar, düşünjeler, spesifikasiýalar, kararlar we sözlük.",
          "Açyk paketler: npm-de @tamga-network/*, synag wersiýalary (0.x).",
          "Hyzmatlar: ynam sanawyny çap ediji, Tamga Verify we toruň salgylanma hyzmatlary.",
          "Federasiýa: daşky ynam sanawlaryny okamak (ETSI TS 119 602).",
        ],
        az: [
          "Qaydalar: Tamga ARF 1.0 (Arxitektura və İstinad Çərçivəsi, Architecture and Reference Framework), Trust Framework, Tamga Rulebook və rəqəmsal sənəd növlərinin rulebook-ları (Education, Identity, Event Ticket).",
          "İngilis və türk dillərində tərtibatçı sənədləri: bələdçilər, anlayışlar, spesifikasiyalar, qərarlar və lüğət.",
          "Açıq paketlər: npm-də @tamga-network/*, sınaq buraxılışları (0.x).",
          "Xidmətlər: etibar siyahısını dərc edən xidmət, Tamga Verify və şəbəkənin istinad xidmətləri.",
          "Federasiya: xarici etibar siyahılarının oxunması (ETSI TS 119 602).",
        ],
      },
    },
  },
];
