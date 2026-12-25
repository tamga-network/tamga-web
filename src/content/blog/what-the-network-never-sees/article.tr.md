---
title: Tamga Network'ün hiç görmediği şeyler
slug: what-the-network-never-sees
description: Tamga Network'ün listelerinde ve günlüklerinde nelerin hiç bulunmadığını, geçici hizmetlerinin kişisel veriye nerede dokunduğunu ve işletmecilerin neye erişebildiğini anlatıyoruz.
date: 2026-10-08
updated: 2026-12-25
lang: tr
category: privacy
draft: false
related: status-list-privacy, trusting-a-wallet, what-is-a-trust-network, zero-knowledge-in-tamga
---

<!-- Kaynak: SPEC-TRUST-0001 TL11 (hiçbir liste, çapa günlüğü, değişiklik kaydında kişisel veri, belge ya da belge özeti yok); SPEC-BC-0001 DP1 (defter açıldığında da: kişisel veri, içerik, özet yok); ADR-0084 LS1–LS2 (imzalı listeler ve çapa günlüğü tek kaynak, defter yalnız tanık; doğrulama yalnız listeden); ADR-0020 K2, K3 madde 6, K7 + AS1–AS4 (kişi kaydı yok; veri imza anında yetkili kaynaktan okunur, bırakılır; kalıcı yalnız subject_ref ve anahtarlı özet; Tamga iletişim adresi almaz; PIN'li teklif; örnek kaynak yalnız sandbox'ta); ADR-0041 TI3–TI5; SPEC-API-0001 AP3, AP4, AP7; ADR-0017 HV1–HV3 (değer bir kez, ≤ 5 dk'da silinir); SPEC-WALLET-0001 WL4, WL9; ADR-0098 K1–K5, IDR1–IDR3 (uzaktan kimlik doğrulama yolu kaldırıldı; gerçek ağda kimlik belgesi, takma ad tohumu ve sürücü belgesi bilgisi verilmez; önceden verilen kimlik belgeleri süresi dolana kadar geçerli, yenilenmez; sandbox'ta yalnız örnek kişi; kimliğe bağlı teklif ve takma ad yalnız sandbox'ta); ADR-0021 ve Contact Rulebook CT1–CT2 (iletişim belgeleri: tek kullanımlık kod; adres yalnız akış süresince bellekte, sonra yalnız anahtarlı özet; adres, numara ve kod günlüğe yazılmaz); SPEC-ID-0003 §9 notu ve §9.1 silme; ADR-0022; ADR-0031 PS1–PS3 ve "bilinen zayıflama"; ARF mimari §2.7, §4.5 madde 4, §7.2 madde 1, 6, 7; ARF kural kitabı RB-GEN-05; ADR-0038 SB1–SB5; ADR-0041 TI4; ADR-0042 NW1. SPEC-TRUST-0001 güvenlik notları (tek işletmeci, üç aylık şeffaflık raporu, denetim). Canlı bakış 2026-10-08: lotl.json / tl-tr.json alanları ve anchors.jsonl satırları kişisel veri içermiyor. -->

> **Not:** Güncelleme, 25 Aralık 2026: Bu yazı bugünkü duruma göre yeniden yazıldı. Ağ artık uzaktan kimlik doğrulaması yapmıyor ve gerçek ağda kimlik belgesi verilmiyor.

Tamga Network, kişilerin belgelerinin içeriğini listelerinde, günlüklerinde ya da çapa günlüğünde hiçbir zaman görmez. Kişilerle ilgili bir kayıt tutmaz, bir belgenin nerede ya da kime gösterildiğini öğrenmez ve IP adresi kaydetmez. Bununla birlikte ağ, kişisel veriye kısa bir süre için dokunan birkaç geçici hizmet işletiyor. Kimlik servisi bir iletişim adresini doğrularken, barındırılan belge verme hizmeti imza anında, barındırılan doğrulayıcı da bir site onu kullanmayı seçtiğinde kişisel veriyle karşılaşıyor. Kurallar bu hizmetlerin her biri için neyin ne kadar süre tutulabileceğini ve neyin hiçbir zaman tutulamayacağını belirliyor.

## Herkese açık güven listelerinde ve çapa günlüğünde ne var?

`trust.tamga.network` adresindeki imzalı güven listeleri kurumları, doğrulayıcıları ve cüzdan sağlayıcılarını gösterir. Bir kayıtta tüzel ad, sertifika parmak izi, durum ve durum geçmişi, tarihler, adresler ve bir kurumun verebileceği ya da bir doğrulayıcının isteyebileceği belge türleri bulunur. Kural çok kısa. Hiçbir listede, çapa günlüğünde ya da değişiklik kaydında kişisel veri, belge, hatta bir belgenin özeti bile bulunamaz.

![Ağın herkese açık her parçasında ne bulunduğu](/blog/what-the-network-never-sees/tr/fig-katman.png)

Çapa günlüğü, bir kurumun durum listesini her yayımlayışını imzalı bir satır olarak kaydeder. Bu satırda hangi listenin, hangi sürümünün ve hangi özetle yayımlandığı yazar. Hiçbir satır bir kişi hakkında bilgi vermez ve hiçbir satırda durum listesindeki bir konum yer almaz. Koşulları sağlanıp listelere tanıklık edecek ortak defter açıldığında da aynı kural geçerli olacak ve hiçbir sözleşme kişisel veri, belge içeriği ya da belge özeti saklamayacak. Bunu kendiniz de denetleyebilirsiniz, çünkü listelerin okunabilir kopyaları `trust.tamga.network/lotl.json` ve `tl-tr.json` adreslerinde duruyor ([İmzalı güven listesi nasıl çalışır?](/blog/how-trust-lists-work)).

## Kişilerin belgeleri nerede durur?

Belgeler kişinin kendisinde durur ve ağın hiçbir yerinde bulunmaz. Belge, kurumun sisteminden doğrudan kişinin cüzdanına gider. Tamga kişilerle ilgili bir kayıt tutmuyor. Barındırılan belge vermede veriler imza anında kurumun kendi sisteminden, yani yetkili kaynaktan okunuyor ve belge verildikten sonra bellekten siliniyor.

Bu süreçte yalnız iki bilgi saklanıyor. Birincisi, kurumun kişi için kullandığı ve tek başına bir anlam taşımayan kimlik. Kurum bu sayede belgeyi daha sonra iptal edebiliyor ya da yenileyebiliyor. İkincisi, kişinin kimliğine bağlı bir teklif söz konusuysa, eşleştirmede kullanılan bilgilerin anahtarlı özeti. Kimlik numarasının kendisi ise hiçbir zaman saklanmıyor. Kimliğe bağlı teklif bugün yalnız sandbox'ta çalışıyor; gerçek ağda belge, PIN'i ayrı bir kanaldan iletilen bir teklifle veriliyor. Tamga bir teklif için kişinin e-posta adresini ya da telefon numarasını da hiçbir zaman almıyor, çünkü teklif bağlantısını kurum kendisi gönderiyor.

Kurum Konsolu'nda denemeler için kullanılan bir "örnek kaynak" kayıt defteri var. Bu defter yalnız sandbox'ta, test kurumları için bulunuyor ve her gece siliniyor. Gerçek ağda ise hiç açılamıyor.

## Bir gösterimi kim görür?

Olağan durumda bir gösterimi yalnız cüzdan ve doğrulayıcı görür. Gösterim doğrudan cüzdandan doğrulayıcıya gider. Durum listeleri ve şema kataloğu önceden ve toplu olarak indirildiği için belge gösterildiği anda ne kurumdan ne de ağdan bir şey istenir ([İzlemeden iptal](/blog/status-list-privacy)). Kişinin gösterim geçmişi telefonda kalır ve hiçbir zaman bir sunucuya ya da yedeğe gitmez. Bu geçmiş cihazdan yalnız kişinin kendi yaptığı, parolayla korunan bir dışa aktarmayla çıkabilir. Yaş kontrolünde doğrulayıcı daha da azını görebilir. Sıfır bilgi ispatı kullanıldığında yalnız kişinin 18 yaşından büyük olduğunu öğrenir; bu ispat kimlik belgesine dayandığı için bugün yalnız sandbox'ta denenebiliyor ([Tamga'da sıfır bilgi](/blog/zero-knowledge-in-tamga)).

Kendi doğrulama yazılımını işletmek istemeyen bir site, barındırılan doğrulayıcı Tamga Verify'ı kullanabilir. Bu durumda Tamga Verify, kişinin paylaşmayı kabul ettiği alanları görür, çünkü onları site adına denetler. Kurallar bu durumu da sınırlıyor. Değerler yalnız isteği açan kayıtlı siteye ve en fazla bir kez veriliyor. Sonuçtan en geç beş dakika sonra da bellekten siliniyor. Doğrulama sonucunun kendisi ise alanların değerlerini değil, yalnız adlarını taşıyor ve hiçbir zaman bir durum listesi konumu içermiyor.

## Kimlik servisi ne görür?

Tamga geçici bir kimlik servisi işletiyor. Bu servis bugün gerçek ağda yalnız e-posta belgesi veriyor. Telefon belgesi de tanımlı, ama SMS gönderimi açılmadığı için henüz verilmiyor. İletişim belgesi, bir e-posta adresinin ya da telefon numarasının kişinin elinde olduğunu gösterir; kişinin kim olduğu hakkında bir şey söylemez. Servis, nitelikli olmayan bir hizmet olarak kayıtlı. "Nitelikli" sıfatı hukuki bir unvan ve Tamga'nın henüz sahip olmadığı bağımsız bir değerlendirme gerektiriyor. Bir iletişim belgesi verilirken olanlar şunlar:

- kişi adresini yazar ve o adrese giden tek kullanımlık kodu girer; kod doğruysa belge verilir;
- adres yalnız bu akış sürerken bellekte durur ve belge verildikten sonra silinir;
- geriye yalnız adresin anahtarlı özeti kalır;
- adres, numara ve kod günlüklere yazılmaz.

![Kimlik servisinin bugün gerçek ağda gördükleri: adres, tek kullanımlık kod ve geriye kalan anahtarlı özet](/blog/what-the-network-never-sees/tr/fig-gecis.png)

Kimlik servisi gerçek ağda kimlik belgesi, takma ad tohumu ve sürücü belgesi bilgisi vermiyor; bu türler için gelen istekleri açık bir hatayla reddediyor. Ağ uzaktan kimlik doğrulaması yapmıyor ve hiçbir kimlik belgesi ya da yüz görüntüsü işlemiyor. Kişinin temel kimliğini (PID) devletin ya da devletin yetkilendirdiği bir kurumun vermesi gerekiyor; gerçek ağda kimlik belgesi ancak gerçek bir kimlik yolu ayrı bir kararla açıldığında verilecek.

Daha önce gerçek ağda davetle verilmiş kimlik belgeleri süreleri dolana kadar geçerli kalıyor ve yenilenmiyor. Servis bu belgeler için yalnız tek başına anlam taşımayan bir kimliği, belge numarasının anahtarlı özetini, geçerlilik süresini ve kopyaların durum listesindeki konumlarını saklıyor. Belge görüntüleri, özçekim, video ve belgeden okunan ham metin Tamga'da hiçbir zaman saklanmadı.

Kişi, bir hesap açmasına gerek kalmadan kaydını sildirebilir. Cüzdan, sahipliğin kanıtı olarak kimlik servisinin verdiği belgeleri gösterir. Servis de kaydı ve kayda bağlı olay günlüğü satırlarını siler ve bütün kopyaları iptal eder. Cüzdanı sıfırlamak da aynı sonucu doğurur ve cüzdanın kendi sağlayıcısındaki kaydı da silinir.

## Sitelere girişte kullanılan takma adlar ne olacak?

"Tamga ile giriş yap" her siteye kendine ait ve değişmeyen bir takma ad verecek biçimde tasarlandı. Böylece iki site aynı kişiyi birbiriyle eşleştiremez. Takma ad, cüzdanda bir tohumdan türetilir. Tohum ise kimlik servisinde, kişinin değişmeyen kimliğinden ayrı bir anahtarla türetilir. Cüzdana, hiçbir siteye gösterilmeyen bir belge türü içinde verilir ve servis onu saklamaz. Tohum kişinin kimliğinden türediği ve gerçek ağda kimlik belgesi verilmediği için, takma adla giriş bugün yalnız sandbox'ta denenebiliyor.

Karar kaydı bu yöntemin sınırını açıkça yazıyor ve biz de burada tekrarlıyoruz. Hem o anahtarı hem de bir kişinin kimlik numarasını elinde tutan biri, örneğin bir siteyle iş birliği yapan kimlik servisi işletmecisi, o kişinin o sitedeki takma adını hesaplayabilir. Buna karşı öngörülen önlemler korumalı bir anahtar deposu, kayda geçen anahtar erişimleri, şeffaflık raporunda yayımlanan anahtar kullanım sayıları ve anahtarı bir devlet kimlik sağlayıcısına devredebilme seçeneği.

## Ağın günlüklerinde ne var?

Ağın günlükleri, çoğu web hizmetinin tuttuğundan daha az bilgi içeriyor. Hiçbir Tamga hizmeti IP adresini ne olduğu gibi, ne özet olarak, ne de kısaltılmış hâliyle kaydediyor. Hata ayıklama günlükleri en çok yedi gün saklanıyor ([Tamga ARF kural kitabı](https://arf.tamga.network/tr/rulebook)). Günlüklerde ve sonuçlarda alan değerleri, kimlik numaraları ve durum listesi konumları bulunmuyor. Kimlik servisi olayın türünü ve tek başına anlam taşımayan bir oturum kimliğini yazıyor, ama hiçbir zaman ad, adres, numara ya da kod yazmıyor. Kullanım istatistikleri ise yalnız toplu olarak ve en az 50 kişilik gruplar hâlinde yayımlanıyor ([Tamga ARF mimarisi](https://arf.tamga.network/tr/architecture)).

## Sandbox nasıl ayrı tutulur?

`sandbox.tamga.network` adresindeki sandbox, kendi kök sertifikası ve kendi listeleri olan ayrı bir test ağıdır. Gerçek ağın anahtarları orada hiçbir şey imzalamaz. Sandbox listeleri kendilerini test listesi olarak işaretler ve gerçek ağ için kurulmuş bir cüzdan ya da doğrulayıcı bu listeleri reddeder. Bu yüzden sandbox'ta alınan bir belge gerçek bir doğrulayıcıdan hiçbir zaman geçmez.

Sandbox'ta kimlik akışı yalnız, kimlik numaraları geçersiz biçimde yazılmış uydurma örnek kişilerle çalışıyor. Kişi örnek kişilerden birini seçiyor ve kimlik doğrulaması yapılmış sayılıyor. Gerçek bir kişinin kimlik belgesi ya da yüzü işlenmiyor. Kimlik belgesi, sıfır bilgi ispatıyla yaş kontrolü ve takma adla giriş burada bu örnek kişilerle denenebiliyor. Test kurumları, T.C. kimlik numarasının sağlama kuralından geçen 11 haneli bir sayı içeren bir kaydı saklayamıyor.

## İşletmeciler neye erişebilir, neye erişemez?

![Ağ işletmecilerinin erişebildikleri ve erişemedikleri](/blog/what-the-network-never-sees/tr/fig-isletmeci.png)

| İşletmeciler erişebilir | İşletmeciler erişemez |
|---|---|
| barındırılan bir hizmet çalışırken geçen veriye: imza anında, bir iletişim adresi doğrulanırken ve Tamga Verify'da en çok beş dakika | belge verildikten sonra belgelerin içeriğine |
| kimlik servisinin kayıtlarına: tek başına anlam taşımayan kimlikler, anahtarlı özetler, geçerlilik süresi, durum konumları | telefonda kalan kişisel gösterim geçmişine |
| bir kurumun barındırılan belge verme hizmetiyle yaptığı iptallere | bir belgenin nerede, ne zaman ve kime gösterildiğine |
| IP adresi içermeyen sunucu erişim günlüklerine | kişilerin telefonlarındaki anahtarlara ya da cüzdanların kendi kayıtlarına (ağ cüzdan işletmez) |

Sağ sütundaki sınırlar tasarım gereği sağlanıyor, çünkü bu veriler ağda hiç bulunmuyor. Sol sütundakiler ise işletmecinin kurallara uymasına dayanıyor. Bu yüzden sol sütun kısa tutuldu, süreyle sınırlandırıldı ve yazıya geçirildi.

## Dürüst sınırlar neler?

- **Kimlik servisi bir güven noktasıdır.** Bugün gerçek ağda bir iletişim adresini, belge verilene kadar görür. Takma adların türetildiği anahtarı da bu servis tutar; takma ad bugün yalnız sandbox'ta kullanılıyor. Bu servis tasarımı gereği geçicidir ve kişinin temel kimliğini vermek devletin ya da yetkilendirdiği kurumun işidir.
- **Bugün tek bir işletmeci var.** Listeleri, çapa günlüğünü ve barındırılan hizmetleri tek ve geçici bir işletmeci yürütüyor. Herkese açık günlük, değişiklik kaydı, kuralların öngördüğü üç aylık şeffaflık raporu ve bağımsız denetimler kötüye kullanımı caydırıyor, ama imkânsız kılmıyor. Koşulları sağlanıp ortak defter açıldığında, yayımlanan her liste sürümüne ikinci bir bağımsız işletmecinin tanıklığı da eklenecek; defter listelerin yerine geçmeyecek, doğrulama yine yalnız imzalı listelerden yapılacak ([Neden zincirsiz başlıyoruz](/blog/why-no-blockchain-yet)).
- **Barındırılan hizmetler işledikleri veriyi görür.** Ağdan hiçbir verinin geçmesini istemeyen bir kurum ya da site, açık kaynak belge verme ve doğrulama paketlerini kendi sunucularında çalıştırabilir.

## Sık sorulan sorular

### Tamga Network diplomamı ya da kimlik bilgilerimi saklıyor mu?

Hayır. Belgeleriniz telefonunuzda duruyor ve listelerde yalnız kurumlara ve doğrulayıcılara ait bilgiler bulunuyor. Gerçek ağda kimlik belgesi verilmiyor; kimlik belgeniz ya da yüz görüntünüz işlenmiyor. Kimlik servisi size bir iletişim belgesi verdiğinde adresinizi değil, yalnız adresin anahtarlı özetini saklıyor.

### Tamga belgelerimi nerede kullandığımı görebilir mi?

Hayır. Doğrulayıcılar durum listelerini önceden indiriyor ve gösterimler doğrudan cüzdanınızdan doğrulayıcıya gidiyor. Bir site Tamga Verify kullanıyorsa, Tamga Verify yalnız paylaşmayı kabul ettiğiniz alanları ve en çok beş dakika boyunca görüyor.

### Tamga IP adresimi kaydediyor mu?

Hayır. Hiçbir Tamga hizmeti IP adresini ne olduğu gibi, ne özet olarak, ne de kısaltılmış hâliyle kaydediyor.

### Verilerimi sildirebilir miyim?

Evet. Cüzdanınız, kimlik servisinin verdiği belgeleri göstererek servisten kaydınızı silmesini isteyebilir ve cüzdanı sıfırlamak da aynı sonucu doğurur. Bir kuruma ya da doğrulayıcıya da cüzdandan silme isteği gönderebilirsiniz.

### Sandbox'ı gerçek kimliğimle deneyebilir miyim?

Hayır. Sandbox'ta kimlik akışı yalnız uydurma örnek kişilerle çalışıyor; gerçek bir kimlik belgesi ya da yüz görüntüsü işlenmiyor. Sandbox'a yalnız uydurma veri girin.

## Kaynaklar

- [(AB) 2024/1183 sayılı Tüzük (eIDAS 2.0)](https://eur-lex.europa.eu/eli/reg/2024/1183/oj) · [(AB) 2016/679 sayılı Tüzük (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [AB Mimari ve Referans Çerçevesi (GitHub)](https://github.com/eu-digital-identity-wallet/eudi-doc-architecture-and-reference-framework)
- [Tamga ARF: mimari (§2.7, §4.5, §7.2)](https://arf.tamga.network/tr/architecture) · [Tamga ARF: kural kitabı](https://arf.tamga.network/tr/rulebook)
- [Tamga Network: gizlilik](https://docs.tamga.network/tr/concepts/privacy) · [Kimlik doğrulama](https://docs.tamga.network/tr/specifications/identity-proofing) · [Güven listeleri](https://docs.tamga.network/tr/specifications/trust-lists)
- [ADR-0017: doğrulama sonucuna erişim](https://docs.tamga.network/tr/adr/0017-hosted-verifier-result-access) · [ADR-0020: yetkili kaynak kurumda](https://docs.tamga.network/tr/adr/0020-authentic-source-at-institution) · [ADR-0031: site başına takma ad](https://docs.tamga.network/tr/adr/0031-per-site-pseudonyms)
- [ADR-0038: sandbox](https://docs.tamga.network/tr/adr/0038-sandbox) · [ADR-0098: gerçek ağda kimlik belgesi verilmez](https://docs.tamga.network/tr/adr/0098-remove-commercial-identity-proofing-provider)
- [Veri en aza indirme](/learn/data-minimisation) · [Rıza ve denetim](/learn/consent-and-control) · [Güven ağı nedir?](/blog/what-is-a-trust-network)
