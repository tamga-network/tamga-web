---
title: Näme üçin blokçeýnsiz başlaýarys
slug: why-no-blockchain-yet
description: Bir operatoryň saklaýan kitaby diňe has haýal maglumatlar binýadydyr. Tamga ÝB-niň modeli bolan gol çekilen ynam sanawlary bilen başlaýar; soňra goşuljak kitap diňe şaýat bolar.
date: 2026-09-27
updated: 2026-12-25
lang: tk
category: network
draft: false
related: how-trust-lists-work, network-as-a-foundation, learn:trust-lists, learn:why-not-blockchain-yet, page:/whitepaper
---

Öňki ýazgylarymyzda rugsatly blokçeýni Tamga-nyň ynam ýakory hökmünde beýan edýärdik. 2026-njy ýylyň 24-nji sentýabrynda işe blokçeýnsiz, gol çekilen ynam sanawlary bilen başlamagy karar etdik. 2026-njy ýylyň 15-nji noýabrynda bolsa ugry ähli tapgyrlar üçin berkitdik: blokçeýn ynam ýakorynyň ornuny tutmaz, sanawlara şaýat hökmünde goşular. Gol çekilen sanawlar her tapgyrda ýeke-täk we esasy çeşme bolup galar ([ADR-0084](https://docs.tamga.network/adr/0084-signed-lists-source-chain-witness)). Bu ýazgyda munuň sebäbini düşündirýäris.

## Näme üçin kitaby bir el saklap bilmeýär?

Blokçeýn şol bir ýazgyny birnäçe **garaşsyz** tarap saklanda we olaryň hiç biri bu ýazgyny ýeke özi üýtgedip bilmände öz çykdajysyna mynasyp bolýar. Häzir bolsa bir operator bar: her döwlet ýa-da onuň ygtyýarlandyran guramasy öz sanawyny öz üstüne alýança sanawlary wagtlaýyn işledýän Tamga. Häzirlikçe hiç bir döwlet bilen ylalaşyk ýok. Ýeke barlaýjy düwünli zynjyr çykdajyny we çylşyrymlylygy artdyrýar, ýöne ynamy asla artdyrmaýar.

## Munuň deregine näme edýäris?

[Gol çekilen ynam sanawlaryny](/learn/trust-lists) çap edýäris. ÝB hem öz ynam sanawlary üçin şu modeli ulanýar. Sanawlar wersiýalanýar, heşler arkaly biri-birine zynjyrlanýar we olardan ýazgy pozulmaýar; ýeke-täk kadadan çykma ilkinji gurama goşulmazdan öň synag üçin goýlan ýazgylardyr, olar sebäbi açyk üýtgeşmeler ýazgysyna ýazylyp aýrylyp bilner. Ýatyrylyş sanawynyň her çap edilişi we shemanyň her üýtgeşmesi sagatda azyndan bir gezek ýazylýan açyk **labyr žurnalyna** girýär. Şonuň üçin köne wersiýa gaýtarylan ýa-da soňra üýtgedilen sanawy her kim ýüze çykaryp biler ([gol çekilen ynam sanawy nähili işleýär](/blog/how-trust-lists-work)).

## Näme üýtgemez?

- Guramalaryň we resminama görnüşleriniň belgileri akylly şertnamalaryň hasaplaýşy ýaly hasaplanýar.
- Sanawlardaky her meýdan şertnama ýazgysyna gabat gelýär. Sanawyň taryhyny kitaba başdan ýazyp bolýar we synaglar ikisiniň hem şol bir jogaby berýändigini tassyklaýar.
- Gapjyklar, barlaýjylar we resminamalar ynam maglumatyny bir interfeýsden, gol çekilen sanawlardan okaýar we kitap goşulanda-da bu üýtgemez.
- Kitap gelenden soň hem gol çekilen sanawlar ýeke-täk çeşme bolup galar: kitap şaýatdyr we hiç bir barlag kararynda okalmaýar; onuň kody ýazyldy we öçürilen ýagdaýda dur.

## Kitap haçan geler?

Rugsatly Besu/QBFT kitaby azyndan iki garaşsyz walidator operatory muny ýazmaça kabul edende, ilki synag torunda barlanyp, garaşsyz howpsuzlyk auditinden geçenden soň işe girizilýär. Oňa çenli ýagdaýy aç-açan aýdýarys ([näme üçin tor fonda geçmeli](/blog/network-as-a-foundation)). Ynam ýakory bir operatoryň goluna daýanýar. Açyk žurnal, açyklyk hasabaty we auditler hyýanatçylykly ulanylyşyň öňüni alýar, ýöne ony mümkin däl etmeýär. Jikme-jiklikleri [whitepaper v1.0](/whitepaper)-da tapyp bilersiňiz.
