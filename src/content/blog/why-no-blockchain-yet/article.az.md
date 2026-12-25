---
title: Niyə blokçeyn olmadan başlayırıq
slug: why-no-blockchain-yet
description: "Bir operatorun saxladığı reyestr sadəcə daha yavaş verilənlər bazasıdır. Tamga Aİ modeli olan imzalanmış etibar siyahıları ilə başlayır; sonra əlavə ediləcək reyestr yalnız şahid olacaq."
date: 2026-09-27
updated: 2026-12-25
lang: az
category: network
draft: false
related: how-trust-lists-work, network-as-a-foundation, learn:trust-lists, learn:why-not-blockchain-yet, page:/whitepaper
---

Əvvəlki yazılarımızda icazəli blokçeyni Tamga-nın etibar lövbəri kimi təsvir edirdik. 24 sentyabr 2026-cı ildə işə blokçeynsiz, imzalanmış etibar siyahıları ilə başlamağa qərar verdik. 15 noyabr 2026-cı ildə isə istiqaməti bütün mərhələlər üçün müəyyənləşdirdik: blokçeyn etibar lövbərini əvəz etməyəcək, siyahılara şahid kimi əlavə olunacaq. İmzalanmış siyahılar hər mərhələdə yeganə və əsas mənbə olaraq qalacaq ([ADR-0084](https://docs.tamga.network/adr/0084-signed-lists-source-chain-witness)). Bu yazıda bunun səbəbini izah edirik.

## Reyestri niyə bir əl saxlaya bilməz?

Blokçeyn eyni qeydi bir neçə **müstəqil** tərəf saxlayanda və onlardan heç biri bu qeydi təkbaşına dəyişə bilməyəndə öz xərcinə dəyir. Bu gün isə bir operator var: hər dövlət və ya onun səlahiyyət verdiyi qurum öz siyahısını öz üzərinə götürənə qədər siyahıları müvəqqəti olaraq idarə edən Tamga. Hələlik heç bir dövlətlə razılaşma yoxdur. Bir validatoru olan zəncir xərci və mürəkkəbliyi artırır, amma etibarı heç artırmır.

## Bunun əvəzinə nə edirik?

[İmzalanmış etibar siyahıları](/learn/trust-lists) dərc edirik. Aİ də öz etibar siyahıları üçün bu modeldən istifadə edir. Siyahılar versiyalanır, heşlərlə bir-birinə zəncirlənir və onlardan qeyd silinmir; yeganə istisna ilk qurum qoşulmazdan əvvəl sınaq üçün qoyulmuş qeydlərdir, onlar səbəbi açıq dəyişiklik qeydinə yazılmaqla çıxarıla bilər. Ləğv siyahısının hər dərci və sxemin hər dəyişikliyi saatda ən azı bir dəfə yazılan açıq **lövbər jurnalına** düşür. Ona görə köhnə versiyaya qaytarılmış və ya sonradan dəyişdirilmiş siyahını hər kəs aşkar edə bilər ([imzalı etibar siyahısı necə işləyir](/blog/how-trust-lists-work)).

## Nə dəyişməyəcək?

- Qurum və sənəd növü identifikatorları ağıllı müqavilələrin hesabladığı kimi hesablanır.
- Siyahılardakı hər sahə müqavilə qeydinə uyğun gəlir. Siyahının tarixçəsini reyestrə əvvəldən yazmaq olar və testlər hər ikisinin eyni cavabı verdiyini təsdiqləyir.
- Cüzdanlar, yoxlayan tərəflər və sənədlər etibar məlumatını bir interfeysdən, imzalanmış siyahılardan oxuyur və reyestr əlavə olunanda da bu dəyişməyəcək.
- Reyestr gələndən sonra da imzalanmış siyahılar yeganə mənbə olaraq qalacaq: reyestr şahiddir və heç bir yoxlama qərarında oxunmur; onun kodu yazılıb və söndürülmüş vəziyyətdədir.

## Reyestr nə vaxt gələcək?

İcazəli Besu/QBFT reyestri ən azı iki müstəqil validator operatoru bunu yazılı şəkildə qəbul edəndə, əvvəlcə test şəbəkəsində sınandıqdan və müstəqil təhlükəsizlik auditindən keçdikdən sonra işə salınacaq. O vaxta qədər vəziyyəti açıq deyirik ([şəbəkə niyə fonda doğru gedir](/blog/network-as-a-foundation)). Etibar lövbəri bir operatorun imzasına söykənir. Açıq jurnal, şəffaflıq hesabatı və auditlər sui-istifadənin qarşısını alır, amma onu qeyri-mümkün etmir. Təfərrüatları [whitepaper v1.0](/whitepaper) sənədində tapa bilərsiniz.
