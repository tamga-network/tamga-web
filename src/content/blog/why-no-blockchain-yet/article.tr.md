---
title: Neden zincirsiz başlıyoruz
slug: why-no-blockchain-yet
description: Tek işletmecinin tuttuğu bir defter, yalnız daha yavaş bir veritabanıdır. Tamga AB'nin modeli olan imzalı güven listeleriyle başlıyor; sonra eklenecek defter yalnız tanık olacak.
date: 2026-09-27
updated: 2026-12-25
lang: tr
category: network
draft: false
related: how-trust-lists-work, network-as-a-foundation, learn:trust-lists, learn:why-not-blockchain-yet, page:/whitepaper
---

Önceki yazılarımızda izinli bir blockchain'i Tamga'nın güven çapası olarak anlatıyorduk. 24 Eylül 2026'da işe zincir olmadan, imzalı güven listeleriyle başlamaya karar verdik. 15 Kasım 2026'da da yönü bütün aşamalar için sabitledik: zincir güven çapasının yerine geçmeyecek, listelere tanık olarak eklenecek. İmzalı listeler her aşamada tek ve asıl kaynak kalacak ([ADR-0084](https://docs.tamga.network/tr/adr/0084-signed-lists-source-chain-witness)). Bu yazıda bunun nedenini anlatıyoruz.

## Bir defter neden tek elle tutulmaz?

Bir blockchain, aynı kaydı birden çok **bağımsız** taraf tuttuğunda ve hiçbiri bu kaydı tek başına değiştiremediğinde maliyetine değer. Bugün ise tek bir işletmeci var: her devlet ya da yetkilendirdiği bir kurum kendi listesini devralana kadar listeleri geçici olarak işleten Tamga. Henüz hiçbir devletle anlaşma yoktur. Tek doğrulayıcısı olan bir zincir maliyeti ve karmaşıklığı artırır, ama güveni hiç artırmaz.

## Bunun yerine ne yapıyoruz?

[İmzalı güven listeleri](/learn/trust-lists) yayımlıyoruz. AB de kendi güven listeleri için bu modeli kullanıyor. Listeler sürümlüdür, özetlerle birbirine zincirlenir ve listelerden kayıt silinmez; tek istisna, ilk kurum katılmadan önce sınama için konmuş kayıtlardır ve bunlar gerekçesi herkese açık değişiklik kaydına yazılarak çıkarılabilir. Her iptal listesi yayını ve her şema değişikliği, saatte en az bir kez yazılan herkese açık bir **çapa günlüğüne** geçer. Bu yüzden eski bir sürüme döndürülmüş ya da sonradan değiştirilmiş bir listeyi herkes fark edebilir ([imzalı güven listesi nasıl çalışır](/blog/how-trust-lists-work)).

## Ne değişmeyecek?

- Kurum ve belge türü kimlikleri, akıllı sözleşmelerin hesapladığı biçimde hesaplanıyor.
- Listelerdeki her alan bir sözleşme kaydına karşılık geliyor. Liste geçmişi deftere baştan yazılabiliyor ve testler ikisinin aynı yanıtı verdiğini doğruluyor.
- Cüzdanlar, doğrulayıcılar ve belgeler güven bilgisini tek bir arayüzden, imzalı listelerden okuyor; defter eklendiğinde de bu değişmeyecek.
- Defter geldikten sonra da imzalı listeler tek kaynak kalacak: defter tanıktır ve hiçbir doğrulama kararında okunmaz; kodu yazıldı ve kapalı duruyor.

## Defter ne zaman gelecek?

İzinli bir Besu/QBFT defteri, en az iki bağımsız doğrulayıcı işletmecisi bunu yazılı olarak kabul ettiğinde, önce bir test ağında denendikten ve bağımsız bir güvenlik denetiminden geçtikten sonra başlatılacak. O zamana kadar durumu açıkça söylüyoruz ([ağ neden vakfa gidiyor](/blog/network-as-a-foundation)). Güven çapası tek bir işletmecinin imzasına dayanıyor. Herkese açık günlük, şeffaflık raporu ve denetimler kötüye kullanımı caydırıyor, ama imkânsız kılmıyor. Ayrıntıları [whitepaper v1.0](/whitepaper)'da bulabilirsiniz.
