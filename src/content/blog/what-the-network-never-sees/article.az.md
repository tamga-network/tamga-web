---
title: Tamga Network-un heç vaxt görmədikləri
slug: what-the-network-never-sees
description: "Tamga Network-un siyahılarında və jurnallarında nəyin heç vaxt olmadığını, müvəqqəti xidmətlərinin fərdi məlumatlara harada toxunduğunu və operatorların nəyə çıxışı olduğunu izah edirik."
date: 2026-10-08
updated: 2026-12-25
lang: az
category: privacy
draft: false
related: status-list-privacy, trusting-a-wallet, what-is-a-trust-network, zero-knowledge-in-tamga
---

<!-- Sources: SPEC-TRUST-0001 TL11 (no personal data, credential or credential hash in any list, anchor log or change log); SPEC-BC-0001 DP1 (also once the ledger opens: no personal data, content or hash); ADR-0084 LS1–LS2 (signed lists and anchor log the single source, ledger only a witness; verification only from the list); ADR-0020 K2, K3 item 6, K7 + AS1–AS4 (no register of persons; data read from the authentic source at signing and dropped; persistent only subject_ref and keyed digest; Tamga never gets a contact address; offer with a PIN; sample source only in the sandbox); ADR-0041 TI3–TI5; SPEC-API-0001 AP3, AP4, AP7; ADR-0017 HV1–HV3 (values once, deleted ≤ 5 min); SPEC-WALLET-0001 WL4, WL9; ADR-0098 K1–K5, IDR1–IDR3 (remote identity verification path removed; no identity credential, pseudonym seed or driving licence information on the real network; identity credentials issued earlier stay valid until they expire and are not renewed; sample persons only in the sandbox; identity-bound offer and pseudonym only in the sandbox); ADR-0021 and Contact Rulebook CT1–CT2 (contact credentials: one-time code; address in memory only during the flow, afterwards only a keyed digest; address, number and code never logged); SPEC-ID-0003 §9 note and §9.1 erasure; ADR-0022 (non-qualified, I2); ADR-0031 PS1–PS3 and "known weakening" with mitigations; ARF architecture §2.7 (deletion by resetting the wallet), §4.5 item 4 (no IP), §7.2 items 1, 6, 7 (no images at Tamga; statistics only in aggregate, groups ≥ 50); ARF rulebook RB-GEN-05 (no IP raw, hashed or truncated; debug logs ≤ 7 days); ADR-0038 SB1–SB5; ADR-0041 TI4; ADR-0042 NW1 (no wallet operated). SPEC-TRUST-0001 security notes (single operator, quarterly transparency report, audit). Live check 2026-10-08: lotl.json / tl-tr.json fields and anchors.jsonl payloads contain no personal data. -->

> **Qeyd:** Yeniləmə, 25 dekabr 2026: Bu yazı bugünkü vəziyyətə uyğun yenidən yazılıb. Şəbəkə artıq uzaqdan şəxsiyyət yoxlaması aparmır və real şəbəkədə şəxsiyyət sənədi verilmir.

Tamga Network insanların sənədlərinin məzmununu siyahılarında, jurnallarında və ya lövbər jurnalında heç vaxt görmür. Şəxslərlə bağlı qeyd saxlamır, sənədin harada və ya kimə göstərildiyini öyrənmir və IP ünvanlarını qeydə almır. Bununla belə şəbəkə fərdi məlumatlara qısa müddət ərzində toxunan bir neçə müvəqqəti xidmət idarə edir. Şəxsiyyət xidməti əlaqə ünvanını yoxlayarkən, host edilən sənəd vermə xidməti imza anında, host edilən yoxlayan tərəf isə sayt ondan istifadə etməyi seçəndə fərdi məlumatla qarşılaşır. Qaydalar bu xidmətlərin hər biri üçün nəyin nə qədər müddət saxlanıla biləcəyini və nəyin heç vaxt saxlanıla bilməyəcəyini müəyyən edir.

## Açıq etibar siyahılarında və lövbər jurnalında nə var?

`trust.tamga.network` ünvanındakı imzalanmış etibar siyahıları qurumları, yoxlayan tərəfləri və cüzdan provayderlərini göstərir. Qeyddə hüquqi ad, sertifikat barmaq izi, status və status tarixçəsi, tarixlər, ünvanlar və qurumun verə biləcəyi və ya yoxlayan tərəfin istəyə biləcəyi sənəd növləri olur. Qayda çox qısadır. Heç bir siyahıda, lövbər jurnalında və ya dəyişiklik qeydində fərdi məlumat, sənəd, hətta sənədin heşi belə ola bilməz.

![Şəbəkənin hər bir açıq hissəsində nə var](/blog/what-the-network-never-sees/en/fig-katman.png)

Lövbər jurnalı qurumun status siyahısının hər dərcini imzalanmış sətir kimi qeydə alır. Bu sətirdə hansı siyahının, hansı versiyasının və hansı heşlə dərc edildiyi yazılır. Heç bir sətir şəxs haqqında məlumat vermir və heç bir sətirdə status siyahısındakı mövqe yer almır. Şərtləri yerinə yetirilib siyahılara şahid olacaq ortaq reyestr işə düşəndə də eyni qayda qüvvədə qalacaq və heç bir müqavilə fərdi məlumat, sənəd məzmunu və ya sənəd heşi saxlamayacaq. Bunu özünüz də yoxlaya bilərsiniz, çünki siyahıların oxuna bilən nüsxələri `trust.tamga.network/lotl.json` və `tl-tr.json` ünvanlarındadır ([İmzalı etibar siyahısı necə işləyir](/blog/how-trust-lists-work)).

## İnsanların sənədləri harada saxlanılır?

Sənədlər şəxsin özündə saxlanılır və şəbəkənin heç bir yerində olmur. Sənəd qurumun sistemindən birbaşa şəxsin cüzdanına gedir. Tamga şəxslərlə bağlı qeyd saxlamır. Host edilən sənəd vermədə məlumatlar imza anında qurumun öz sistemindən, yəni səlahiyyətli mənbədən oxunur və sənəd verildikdən sonra yaddaşdan silinir.

Bu prosesdə yalnız iki məlumat saxlanılır. Birincisi, qurumun şəxs üçün istifadə etdiyi və təkbaşına məna daşımayan identifikatordur. Qurum bunun sayəsində sənədi sonradan ləğv edə və ya yeniləyə bilir. İkincisi, şəxsin kimliyinə bağlı təklif söhbətindədirsə, uyğunlaşdırmada istifadə olunan məlumatların açarlı heşidir. Şəxsiyyət nömrəsinin özü isə heç vaxt saxlanılmır. Kimliyə bağlı təklif hazırda yalnız sandbox-da işləyir; real şəbəkədə sənəd PIN-i ayrı kanalla çatdırılan təkliflə verilir. Tamga təklif üçün şəxsin e-poçt ünvanını və ya telefon nömrəsini də heç vaxt almır, çünki təklif keçidini qurumun özü göndərir.

Qurum Konsolunda sınaqlar üçün istifadə olunan "nümunə mənbə" reyestri var. Bu reyestr yalnız sandbox-da, test qurumları üçün mövcuddur və hər gecə silinir. Real şəbəkədə isə ümumiyyətlə açıla bilmir.

## Təqdimatı kim görür?

Adi halda təqdimatı yalnız cüzdan və yoxlayan tərəf görür. Təqdimat birbaşa cüzdandan yoxlayan tərəfə gedir. Status siyahıları və sxem kataloqu əvvəlcədən və toplu şəkildə endirildiyi üçün sənəd göstərildiyi anda nə qurumdan, nə də şəbəkədən heç nə istənilmir ([İzləmədən ləğv](/blog/status-list-privacy)). Şəxsin təqdimat tarixçəsi telefonda qalır və heç vaxt serverə və ya ehtiyat nüsxəyə getmir. Bu tarixçə cihazdan yalnız şəxsin özünün etdiyi, parolla qorunan ixracla çıxa bilər. Yaş yoxlamasında yoxlayan tərəf daha da az görə bilər. Sıfır bilikli sübut istifadə olunanda yalnız şəxsin 18 yaşdan yuxarı olduğunu öyrənir; bu sübut şəxsiyyət sənədinə söykəndiyi üçün hazırda yalnız sandbox-da sınana bilər ([Tamga-da sıfır bilik](/blog/zero-knowledge-in-tamga)).

Öz yoxlama proqramını idarə etmək istəməyən sayt host edilən yoxlayan tərəf olan Tamga Verify-dan istifadə edə bilər. Bu halda Tamga Verify şəxsin paylaşmağa razı olduğu sahələri görür, çünki onları sayt adından yoxlayır. Qaydalar bu vəziyyəti də məhdudlaşdırır. Dəyərlər yalnız sorğunu açan qeydiyyatlı sayta və ən çoxu bir dəfə verilir. Nəticədən ən geci beş dəqiqə sonra isə yaddaşdan silinir. Yoxlama nəticəsinin özü isə sahələrin dəyərlərini deyil, yalnız adlarını daşıyır və heç vaxt status siyahısı mövqeyini ehtiva etmir.

## Şəxsiyyət xidməti nəyi görür?

Tamga müvəqqəti şəxsiyyət xidməti idarə edir. Bu xidmət hazırda real şəbəkədə yalnız e-poçt sənədi verir. Telefon sənədi də müəyyən edilib, lakin SMS göndərişi açılmadığı üçün hələ verilmir. Əlaqə sənədi e-poçt ünvanının və ya telefon nömrəsinin şəxsin əlində olduğunu göstərir; şəxsin kim olduğu haqqında heç nə demir. Xidmət kvalifikasiyalı olmayan xidmət kimi qeydiyyatdadır. "Kvalifikasiyalı" sözü hüquqi statusdur və Tamga-nın hələ malik olmadığı müstəqil qiymətləndirmə tələb edir. Əlaqə sənədi verilərkən bunlar baş verir:

- şəxs ünvanını yazır və həmin ünvana göndərilən birdəfəlik kodu daxil edir; kod düzgündürsə, sənəd verilir;
- ünvan yalnız bu axın davam etdiyi müddətdə yaddaşda qalır və sənəd verildikdən sonra silinir;
- yerdə yalnız ünvanın açarlı heşi qalır;
- ünvan, nömrə və kod jurnallara yazılmır.

![Şəxsiyyət xidmətinin hazırda real şəbəkədə gördükləri: ünvan, birdəfəlik kod və yerdə qalan açarlı heş](/blog/what-the-network-never-sees/en/fig-gecis.png)

Şəxsiyyət xidməti real şəbəkədə şəxsiyyət sənədi, psevdonim toxumu və sürücülük vəsiqəsi məlumatı vermir; bu növlər üçün gələn sorğuları açıq xəta ilə rədd edir. Şəbəkə uzaqdan şəxsiyyət yoxlaması aparmır və heç bir şəxsiyyət vəsiqəsini və ya üz təsvirini emal etmir. Şəxsin əsas şəxsiyyət məlumatlarını (PID) dövlət və ya dövlətin səlahiyyət verdiyi qurum verməlidir; real şəbəkədə şəxsiyyət sənədi yalnız real şəxsiyyət yolu ayrıca qərarla açılanda veriləcək.

Əvvəllər real şəbəkədə dəvətlə verilmiş şəxsiyyət sənədləri müddətləri bitənə qədər etibarlı qalır və yenilənmir. Xidmət bu sənədlər üçün yalnız təkbaşına məna daşımayan identifikatoru, sənəd nömrəsinin açarlı heşini, etibarlılıq müddətini və nüsxələrin status siyahısındakı mövqelərini saxlayır. Sənəd şəkilləri, selfi, video və sənəddən oxunan xam mətn Tamga-da heç vaxt saxlanılmayıb.

Şəxs hesab açmağa ehtiyac olmadan öz qeydini sildirə bilər. Cüzdan sahibliyin sübutu kimi şəxsiyyət xidmətinin verdiyi sənədləri göstərir. Xidmət də qeydi və ona bağlı hadisə jurnalı sətirlərini silir və bütün nüsxələri ləğv edir. Cüzdanı sıfırlamaq da eyni nəticəni verir və cüzdanın öz provayderindəki qeydi də silinir.

## Saytlara daxil olmaq üçün istifadə olunan psevdonimlər necə?

"Tamga ilə daxil ol" hər sayta özünə məxsus və dəyişməyən psevdonim verəcək şəkildə dizayn edilib. Beləliklə iki sayt eyni şəxsi bir-biri ilə uyğunlaşdıra bilmir. Psevdonim cüzdanda toxumdan (seed) əldə edilir. Toxum isə şəxsiyyət xidmətində şəxsin dəyişməyən kimliyindən ayrıca açarla əldə edilir. Cüzdana heç bir sayta göstərilməyən sənəd növü daxilində verilir və xidmət onu saxlamır. Toxum şəxsin kimliyindən əldə edildiyi və real şəbəkədə şəxsiyyət sənədi verilmədiyi üçün psevdonimlə giriş hazırda yalnız sandbox-da sınana bilər.

Qərar qeydi bu üsulun məhdudiyyətini açıq yazır və biz də burada təkrarlayırıq. Həm həmin açarı, həm də şəxsin şəxsiyyət nömrəsini əlində saxlayan kimsə, məsələn saytla əlbir olan şəxsiyyət xidmətinin operatoru, həmin şəxsin həmin saytdakı psevdonimini hesablaya bilər. Buna qarşı nəzərdə tutulan tədbirlər qorunan açar anbarı, qeydə alınan açar girişləri, şəffaflıq hesabatında dərc olunan açar istifadəsi sayları və açarı dövlət şəxsiyyət provayderinə təhvil vermək imkanıdır.

## Şəbəkənin jurnallarında nə olur?

Şəbəkənin jurnalları əksər veb xidmətlərin saxladığından daha az məlumat ehtiva edir. Heç bir Tamga xidməti IP ünvanını nə olduğu kimi, nə heş şəklində, nə də qısaldılmış formada qeydə alır. Sazlama jurnalları ən çoxu yeddi gün saxlanılır ([Tamga ARF qaydalar kitabı](https://arf.tamga.network/rulebook)). Jurnallarda və nəticələrdə sahə dəyərləri, şəxsiyyət nömrələri və status siyahısı mövqeləri olmur. Şəxsiyyət xidməti hadisənin növünü və təkbaşına məna daşımayan sessiya identifikatorunu yazır, amma heç vaxt ad, ünvan, nömrə və ya kod yazmır. İstifadə statistikası isə yalnız toplu şəkildə və ən azı 50 nəfərlik qruplar halında dərc olunur ([Tamga ARF arxitekturası](https://arf.tamga.network/architecture)).

## Sandbox necə ayrı saxlanılır?

`sandbox.tamga.network` ünvanındakı sandbox öz kök sertifikatı və öz siyahıları olan ayrıca test şəbəkəsidir. Real şəbəkənin açarları orada heç nə imzalamır. Sandbox siyahıları özlərini test siyahısı kimi işarələyir və real şəbəkə üçün qurulmuş cüzdan və ya yoxlayan tərəf bu siyahıları rədd edir. Ona görə sandbox-da alınmış sənəd real yoxlayan tərəfdən heç vaxt keçmir.

Sandbox-da şəxsiyyət axını yalnız şəxsiyyət nömrələri etibarsız formatda yazılmış uydurma nümunə şəxslərlə işləyir. Şəxs nümunə şəxslərdən birini seçir və şəxsiyyət yoxlaması aparılmış sayılır. Real şəxsin şəxsiyyət vəsiqəsi və ya üzü emal olunmur. Şəxsiyyət sənədi, sıfır bilikli yaş yoxlaması və psevdonimlə giriş burada bu nümunə şəxslərlə sınana bilər. Test qurumları Türkiyə şəxsiyyət nömrəsinin yoxlama cəmi qaydasından keçən 11 rəqəmli ədədi ehtiva edən qeydi saxlaya bilmir.

## Operatorlar nəyə çıxış əldə edə bilir, nəyə yox?

![Şəbəkə operatorlarının nəyə çıxışı var, nəyə yox](/blog/what-the-network-never-sees/en/fig-isletmeci.png)

| Operatorların çıxışı var | Operatorların çıxışı yoxdur |
|---|---|
| host edilən xidmət işləyərkən keçən məlumatlara: imza anında, əlaqə ünvanı yoxlanarkən və Tamga Verify-da ən çoxu beş dəqiqə | sənəd verildikdən sonra sənədlərin məzmununa |
| şəxsiyyət xidmətinin qeydlərinə: təkbaşına məna daşımayan identifikatorlar, açarlı heşlər, etibarlılıq müddəti, status mövqeləri | telefonda qalan şəxsi təqdimat tarixçəsinə |
| qurumun host edilən sənəd vermə xidməti vasitəsilə etdiyi ləğvlərə | sənədin harada, nə vaxt və kimə göstərildiyinə |
| IP ünvanı olmayan server giriş jurnallarına | insanların telefonlarındakı açarlara və ya cüzdanların öz qeydlərinə (şəbəkə cüzdan idarə etmir) |

Sağ sütundakı məhdudiyyətlər dizayn sayəsində təmin olunur, çünki bu məlumatlar şəbəkədə ümumiyyətlə olmur. Sol sütundakılar isə operatorun qaydalara əməl etməsinə söykənir. Ona görə sol sütun qısa saxlanılıb, müddətlə məhdudlaşdırılıb və yazıya alınıb.

## Dürüst məhdudiyyətlər hansılardır?

- **Şəxsiyyət xidməti etibar nöqtəsidir.** Hazırda real şəbəkədə əlaqə ünvanını sənəd verilənə qədər görür. Psevdonimlərin əldə edildiyi açarı da bu xidmət saxlayır; psevdonim hazırda yalnız sandbox-da istifadə olunur. Bu xidmət dizayn etibarilə müvəqqətidir və şəxsin əsas şəxsiyyət məlumatlarını vermək dövlətin və ya onun səlahiyyət verdiyi qurumun işidir.
- **Bu gün bir operator var.** Siyahıları, lövbər jurnalını və host edilən xidmətləri bir müvəqqəti operator idarə edir. Açıq jurnal, dəyişiklik qeydi, qaydaların nəzərdə tutduğu rüblük şəffaflıq hesabatı və müstəqil auditlər sui-istifadənin qarşısını alır, amma onu qeyri-mümkün etmir. Şərtləri yerinə yetirilib ortaq reyestr işə düşəndə dərc olunan hər siyahı versiyasına ikinci müstəqil operatorun şahidliyi də əlavə olunacaq; reyestr siyahıları əvəz etməyəcək, yoxlama yenə yalnız imzalanmış siyahılardan aparılacaq ([Niyə blokçeynsiz başlayırıq](/blog/why-no-blockchain-yet)).
- **Host edilən xidmətlər emal etdikləri məlumatları görür.** Şəbəkədən heç bir məlumatın keçməsini istəməyən qurum və ya sayt açıq mənbəli sənəd vermə və yoxlama paketlərini öz serverlərində işlədə bilər.

## Tez-tez verilən suallar

### Tamga Network diplomumu və ya şəxsiyyət məlumatlarımı saxlayırmı?

Xeyr. Sənədləriniz telefonunuzda saxlanılır və siyahılarda yalnız qurumlara və yoxlayan tərəflərə aid məlumatlar olur. Real şəbəkədə şəxsiyyət sənədi verilmir; şəxsiyyət vəsiqəniz və ya üz təsviriniz emal olunmur. Şəxsiyyət xidməti sizə əlaqə sənədi verəndə ünvanınızı deyil, yalnız ünvanın açarlı heşini saxlayır.

### Tamga sənədlərimdən harada istifadə etdiyimi görə bilərmi?

Xeyr. Yoxlayan tərəflər status siyahılarını əvvəlcədən endirir və təqdimatlar birbaşa cüzdanınızdan yoxlayan tərəfə gedir. Sayt Tamga Verify-dan istifadə edirsə, Tamga Verify yalnız paylaşmağa razı olduğunuz sahələri və ən çoxu beş dəqiqə ərzində görür.

### Tamga IP ünvanımı qeydə alırmı?

Xeyr. Heç bir Tamga xidməti IP ünvanını nə olduğu kimi, nə heş şəklində, nə də qısaldılmış formada qeydə alır.

### Məlumatlarımın silinməsini tələb edə bilərəmmi?

Bəli. Cüzdanınız şəxsiyyət xidmətinin verdiyi sənədləri göstərərək xidmətdən qeydinizi silməsini istəyə bilər və cüzdanı sıfırlamaq da eyni nəticəni verir. Quruma və ya yoxlayan tərəfə də cüzdandan silmə sorğusu göndərə bilərsiniz.

### Sandbox-ı real şəxsiyyətimlə sınaya bilərəmmi?

Xeyr. Sandbox-da şəxsiyyət axını yalnız uydurma nümunə şəxslərlə işləyir; real şəxsiyyət vəsiqəsi və ya üz təsviri emal olunmur. Sandbox-a yalnız uydurma məlumat daxil edin.

## Mənbələr

- [(Aİ) 2024/1183 saylı Reqlament (eIDAS 2.0)](https://eur-lex.europa.eu/eli/reg/2024/1183/oj) · [(Aİ) 2016/679 saylı Reqlament (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Aİ Arxitektura və İstinad Çərçivəsi (GitHub)](https://github.com/eu-digital-identity-wallet/eudi-doc-architecture-and-reference-framework)
- [Tamga ARF: arxitektura (§2.7, §4.5, §7.2)](https://arf.tamga.network/architecture) · [Tamga ARF: qaydalar toplusu](https://arf.tamga.network/rulebook)
- [Tamga Network: məxfilik](https://docs.tamga.network/concepts/privacy) · [Şəxsiyyətin təsdiqi](https://docs.tamga.network/specifications/identity-proofing) · [Etibar siyahıları](https://docs.tamga.network/specifications/trust-lists)
- [ADR-0017: yoxlama nəticəsinə çıxış](https://docs.tamga.network/adr/0017-hosted-verifier-result-access) · [ADR-0020: qurumda mötəbər mənbə](https://docs.tamga.network/adr/0020-authentic-source-at-institution) · [ADR-0031: hər sayt üçün ayrıca təxəllüslər](https://docs.tamga.network/adr/0031-per-site-pseudonyms)
- [ADR-0038: sınaq mühiti](https://docs.tamga.network/adr/0038-sandbox) · [ADR-0098: real şəbəkədə şəxsiyyət sənədi verilmir](https://docs.tamga.network/adr/0098-remove-commercial-identity-proofing-provider)
- [Məlumatların minimuma endirilməsi](/learn/data-minimisation) · [Razılıq və nəzarət](/learn/consent-and-control) · [Etibar şəbəkəsi nədir?](/blog/what-is-a-trust-network)
