// A3 — Selective Disclosure. ÜRETİLMİŞ DOSYA: Markdown kaynağından md2typ.mjs ile üretilir; elle düzenleme.
// Derleme: powershell -File publications/build.ps1
#import "template.typ": conf, sekil, tablo, kutu, kod, kaynak, formul, adimlar
#let kutu = kutu.with(dil: "en")
#let sekil = sekil.with(dil: "en")

#show: conf.with(
  lang: "en",
  dizi: "Tamga Network Publications",
  baslik: "Selective Disclosure",
  altbaslik: "Show What Is Needed, Keep the Rest: Salted Hashes, mdoc and BBS Signatures",
  yazar: "Berke Karataş",
  kurum: "Tamga Network",
  tarih: "December 2026",
  surum: "1.0",
  lisans: "© 2026 Berke Karataş. This work is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0): it may be shared and adapted with attribution. https://creativecommons.org/licenses/by/4.0/",
  anahtar: ("selective disclosure", "data minimisation", "SD-JWT", "salted hash", "mdoc", "MSO", "BBS signature", "derived proof", "linkability", "KVKK", "GDPR",),
  atif: "Karataş, B. (2026). Selective Disclosure: Show What Is Needed, Keep the Rest: Salted Hashes, mdoc and BBS Signatures. Tamga Network Publications, A3. https://tamga.network/files/publications/selective-disclosure-en.pdf",
  ozet-sayfasi: true,
  kisa-baslik: none,
  icindekiler: true,
  ozet: [
When you hand over your identity card at a concert entrance to prove your age, the attendant sees not only your age but your name, date of birth, identity number and everything else printed on the card. Digital credentials can change this: a person can show only the requested field of a credential, and the verifier can still be sure that the field shown is one the issuer signed. This capability is called selective disclosure. It is the technical counterpart of the principle that data protection law has stated for years, "only as much data as is necessary", that is, data minimisation, and it is a core design requirement of the European Union’s digital identity wallet.

This article explains the three technical routes to selective disclosure from first principles and with worked computations. The first is the salted-hash method in the IETF SD-JWT standard: the idea that the issuer signs not the fields themselves but their sealed envelopes. The second is the signed digest table in ISO\/IEC 18013-5 mobile documents. The third is BBS signatures, in which the holder derives a fresh proof from the signature at every presentation. We compare the methods in terms of size, speed, privacy and standardisation status, and finally discuss where selective disclosure alone is not enough, in particular the possibility that different verifiers can link presentations of the same credential to one another. This is an English translation of the Turkish original (November 2026).
  ],
)

= Introduction: What Should the Attendant at the Door See?

Aynur is in the second semester of her master’s degree in Istanbul. On Friday evening she is going with a friend to a concert at a jazz club in Kadıköy. The club has two rules: no one under 18 may enter the bar area, and students get a discount on tickets. The attendant at the door asks Aynur to prove two things: that she is over 18 and that she is a student.

As an international student, Aynur carries her residence permit card and her student card in her wallet. She hands over both. The attendant looks at the cards for a few seconds and nods. But what the attendant sees in those few seconds is far more than the answers to the two questions asked: Aynur’s first name and surname, her full date of birth, her nationality, the number and expiry date of her residence permit, the university she attends, her department and her student number. The club needed to know two things; it learned ten (Figure 1).

No one in this scene has bad intentions. The attendant does not write the information down, and Aynur is not bothered by this exposure of a few seconds. But when we move the same scene into the digital world, the picture changes. When a website asks for a photo of your identity card to verify your age, that photo is stored on a server. When an app takes the PDF of your student certificate to verify that you are a student, that PDF sits in a database. What is a glance of a few seconds in the paper world becomes a permanent copy in the digital world. These copies accumulate, get combined, and one day may fall into other hands through a data breach.

In the second article in this series we saw that verifiable credentials lay the groundwork for solving this problem: a credential is issued not as a page but as a signed data structure made up of separate claims. The question of this article is the following: how can we show only one field of a credential, for example only the fact "over 18", without showing the rest of the credential, and how can the verifier be sure that this single field really is a field the issuer signed?

At first sight the question looks easy. But the essential property of the digital signature we described in the first article in this series blocks exactly this ease: a signature protects the credential as a whole and breaks if even a single character is removed from it. Selective disclosure is the art of providing these two requirements together, integrity and partial presentation.

The plan of the article is as follows. Section 2 introduces data minimisation both as a legal principle and as a technical need. Section 3 discusses the tension between a signature protecting the whole and the wish to show a part, and the first approaches that come to mind for resolving it. Section 4 explains the salted-hash method in SD-JWT step by step, with real computations. Section 5 is devoted to selective disclosure in mobile documents (mdoc) and Section 6 to BBS signatures. Section 7 compares the methods. Section 8 covers the problems selective disclosure cannot solve, Section 9 the open questions, and Section 10 the place in this landscape of Tamga Network, which publishes this article.

#sekil(1, [What the attendant at the door asks for versus what is seen], "figures/a3-en/sekil-1.svg", yarim: false)

= Data Minimisation: Legal Principle, Technical Need

== What the law says

The idea that "no more personal data should be collected than a task requires" is one of the oldest and most fundamental principles of data protection law. When the European Union’s General Data Protection Regulation (GDPR) lists the principles relating to the processing of personal data, it requires data to be "adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed", and gives this principle its name: #{strong[data minimisation]} \[12\]. The same regulation also requires this principle to be built into the design of systems from the start; this is called #{strong[data protection by design and by default]}.

In Türkiye, Law No. 6698 on the Protection of Personal Data (KVKK, Türkiye’s Personal Data Protection Law) states the same principle in its own words: personal data must be "relevant, limited and proportionate to the purposes for which they are processed" \[13\]. Returning to the attendant at the door, the club’s purpose is to check age and student status; Aynur’s residence permit number and her department are not relevant to that purpose.

Europe’s digital identity regulation, eIDAS 2.0, goes further and turns this principle from a legal requirement into a #{strong[technical design requirement]}. The regulation’s recitals state explicitly that the wallet should technically enable the selective disclosure of attributes to relying parties, that a person should be able to combine and present attributes selected from different credentials, and that this capability should be a basic design feature of wallets \[14, recital 59\]. Article 5a of the regulation also requires the wallet to support common protocols for sharing selectively disclosed data online and, where appropriate, offline. Implementing Regulation 2026\/1731, adopted in July 2026, brings this requirement down to every field of identity data: Member States must ensure that selective disclosure is applied to #{strong[each individual field]} of person identification data, including the photo \[15\].

== The technical need: the copy remains

The reason the law stresses this principle so strongly is that personal data, once shared, cannot be taken back. If an organisation has learned something about you, you can ask it to delete that information, but you cannot be sure that it has. The most reliable way to protect data is never to hand it over.

In the digital world this principle matters even more, because digital data multiplies as it is copied and gains value as it is combined. Pieces of information that look harmless on their own may, taken together, be enough to identify a person. In Section 8.2 we will return to a well-known study showing how little information this takes. Every extra piece of information an organisation holds is a piece of information that will leak if the organisation suffers a breach. Data minimisation is therefore in the interest of the organisation holding the data as well; data that was never collected never leaks.

Table 1 shows, for some verification tasks in everyday life, what is really needed and what is often handed over today.

#tablo([#{strong[Table 1.]} Information needed versus information handed over today in some verification tasks.], (19fr, 29fr, 28fr), ([Task], [Actually needed], [Often handed over today],), (
  ([Age-restricted product or venue], [Over 18?], [the entire identity card],),
  ([Student discount], [currently enrolled student?], [the entire student card or certificate],),
  ([Car rental], [valid licence category, name, photo], [photocopy of the driving licence],),
  ([Hotel check-in], [is this person the holder of the reservation?], [photocopy of the identity card],),
  ([Job application (pre-screening)], [the relevant degree and field], [diploma, transcript, identity card],),
  ([Residency check on a website], [does the person live in a particular country?], [full address],),
))

== The difference between principle and tool

It is tempting to equate selective disclosure with data minimisation, but they are not the same thing. Data minimisation is a #{strong[principle]}: a judgement about how much data a task requires. Selective disclosure is a #{strong[tool]}: a capability that makes it technically possible to act in line with that judgement. The tool does not apply the principle by itself.

Consider an example. A rental contract app asks the wallet for the tenant’s first name, surname, date of birth, nationality, address and identity number in order to verify the tenant’s identity. The wallet supports selective disclosure perfectly: the person shares only these six fields, and the remaining fields stay hidden. Technically everything is in order. But does the app really need the identity number and the date of birth, or would the fact "this person is an adult whose identity has been verified" be enough? The tool cannot answer this question. The answer has to come from those who design the service and the authorities that supervise them.

The reverse also holds. Data minimisation can be practised without selective disclosure, but it is laborious: the organisation either takes a photocopy of the identity card and blacks out the unnecessary fields, or asks the person to declare the required information and then cannot be sure the declaration is true. Selective disclosure removes this trade-off between minimisation and assurance: little data and signed assurance at the same time. The rest of this article explains how this tool works, and Section 8 explains why the tool alone is not enough.

#kutu("tarihce", [An idea forty years old])[
The roots of selective disclosure reach back much further than digital identity wallets. In 1985 the cryptographer David Chaum, in his article "Security Without Identification" published in #{emph[Communications of the ACM]}, warned that a computerising society could turn into a surveillance order that gathers every transaction of a person into a single file, and proposed against it an arrangement in which a person can appear to different organisations under different pseudonyms and can show a credential received from one organisation to another without revealing who they are \[10\].

In 2000 Stefan Brands, in his book #{emph[Rethinking Public Key Infrastructures and Digital Certificates]}, mathematically defined a certificate system in which the attributes inside certificates can be opened one by one and presentations cannot be linked to one another \[11\]. These ideas later became a technology called U-Prove. In the same years, researchers at IBM developed the Idemix system, based on the work of Jan Camenisch and Anna Lysyanskaya \[20\].

In 2005 the second of Kim Cameron’s "Laws of Identity", "minimal disclosure for a constrained use", set out the same idea as a principle \[18\]. In other words, the capability that eIDAS 2.0 now makes mandatory has been discussed in the cryptography community for close to forty years. What has changed is that these ideas are becoming mandatory, for the first time, in a system that millions of people will use.
]

= Why Is It Not Easy? A Signature Protects the Whole

== The tension

In the first article in this series we explained how a digital signature works: the issuer computes a hash of the document and signs this hash with its private key. The verifier recomputes the hash and checks the signature. An important property of a hash function is that it reacts strongly to the smallest change in its input; if a single character is removed from the document, the hash changes completely and the signature no longer holds.

This property is what makes the signature strong, but it is also the obstacle to selective disclosure. If Aynur wants to show only the line "student: yes" from her student certificate, she has to delete the rest of the document; the moment she does, the signature breaks. The verifier is left with a fragment whose signature does not hold. With a classical signature, then, it is all or nothing: show the whole document and the signature holds; show part of it and the signature fails.

== Three solutions that come to mind

Thinking through the first approaches that come to mind for resolving this tension, one after another, makes it easier to understand why one ends up at the route chosen by SD-JWT and mdoc (Figure 2).

#{strong[First route: a separate credential for every field.]} The issuer could sign each field of the credential separately: one credential carries only the name, one only the date of birth, one only the student status. Aynur shows only the credentials she needs. This route works, but it has two problems. First, a credential with dozens of fields turns into dozens of separately signed pieces, each of which has to be managed, renewed and revoked separately. Second, and more importantly, the pieces come apart from one another: how will the verifier know that the "over 18" piece and the "student" piece belong to #{strong[the same person]}? That requires putting a common identifier into every piece, and that identifier is exactly the kind of information we want to hide.

#{strong[Second route: a new credential from the issuer every time.]} Before every presentation, Aynur goes to the issuer and asks for a freshly signed credential containing only the fields that the task requires. This resembles the federation model we described in the first article in this series and provides selective disclosure completely. But the price is high: the issuer learns which of Aynur’s information she will show, when, and most likely to whom. This is exactly the problem we called "phoning home" in the second article in this series. In addition, the issuer has to be online for every presentation.

#{strong[Third route: signing sealed envelopes of the fields.]} When signing the credential, the issuer signs not each field itself but a #{strong[sealed envelope]} of that field. The envelopes themselves are given to Aynur separately. When Aynur wants to show a field, she opens that field’s envelope; the verifier checks that the opened envelope matches one of the sealed envelopes in the signed list. The envelopes that are not shown stay sealed. The signature is always over the same list and never breaks.

The third route is the basis of the first two methods described in this article, SD-JWT and mdoc. What remains is to define what a "sealed envelope" is in digital terms.

#sekil(2, [Three routes to selective disclosure that come to mind], "figures/a3-en/sekil-2.svg", yarim: false)

== The digital envelope: commitment

In cryptography the idea of a "sealed envelope" has a name: #{strong[commitment]}. A commitment is a way of binding to a value now and opening it later. A good commitment has two properties. #{strong[Hiding]}: someone looking at the sealed envelope cannot learn the value inside. #{strong[Binding]}: the person who sealed the envelope cannot later open it with a different value; the envelope opens only with the value that was put into it.

A hash function provides one of these two properties by itself. If you publish the hash of a value, you cannot later show a different value and claim "this was the input of that hash", because finding two different inputs that give the same hash is practically impossible. So a hash #{strong[binds]}. But a hash on its own does not always #{strong[hide]}. Let us see why with an example.

#kutu("teknik", [Why is a salt needed? A small experiment])[
Suppose the issuer created the envelope of Aynur’s #{raw("age_over_18")} (over 18) field without a salt, only from the field’s name and value, and put this hash into the signed list (values are examples; hashes were computed with SHA-256 and written in Base64URL):

#kod("text", "hash( [\"\", \"age_over_18\", true] )  =  KX70iNdIyTgQU542LtYKpCYOh6R5DgZzI6APtk4hIr0", baslik: "Example: hash of the unsalted envelope")

Aynur did not show this field. But the field’s value is one of only two possibilities: #{raw("true")} or #{raw("false")}. A curious verifier computes the hash of both possibilities itself, looks at which one is in the list, and learns the value of the hidden field in a second. The situation is not much different for a date of birth: all the days of the last hundred years make roughly thirty-six thousand possibilities, and computing the hash of all of them takes seconds on an ordinary laptop.

The solution is the #{strong[salt]} we saw in the storage of passwords in the first article in this series. The issuer generates an unpredictable random value for each field and computes the hash together with this value:

#kod("text", "hash( [\"G02NSrQfjFXQ7Io09syajA\", \"age_over_18\", true] )  =  CaXyDDbeR-b9DdQkEWIMsf6bimIGy_-ZZRZoOkCE8og", baslik: "Example: hash of the salted envelope of the same field")

Now it does not help the verifier to compute hashes for #{raw("true")} and #{raw("false")}, because it does not know the salt. If the salt is long enough and random (the SD-JWT standard recommends at least 128 bits of randomness \[1\]), guessing the salt is no easier than breaking the hash directly. The salt is what makes the envelope #{strong[hide]}.
]

This completes the recipe for the sealed envelope: the hash of the triple #{strong[salt + field name + value]}. Opening the envelope means showing this triple. The verifier computes the hash of the triple and checks whether it matches one of the hashes in the signed list. This method is called the #{strong[salted-hash]} method for short.

= Salted Hashes: SD-JWT Step by Step

== The setting

The most widespread standard form of the salted-hash method is #{strong[SD-JWT]} (#{emph[Selective Disclosure for JSON Web Tokens]}), published by the IETF in November 2025 as RFC 9901 \[1\]. In the second article in this series we introduced the general structure of the SD-JWT VC format; here we go inside the method and follow every step, from the issuance of a credential to its verification, with real computations.

Our example is a #{strong[student certificate]} issued by Aynur’s university. The credential has seven fields: first name, surname, date of birth, nationality, university, student status and whether she is over 18. The last field is one the issuing university computes from the date of birth and writes separately; we will return to why this is done in Section 5.4. All the hashes in this article have really been computed, but all the values are examples: the person, the institution and the keys are fictitious.

== The issuer side: preparing the envelopes

When preparing the credential, the issuer takes three steps for each field that can be hidden (Figure 3).

+ #{strong[Generate a salt.]} A separate, cryptographically secure random number is generated for each field. The salts in the example are 16 bytes, that is, 128 bits of random data.
+ #{strong[Build the disclosure.]} The salt, the field name and the value are placed, in this order, into a three-element JSON array. This array is encoded with Base64URL. The resulting text is called a #{strong[disclosure]}; it is the sheet of paper inside the sealed envelope.
+ #{strong[Compute the digest.]} The SHA-256 hash of the disclosure text is taken and written in Base64URL. This digest is the seal visible from outside the envelope.

The issuer then collects all the digests in a list named #{raw("_sd")}, adds the fields of the credential that must always remain visible (issuer, type, validity, holder key, status) and signs this content.

#kutu("teknik", [Seven fields, seven disclosures, seven digests])[
Below are the contents (JSON arrays) of the disclosures generated for the seven fields of the student certificate, together with their digests. The disclosure itself is the Base64URL encoding of this array; for example, the disclosure of the first line is the text #{raw("WyJlbHVWNU9nM2dTTklJOEVZbnN4QV9BIiwiZ2l2ZW5fbmFtZSIsIkF5bnVyIl0")}.

#kod("text", "[\"eluV5Og3gSNII8EYnsxA_A\",\"given_name\",\"Aynur\"]          → OeH1--ehivaXNs5kBlsDPpD3JeQEu-XXHiRevIUdnac
[\"6Ij7tM-a5iVPGboS5tmvVA\",\"family_name\",\"Aliyeva\"]       → PjFFF-Lc218Ug-IP53G9NMRRb_2c_r2WraLn4mip1pY
[\"eI8ZWm9QnKPpNPeNenHdhQ\",\"birthdate\",\"2001-03-14\"]      → pTFbYDVDTkHXcfRPACRNCEd9pDAV3n56yJjuO6vYn-8
[\"Qg_O64zqAxe412a108iroA\",\"nationalities\",[\"AZ\"]]        → 022jpYd1uSsyCIWiJRDeYYaF0nCKxp75v0fgum7ZZ9E
[\"AJx-095VPrpTtN4QMOqROA\",\"university\",\"Örnek Üniversitesi\"] → Envp3SkH0Oxczok5CdMgdbttONJuu0vAwvQQM4rQ094
[\"Pc33JM2LchcU_lHggv_ufQ\",\"student_status\",\"active\"]     → VBAe-PI3vmYapXAtmxerreYdq_3Kdx_sZdqH-bQiBuE
[\"G02NSrQfjFXQ7Io09syajA\",\"age_over_18\",true]           → CaXyDDbeR-b9DdQkEWIMsf6bimIGy_-ZZRZoOkCE8og", baslik: "Example: contents of the seven disclosures (left) and their digests (right)")

The content the issuer signs looks like this. The #{raw("_sd")} list contains eight digests: seven belong to real fields and one is a #{strong[decoy digest]} generated from a random value (Section 4.6). The list is sorted alphabetically, so the order of the digests does not give away the order of the fields.

#kod("json", "{
  \"iss\": \"https://ogrenci.example.edu\",
  \"vct\": \"https://credentials.example/ogrenci-belgesi\",
  \"iat\": 1793606400,
  \"nbf\": 1793606400,
  \"exp\": 1825142400,
  \"_sd_alg\": \"sha-256\",
  \"_sd\": [
    \"022jpYd1uSsyCIWiJRDeYYaF0nCKxp75v0fgum7ZZ9E\",
    \"CaXyDDbeR-b9DdQkEWIMsf6bimIGy_-ZZRZoOkCE8og\",
    \"Crstn3-KXpID45nE7bTJvpNcPNDmNOZa9HAJCUrnKfE\",
    \"Envp3SkH0Oxczok5CdMgdbttONJuu0vAwvQQM4rQ094\",
    \"OeH1--ehivaXNs5kBlsDPpD3JeQEu-XXHiRevIUdnac\",
    \"PjFFF-Lc218Ug-IP53G9NMRRb_2c_r2WraLn4mip1pY\",
    \"VBAe-PI3vmYapXAtmxerreYdq_3Kdx_sZdqH-bQiBuE\",
    \"pTFbYDVDTkHXcfRPACRNCEd9pDAV3n56yJjuO6vYn-8\"
  ],
  \"cnf\": { \"jwk\": { \"kty\": \"EC\", \"crv\": \"P-256\",
           \"x\": \"RyZ45dRSXuX9CzV2V22HDWdX_VYKU9hf8Qnvd1t8Jow\",
           \"y\": \"rM9hMxUo0CzU99DB0hpmSkxTGdWeMIRCxdGN_nN7wgY\" } }
}", baslik: "Example: the content signed by the issuer (fields present only as digests)")

Nowhere in this content are Aynur’s name, date of birth or university #{strong[written in the clear]}. The signed credential consists of eight seals and a few technical fields. The issuer sends this content and the seven disclosures together to Aynur’s wallet.
]

#sekil(3, [SD-JWT: the issuer prepares the envelopes, the holder chooses, the verifier matches], "figures/a3-en/sekil-3.svg", yarim: false)

== The holder side: choosing

Aynur’s wallet stores the signed content and the seven disclosures. At the concert entrance, the club’s system requests two fields: #{raw("age_over_18")} and #{raw("student_status")}. The wallet shows Aynur the request: "The club wants to see whether you are over 18 and your student status." Aynur approves.

The wallet builds the presentation as follows: it takes the JWT signed by the issuer, appends only two disclosures to it with the tilde (#{raw("~")}) character, and at the very end places the Key Binding JWT, in which it signs the one-time value sent by the club. The disclosures for first name, surname, date of birth, nationality and university never leave the wallet.

#kod("text", "eyJhbGciOiJFUzI1NiIsInR5cCI6ImRjK3NkLWp3dCJ9.eyJpc3Mi…(signature)
~WyJQYzMzSk0yTGNoY1VfbEhnZ3ZfdWZRIiwic3R1ZGVudF9zdGF0dXMiLCJhY3RpdmUiXQ
~WyJHMDJOU3JRZmpGWFE3SW8wOXN5YWpBIiwiYWdlX292ZXJfMTgiLHRydWVd
~eyJhbGciOiJFUzI1NiIsInR5cCI6ImtiK2p3dCJ9.eyJpYXQiOjE3OTQ0NzA0MDAs…(signature)", baslik: "Example: the presentation sent to the club, parts separated by tildes (abridged)")

In the example credential, the JWT signed by the issuer is roughly a thousand bytes; with the two disclosures and the Key Binding JWT added, the presentation comes to a little over one and a half kilobytes. Had all seven disclosures been added, the difference would have been only a few hundred bytes; in SD-JWT, then, the size cost of hiding is very low.

One field inside the Key Binding JWT is particularly important for selective disclosure: #{raw("sd_hash")}. This field is the hash of the rest of the presentation, that is, of the issuer’s JWT together with the selected disclosures. Because Aynur’s signature covers this hash as well, no one along the way can add a disclosure to the presentation or remove one; what Aynur chose to show is also under the protection of the signature.

#kutu("teknik", [The Key Binding JWT (values are examples)])[
The last part of the presentation is a small JWT in which the wallet signs the one-time value sent by the club. Its content consists of four fields:

#kod("json", "{
  \"iat\": 1794470400,
  \"aud\": \"https://bilet.example\",
  \"nonce\": \"XZOUco1u_gEPknxS78sWWg\",
  \"sd_hash\": \"XqVtZy8NJutyLDb_vMSsQUKhNZIwrg7W6IQCwhClvlg\"
}", baslik: "Example: the content of the Key Binding JWT")

#{raw("sd_hash")} is the SHA-256 hash of the text of the presentation up to the last tilde, that is, of the text #{raw("<issuer's JWT>~<disclosure>~<disclosure>~")} \[1\].
]

== The verifier side: matching

When the club’s verification software receives the presentation, it follows these steps.

+ #{strong[Split.]} It splits the presentation at the tildes: the first part is the issuer’s JWT, the last part is the Key Binding JWT, and the parts in between are disclosures.
+ #{strong[Check the issuer’s signature.]} It verifies the JWT’s signature with the issuer’s public key, taken from the trust list. If the signature does not hold, the process ends.
+ #{strong[Compute the digest of each disclosure.]} It computes the SHA-256 digest of each of the two disclosures. The digest of the #{raw("student_status")} disclosure comes out as #{raw("VBAe-PI3…")}, that of the #{raw("age_over_18")} disclosure as #{raw("CaXyDDbe…")}.
+ #{strong[Look it up in the list.]} It checks whether each digest is present in the #{raw("_sd")} list signed by the issuer. Both are. A digest that is not in the list, or the same digest being used twice, is enough for the presentation to be rejected.
+ #{strong[Decode the disclosure.]} It decodes the disclosures from Base64URL and reads the field names and values: #{raw("student_status: \"active\"")}, #{raw("age_over_18: true")}.
+ #{strong[Check the holder.]} It verifies the signature of the Key Binding JWT with the #{raw("cnf")} key in the issuer’s content, and checks that the #{raw("nonce")} and #{raw("aud")} values belong to this transaction and that #{raw("sd_hash")} matches the presentation.

At the end of these steps the club is sure of two things: Aynur is over 18 and is an enrolled student, and it was Aynur’s university that said so. The only thing the club can learn from the other six digests in the #{raw("_sd")} list is that the credential contains no more than six other fields.

#kutu("ornek", [Aynur at the concert door, digitally])[
Aynur holds her phone near the tablet at the door. Two lines appear on the wallet screen: "over 18" and "student status". Aynur approves. The tablet turns green, and only two facts appear on the attendant’s screen: "Over 18: yes", "Student: yes". The attendant does not know Aynur’s name, does not know her date of birth, does not know which country she comes from. The record left in the club’s system from that evening is that one person met these two conditions.
]

== Nested objects and arrays

Real credentials are more than a flat list of fields. An address field consists of sub-fields such as street, city, postal code and country; a person may have more than one nationality. SD-JWT supports these structures too \[1\].

In #{strong[nested objects]}, each level can have its own #{raw("_sd")} list. The issuer can, for example, make each sub-field inside the address object separately hideable; Aynur can then prove the country she resides in by showing only the "country" sub-field, without showing her street address. If desired, the address object itself can also be hidden; in that case the outer envelope is opened first, then the inner ones.

In #{strong[arrays]}, each element can be placed in a separate envelope. In that case the disclosure consists of two elements instead of three (salt and value; array elements have no name), and inside the array, in place of the element, there is a placeholder of the form #{raw("{\"...\": \"<digest>\"}")}. This way a person with two nationalities can show only one of them.

== Decoy digests and ordering

At the end of Section 4.4 we saw that even the digests that remain sealed leak one piece of information: the number of fields. In some cases this is not trivial. For example, if in a given credential type an optional field is present only for certain people (a disability status, an additional nationality), a higher digest count may give away the presence of that field.

For this, SD-JWT proposes #{strong[decoy digests]}: the issuer adds to the list digests generated from random values that do not correspond to any disclosure \[1\]. A decoy digest cannot be told apart from a real one. In our example the digest #{raw("Crstn3-K…")} is such a decoy; the verifier cannot know whether it belongs to a real field or is a decoy. For a similar reason the digests in the list are not in the order of the fields but in a shuffled or alphabetical order; otherwise an inference such as "the third digest is always the date of birth" could be made.

== What always stays visible

Not every field can be hidden. The SD-JWT VC specification requires that some fields mandatory for verification are #{strong[never]} put in a hidden envelope: who the issuer is (#{raw("iss")}), the start and end of validity (#{raw("nbf")}, #{raw("exp")}), the holder key (#{raw("cnf")}), the credential type (#{raw("vct")}) and the position in the status list (#{raw("status")}) \[2\]. Without these, the verifier cannot check who signed, whether the credential is valid, or whether the presenter is its holder.

This mandatory visibility has a price, and we will return to it in Section 8: some of the always-visible fields, especially the holder key and the position in the status list, are the same in every presentation of the credential and allow different verifiers to recognise the same credential.

#kutu("onemli", [What to remember from this section])[
In SD-JWT the issuer signs, for each field, only the digest of a disclosure made up of a salt, a name and a value. The salt prevents the digest from being reversed by guessing. The holder adds to the presentation only the disclosures they want to show; the verifier computes their digests and finds them in the signed list. The signature never breaks, and the fields not shown stay sealed. Because the method uses only a hash function and an ordinary signature, it is fast and runs on today’s phones, even in secure hardware.
]

== Details of a correct implementation

The salted-hash method is simple on paper, but its security depends on a few details being done right. Most of them are written out explicitly in RFC 9901 \[1\]; here we list the most important ones, together with why they matter.

#{strong[Salts must be truly random.]} A salt must come from a cryptographically secure random number generator and be generated separately for each field. A salt derived from the clock or from a simple counter can be predicted and makes the guessing attack in Section 3.3 possible again. Reusing the same salt in two fields or in two credentials also allows those fields to be linked to each other.

#{strong[Each digest must be used once.]} If the verifier sees the same digest appear twice in the list or in the presentation, it must reject the presentation. Otherwise an attacker could confuse the verifier’s software by using the same disclosure in two different places.

#{strong[A disclosure not in the signed list must cause rejection.]} The verifier must not settle for ignoring a disclosure whose digest is not in the #{raw("_sd")} list; it must reject the presentation as a whole. Verifiers that try to extract "the useful part" from a faulty presentation open doors for attackers.

#{strong[The hash algorithm must be signed.]} The #{raw("_sd_alg")} field, which states which hash function is used, is inside the content signed by the issuer. This way an attacker cannot try to get the presentation interpreted with a weaker hash function.

#{strong[Visible and hidden fields must not collide.]} The same field name must not appear both in the clear and inside a disclosure; if the verifier sees such a collision, it rejects the presentation. This rule exists so that no ambiguity is left about which value is valid.

What these details have in common is that the security of selective disclosure depends not only on the mathematics but also on the rigour of the software that implements the mathematics. This is why conformance tests and shared test vectors matter greatly alongside the standards.

= Selective Disclosure in Mobile Documents (mdoc)

== The same idea, another language

In the second article in this series we introduced mdoc, the mobile document format defined by the ISO\/IEC 18013-5 standard \[3\]. In mdoc, selective disclosure is built independently of SD-JWT but on the same idea: the issuer places each field in a separate package containing a salt, collects the digests of the packages in a structure called the #{strong[Mobile Security Object]} (MSO), and signs only the MSO.

The differences between the two methods lie in the details. SD-JWT uses text-based JSON, mdoc binary CBOR. In SD-JWT the digests sit in an unordered list and the verifier searches the whole list for a disclosure’s digest; in mdoc each package has a #{strong[sequence number]} (#{raw("digestID")}) and the MSO keeps a mapping between sequence number and digest. The verifier looks at the sequence number of the incoming package and compares its digest directly with the value against that number. The salt also has a different name: in mdoc this value is called #{raw("random")}, and the standard specifies that it be at least 16 bytes.

== The request: what is asked for, and will it be retained?

One point on which mdoc clearly differs from SD-JWT is the structure of the verifier’s request. In mdoc, for every field it requests, the verifier also declares an #{strong[intent to retain]}: does it want this field only to look at it and move on, or will it record and keep it? The club’s request might, for example, look like this:

#kutu("teknik", [An mdoc request (in CBOR diagnostic notation; values are examples)])[
The request lists the document type and every requested field, together with the intent to retain:

#kod("text", "{
  \"docType\": \"org.iso.18013.5.1.mDL\",
  \"nameSpaces\": {
    \"org.iso.18013.5.1\": {
      \"age_over_18\": false,
      \"portrait\": false
    }
  }
}", baslik: "Example: the club's request for two fields from a mobile driving licence")

This request asks for two fields from a mobile driving licence: whether the holder is over 18, and the photo (for face-to-face comparison). The #{raw("false")} value next to each field declares that the verifier #{strong[will not retain]} these fields. The wallet shows this information to the person; a statement such as "This reader wants to see your photo but declares that it will not retain it" can influence the person’s decision.
]

The intent to retain is not a technical guarantee; a verifier can say it will not retain data and still retain it. But when the request is signed and the verifier is a registered organisation, this declaration acquires legal force and can be audited later.

== The response: only the requested packages

After the person’s approval, the wallet prepares the response. The response contains three things: the packages of the requested fields, the signed MSO and a holder signature specific to this session. The packages of fields that were not requested are not put into the response; only their digests sit, as they already do, inside the signed MSO.

The verifier computes the digest of each incoming package, compares it with the digest against the same sequence number in the MSO, verifies the MSO’s signature with the issuer’s certificate and the holder signature with the device key in the MSO. Figure 4 summarises this flow.

#kutu("teknik", [The skeleton of an mdoc response (in CBOR diagnostic notation; values are examples and abridged)])[
The response carries the requested packages, the signed MSO and the wallet’s session-specific signature together:

#kod("text", "{
  \"version\": \"1.0\",
  \"documents\": [ {
    \"docType\": \"org.iso.18013.5.1.mDL\",
    \"issuerSigned\": {
      \"nameSpaces\": { \"org.iso.18013.5.1\": [
        24(<< { \"digestID\": 3, \"random\": h'5B2C…', \"elementIdentifier\": \"age_over_18\", \"elementValue\": true } >>),
        24(<< { \"digestID\": 4, \"random\": h'A91E…', \"elementIdentifier\": \"portrait\", \"elementValue\": h'FFD8…' } >>)
      ] },
      \"issuerAuth\": [ …COSE_Sign1: MSO + issuer's signature and certificate… ]
    },
    \"deviceSigned\": { \"nameSpaces\": 24(<< {} >>), \"deviceAuth\": { \"deviceSignature\": [ … ] } }
  } ],
  \"status\": 0
}", baslik: "Example: the wallet's response, with only the two requested packages")

Inside #{raw("issuerSigned")} there are only the two requested packages; the other packages have not been put into the response at all. #{raw("issuerAuth")} carries the signed MSO and, since it contains the digests of all the packages, is the same in every response. #{raw("deviceAuth")} is the wallet’s signature specific to this session; it provides holder binding.
]

#sekil(4, [Selective disclosure in mdoc: a signed digest table and only the requested packages], "figures/a3-en/sekil-4.svg", yarim: false)

== Derived attributes: showing the answer, not the field

The most frequently cited example of selective disclosure is the age check. But looked at carefully, the salted-hash methods by themselves are not enough to say "I am over 18". What you can show with a salted hash is a field that is #{strong[written in the credential]}. If the credential contains only the date of birth, you have to show your date of birth to prove your age; and that is more than is needed.

The answer of ISO\/IEC 18013-5 to this problem is #{strong[derived attributes]}. The mobile driving licence standard defines that the issuing authority writes ready-made answers such as #{raw("age_over_18")} and #{raw("age_over_21")} into the credential alongside the date of birth; under the generic name used in the standard, #{raw("age_over_NN")} \[3\]. When preparing the credential, the issuer computes these answers from the date of birth and signs each as a separate field. The verifier requests only the answer it needs. Writing the #{raw("age_over_18")} field separately into the credential in this article’s SD-JWT example is the same idea.

This solution is simple and effective, but it has three limits. First, the issuer has to know #{strong[in advance]} which questions will be asked: if it wrote answers for 18, 21 and 65, there is no ready-made answer for a service with an age limit of 16. Second, the answers change over time: a credential that says #{raw("age_over_18: false")} for someone who is 17 today becomes wrong on the day the person turns 18 and has to be renewed. Third, the combination of answers gives information away: if a person shows #{raw("age_over_21: true")} and #{raw("age_over_25: false")}, it becomes clear that their age is between 21 and 25.

#kutu("ornek", [Aynur at the supermarket])[
One evening Aynur is buying a bottle of wine at the supermarket checkout. For the age check, the cashier points to the reader on the counter. When Aynur’s phone touches the reader, a single line appears on the wallet screen: "This reader is asking whether you are over 18; it declares that it will not retain the information." Aynur approves. A green mark and the text "18+" appear on the cashier’s screen. Neither Aynur’s name, nor her date of birth, nor her photo comes up on the screen. The reader has compared the digest of the single incoming package with the signed MSO and checked the MSO’s signature and the device signature. Even so, the reader is left holding the signed MSO, which does not change from one presentation of the same credential to the next; in Section 8 we will return to why this matters.
]

The way past these limits is for the holder to #{strong[prove mathematically]}, at the moment of presentation, what the issuer would otherwise have computed in advance: a proof of the statement "the date of birth in my credential is earlier than the date 18 years before today", without revealing the date of birth. This is the subject of zero-knowledge proofs and is taken up in the fourth article in this series. BBS signatures, which we describe in the next section, are an important step in this direction.

= BBS Signatures: Derived Proofs

== The intuition: transforming the signature, not the envelopes

In the salted-hash methods the signature never changes: Aynur passes the issuer’s signature as it is to the verifier and attaches the disclosures she has chosen. We have seen how simple this method is. But it has a consequence: whoever Aynur shows the same credential to, #{strong[the same signature]} ends up in the verifier’s hands. This signature is a kind of fingerprint of the credential.

BBS signatures rest on a different idea. The issuer signs all the fields of the credential with #{strong[a single signature]}; but this signature has a mathematical structure such that its holder can #{strong[derive]} something new from it without ever showing the signature: a #{strong[proof]} of the statement "I hold a credential signed by this issuer, and the fifth and sixth fields in that credential are these". The verifier checks this proof with the issuer’s public key and is convinced that the statement is true. But it never sees the signature itself, and it learns nothing about the fields that were not shown.

More importantly, Aynur derives #{strong[a new proof]} at every presentation. Each of these proofs contains randomness, and two proofs cannot be told apart even if they were derived from the same credential. If two verifiers compared the proofs they hold, they could not tell that they had seen the same credential. This property is called #{strong[unlinkability]}, and it is something the salted-hash methods cannot provide.

#kutu("tarihce", [The long road of BBS])[
The name BBS comes from the initials of the surnames of Dan Boneh, Xavier Boyen and Hovav Shacham, who published the paper "Short Group Signatures" in 2004 \[5\]. In the same year Jan Camenisch and Anna Lysyanskaya proposed, for anonymous credentials, signature schemes that work with pairing-based elliptic curves and allow several messages to be signed with a single signature and later proven selectively \[6\]. In 2006 Man Ho Au, Willy Susilo and Yi Mu published the version of this construction with a full security proof, long referred to in the literature as "BBS+" \[7\]. In 2023 Stefano Tessaro and Chenzhi Zhu showed that the same security is achieved with shorter signatures too \[8\]; today’s draft standard builds on this result.

Standardisation is progressing through two channels. CFRG, the cryptography research group of the Internet Research Task Force (IRTF), is working on the draft that defines the BBS signature scheme; version 16, dated December 2026, is the most recent \[4\]. W3C, for its part, holds the document "Data Integrity BBS Cryptosuites", which defines the use of BBS in verifiable credentials, at the #{emph[Candidate Recommendation]} stage \[9\].
]

== How does it work?

Explaining the mathematics of BBS in full is beyond the scope of this article; but we can sketch the skeleton of how it works without going into detail.

#kutu("teknik", [The skeleton of BBS])[
#{strong[Keys.]} The issuer generates a key pair on a special #{strong[pairing-friendly]} elliptic curve called BLS12-381. A pairing is a special operation that takes two curve points to a third mathematical object and allows certain equations to be checked without knowing the secret numbers inside them. It is this operation that makes BBS possible.

#{strong[Signing.]} Each field of the credential is converted into a number: $m_1, m_2, ..., m_L$. The issuer combines all these numbers into a single curve point and transforms this point, together with its secret key and a random number, into again a single point ($A$). The signature consists of this point and that random number ($e$). On the BLS12-381 curve a point takes 48 bytes and a number (a scalar) 32 bytes; the size of the signature is therefore the same no matter how many fields the credential has \[4\]:

#formul[$ "signature" = (A, e), quad 48 + 32 = 80 "bytes" $]

#{strong[Deriving a proof.]} The holder does not show the signature directly. First it "blinds" the points in the signature with random numbers: the resulting new points keep their mathematical relationship to the signature but do not resemble the signature itself. Then, for each field that will stay hidden, without revealing that field’s value, it produces a zero-knowledge proof of the statement "these blinded points come from a credential signed by the issuer and containing these fields". The proof contains three curve points, four numbers and #{strong[one number for each hidden field]} \[4\].

#{strong[Verification.]} The verifier takes the issuer’s public key, the disclosed fields and the proof; it checks a pairing equation and decides whether the proof is valid.

#{strong[A small computation.]} We can find how many bytes the proof takes by adding up its parts. Let $U$ be the number of hidden fields:

#formul[$ "proof" &= underbrace(3 dot 48, "three points") + underbrace(4 dot 32, "four numbers") + underbrace(U dot 32, "hidden fields") \
        &= 272 + 32 U quad "bytes" $]

Suppose Aynur shows two fields of her seven-field student certificate. Five fields stay hidden, so $U = 5$:

#formul[$ 272 + 32 dot 5 = 272 + 160 = 432 "bytes" $]

However many fields the credential contains, the fixed part of the proof is 272 bytes, and each hidden field adds only 32 bytes to it. If no field is hidden, the proof drops to 272 bytes. The values of the disclosed fields are added on top of this size.
]

== Unlinkability: every presentation is new

The greatest advantage of BBS over the salted-hash methods is the unlinkability we mentioned in Section 6.1. To make this concrete, suppose Aynur shows the same student certificate in two different places: at the concert door on Friday evening and at a museum ticket office on Saturday morning. What happens if the information systems of the two organisations are one day merged, or if both share their data with an advertising company?

With the salted-hash methods, both organisations hold #{strong[the same]} issuer signature, #{strong[the same]} #{raw("_sd")} list and #{strong[the same]} holder key. Anyone comparing these values can tell with certainty that the two presentations came from the same credential. Even if the fields shown were different (even if the club saw the age and the museum the student status), the match is made and the two organisations’ information is combined.

With BBS, by contrast, each organisation holds a different proof, and the two proofs are mathematically indistinguishable (Figure 5). There is no shared value to compare. Of course, if the fields shown themselves identify the person (for example, if the first name and surname were disclosed in both presentations), unlinkability loses its meaning; but this limit comes not from the method but from the data shown.

In BBS, holder binding is also built differently. In the salted-hash methods the credential contains the holder’s public key, and this key is the same in every presentation; that is, it is one of the handles that break unlinkability. In BBS, the holder’s secret value can instead be signed like one of the credential’s hidden fields. In each proof the holder proves that it knows this secret value without revealing it. The standard form of this approach, a "blind signature" extension that lets the issuer sign the holder’s secret value without seeing it, is being worked on in a separate IRTF draft. The one-time value sent by the verifier is also bound into the proof, so that a proof cannot be reused in another transaction.

#sekil(5, [BBS: one signature, a new and unlinkable proof at every presentation], "figures/a3-en/sekil-5.svg", yarim: false)

== Why is it not everywhere yet?

Given these advantages of BBS, it is natural to ask why the EU wallet still relies on salted-hash methods. There are several reasons, and all of them are practical rather than technical.

#{strong[Secure hardware.]} In the second article in this series we saw that binding a credential to its holder relies on a key generated in the phone’s secure hardware. The secure hardware of today’s phones supports ordinary elliptic-curve signatures (ECDSA, the P-256 curve); it does not support the pairing operations and the BLS12-381 curve that BBS requires. A BBS proof can be produced in software, but then the assurance of holder binding weakens, or additional proofs are needed that bind two different kinds of cryptography to each other. Academic work is exploring ways to bring these two worlds together \[17\].

#{strong[Approved cryptography.]} In the European Union, the cryptographic mechanisms to be used in systems that carry public assurance are chosen from approved lists. Implementing Regulation 2026\/1731 has tied the cryptographic mechanisms to be used by EU wallets to the "Agreed Cryptographic Mechanisms" document published by ENISA, the EU Agency for Cybersecurity \[15\]. Getting a new signature scheme into such lists is a process of review and maturation that takes years.

#{strong[Standard maturity.]} The IRTF draft and the W3C document for BBS are not yet finished standards. SD-JWT is an IETF standard, and ISO\/IEC 18013-5 is an international standard that has been implemented for years. For a system that will serve millions of people to rely on an unfinished standard carries a large risk.

#{strong[The post-quantum era.]} The security of BBS rests on hard problems over elliptic curves; these problems will not withstand future large-scale quantum computers. The same problem applies to ECDSA, but in the salted-hash methods changing the signature algorithm is comparatively easy: the digests stay the same and only the signature is replaced with a quantum-resistant algorithm. In BBS, by contrast, the unlinkability property is embedded in the signature scheme itself; a quantum-resistant counterpart is still at the research stage. This topic is taken up in the last article in this series.

== A third route: proofs over the existing signature

Most of the obstacles facing BBS stem from the difficulty of spreading a new signature scheme across the whole ecosystem: issuers have to generate new keys, phones have to support new cryptography, approved lists have to be updated. This is why a different approach has gained ground in recent years: issue the credential as today, with an ordinary ECDSA signature and salted hashes, but at the moment of presentation, #{strong[instead of showing]} the signature and the digests #{strong[themselves]}, produce a general-purpose zero-knowledge proof of the statement "I hold a credential signed by this issuer that satisfies this condition".

The appeal of this approach is that issuers do not have to change anything; the change happens only in the wallet and the verifier. Moreover, the proof can also cover conditions such as "the date of birth is earlier than this date"; that is, it also solves the flexibility problem of the derived attributes in Section 5.4. Its price is the computational cost: general-purpose zero-knowledge proofs are much heavier than the derived proofs of BBS and can take seconds on a phone. Libraries published as open source in recent years have begun to bring this time down to levels suitable for everyday use. The details of this approach, its costs and the EU’s work on the subject are the topic of the fourth article in this series.

= Comparing the Methods

Having met the three methods, we can put them side by side. Table 2 offers a comparison based on the examples in this article and on the values the standards themselves give. The sizes are for example credentials and are meant only to show the order of magnitude.

#tablo([#{strong[Table 2.]} Comparison of selective disclosure methods.], (19fr, 30fr, 21fr, 37fr), ([Criterion], [SD-JWT (salted hash)], [mdoc (MSO digests)], [BBS (derived proof)],), (
  ([Core idea], [the digests of disclosures are signed], [the digests of numbered packages are signed], [a proof is derived from a single multi-message signature],),
  ([Encoding], [JSON, Base64URL], [CBOR (binary)], [independent of the schema; JSON-LD in W3C],),
  ([Cryptography], [hash function + ordinary signature (e.g. ECDSA)], [hash function + COSE signature (e.g. ECDSA)], [pairing-based curve (BLS12-381)],),
  ([Signature \/ proof size], [signature 64 bytes (ES256); one digest per hidden field], [similar], [signature 80 bytes; proof $272 + 32 U$ bytes ($U$: number of hidden fields)],),
  ([Speed], [very fast (hashing and a single signature)], [very fast], [slower (pairing operations)],),
  ([Secure hardware support], [yes], [yes], [not today],),
  ([Fields not shown], [hidden (thanks to the salt)], [hidden (thanks to the salt)], [hidden (zero knowledge)],),
  ([Hiding the number of fields], [with decoy digests], [limited], [no (the total number of fields is known at verification)],),
  ([Unlinkability across presentations], [no (same signature and digests)], [no (same MSO)], [yes (every proof is new)],),
  ([Derived answers (age etc.)], [with fields pre-written by the issuer], [with #{raw("age_over_NN")} fields], [with pre-written fields; range-proof extensions under research],),
  ([Standard status (December 2026)], [RFC 9901 (2025)], [ISO\/IEC 18013-5:2021], [IRTF draft; W3C Candidate Recommendation],),
  ([Place in the EU wallet], [among the mandatory formats for PID and EAA], [among the mandatory formats for PID and EAA], [not in the mandatory core],),
))

Two rows of the table sum up the basic trade-off in this field (Figure 6). In the "secure hardware support" row the salted-hash methods win; in the "unlinkability" row, BBS. Today most of the large identity systems in the EU and the world have chosen salted hashes, prioritising secure hardware, standard maturity and simplicity, and have tried to mitigate the unlinkability problem in other ways, for example by issuing several copies of the same credential. The details of these approaches are the topic of the fifth article in this series.

So which method should an organisation choose today? The answer is often not in the organisation’s hands. For an issuer that will work with the EU wallet, the formats for person identification data and qualified attestations are set by regulation: SD-JWT VC and mdoc. Both of these formats use the salted-hash method. The organisation’s real choice is which fields of its credential it will make #{strong[separately hideable]}, which derived answers it will add, and in how many copies it will issue the credential. These choices make a much greater difference to privacy than the method itself. A credential that gives the date of birth as a single field but does not add the #{raw("age_over_18")} answer forces the date of birth to be revealed in an age check, even with the best selective disclosure method. A credential that makes the address field hideable only as a single whole forces the person to show the entire address merely to prove their country.

Derived-proof methods such as BBS are, today, being tried in systems that organisations set up among themselves, outside the mandatory core of the EU wallet, and in research projects. They are a serious option for use cases where privacy is particularly important, where unlinkability is the primary goal and where the secure hardware requirement can be relaxed; but for a general-purpose identity system, at least for the next few years, they seem more likely to play a complementary role.

#sekil(6, [The size and privacy trade-off of the three methods (example: a seven-field credential, two fields shown)], "figures/a3-en/sekil-6.svg", yarim: false)

= The Limit of Selective Disclosure

== The same signature, the same person

Let us generalise the problem we saw in the concert and museum example in Section 6.3. In the salted-hash methods there are several values that do not change from one presentation of a credential to the next, and each of them works as a #{strong[correlation handle]} that can be used to link presentations to one another (Figure 7):

- #{strong[The issuer’s signature.]} It is the same in every presentation of the credential; if two verifiers see the same signature, they have seen the same credential.
- #{strong[The digest list.]} The #{raw("_sd")} list or the digests in the MSO are the same in every presentation.
- #{strong[The holder key.]} The device key in the #{raw("cnf")} field or in the MSO stays the same until the credential is renewed.
- #{strong[The position in the status list.]} The index at which the credential’s revocation status is looked up is the same in every presentation.
- #{strong[Individual fields.]} The disclosure of a field, including its salt, is the same in every presentation; two verifiers that see the same disclosure can make a match.

None of these handles reveals the value of the hidden fields. Selective disclosure has done its job. But they establish that two presentations belong to #{strong[the same person]}. Even if the club saw only the age and the museum only the student status, when the two organisations combine their data they arrive at the information "the person who was at the jazz club on Friday evening and the person who was at the museum on Saturday morning are the same". Matches of this kind accumulate over time and can turn into a map of a person’s movements.

This is why selective disclosure is a #{strong[necessary but not sufficient]} condition for privacy. It limits what is shown; it does not prevent presentations from being linked to one another. For this problem, the EU’s wallet architecture recommends issuing several copies of the same credential in a batch and using each copy once; since each copy has a different signature, digests and key, the presentations cannot be linked to one another. eIDAS 2.0 also requires support for privacy-preserving techniques that ensure unlinkability where the attestation does not require the identification of the person \[14\]. The details and costs of these solutions are in the fifth article in this series.

#sekil(7, [Selective disclosure hides the fields, but handles that link presentations remain], "figures/a3-en/sekil-7.svg", yarim: false)

== A few fields can also identify

The second limit of selective disclosure concerns the fields shown themselves. A person hiding their name and identity number and showing only a few "harmless" fields does not always become unrecognisable.

A frequently cited study on this subject is the report "Simple Demographics Often Identify People Uniquely", published at Carnegie Mellon University in 2000 \[16\]. Using 1990 United States census data, the study estimated that three pieces of information, a five-digit ZIP code, gender and full date of birth, were enough on their own to identify about 87 per cent of the population of the United States. In other words, three fields that each look ordinary on their own are, together, as distinguishing as an identity number.

The lesson for selective disclosure is clear: the #{strong[combination]} of fields a verifier requests for a transaction must also be assessed against the minimisation principle. When "over 18?" is asked instead of "date of birth", and "does the person live in this country?" instead of "full address", the distinguishing power of each single field and of the combination of fields both decrease. The derived attributes in Section 5.4 and the zero-knowledge proofs in the fourth article in this series are therefore not a technical nicety but the essence of privacy.

== If the requester asks for more

The third limit is behavioural rather than technical. Selective disclosure gives the person the #{strong[possibility]} of showing part of a credential; but if the verifier requests the whole credential and the person has to approve in order to obtain the service, the possibility loses its meaning. In the paper world it is hard to say no to "may we take a photocopy of your identity card?"; in the digital world, not pressing the "share all fields" button can be just as hard.

This is why the EU’s wallet architecture considers selective disclosure together with rules that limit what the verifier may request. As we described in the second article in this series, relying parties register in advance which fields they will request and for what purpose. Under Implementing Regulation 2026\/1731, the wallet compares the requested fields with this registration; if the verifier requests more than it has registered, the wallet explicitly warns the person before any data is shared and asks the person for a separate approval \[15\]. For the photo, a separate and explicit consent from the person is required even if there is a registered request. In other words, selective disclosure takes on its meaning not as a technical feature on its own but as #{strong[part of a legal and technical system]}.

== The evidence left with the verifier

There is one more side of selective disclosure that is rarely talked about. In the paper world, when the attendant looks at your card, no evidence of what was seen is kept; even if the attendant tells someone "this person was over 18", it cannot be proven. In the salted-hash methods, by contrast, the verifier can store the fields shown together with the issuer’s signature. It is left with a mathematically verifiable record that it can show to third parties, saying "these fields came from a credential signed by this issuer".

This is not always a problem; in some transactions, for example when a bank account is opened, the organisation is legally required to document what it based its decision on. But from the person’s point of view, the fact that a signed copy of every field they shared stays with the other party adds weight to that sharing. This is why selective disclosure should be considered together with the declaration of intent to retain in Section 5.2 and the registration rules for relying parties. How long, and for what purpose, the data shown will be retained is a legal question rather than a technical one; but the technical design determines how serious that question is.

#kutu("onemli", [What to remember from this section])[
Selective disclosure limits what is shown, but does not by itself solve three things. In the salted-hash methods, because the signature, the digests and the holder key are the same in every presentation, different verifiers can link presentations to one another. A combination of a few harmless-looking fields can be enough to identify a person. If the verifier asks for more than necessary, the possibility of hiding goes unused. The answers to these three limits are, respectively, unlinkability techniques, derived attributes and zero-knowledge proofs, and relying party registration.
]

= Limits and Open Questions

#{strong[The cost of unlinkability.]} In the salted-hash methods, the most common remedy for unlinkability is to issue many one-time copies of the same credential. This means the issuer produces more signatures, the wallet stores more data, and new copies have to be obtained when the copies run out. When and how the copies are to be renewed, and whether the issuer learns the person’s frequency of use during renewal, are questions that have not yet fully settled.

#{strong[The flexibility of derived attributes.]} Answers pre-written by the issuer, such as #{raw("age_over_NN")}, are simple and fast, but every country and every service has different age limits. How many different answers should an issuer write, and how should credentials be renewed on birthdays? Zero-knowledge proofs can make this question disappear, but their cost on devices and their standardisation status are a separate discussion.

#{strong[User understanding.]} Selective disclosure relies on the person understanding what they are sharing. The difference between "student status" and "student certificate", or what the statement "this reader declares that it will not retain your photo" means, is not clear to every user. Wallet interfaces showing these distinctions simply and correctly is as important as the technical design, and is an area that has not yet been researched enough.

#{strong[Consistency across formats.]} When the same identity data is issued both as SD-JWT VC and as mdoc, the hideable fields, the field names and the derived answers in the two formats need to be consistent. A field that can be hidden in one format but not in the other reduces the person’s privacy to that of the weakest format.

#{strong[Face-to-face and offline situations.]} In verification at the door, at the checkout or at the roadside, the verifier often also requests the person’s photo; because in a face-to-face setting the strongest complement to holder binding is still the attendant’s eye. But the photo is perhaps the most sensitive piece of data belonging to a person. Reliable ways of verifying face to face without requesting the photo, or of showing the photo only for the comparison at that moment and leaving it nowhere, are an open topic on which mobile document standards are working. The EU’s requirement of separate and explicit consent for the photo is the legal counterpart of this sensitivity.

#{strong[Future signatures.]} When will BBS and similar schemes make it into secure hardware and approved lists? Or will approaches that produce zero-knowledge proofs over existing ECDSA-signed credentials fill this gap sooner? The answer to this question will determine the level of privacy of wallets in the coming years.

= Tamga Network in This Landscape

Tamga Network, which publishes this article, is designed as a non-profit digital trust network for Türkiye and the Turkic world, built on the EU’s eIDAS 2.0 and EUDI profiles. In the network’s model, the person shares only the requested fields from the credential in their wallet; the selective disclosure described in this article is at the centre of this model.

The network’s open-source packages are based on the two formats the EU has chosen for person identification data and attribute attestations, SD-JWT VC and ISO\/IEC 18013-5 mdoc; that is, they use the salted-hash methods described in Sections 4 and 5 of this article. The signed trust lists, with which the verifier answers the question "is the organisation that issued this credential authorised?", contain no personal data. The network itself does not operate a wallet; it lists wallets, issuing organisations and verifiers.

= Conclusion

Let us return to the attendant at the door. In the paper world, the fact that the attendant asked two questions and learned ten answers stemmed from the document being indivisible: you cannot show one corner of a card and cover the rest. In a digital credential this constraint disappears, but another constraint takes its place: a digital signature, too, protects the credential as a whole and breaks when it is split up.

Selective disclosure is the mathematics of getting past this constraint. In the salted-hash methods the issuer signs salted, sealed envelopes of the fields; the holder opens only the envelopes it wants, and the verifier checks that the opened envelopes are in the signed list. SD-JWT implements this idea in the language of the web, mdoc in the binary language of the mobile driving licence. BBS signatures go one step further: without ever showing the signature itself, they derive a new proof at every presentation and thereby also prevent presentations from being linked to one another; but today’s phones and approved cryptography lists are not yet ready for them.

Perhaps the most important lesson of this article is that selective disclosure is a beginning. Limiting what is shown is not the same as limiting who can combine what. Preventing two organisations that see the same credential from realising that they are dealing with the same person is the topic of the fifth article in this series; proving an answer that is not written in the credential, for example the statement "I am over 18", without revealing the date of birth, is the topic of the fourth.

#heading(level: 1, numbering: none)[References]

#kaynak("1")[Fett, D., Yasuda, K. and Campbell, B. (2025). #{emph[Selective Disclosure for JSON Web Tokens.]} IETF RFC 9901, November 2025.]

#kaynak("2")[Terbu, O., Fett, D. and Campbell, B. (2026). #{emph[SD-JWT-based Verifiable Digital Credentials (SD-JWT VC).]} IETF Internet-Draft draft-ietf-oauth-sd-jwt-vc-28, 30 November 2026.]

#kaynak("3")[ISO\/IEC (2021). #{emph[ISO\/IEC 18013-5:2021 Personal identification — ISO-compliant driving licence — Part 5: Mobile driving licence (mDL) application.]} September 2021.]

#kaynak("4")[Looker, T., Kalos, V., Whitehead, A., Lodder, M. and Bernstein, G. (2026). #{emph[The BBS Signature Scheme.]} IRTF CFRG Internet-Draft draft-irtf-cfrg-bbs-signatures-16, 15 December 2026.]

#kaynak("5")[Boneh, D., Boyen, X. and Shacham, H. (2004). "Short Group Signatures." #{emph[Advances in Cryptology — CRYPTO 2004]}, Lecture Notes in Computer Science 3152, Springer, 41–55.]

#kaynak("6")[Camenisch, J. and Lysyanskaya, A. (2004). "Signature Schemes and Anonymous Credentials from Bilinear Maps." #{emph[Advances in Cryptology — CRYPTO 2004]}, Lecture Notes in Computer Science 3152, Springer, 56–72.]

#kaynak("7")[Au, M. H., Susilo, W. and Mu, Y. (2006). "Constant-Size Dynamic k-TAA." #{emph[Security and Cryptography for Networks (SCN 2006)]}, Lecture Notes in Computer Science 4116, Springer.]

#kaynak("8")[Tessaro, S. and Zhu, C. (2023). "Revisiting BBS Signatures." #{emph[Advances in Cryptology — EUROCRYPT 2023]}, Lecture Notes in Computer Science, Springer.]

#kaynak("9")[W3C (2026). #{emph[Data Integrity BBS Cryptosuites v1.0.]} W3C Candidate Recommendation Draft, 16 December 2026.]

#kaynak("10")[Chaum, D. (1985). "Security Without Identification: Transaction Systems to Make Big Brother Obsolete." #{emph[Communications of the ACM]}, 28(10), 1030–1044.]

#kaynak("11")[Brands, S. (2000). #{emph[Rethinking Public Key Infrastructures and Digital Certificates: Building in Privacy.]} MIT Press.]

#kaynak("12")[European Parliament and Council (2016). #{emph[Regulation (EU) 2016\/679 on the protection of natural persons with regard to the processing of personal data and on the free movement of such data (General Data Protection Regulation).]} 27 April 2016; Articles 5(1)(c) and 25.]

#kaynak("13")[#{emph[6698 sayılı Kişisel Verilerin Korunması Kanunu]} \[Law No. 6698 on the Protection of Personal Data\]. Resmî Gazete (Official Gazette), 7 April 2016, No. 29677; Article 4(2)(ç). (In Turkish.)]

#kaynak("14")[European Parliament and Council (2024). #{emph[Regulation (EU) 2024\/1183 amending Regulation (EU) No 910\/2014 as regards establishing the European Digital Identity Framework.]} Official Journal of the European Union, 30 April 2024; recital 59, Article 5a.]

#kaynak("15")[European Commission (2026). #{emph[Implementing Regulation (EU) 2026\/1731 amending Implementing Regulations (EU) 2024\/2977, (EU) 2024\/2979, (EU) 2024\/2980 and (EU) 2024\/2982 as regards the standards and specifications to be applied.]} 15 July 2026; Official Journal of the European Union, 22 July 2026.]

#kaynak("16")[Sweeney, L. (2000). #{emph[Simple Demographics Often Identify People Uniquely.]} Carnegie Mellon University, Data Privacy Working Paper 3, Pittsburgh.]

#kaynak("17")[Flamini, A., Sciarretta, G., Scuro, M., Sharif, A., Tomasi, A. and Ranise, S. (2024). #{emph[On Cryptographic Mechanisms for the Selective Disclosure of Verifiable Credentials.]} arXiv:2401.08196.]

#kaynak("18")[Cameron, K. (2005). #{emph[The Laws of Identity.]} Microsoft Corporation, May 2005.]

#kaynak("19")[Sporny, M., Thibodeau Jr, T., Herman, I., Cohen, G. and Jones, M. B. (Eds.) (2025). #{emph[Verifiable Credentials Data Model v2.0.]} W3C Recommendation, 15 May 2025.]

#kaynak("20")[Camenisch, J. and Lysyanskaya, A. (2001). "An Efficient System for Non-transferable Anonymous Credentials with Optional Anonymity Revocation." #{emph[Advances in Cryptology — EUROCRYPT 2001]}, Lecture Notes in Computer Science 2045, Springer, 93–118.]

#heading(level: 1, numbering: none)[Reading list: Start here]

+ #{strong[IETF, RFC 9901, Sections 4 and 5 and Appendix A.]} The issuer’s and verifier’s steps and fully worked examples; the best source for repeating the computations in this article yourself.
+ #{strong[David Chaum, "Security Without Identification" (1985).]} Written forty years ago, yet it asks almost all the questions of today’s wallet debate, and a non-technical reader can follow it.
+ #{strong[Flamini et al., #{emph[On Cryptographic Mechanisms for the Selective Disclosure of Verifiable Credentials]} (2024).]} A recent survey, with measurements, that compares the salted-hash methods and BBS against the same criteria.
+ #{strong[IRTF CFRG, #{emph[The BBS Signature Scheme]}, Sections 1 and 3.]} The introductory sections that define the purpose and the operations of BBS.
+ #{strong[Regulation (EU) 2024\/1183, recital 59.]} A short paragraph for reading, in the regulation’s own words, why selective disclosure is a basic design feature of the EU wallet.

#heading(level: 1, numbering: none)[Appendix A — Glossary]

The terms used in this article, with the meanings they carry here.

#tablo([#{strong[Table A.1.]} Glossary of terms.], (18fr, 48fr), ([Term], [Meaning],), (
  ([BBS signature], [A signature scheme that signs many messages with a single signature, from which the holder can derive selective proofs],),
  ([BLS12-381], [The pairing-friendly elliptic curve used in BBS],),
  ([Commitment], [A cryptographic construction, both hiding and binding, that allows a value to be bound now and opened later],),
  ([Correlation handle], [A value that stays the same in every presentation and can be used to link presentations to one another],),
  ([Data minimisation], [The principle that only data that is necessary, relevant and limited for a purpose is processed],),
  ([Data protection by design], [The principle that data protection is built into the design of a system from the start],),
  ([Decoy digest], [A digest that corresponds to no field, added to hide the number of fields],),
  ([Derived attribute], [An answer the issuer computes from another field and writes separately (e.g. #{raw("age_over_18")})],),
  ([Derived proof], [A structure the holder produces from the signature, without showing the signature, that proves the selected fields],),
  ([Disclosure], [In SD-JWT, the content of the sealed envelope, made up of a salt, a field name and a value and encoded with Base64URL],),
  ([Intent to retain], [A flag in an mdoc request by which the verifier declares whether it will retain a field],),
  ([Linkability], [The possibility of telling that different presentations belong to the same credential or person],),
  ([MSO (mobile security object)], [In mdoc, the signed object carrying the digests of the field packages, the device key and the validity],),
  ([Pairing], [An operation that produces a third object from two curve points and allows certain equations to be checked without knowing the secret values],),
  ([Salt], [A random value added to the input to prevent the hash from being reversed by guessing],),
  ([Salted hash], [A sealed envelope formed by hashing a salt, a field name and a value together],),
  ([Selective disclosure], [The ability to show only the requested fields of a credential while keeping the assurance of the signature],),
  ([Unlinkability], [The impossibility of linking presentations to one another],),
  ([Zero-knowledge proof], [Proving that a statement is true without giving any information beyond the truth of the statement],),
))
