---
title: Tamga Network-yň hiç haçan görmeýän zatlary
slug: what-the-network-never-sees
description: Tamga Network-yň sanawlarynda we žurnallarynda nämeleriň hiç haçan bolmaýandygyny, wagtlaýyn hyzmatlarynyň şahsy maglumata nirede degýändigini we operatorlaryň nämä girip bilýändigini düşündirýäris.
date: 2026-10-08
updated: 2026-12-25
lang: tk
category: privacy
draft: false
related: status-list-privacy, trusting-a-wallet, what-is-a-trust-network, zero-knowledge-in-tamga
---

<!-- Sources: SPEC-TRUST-0001 TL11 (no personal data, credential or credential hash in any list, anchor log or change log); SPEC-BC-0001 DP1 (also once the ledger opens: no personal data, content or hash); ADR-0084 LS1–LS2 (signed lists and anchor log the single source, ledger only a witness; verification only from the list); ADR-0020 K2, K3 item 6, K7 + AS1–AS4 (no register of persons; data read from the authentic source at signing and dropped; persistent only subject_ref and keyed digest; Tamga never gets a contact address; offer with a PIN; sample source only in the sandbox); ADR-0041 TI3–TI5; SPEC-API-0001 AP3, AP4, AP7; ADR-0017 HV1–HV3 (values once, deleted ≤ 5 min); SPEC-WALLET-0001 WL4, WL9; ADR-0098 K1–K5, IDR1–IDR3 (remote identity verification path removed; no identity credential, pseudonym seed or driving licence information on the real network; identity credentials issued earlier stay valid until they expire and are not renewed; sample persons only in the sandbox; identity-bound offer and pseudonym only in the sandbox); ADR-0021 and Contact Rulebook CT1–CT2 (contact credentials: one-time code; address in memory only during the flow, afterwards only a keyed digest; address, number and code never logged); SPEC-ID-0003 §9 note and §9.1 erasure; ADR-0022 (non-qualified, I2); ADR-0031 PS1–PS3 and "known weakening" with mitigations; ARF architecture §2.7 (deletion by resetting the wallet), §4.5 item 4 (no IP), §7.2 items 1, 6, 7 (no images at Tamga; statistics only in aggregate, groups ≥ 50); ARF rulebook RB-GEN-05 (no IP raw, hashed or truncated; debug logs ≤ 7 days); ADR-0038 SB1–SB5; ADR-0041 TI4; ADR-0042 NW1 (no wallet operated). SPEC-TRUST-0001 security notes (single operator, quarterly transparency report, audit). Live check 2026-10-08: lotl.json / tl-tr.json fields and anchors.jsonl payloads contain no personal data. -->

> **Bellik:** Täzelenme, 2026-njy ýylyň 25-nji dekabry: Bu ýazgy häzirki ýagdaýa görä täzeden ýazyldy. Tor indi uzakdan şahsyýet barlagyny geçirmeýär we hakyky torda şahsyýet resminamasy berilmeýär.

Tamga Network adamlaryň resminamalarynyň mazmunyny sanawlarynda, žurnallarynda ýa-da labyr žurnalynda hiç haçan görmeýär. Adamlar bilen bagly ýazgy saklamaýar, resminamanyň nirede ýa-da kime görkezilendigini bilmeýär we IP salgylaryny ýazga almaýar. Şeýle-de bolsa tor şahsy maglumata gysga wagtlap degýän birnäçe wagtlaýyn hyzmaty işledýär. Şahsyýet hyzmaty aragatnaşyk salgysyny barlaýan wagty, ýerleşdirilen resminama beriş hyzmaty gol çekilýän pursatda, ýerleşdirilen barlaýjy bolsa saýt ony ulanmagy saýlanda şahsy maglumat bilen duşuşýar. Düzgünler bu hyzmatlaryň her biri üçin nämäniň näçe wagt saklanyp bilinjekdigini we nämäniň hiç haçan saklanyp bilinmejekdigini kesgitleýär.

## Açyk ynam sanawlarynda we labyr žurnalynda näme bar?

`trust.tamga.network` salgysyndaky gol çekilen ynam sanawlary guramalary, barlaýjylary we gapjyk üpjün edijilerini görkezýär. Ýazgyda hukuky at, sertifikatyň barmak yzy, ýagdaý we ýagdaý taryhy, seneler, salgylar we guramanyň berip bilýän ýa-da barlaýjynyň sorap bilýän resminama görnüşleri bolýar. Düzgün örän gysga. Hiç bir sanawda, labyr žurnalynda ýa-da üýtgeşmeler ýazgysynda şahsy maglumat, resminama, hatda resminamanyň heşi hem bolup bilmez.

![Toruň her açyk böleginde näme bar](/blog/what-the-network-never-sees/en/fig-katman.png)

Labyr žurnaly guramanyň ýagdaý sanawynyň her çap edilişini gol çekilen setir hökmünde ýazga alýar. Bu setirde haýsy sanawyň, haýsy wersiýasynyň we haýsy heş bilen çap edilendigi ýazylýar. Hiç bir setir adam barada maglumat bermeýär we hiç bir setirde ýagdaý sanawyndaky orun ýok. Şertleri ýerine ýetirilip, sanawlara şaýat boljak umumy kitap işe girizilende hem şol düzgün güýjünde galar we hiç bir şertnama şahsy maglumaty, resminamanyň mazmunyny ýa-da resminamanyň heşini saklamaz. Muny özüňiz hem barlap bilersiňiz, sebäbi sanawlaryň okalýan nusgalary `trust.tamga.network/lotl.json` we `tl-tr.json` salgylarynda dur ([Gol çekilen ynam sanawy nähili işleýär](/blog/how-trust-lists-work)).

## Adamlaryň resminamalary nirede saklanýar?

Resminamalar adamyň özünde saklanýar we toruň hiç bir ýerinde bolmaýar. Resminama guramanyň ulgamyndan göni adamyň gapjygyna gidýär. Tamga adamlar bilen bagly ýazgy saklamaýar. Ýerleşdirilen resminama berişde maglumatlar gol çekilýän pursatda guramanyň öz ulgamyndan, ýagny ygtyýarly çeşmeden okalýar we resminama berlenden soň ýatdan pozulýar.

Bu işde diňe iki maglumat saklanýar. Birinjisi, guramanyň adam üçin ulanýan we öz-özünden many götermeýän belgisidir. Gurama şunuň netijesinde resminamany soňra ýatyryp ýa-da täzeläp bilýär. Ikinjisi, adamyň şahsyýetine baglanan teklip barada gürrüň gidýän bolsa, gabat getirmekde ulanylýan maglumatlaryň açarly heşidir. Şahsyýet belgisiniň özi bolsa hiç haçan saklanmaýar. Şahsyýete baglanan teklip häzir diňe sandbox-da işleýär; hakyky torda resminama PIN-i aýry kanal arkaly iberilýän teklip bilen berilýär. Tamga teklip üçin adamyň e-poçta salgysyny ýa-da telefon belgisini hem hiç haçan almaýar, sebäbi teklip salgysyny guramanyň özi iberýär.

Institution Console-da synaglar üçin ulanylýan "nusga çeşme" sanawy bar. Bu sanaw diňe sandbox-da, synag guramalary üçin bar we her gije pozulýar. Hakyky torda bolsa asla açylyp bilinmeýär.

## Görkezişi kim görýär?

Adaty ýagdaýda görkezişi diňe gapjyk we barlaýjy görýär. Görkeziş göni gapjykdan barlaýja gidýär. Ýagdaý sanawlary we shema katalogy öňünden we toplumlaýyn ýüklenýändigi üçin resminama görkezilen pursatda ne guramadan, ne-de tordan hiç zat soralmaýar ([Yzarlamasyz ýatyrylyş](/blog/status-list-privacy)). Adamyň görkeziş taryhy telefonda galýar we hiç haçan serwere ýa-da ätiýaçlyk nusga gitmeýär. Bu taryh enjamdan diňe adamyň özüniň edýän, parol bilen goralýan eksporty arkaly çykyp bilýär. Ýaş barlagynda barlaýjy has hem az zat görüp biler. Nol bilimli subutnama ulanylanda ol diňe adamyň 18 ýaşdan uludygyny bilýär; bu subutnama şahsyýet resminamasyna daýanýandygy üçin ony häzir diňe sandbox-da synap bolýar ([Tamga-da zero-knowledge](/blog/zero-knowledge-in-tamga)).

Öz barlag programmasyny işletmek islemeýän saýt ýerleşdirilen barlaýjy bolan Tamga Verify-ny ulanyp biler. Bu ýagdaýda Tamga Verify adamyň paýlaşmaga razy bolan meýdanlaryny görýär, sebäbi olary saýtyň adyndan barlaýar. Düzgünler bu ýagdaýy hem çäklendirýär. Bahalar diňe haýyşy açan hasaba alnan saýta we iň köp bir gezek berilýär. Netijeden iň giç bäş minut soň bolsa ýatdan pozulýar. Barlag netijesiniň özi bolsa meýdanlaryň bahalaryny däl-de, diňe atlaryny göterýär we hiç haçan ýagdaý sanawyndaky orny öz içine almaýar.

## Şahsyýet hyzmaty näme görýär?

Tamga wagtlaýyn şahsyýet hyzmatyny işledýär. Bu hyzmat häzir hakyky torda diňe e-poçta resminamasyny berýär. Telefon resminamasy hem kesgitlenen, ýöne SMS ibermek açylmandygy üçin entek berilmeýär. Aragatnaşyk resminamasy e-poçta salgysynyň ýa-da telefon belgisiniň adamyň elindedigini görkezýär; adamyň kimdigi barada hiç zat aýtmaýar. Hyzmat kwalifisirlenmedik hyzmat hökmünde hasaba alnan. "Kwalifisirlenen" sözi hukuky derejedir we Tamga-nyň entek ýok garaşsyz bahalandyrmasyny talap edýär. Aragatnaşyk resminamasy berlende şular bolýar:

- adam salgysyny ýazýar we şol salga iberilen bir gezeklik kody girizýär; kod dogry bolsa, resminama berilýär;
- salgy diňe şu akym dowam edýän wagty ýatda durýar we resminama berlenden soň pozulýar;
- yzynda diňe salgynyň açarly heşi galýar;
- salgy, belgi we kod žurnallara ýazylmaýar.

![Şahsyýet hyzmatynyň häzir hakyky torda görýän zatlary: salgy, bir gezeklik kod we yzynda galýan açarly heş](/blog/what-the-network-never-sees/en/fig-gecis.png)

Şahsyýet hyzmaty hakyky torda şahsyýet resminamasyny, lakam tohumyny we sürüjilik şahadatnamasy maglumatyny bermeýär; bu görnüşler üçin gelen haýyşlary aýdyň ýalňyşlyk bilen ret edýär. Tor uzakdan şahsyýet barlagyny geçirmeýär we hiç bir şahsyýetnamany ýa-da ýüz suratyny işlemeýär. Adamyň esasy şahsyýet maglumatlaryny (PID) döwlet ýa-da döwletiň ygtyýarly eden edarasy bermeli; hakyky torda şahsyýet resminamasy diňe hakyky şahsyýet ýoly aýratyn karar bilen açylanda berler.

Öň hakyky torda çakylyk bilen berlen şahsyýet resminamalary möhleti gutarýança güýjünde galýar we täzelenmeýär. Hyzmat bu resminamalar üçin diňe öz-özünden many götermeýän belgini, resminama belgisiniň açarly heşini, güýjünde bolýan möhletini we nusgalaryň ýagdaý sanawyndaky orunlaryny saklaýar. Resminamanyň suratlary, selfi, wideo we resminamadan okalan çig tekst Tamga-da hiç haçan saklanmady.

Adam hasap açmagyň zerurlygy bolmazdan öz ýazgysyny pozdurup biler. Gapjyk eýeçiligiň subutnamasy hökmünde şahsyýet hyzmatynyň beren resminamalaryny görkezýär. Hyzmat hem ýazgyny we oňa bagly waka žurnalynyň setirlerini pozýar we ähli nusgalary ýatyrýar. Gapjygy arassalamak hem şol netijäni berýär we gapjygyň öz üpjün edijisindäki ýazgysy hem pozulýar.

## Web saýtlara girmek üçin ulanylýan lakamlar barada näme?

"Tamga bilen gir" her saýta özüne degişli we üýtgemeýän lakam berer ýaly taslandy. Şeýlelikde iki saýt şol bir adamy biri-biri bilen gabat getirip bilmeýär. Lakam gapjykda tohumdan (seed) alynýar. Tohum bolsa şahsyýet hyzmatynda adamyň üýtgemeýän şahsyýetinden aýratyn açar bilen alynýar. Gapjyga hiç bir saýta görkezilmeýän resminama görnüşiniň içinde berilýär we hyzmat ony saklamaýar. Tohum adamyň şahsyýetinden alynýandygy we hakyky torda şahsyýet resminamasy berilmeýändigi üçin, lakam bilen girişi häzir diňe sandbox-da synap bolýar.

Karar ýazgysy bu usulyň çägini aç-açan ýazýar we biz hem şu ýerde gaýtalaýarys. Şol açary hem, adamyň şahsyýet belgisini hem elinde saklaýan kişi, mysal üçin saýt bilen ylalaşan şahsyýet hyzmatynyň operatory, şol adamyň şol saýtdaky lakamyny hasaplap biler. Muňa garşy göz öňünde tutulýan çäreler goralýan açar ammary, ýazga alynýan açar girişleri, açyklyk hasabatynda çap edilýän açar ulanyş sanlary we açary döwlet şahsyýet üpjün edijisine tabşyryp bolmak mümkinçiligidir.

## Toruň žurnallarynda näme bar?

Toruň žurnallarynda web hyzmatlarynyň köpüsiniň saklaýanyndan has az maglumat bar. Hiç bir Tamga hyzmaty IP salgysyny ne bolşy ýaly, ne heş görnüşinde, ne-de gysgaldylan görnüşde ýazga alýar. Kemçilik gözleýiş žurnallary iň köp ýedi gün saklanýar ([Tamga ARF düzgünler kitaby](https://arf.tamga.network/rulebook)). Žurnallarda we netijelerde meýdan bahalary, şahsyýet belgileri we ýagdaý sanawynyň orunlary bolmaýar. Şahsyýet hyzmaty wakanyň görnüşini we öz-özünden many götermeýän sessiýa belgisini ýazýar, ýöne hiç haçan at, salgy, belgi ýa-da kod ýazmaýar. Ulanyş statistikasy bolsa diňe jemleýji görnüşde we azyndan 50 adamlyk toparlar boýunça çap edilýär ([Tamga ARF arhitekturasy](https://arf.tamga.network/architecture)).

## Sandbox nähili aýry saklanýar?

`sandbox.tamga.network` salgysyndaky sandbox öz kök sertifikaty we öz sanawlary bolan aýry synag torudyr. Hakyky toruň açarlary ol ýerde hiç zada gol çekmeýär. Sandbox sanawlary özlerini synag sanawy hökmünde belleýär we hakyky tor üçin sazlanan gapjyk ýa-da barlaýjy bu sanawlary ret edýär. Şonuň üçin sandbox-da alnan resminama hakyky barlaýjydan hiç haçan geçmeýär.

Sandbox-da şahsyýet akymy diňe şahsyýet belgileri nädogry görnüşde ýazylan oýlanyp tapylan adamlar bilen işleýär. Adam şol nusga adamlaryň birini saýlaýar we şahsyýet barlagy geçirilen hasaplanýar. Hakyky adamyň şahsyýetnamasy ýa-da ýüzi işlenmeýär. Şahsyýet resminamasyny, nol bilimli ýaş barlagyny we lakam bilen girişi bu ýerde şu nusga adamlar bilen synap bolýar. Synag guramalary türk şahsyýet belgisiniň barlag jemi düzgüninden geçýän 11 sanly belgini saklaýan ýazgyny saklap bilmeýär.

## Operatorlar nämä girip bilýär we nämä girip bilmeýär?

![Toruň operatorlarynyň girip bilýän we girip bilmeýän zatlary](/blog/what-the-network-never-sees/en/fig-isletmeci.png)

| Operatorlar girip bilýär | Operatorlar girip bilmeýär |
|---|---|
| ýerleşdirilen hyzmat işleýän wagty geçýän maglumata: gol çekilýän pursatda, aragatnaşyk salgysy barlanýan wagty we Tamga Verify-da iň köp bäş minut | resminama berlenden soň resminamalaryň mazmunyna |
| şahsyýet hyzmatynyň ýazgylaryna: öz-özünden many götermeýän belgiler, açarly heşler, güýjünde bolýan möhleti, ýagdaý orunlary | telefonda galýan şahsy görkeziş taryhyna |
| guramanyň ýerleşdirilen resminama beriş hyzmaty arkaly eden ýatyrylyşlaryna | resminamanyň nirede, haçan we kime görkezilendigine |
| IP salgysy bolmadyk serwer giriş žurnallaryna | adamlaryň telefonlaryndaky açarlara ýa-da gapjyklaryň öz ýazgylaryna (tor gapjyk işletmeýär) |

Sag sütündäki çäkler dizaýn arkaly üpjün edilýär, sebäbi bu maglumatlar torda asla ýok. Çep sütündäkiler bolsa operatoryň düzgünlere eýermegine daýanýar. Şonuň üçin çep sütün gysga saklandy, möhlet bilen çäklendirildi we ýazga geçirildi.

## Dogruçyl çäkler haýsylar?

- **Şahsyýet hyzmaty ynam nokadydyr.** Häzir hakyky torda aragatnaşyk salgysyny resminama berilýänçä görýär. Lakamlaryň alynýan açaryny hem şu hyzmat saklaýar; lakam häzir diňe sandbox-da ulanylýar. Bu hyzmat dizaýny boýunça wagtlaýyn we adamyň esasy şahsyýet maglumatlaryny bermek döwletiň ýa-da onuň ygtyýarly eden edarasynyň işidir.
- **Häzir bir operator bar.** Sanawlary, labyr žurnalyny we ýerleşdirilen hyzmatlary bir wagtlaýyn operator alyp barýar. Açyk žurnal, üýtgeşmeler ýazgysy, düzgünleriň göz öňünde tutýan çärýeklik açyklyk hasabaty we garaşsyz auditler hyýanatçylykly ulanylyşyň öňüni alýar, ýöne ony mümkin däl etmeýär. Şertleri ýerine ýetirilip, umumy kitap işe girizilende, çap edilen her sanaw wersiýasyna ikinji garaşsyz operatoryň şaýatlygy hem goşular; kitap sanawlaryň ornuny tutmaz, barlag ýene diňe gol çekilen sanawlardan ediler ([Näme üçin blokçeýnsiz başlaýarys](/blog/why-no-blockchain-yet)).
- **Ýerleşdirilen hyzmatlar işleýän maglumatlaryny görýär.** Tordan hiç hili maglumatyň geçmegini islemeýän gurama ýa-da saýt açyk çeşmeli resminama beriş we barlag paketlerini öz serwerlerinde işledip biler.

## Köp berilýän soraglar

### Tamga Network meniň diplomymy ýa-da şahsyýet maglumatlarymy saklaýarmy?

Ýok. Resminamalaryňyz telefonyňyzda saklanýar we sanawlarda diňe guramalara we barlaýjylara degişli maglumatlar bar. Hakyky torda şahsyýet resminamasy berilmeýär; şahsyýetnamaňyz ýa-da ýüz suratyňyz işlenmeýär. Şahsyýet hyzmaty size aragatnaşyk resminamasyny berende salgyňyzy däl-de, diňe salgynyň açarly heşini saklaýar.

### Tamga resminamalarymy nirede ulanýandygymy görüp bilýärmi?

Ýok. Barlaýjylar ýagdaý sanawlaryny öňünden ýükleýär we görkezişler göni gapjygyňyzdan barlaýja gidýär. Saýt Tamga Verify-ny ulanýan bolsa, Tamga Verify diňe paýlaşmaga razy bolan meýdanlaryňyzy we iň köp bäş minutlap görýär.

### Tamga meniň IP salgymy ýazga alýarmy?

Ýok. Hiç bir Tamga hyzmaty IP salgysyny ne bolşy ýaly, ne heş görnüşinde, ne-de gysgaldylan görnüşde ýazga alýar.

### Maglumatlarymy pozdurup bilerinmi?

Hawa. Gapjygyňyz şahsyýet hyzmatynyň beren resminamalaryny görkezip, hyzmatdan ýazgyňyzy pozmagy sorap biler we gapjygy arassalamak hem şol netijäni berýär. Gurama ýa-da barlaýja hem gapjykdan pozmak haýyşyny iberip bilersiňiz.

### Sandbox-y hakyky şahsyýetim bilen synap bilerinmi?

Ýok. Sandbox-da şahsyýet akymy diňe oýlanyp tapylan nusga adamlar bilen işleýär; hakyky şahsyýetnama ýa-da ýüz suraty işlenmeýär. Sandbox-a diňe oýlanyp tapylan maglumat giriziň.

## Çeşmeler

- [(ÝB) 2024/1183 Regulamenti (eIDAS 2.0)](https://eur-lex.europa.eu/eli/reg/2024/1183/oj) · [(ÝB) 2016/679 Regulamenti (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [EU Architecture and Reference Framework (GitHub)](https://github.com/eu-digital-identity-wallet/eudi-doc-architecture-and-reference-framework)
- [Tamga ARF: arhitektura (§2.7, §4.5, §7.2)](https://arf.tamga.network/architecture) · [Tamga ARF: rulebook](https://arf.tamga.network/rulebook)
- [Tamga Network: gizlinlik](https://docs.tamga.network/concepts/privacy) · [Şahsyýet barlagy](https://docs.tamga.network/specifications/identity-proofing) · [Ynam sanawlary](https://docs.tamga.network/specifications/trust-lists)
- [ADR-0017: barlag netijesine giriş](https://docs.tamga.network/adr/0017-hosted-verifier-result-access) · [ADR-0020: ygtyýarly çeşme guramada](https://docs.tamga.network/adr/0020-authentic-source-at-institution) · [ADR-0031: her saýt üçin lakam](https://docs.tamga.network/adr/0031-per-site-pseudonyms)
- [ADR-0038: sandbox](https://docs.tamga.network/adr/0038-sandbox) · [ADR-0098: hakyky torda şahsyýet resminamasy berilmeýär](https://docs.tamga.network/adr/0098-remove-commercial-identity-proofing-provider)
- [Maglumatlary azaltmak](/learn/data-minimisation) · [Razylyk we gözegçilik](/learn/consent-and-control) · [Ynam tory näme?](/blog/what-is-a-trust-network)
