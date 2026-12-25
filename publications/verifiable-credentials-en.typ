// A2 — Verifiable Credentials. ÜRETİLMİŞ DOSYA: Markdown kaynağından md2typ.mjs ile üretilir; elle düzenleme.
// Derleme: powershell -File publications/build.ps1
#import "template.typ": conf, sekil, tablo, kutu, kod, kaynak, formul, adimlar
#let kutu = kutu.with(dil: "en")
#let sekil = sekil.with(dil: "en")

#show: conf.with(
  lang: "en",
  dizi: "Tamga Network Publications",
  baslik: "Verifiable Credentials",
  altbaslik: "Issuer, Holder, Verifier: Three Formats of Signed Data and Binding a Credential to Its Holder",
  yazar: "Berke Karataş",
  kurum: "Tamga Network",
  tarih: "November 2026",
  surum: "1.0",
  lisans: "© 2026 Berke Karataş. This work is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0): it may be shared and adapted with attribution. https://creativecommons.org/licenses/by/4.0/",
  anahtar: ("verifiable credential", "digital signature", "W3C Verifiable Credentials", "SD-JWT VC", "ISO/IEC 18013-5", "mdoc", "holder binding", "eIDAS 2.0", "PID", "EAA",),
  atif: "Karataş, B. (2026). Verifiable Credentials: Issuer, Holder, Verifier: Three Formats of Signed Data and Binding a Credential to Its Holder. Tamga Network Publications, A2. https://tamga.network/files/publications/verifiable-credentials-en.pdf",
  ozet-sayfasi: true,
  kisa-baslik: none,
  icindekiler: true,
  ozet: [
Most of the documents we carry on our phones are nothing more than a photograph of a paper document or a scanned PDF. A person looking at such a file cannot tell whether it is genuine; to find out, they have to ask the institution that issued it. A verifiable credential changes this. The issuing institution writes the information in a form a machine can read and signs it digitally; the person carries the credential in their own wallet; and the institution examining the credential checks the signature and, without ever asking the issuer, learns that the credential has not been altered, who issued it, and that it belongs to the person presenting it. This article takes the issuer, holder and verifier roles introduced in the first article in this series and looks at them this time from the perspective of the credential itself.

We first explain what a signature proves and what it does not, and then the "phone home" situation, in which the verifier has to ask the issuer. We then set side by side, with example data structures, the three credential formats in widespread use today: the W3C Verifiable Credentials Data Model 2.0, the IETF’s SD-JWT VC format and the ISO\/IEC 18013-5 mobile document (mdoc) format. We explain step by step holder binding, the method that prevents a credential from being copied and used by someone else, and finally discuss which formats the European Union has chosen for person identification data (PID) and electronic attestations of attributes (EAA), and the reasons behind that choice. This is an English translation of the Turkish original (November 2026).
  ],
)

= Introduction: Three Forms of One Diploma

Readers who remember Aynur from the first article in this series know that she finished her bachelor’s degree in Baku and wanted to do a master’s degree in Istanbul. In this article we take Aynur’s story one step further. Her application was accepted, she moved to Istanbul, and she is now looking for a part-time job. A software company has invited her to an interview and, before the interview, asked for a copy of her diploma.

Aynur has the same diploma in three different forms. The first is the paper diploma hanging on her wall, sealed and signed in ink. The second is a photograph of that paper, taken a year ago and sitting in her phone’s gallery, together with the PDF she made from it with an app. The third is the digital diploma her university sent to the wallet app on her phone at graduation. All three carry the same information: Aynur’s name, department, degree and graduation date. But from the point of view of the company’s human resources specialist, there is a very large difference between these three forms (Figure 1).

The specialist who picks up the paper diploma can see the seal, the signature and the texture of the paper, but someone sitting in Istanbul cannot be expected to recognise the seal of a university in Baku. The specialist looking at the PDF can see nothing at all: a file altered in ten minutes with an image editor and a file made from the original look the same on screen. If she wants to be sure, the only thing she can do is email the university in Baku and ask, "Did this person really graduate from your university?" The third form is something else. Through the software the company uses, the specialist asks Aynur for her diploma, Aynur approves on her phone, and within a few seconds the software reports that this diploma was signed by the university in Baku, that not a single letter of it has changed since it was signed, that it has not expired, that it has not been revoked, and that it belongs to the person presenting it right now. What is more, the university in Baku remains unaware of the whole transaction.

We call this third form a #{strong[verifiable credential]}. The question of this article is this: What makes a credential verifiable? Where exactly does the difference begin between a file being "a document on the phone" and being "a verifiable credential"?

The answer lies in the combination of three concepts we met in the first article in this series: the #{strong[digital signature]}, which makes the content of the credential unalterable; the #{strong[trust infrastructure]}, which says who made the signature and whether they were authorised to do so; and #{strong[holder binding]}, which ties the credential to the person carrying it. The first is a matter of mathematics, the second of institutions, and the third of the device in the person’s hand. This article deals mainly with the first and the third; trust infrastructure is the subject of the sixth article in this series.

The plan of the article is as follows. Section 2 describes the transition from paper to signed data and the limits of the signature. Section 3 deals with the issuer, holder and verifier roles and with the situation in which the verifier has to ask the issuer, that is, the "phone home" problem. Section 4 lists the common parts found in every verifiable credential. Sections 5, 6 and 7 describe today’s three main credential formats, W3C Verifiable Credentials, SD-JWT VC and ISO mdoc, in turn. Section 8 examines holder binding, and Section 9 the comparison of the formats and the choice made by the European Union. Section 10 covers open questions, and Section 11 describes where Tamga Network, which publishes this article, stands on this subject. Appendix A contains a glossary of the terms used in the article.

#sekil(1, [Three forms of a diploma and what the verifier can see in each], "figures/a2-en/sekil-1.svg", yarim: false)

= From Paper Documents to Signed Data

== Why does a paper document work?

The value of a paper document comes less from the text on it than from the marks that show #{strong[where]} that text #{strong[came from]} and that it #{strong[has not been altered]}. The watermark, embossed seal, hologram and ink signature on a diploma are there to make the document hard to forge. These marks tell the person examining the document two things: this paper came from an institution authorised to apply this seal, and the text on it has not been scraped off and changed afterwards.

But both of these assurances of a paper document rest on #{strong[the knowledge of the examiner]}. A clerk at a Turkish bank knows the security features of a Turkish identity card; the same clerk cannot be expected to recognise the hologram of a Kyrgyz driving licence. Documents lose trust as they cross borders. Over the centuries a series of intermediary arrangements was built for this: notarial certification, consular legalisation and finally, with the 1961 Hague Convention, the #{strong[apostille]}. An apostille is a confirmation by a competent authority of the issuing country that the signature and seal on a document really belong to a competent authority of that country. In other words, an apostille is a #{strong[document about a document]}: a second seal saying "this seal is genuine". This was the process Aynur struggled with for weeks during her master’s application.

== The PDF on the phone

Today a large part of our documents has moved from paper to screen, but a significant part of that move is merely the move of the #{strong[image]}. A photograph of a paper diploma carries none of the paper’s security features: the watermark does not show in the photograph, the embossed seal turns into a flat smudge, and the hologram’s colour, which changes with the light, is lost. What remains is a picture that only a human, not a machine, can read, and that picture, as we described in the first article in this series, can be altered without limit and without a trace.

Not all documents on the phone are this defenceless. It is worth distinguishing two intermediate forms.

The first is the #{strong[electronically signed PDF]}. An institution can sign the PDF it produces with an electronic signature or an electronic seal. When you open such a file in a PDF reader, the reader shows whether the signature is valid and whether the file has changed since it was signed. This is a real cryptographic assurance. But it has a limit: the signature is over #{strong[the whole file]}, and the information inside the file sits as letters laid out on a page; it is not divided into fields that a machine can recognise one by one. Software cannot reliably read the "graduation date" field from this PDF; it has to guess which field it is reading. Moreover, showing the document means showing the whole document; a single line cannot be shared from it.

The second is the #{strong[document with a verification code]}. Many documents obtained in Türkiye through the e-Devlet Gateway (Türkiye’s e-government portal) carry a barcode or verification code at the bottom; the institution receiving the document enters this code into e-Devlet’s document verification service and sees the original document from the system. This method is practical and secure, because the basis of verification is the record in the issuing system; the paper in your hand is only a way to reach that record. But for exactly this reason, every verification is a query to the issuing system. In Section 3.3 we will give this model its name.

== Signed data: from pages to claims

An electronically signed PDF is also signed; what really changes in the move to a verifiable credential is #{strong[what the signature is placed on]}. In a verifiable credential the issuing institution does not sign a page; it signs a #{strong[data structure]}. This data structure consists of #{strong[claims]} made about the person. In the literature a claim is defined as follows: something said about a subject. "Aynur’s name is Aynur", "Aynur was born in 2001", "Aynur graduated from the Computer Engineering department with a bachelor’s degree" are each claims.

These claims are written in a form a machine can read: each consists of a #{strong[name]} and a #{strong[value]} (#{raw("degree: \"Bachelor\"")}, #{raw("graduationDate: \"2026-06-30\"")}). The software receiving the credential thus reads the "graduation date" field by its name, without guessing. This seemingly simple difference opens three doors. The first is #{strong[automatic verification]}: a company’s application system can check hundreds of diplomas without human intervention. The second is #{strong[selective disclosure]}: because the claims can be handled one by one, the person can show only the field that is needed rather than the whole credential (the subject of the third article in this series). The third is #{strong[interoperability]}: if field names and their meanings are defined in a shared vocabulary, the software of a company in Istanbul also understands a diploma issued by a university in Baku.

#kutu("tarihce", [The first verifiable credentials at mass scale])[
The idea of a verifiable credential is much older than wallet apps, and two large examples of it have found their way into billions of pockets.

#{strong[The electronic passport.]} Doc 9303, the International Civil Aviation Organization’s (ICAO) standard for machine readable travel documents, defines the placement of a chip inside the passport and the signing of the data on the chip (identity details, photograph) with the key of the state issuing the passport \[14\]. The chip holds a #{strong[security object]} containing a digest of each data group and signed by the state. The reader at the border computes the digest of the data it reads from the chip, compares it with the digests in the signed object and verifies the signature with that state’s certificate. The mobile document format we will describe in Section 7 of this article is a direct descendant of this design.

#{strong[The EU Digital COVID Certificate.]} In 2021 the European Union introduced, by Regulation (EU) 2021\/953, a certificate carrying vaccination, test and recovery information \[15\]. The certificate was a small data structure fitted into a QR code, encoded in CBOR and signed with COSE. Verification apps downloaded and stored the countries’ signing keys in advance and, after reading the QR code, checked the signature without going online. According to the European Commission, more than 2.3 billion certificates were issued with this system; in June 2023 the system was handed over to the World Health Organization as the first building block of a global network \[16\]. This is perhaps the strongest proof that signed data and a pre-distributed trust list can scale.
]

== What does a signature prove, and what does it not?

We explained the mathematics of the digital signature in the first article in this series: the issuer signs the digest of the credential with its private key; the verifier recomputes the digest and checks the signature with the issuer’s public key. If the signature holds, two things are established. The first is #{strong[integrity]}: the credential has not changed by a single bit since the moment it was signed. The second is #{strong[origin]}: the signature was made with the private key that is the counterpart of this public key.

These two assurances are very strong, but the most common mistake in discussing verifiable credentials is to think that the signature proves more than this. Table 1 lists the questions the signature alone cannot answer.

#tablo([#{strong[Table 1.]} What does a digital signature prove, and what does it not?], (41fr, 11fr, 39fr), ([Question], [Does the signature alone answer it?], [Where does the answer come from?],), (
  ([Has the credential changed since it was signed?], [yes], [digest and signature verification],),
  ([Which key was the credential signed with?], [yes], [signature verification],),
  ([Who does that key belong to?], [no], [certificate or trust list (sixth article in this series)],),
  ([Is that institution authorised to issue this type of credential?], [no], [trust list, institution registration],),
  ([Is the credential still valid, or has it been revoked?], [partly (expiry)], [validity dates and status list (seventh article in this series)],),
  ([Is the person presenting the credential its holder?], [no], [holder binding (Section 8)],),
  ([Is the information in it correct?], [no], [the issuer’s processes and responsibility],),
))

The last row is particularly important. The signature proves that the issuer #{strong[said]} this information; it does not prove that what it said is #{strong[true]}. If a university mistakenly records a student’s department incorrectly, the signature protects that incorrect information with the same rigour. The trust in a verifiable credential ultimately comes from the reliability of the institution that issues it and from the processes that institution follows when it issues the information. Technology carries this trust; it does not create it.

#kutu("onemli", [What to remember from this section])[
A photograph or scanned PDF of a document on the phone is not verifiable; to verify it, you have to ask the issuer. In a verifiable credential the issuing institution signs claims that a machine can read. The signature proves that the credential has not changed and which key it was signed with; who the key belongs to, whether the credential is still valid and whether the presenter is its holder are answered by other mechanisms.
]

= The Three Roles and the "Phone Home" Problem

== Issuer, holder, verifier

In the first article in this series we introduced the three roles of a verifiable credential. Let us recall them briefly and this time ask not #{strong[what each role does]} but #{strong[what it knows and what it does not know]}, because the privacy of a credential system depends largely on this distribution of knowledge.

The #{strong[issuer]} is the institution that prepares and signs the credential. For Aynur’s diploma it is the university in Baku; for her identity data, the competent institution of the state of Azerbaijan. The issuer knows the content of the credential, because it wrote it. It knows to whom it issued the credential. In a well-designed system, however, it does not know #{strong[to whom and when the credential is later presented]}.

The #{strong[holder]} is the party that carries and presents the credential; most of the time it is the very person the credential is about. Aynur keeps her credentials in the #{strong[wallet]} app on her phone. The holder knows all of her credentials and to whom she has presented them; wallets can offer the person this information as a transaction history.

The #{strong[verifier]} is the institution that requests and examines the credential and makes a decision based on it: the company Aynur applied to, a bank, a public service. In the EU’s legal language it is also called the #{strong[relying party]}. The verifier knows only the credential presented to it and the fields of the credential presented to it.

In a real system there are a few #{strong[auxiliary roles]} alongside these three, and they are what make the verification of the credential possible (Figure 2). The #{strong[trust list operator]} publishes the signed list saying which issuer is authorised to issue which credential and what its public keys are. The #{strong[status list]} is a file published by the issuer showing whether credentials have been revoked. The #{strong[wallet provider]} is the organisation that develops the wallet app and proves that the wallet is trustworthy. What these auxiliary roles have in common is this: the verifier obtains #{strong[bulk information]} from them and asks no person-specific question. A verifier downloading the trust list does not ask "Is Aynur’s diploma genuine?"; it asks "What is the public key of the university in Baku?" and reuses that answer again and again in verifying thousands of diplomas.

#sekil(2, [The roles of a verifiable credential: three main roles and auxiliary roles], "figures/a2-en/sekil-2.svg", yarim: false)

== The verifier’s four questions

When Aynur presents her diploma to the company, the company’s software looks for answers to four questions in the background. These four questions are the same whichever credential format is used, and they sum up the whole job of a verifier (Figure 3).

+ #{strong[Is the credential intact?]} The credential’s signature is verified with the public key of the issuer named in the credential. If the signature does not hold, the credential has either been altered or signed by someone else; the process ends here.
+ #{strong[Is the issuer really authorised?]} It is checked whether the key that made the signature belongs to an institution that is authorised in the trust list to issue diplomas. The signature may be mathematically correct, but anyone who calls themselves a "university" can also make a correct signature.
+ #{strong[Is the credential still valid?]} The credential’s validity period is checked; the status list published by the issuer is consulted to see whether the credential has been revoked.
+ #{strong[Is the presenter the holder?]} It is proven that the wallet presenting the credential holds the key to which the credential is bound. This proof prevents the credential from being copied and presented by someone else.

If all four questions are answered yes, the verifier makes its decision based on the claims in the credential. Note that for none of these four questions is the issuer asked anything #{strong[at that moment]}. The first and fourth questions are answered with the credential and the wallet alone, the second and third with publicly available lists downloaded in advance.

#sekil(3, [The verifier’s four questions: where is each answered from?], "figures/a2-en/sekil-3.svg", yarim: false)

== Phoning home

We can now return to the model we postponed naming in Section 2.2 when we discussed documents with verification codes. If a verifier asks the issuer every time in order to find out whether a credential is genuine, this situation is called #{strong[phone home]} in the literature. The credential calls "home", that is, the institution that issued it, from every place it is used.

Phoning home has several forms. The most obvious is the #{strong[direct query]}: the verifier asks the issuer’s system "is the document with this number genuine?". The documents with verification codes in Section 2.2 work this way. A less conspicuous form is the #{strong[online revocation query]}: even if the credential itself is signed, the verifier asks the issuer the question "has this credential been revoked?" specifically for that credential. The OCSP protocol developed for certificates on the web is a query of this kind and, as we will see in the seventh article in this series, carries the same problem from a privacy point of view. The third form is #{strong[server retrieval]}: the person does not carry the credential but only an access key; with this key the verifier pulls the credential’s data directly from the issuer’s server. The mobile driving licence standard ISO\/IEC 18013-5, which we will describe in Section 7, defines this "server retrieval" method alongside device retrieval.

The drawback of phoning home does not come from a technical flaw; it comes from the structure of the model. Each query gives the issuing institution three pieces of information: #{strong[which credential]} was presented, #{strong[to which verifier]}, and #{strong[when]}. For a university this means seeing which companies its graduates apply to. For a state institution issuing an identity credential it means a complete record of which bank, which website, which service a citizen has shown their identity to. Even if the institution has no intention of misusing this record, the record exists; it can leak, it can be requested for other purposes, it can be combined. The analogy we used for federation in the first article in this series applies here too: a credential system that phones home gives the issuer the role of a doorkeeper waiting at every door of the person’s digital life. Figure 4 shows the two models side by side.

The European Union has taken a clear position on this. The eIDAS 2.0 regulation requires that the technical framework of the wallet must not allow credential issuers or any other party to track the person’s transactions after the credential has been issued \[11\]. Implementing Regulation 2026\/1731, adopted in July 2026, goes a step further and states explicitly that wallets, credential issuers and relying parties requesting credentials from EU wallets shall #{strong[not support]} the server retrieval method of ISO\/IEC 18013-5 \[13\]. In the EU, then, the data of a mobile credential presented in person is retrieved from the device; the issuer’s server is not contacted.

#sekil(4, [Verification that phones home versus verification with a signed credential], "figures/a2-en/sekil-4.svg", yarim: false)

#kutu("ornek", [Aynur’s diploma in two systems])[
In the first system Aynur’s diploma carries a verification code. Aynur applies to three companies and a bank; each of them enters the code on the university’s verification page. A month later four records have accumulated on the server of the university in Baku: Aynur’s diploma, on which day, verified by which institution. Apart from Aynur herself, the only place that knows Aynur is looking for a job and which sectors she has applied to is the university’s server.

In the second system the diploma sits in Aynur’s wallet as a signed credential. The same four institutions verify the diploma; each takes the university’s public key from the trust list it downloaded weeks ago, and reads the revocation status from the status list, again downloaded once a week, which covers thousands of diplomas together. Not a single new record about Aynur is created on the university’s server.
]

== The verifier is verified too

There is a question that is overlooked in the three-role model: Who checks who the party requesting the credential is? In the paper world this question is rarely asked; when you hand your identity card to a clerk at a bank counter, you can tell from your surroundings that the person in front of you really is a bank clerk. In the digital world, however, the party requesting the credential is a web page, a QR code or a reader device, and it is not possible to see who stands behind them. A fake "recruitment" site could collect people’s data by asking for identity credentials.

This is why verification in the EU’s wallet architecture works in both directions. An institution that wants to request credentials from the wallet first #{strong[registers]} in its own country and declares which credentials, which fields and for what purpose it will request. At the end of registration it receives two kinds of certificate: an #{strong[access certificate]} proving who it is, and a #{strong[registration certificate]} stating what it is registered to request. The wallet checks these certificates with every request. Implementing Regulation 2026\/1731 also sets out the details of this check: the wallet compares the requested fields with the fields in the registration certificate; if an institution requests more than it is registered for, the wallet explicitly warns the person before any data is shared and asks the person to give separate consent. Silence or a pre-ticked box does not count as consent \[13\]. The regulation also states that the obligation of wallets to verify the registration certificate will apply from 11 August 2028.

This mechanism is not part of the verifiable credential itself, but it deeply affects how the credential is used. Being able to hide a credential’s fields one by one only makes sense if there is a rule limiting the verifier from requesting more than necessary. We will return to this subject from the point of view of selective disclosure in the third article in this series.

= The Anatomy of a Verifiable Credential

In Sections 5, 6 and 7 we will examine three different credential formats. These formats arose in different institutions, for different needs and from different technical traditions; at first glance they look nothing alike. But when you look inside, you see that they are all made of the same parts. Getting to know these common parts in advance makes the three formats much easier to read.

#{strong[Claims.]} The actual content of the credential: name, date of birth, degree, department. Every format holds claims as name and value pairs, but how the names are defined varies from format to format.

#{strong[Issuer.]} The identifier saying who issued the credential. This may be a web address, a certificate or a decentralised identifier (DID). Starting from this identifier, the verifier reaches the issuer’s public key.

#{strong[Type.]} What kind of credential it is: identity data, a diploma, a driving licence? The type determines which claims the verifier should expect and how to interpret them. The document that defines the names, value formats and meanings of the claims of a type is called a #{strong[schema]}.

#{strong[Validity.]} From which date and until which date the credential is valid. This date does not have to match the legal validity of the document (for example, the expiry date of a driving licence); a digital credential can be issued with a much shorter lifetime than the legal document and renewed regularly.

#{strong[Status.]} Where to look to find out whether the credential has been revoked. It is usually an address pointing to a status list published by the issuer, together with an index in the list.

#{strong[Holder key.]} The public key to which the credential is bound. The wallet presenting the credential proves at every presentation that it holds the private counterpart of this key (Section 8).

#{strong[Signature.]} The digital signature the issuer places over all these parts.

These parts exist in every format, but the formats differ from one another in three respects. The first is #{strong[encoding]}: is the data structure written in text-based JSON or in binary CBOR? The second is #{strong[how the signature is attached]}: is the signature placed inside the data, or is the data put inside a signed envelope? The third is #{strong[how meaning is defined]}: is the meaning of the field names determined by links to shared vocabularies on the internet, or by a definition specific to the credential type?

#kutu("teknik", [JSON, CBOR and Base64URL])[
#{strong[JSON]} (#{emph[JavaScript Object Notation]}) is a format in which data is written as name–value pairs, as text that humans can also read: #{raw("{\"name\": \"Aynur\", \"degree\": \"Bachelor\"}")}. It is the common language of the web; almost every programming language can read it.

#{strong[CBOR]} (#{emph[Concise Binary Object Representation]}) encodes a data model similar to JSON’s in a binary form, that is, written byte by byte \[9\]. The same data usually takes up less space in CBOR and is processed quickly even on very constrained devices. The price is that humans cannot read it directly; to inspect CBOR data, tools are used that convert it to a JSON-like text called #{emph[diagnostic notation]}. The CBOR examples in this article are written in this notation.

#{strong[Base64URL]} is an encoding that converts binary data into text made up only of letters, digits, hyphens and underscores. Signatures and digests are binary values; to carry them safely inside a web address or a JSON text, they are passed through this encoding. This is why a JWT looks at first glance like a meaningless string of letters.

Two names are used for the way a signature is attached. #{strong[Enveloping signature]}: the data is put inside an envelope and the signature is placed over the whole envelope; the verifier first opens the envelope. JWT and COSE work this way. #{strong[Embedded signature]}: the signature sits inside the data as a separate field; the verifier removes the signature field, arranges the remaining data in a standard way and checks the signature over it.
]

= W3C Verifiable Credentials Data Model

== A short history

The institution that turned the expression "verifiable credential" into the name of a standard is the W3C (#{emph[World Wide Web Consortium]}), which sets the core standards of the web. The first version of the W3C’s Verifiable Credentials Data Model standard was published as a W3C Recommendation in November 2019 \[2\]. Version 1.1, with minor corrections, followed in March 2022. Version 2.0, prepared as a comprehensive revision, was published on 15 May 2025 together with two complementary standards that secure it \[1, 20\].

This standard was born within the self-sovereign identity movement we described in the first article in this series, and it carries two core ideas of that movement: that the credential is an object in the person’s hands, and that the meaning of the credential is defined by shared vocabularies on the web. The W3C model is a #{strong[data model]}; that is, it defines which parts a credential consists of and what those parts mean, but it does not tie the way the credential is signed to a single method.

== Structure

Let us look at how Aynur’s diploma might look in the W3C VC 2.0 format.

#kutu("teknik", [A W3C VC 2.0 diploma])[
The example below shows the mandatory and common fields of the standard. The values are examples; the #{raw("DiplomaCredential")} type and its fields are not part of the standard; they come from an example education vocabulary.

#kod("json", "{
  \"@context\": [
    \"https://www.w3.org/ns/credentials/v2\",
    \"https://education.example/vocab/v1\"
  ],
  \"type\": [\"VerifiableCredential\", \"DiplomaCredential\"],
  \"issuer\": \"https://university.example.az\",
  \"validFrom\": \"2026-06-30T00:00:00Z\",
  \"credentialSubject\": {
    \"id\": \"did:jwk:eyJrdHkiOiJFQyIsImNydiI6IlAtMjU2Ii…\",
    \"name\": \"Aynur\",
    \"degree\": \"Bachelor\",
    \"department\": \"Computer Engineering\",
    \"graduationDate\": \"2026-06-30\"
  },
  \"credentialStatus\": {
    \"type\": \"BitstringStatusListEntry\",
    \"statusPurpose\": \"revocation\",
    \"statusListIndex\": \"94567\",
    \"statusListCredential\": \"https://university.example.az/status/3\"
  }
}", baslik: "Example: a diploma in W3C VC 2.0 format")

- #{raw("@context")}: Which vocabularies the names in the credential are to be interpreted against. The first item is always the standard’s own vocabulary; the following ones are vocabularies specific to the credential type.
- #{raw("type")}: The type of the credential. #{raw("VerifiableCredential")} is mandatory; the specific type of the credential is added next to it.
- #{raw("issuer")}: The issuer. It may be a web address or a DID.
- #{raw("validFrom")} and the optional #{raw("validUntil")}: The validity interval.
- #{raw("credentialSubject")}: Who the credential is about, and its claims. The #{raw("id")} inside identifies the subject; here a DID derived from a key in Aynur’s wallet is used.
- #{raw("credentialStatus")}: Where to find out the revocation status.

This credential is still #{strong[unsigned]}. According to the standard, what makes it verifiable is one of the securing methods described in Section 5.3.
]

The #{raw("@context")} field is the most distinctive feature of the W3C model and deserves some explanation. The W3C model is based on a method called JSON-LD (#{emph[JSON for Linked Data]}). In this method every field name in the credential is in fact an abbreviation of a concept defined on the internet. For example, the #{raw("degree")} field corresponds to a concept defined in the example education vocabulary as "an academic title awarded by a higher education institution". In this way two different institutions can point to the same concept even if they use different names in different languages. This is a powerful feature, especially for fields like education, where thousands of institutions have to agree on a shared meaning. This is also why the European Learning Model, developed by the European Union for educational credentials, and the education work of DC4EU, one of the large-scale pilots, are based on the W3C model.

The same feature also has a price. Fully interpreting a credential written in JSON-LD and verifying it with an embedded signature requires bringing the credential into a standard form (#{emph[canonicalization]}) and resolving the vocabularies. These operations are complex and error-prone and, if the vocabularies have to be fetched from the internet, they make verification dependent on a network connection and on the server publishing the vocabulary. In practice, verifiers load and store these vocabularies in advance.

== Securing: where does the signature go?

W3C VC 2.0 recognises two families of methods for signing a credential \[1, 20\].

In the #{strong[embedded proof]} method, the signature is added inside the credential as a field named #{raw("proof")}. The W3C standard "Verifiable Credential Data Integrity" defines this method and specifies with which algorithm and which arrangement method the signature is produced through packages called #{strong[cryptosuites]}. For example, suites using elliptic curve signatures and a suite using the BBS signatures we will describe in the third article in this series belong to this family.

In the #{strong[enveloping proof]} method, by contrast, the credential is put as it is inside an envelope and the envelope is signed. The W3C standard "Securing Verifiable Credentials using JOSE and COSE" defines putting the credential inside a JWT, an SD-JWT or a COSE structure. With this method no JSON-LD canonicalization is needed; the signature is over the bytes of the credential.

This duality is both the flexibility and the complexity of the W3C model. For two systems that both say "I support W3C VC" to talk to each other, they must have chosen not only the same data model but also the same securing method and the same cryptosuite.

== Presentation

The W3C model also defines how a credential is presented to the verifier. The holder puts one or more credentials into a structure called a #{strong[verifiable presentation]} and signs this presentation with their own key. The presentation also contains a one-time value sent by the verifier (#{emph[challenge]} or #{emph[nonce]}) and the verifier for which the presentation was prepared. The verifier thus checks two things together: that the credentials inside were signed by the issuer, and that whoever prepared the presentation holds the key to which the credentials are bound. This is the W3C model’s counterpart of the holder binding we will describe in Section 8.

== Where is the issuer’s key?

In the W3C model the #{raw("issuer")} field may be a web address or a DID. The verifier finds the issuer’s public key starting from this identifier. If a DID is used, the identifier is "resolved" and the key is read from the resulting DID document; as we described in the first article in this series, where this document is kept depends on the DID method. For example, with the #{raw("did:web")} method the DID document is published on a web server under the issuer’s own domain name.

This flexibility also raises a question. If the verifier fetches the key from the issuer’s server at every verification, the phone home problem of Section 3.3 comes back through a different door: even if the issuer does not know exactly that its credential has been verified, it can see when and from which address its key was requested. This is why in well-designed systems verifiers keep keys in a cache or obtain them from bulk sources such as a trust list. The identifier being a DID also does not by itself answer the question "does this DID really belong to the university in Baku?"; this question, whichever format is used, leads to a trust infrastructure.

#kutu("ornek", [Aynur’s diploma in the W3C model])[
Aynur’s university issues the diploma in the W3C VC 2.0 format using the shared vocabulary of the national educational credentials network, and envelopes it with SD-JWT. Because the application system of the company in Istanbul knows the same vocabulary, it understands that the #{raw("degree")} field indicates a bachelor’s degree and the #{raw("department")} field a study programme, and it automatically places the diploma into the appropriate boxes of the candidate’s profile. When the same diploma is presented to the master’s application system of a European university, no translation is needed either, as long as that system uses the same vocabulary. The reason the W3C model is strong in the world of education is these shared vocabularies more than the credential itself.
]

= SD-JWT VC: A JSON Credential with Selective Disclosure

== From JWT to SD-JWT

In the first article in this series we examined the identity token behind the "Sign in with Google" button, that is, the JSON Web Token (JWT) \[7\]. A JWT is a simple and widespread structure: a header, a payload and a signature, separated by dots. Almost every system on the web can produce and verify JWTs. Using the JWT for verifiable credentials was therefore an attractive idea.

But there was an obstacle to using a JWT as a credential. The signature of a JWT covers the whole payload; if you remove a single field from the payload, the signature breaks. In federation this was not a problem, because the identity provider produced a new token for each login, specific to that site and containing only the necessary fields. But for a credential that sits in the person’s hands and will be presented to different places for years, this is unacceptable: when Aynur shows her driving licence only to prove her age, she should not have to show her address as well.

To solve this problem, the IETF’s OAuth working group developed a method called #{strong[SD-JWT]} (#{emph[Selective Disclosure for JWTs]}). The idea is this: for every field that can be hidden, the issuer signs only a #{strong[salted digest]} of that field. The fields themselves are given to the person outside the signature, as separate parts. The person gives a verifier only the parts of the fields she wants to show; the verifier computes the digest of these parts and finds it in the signed list. The full detail of the method, with its step-by-step calculations, is the subject of the third article in this series. SD-JWT was published in November 2025 as the IETF standard RFC 9901 \[3\].

SD-JWT is a general method: it makes any JWT selectively disclosable. #{strong[SD-JWT VC]}, on the other hand, is a separate IETF document that sets the rules for using this method for verifiable credentials \[4\]: how the type of the credential is indicated, how the issuer is identified, where the holder’s key is written, which fields must always remain disclosed. As of November 2026, when this article was written, SD-JWT VC is at the final review stage before publication at the IETF (draft 26, dated 6 November 2026).

== Structure

Let us look at the content of an SD-JWT VC using the field names the European Union has defined for person identification data (PID).

#kutu("teknik", [The signed content of an SD-JWT VC identity credential])[
The JWT signed by the issuer consists of two parts. First comes the header, saying which algorithm it was signed with:

#kod("json", "{ \"alg\": \"ES256\", \"typ\": \"dc+sd-jwt\", \"x5c\": [\"MIIC…\"] }", baslik: "Example: JWT header")

Then comes the payload carrying the actual information (values are examples; digests are shortened):

#kod("json", "{
  \"iss\": \"https://pid.example.az\",
  \"vct\": \"urn:eudi:pid:1\",
  \"iat\": 1793606400,
  \"nbf\": 1793606400,
  \"exp\": 1801382400,
  \"_sd_alg\": \"sha-256\",
  \"_sd\": [
    \"022jpYd1uSsyCIWiJRDeYYaF0nCKxp75v0fgum7ZZ9E\",
    \"OeH1--ehivaXNs5kBlsDPpD3JeQEu-XXHiRevIUdnac\",
    \"PjFFF-Lc218Ug-IP53G9NMRRb_2c_r2WraLn4mip1pY\",
    \"pTFbYDVDTkHXcfRPACRNCEd9pDAV3n56yJjuO6vYn-8\",
    \"…\"
  ],
  \"cnf\": { \"jwk\": { \"kty\": \"EC\", \"crv\": \"P-256\", \"x\": \"RyZ4…\", \"y\": \"rM9h…\" } },
  \"status\": { \"status_list\": { \"idx\": 41207, \"uri\": \"https://pid.example.az/status/12\" } }
}", baslik: "Example: signed content (PID fields hidden, only their digests present)")

- The #{raw("typ")} value #{raw("dc+sd-jwt")} in the header says that this structure is an SD-JWT VC ("dc" is short for #{emph[digital credential]}). #{raw("x5c")} carries the issuer’s certificate; the verifier links this certificate to the trust list.
- #{raw("vct")} (#{emph[verifiable credential type]}): The type of the credential. The EU has set the basic type of person identification data as #{raw("urn:eudi:pid:1")} \[13\].
- #{raw("iat")}, #{raw("nbf")}, #{raw("exp")}: The moment the credential was issued, the moment it becomes valid and the moment its validity ends (timestamps in seconds).
- #{raw("_sd")}: The salted digests of the fields that can be hidden. Given name, family name, date of birth and nationality are #{strong[not written in the clear]} here; only their digests are present. The list may contain more digests than there are real fields; these are decoy digests added to hide the number of fields.
- #{raw("cnf")} (#{emph[confirmation]}): The holder key to which the credential is bound \[8\]. We will return to this field in Section 8.
- #{raw("status")}: The address of the status list and the index of this credential in the list (seventh article in this series).

The fields themselves are given to the wallet outside the signed content, as small parts called #{strong[disclosures]}. For example, the disclosure of the date of birth is the Base64URL-encoded form of the array #{raw("[\"eI8ZWm9QnKPpNPeNenHdhQ\", \"birthdate\", \"2001-03-14\"]")}; the first item of the array is a random salt.
]

One feature of SD-JWT VC is notable: it does not resort to a separate mechanism such as JSON-LD to define the meaning of the credential. Field names are either common names already registered in the JWT world (#{raw("given_name")}, #{raw("family_name")}, #{raw("birthdate")}) or defined specifically for the credential type. If the #{raw("vct")} value is written as a web address, a description of the type, its schema and information on how it should be displayed in the wallet (#{emph[type metadata]}) can be published at that address. For the verifier this structure is plain: a JSON reader and a JWT library are enough to understand the credential.

== Presentation

The presentation of an SD-JWT VC is a single text made of parts joined to one another with the tilde (#{raw("~")}) character:

#kod("text", "<JWT signed by the issuer>~<disclosure 1>~<disclosure 2>~…~<holder binding JWT>", baslik: "Format: the parts of an SD-JWT VC presentation")

If Aynur wants to show her date of birth and nationality, she appends only the disclosures of these two fields after the JWT signed by the issuer; if she does not want to show her given name and family name, she does not append their disclosures. At the very end she appends a small JWT in which she has signed, with her own key, the one-time value sent by the verifier. This last part is the proof that the credential is bound to its holder and is described in detail in Section 8.

#kutu("onemli", [A quick way to remember SD-JWT VC])[
SD-JWT VC adds two things to the JWT, the web’s most familiar signed data structure: fields can be hidden one by one, and the credential is bound to its holder’s key. It is plain enough that any developer who knows JSON can read it in a short time; this plainness has made it one of the main formats of the EU wallet for online use.
]

= ISO\/IEC 18013-5: The Mobile Document (mdoc)

== The birth of the mobile driving licence

The third format was born neither in the web world nor in the self-sovereign identity movement. Its origin is the work in the joint ISO\/IEC committee that standardises state-issued identity documents such as driving licences and passports. This committee was already managing the ISO 18013 family of standards for the plastic driving licence. With the spread of smartphones, the #{strong[mobile driving licence]} (#{emph[mDL]}) was defined as the fifth part of the same family. The ISO\/IEC 18013-5 standard was published in September 2021 \[5\]. ISO\/IEC TS 18013-7, published in October 2024, defined the presentation of the same document over the internet, that is, remotely \[6\].

Although the standard’s name mentions the driving licence, the data structure it defines is not specific to driving licences. This structure is generally called a #{strong[mobile document]} (#{strong[mdoc]} for short) and can carry any document type. The European Union has defined the mdoc format of person identification data with the document type #{raw("eu.europa.ec.eudi.pid.1")} \[13\]. In the United States many states have begun issuing their mobile driving licences according to this standard.

Two priorities stand out in the design of mdoc. The first is #{strong[in-person use]}: a police officer at the roadside, a shop cashier at the till, an airport official at a checkpoint should be able to read the document from the phone, often without an internet connection. The second is #{strong[efficiency on constrained devices]}: the data must be small and must be transferable quickly over slow channels such as Bluetooth or NFC. These two priorities made it natural to choose binary CBOR encoding instead of text-based JSON, and COSE signatures (#{emph[CBOR Object Signing and Encryption]}) \[10\] instead of JWT.

== Structure: data signed field by field

The internal structure of mdoc is very similar to the security object of the electronic passport we described in the history box in Section 2.3. The issuer prepares each data field as a separate small package. Each package contains the field’s name, its value, an index number and a random value (salt). The issuer computes the digest of each of these packages and collects all the digests in a single structure. This structure is called the #{strong[Mobile Security Object]} (#{emph[MSO]}). The issuer signs only the MSO; the fields themselves stay outside the signature.

#kutu("teknik", [The internal structure of an mdoc (in CBOR diagnostic notation)])[
Each field is put into a package called #{raw("IssuerSignedItem")}. The package itself is encoded as CBOR and wrapped with CBOR tag 24 ("contains encoded CBOR"). The values are examples:

#kod("text", "24(<< {
  \"digestID\": 3,
  \"random\": h'8D1F0C7A…C2A9',
  \"elementIdentifier\": \"birth_date\",
  \"elementValue\": 1004(\"2001-03-14\")
} >>)", baslik: "Example: the package of the date of birth field (IssuerSignedItem)")

The issuer takes the SHA-256 digest of the bytes of this package and writes it into the MSO. The MSO itself is a structure like this:

#kod("text", "{
  \"version\": \"1.0\",
  \"digestAlgorithm\": \"SHA-256\",
  \"docType\": \"eu.europa.ec.eudi.pid.1\",
  \"valueDigests\": {
    \"eu.europa.ec.eudi.pid.1\": {
      0: h'75167333…', 1: h'67E539D6…', 2: h'3394372D…', 3: h'2E35AD3C…'
    }
  },
  \"deviceKeyInfo\": { \"deviceKey\": { 1: 2, -1: 1, -2: h'…', -3: h'…' } },
  \"validityInfo\": {
    \"signed\": 0(\"2026-11-02T09:00:00Z\"),
    \"validFrom\": 0(\"2026-11-02T09:00:00Z\"),
    \"validUntil\": 0(\"2027-02-02T09:00:00Z\")
  }
}", baslik: "Example: the MSO signed by the issuing institution")

- #{raw("docType")} gives the type of the document, and the namespace inside #{raw("valueDigests")} says which vocabulary the fields belong to. National additional fields can be kept in a separate namespace.
- #{raw("valueDigests")} is the mapping between index number and digest. Digest number 3 is the digest of the date of birth package above.
- #{raw("deviceKeyInfo")} is the device key to which the document is bound; it is written in the COSE key format (1: 2 elliptic curve key, -1: 1 P-256 curve, -2 and -3 the coordinates of the public key).
- #{raw("validityInfo")} gives the moment the document was signed and its validity interval.

The MSO is also encoded as CBOR, put inside a #{strong[COSE\_Sign1]} structure and signed with the issuer’s key. The header of the COSE\_Sign1 carries the issuer’s certificate (#{raw("x5chain")}). In the mobile driving licence this certificate chains to the root certificate of the authority issuing the licence.
]

When the verifier receives a field, it computes the digest of that field’s package and compares it with the digest opposite the same index number in the list in the signed MSO. If they match, the field is the field the issuer signed. For fields that are not shown, only their digests remain in the MSO; the values of the fields cannot be computed back from these digests, because each package contains an unpredictable salt.

This structure has an interesting consequence: in mdoc, selective disclosure is not a feature added later; it follows directly from the design. Every field is packaged separately from the start; showing a field means sending only that package. The salted digest idea in SD-JWT and the MSO idea in mdoc come from the same family, and we will examine the two side by side in the third article in this series.

== In-person and remote presentation

The presentation of an mdoc is more complex than the structure of the document, because the standard defines how two devices that know nothing of each other establish a secure connection, often without the internet. Roughly, it works like this: Aynur’s phone shows a QR code or is tapped against the reader via NFC; in this first contact the two devices exchange temporary keys and establish an encrypted session. Over this session the reader states which fields it requests and, if necessary, also proves its own identity. Aynur’s phone shows her the request, Aynur approves, and the phone sends only the packages of the requested fields, the signed MSO and a holder signature specific to this session. The details of this whole conversation are the subject of the ninth article in this series.

In remote presentation, that is, when Aynur presents her document to a website, the same structure is carried over the OpenID4VP protocol or the browsers’ new Digital Credentials interface. The data structure does not change; what changes is how the two parties reach each other.

#kutu("ornek", [Aynur presents her driving licence])[
Aynur is at a car rental office in Istanbul. The clerk points to the reader on the counter; Aynur brings her phone close to the reader. The phone’s screen says, "This reader requests your licence category, the licence expiry date, your name and your photograph." It does not request her address or place of birth; and even if it did, Aynur could refuse them one by one. Aynur approves. The reader verifies the signed MSO with the certificate of the authority that issued the licence, compares the digests of the four fields received with the digests in the MSO, and checks the signature the phone made for this session with the device key in the MSO. Even if the office’s internet connection is down at that moment, this whole process can be completed.
]

== Where does the issuer’s certificate come from?

In mdoc, the way the verifier reaches the issuer’s public key resembles the certificate arrangement on the web but is more closed. Each issuing authority has a #{strong[root certificate]}; in the mobile driving licence world this is called the issuing authority’s root certificate authority. This root is not used for day-to-day signing; it only certifies document signer certificates. The key that signs the documents carries a short-lived #{strong[document signer certificate]}, and this certificate is sent alongside the signature of every mdoc. The verifier checks that the document signer certificate chains to a root it trusts.

One consequence of this arrangement is that the verifier must know in advance which roots to trust. For the electronic passport there is a shared directory for this purpose, in which ICAO collects the countries’ certificates. For the mobile driving licence, a similar shared list is operated for the root certificates of the US states. In the EU wallet this role is taken on by the trust lists published by the Member States and the Commission. This is the mdoc world’s answer to the question "who does that key belong to?" in Table 1, and it shows that, whichever format is used, trust ultimately rests on a list, and that list on an institution. The structure and management of trust lists are discussed in detail in the sixth article in this series.

= Holder Binding: Why Is a Credential Bound to a Key?

== The problem of the copied credential

In the discussion of signatures in Section 2 we left one point open. A digital signature proves that a credential has not been altered; but it does not prevent a digital credential from being #{strong[copied]}. If Aynur’s diploma is a file, a copy of that file carries the same signature and is just as "valid". Someone who breaks into Aynur’s phone, or a malicious verifier to whom Aynur has presented the credential, could copy the credential and present it elsewhere as if they were Aynur.

In the physical world the solution to this problem is the photograph on the document. A bank clerk can tell from the hologram that an identity card is genuine, and from the photograph that the card belongs to you. Its digital counterpart is #{strong[holder binding]}: the credential is bound to something that only its holder has, and at every presentation it is proven that this thing is in hand.

== How does key binding work?

The most common holder binding method is to bind the credential to a #{strong[key pair]}. The flow is as follows (Figure 5):

+ #{strong[When the credential is received.]} Aynur’s wallet generates a new key pair in her phone’s secure hardware. The private key never leaves the hardware. The wallet sends the public key to the issuer and proves that it holds the private key by signing a value sent by the issuer.
+ #{strong[When the credential is signed.]} The issuer writes this public key into the credential and signs the credential with it included. In SD-JWT VC this is the #{raw("cnf")} field; in mdoc, the #{raw("deviceKeyInfo")} field in the MSO; in the W3C model, usually the identifier in the #{raw("credentialSubject.id")} field.
+ #{strong[When the credential is presented.]} Along with its request, the verifier sends a one-time, unpredictable value (#{emph[nonce]}). The wallet signs a small structure containing this value and the verifier’s identity with its private key and sends it together with the credential.
+ #{strong[When the credential is verified.]} The verifier checks this signature with the public key inside the credential. If the signature holds, the party presenting the credential holds, #{strong[right now]}, the private key to which the credential is bound.

The importance of the one-time value is great. If the verifier did not send a new value each time, a malicious verifier that recorded a presentation Aynur made once could #{strong[replay]} the same presentation somewhere else. Including the verifier’s identity in the presentation prevents a similar attack: a presentation prepared for one verifier is rejected if it is taken to another verifier.

#sekil(5, [Holder binding: the credential is bound to a key, and at every presentation it is proven that the key is in hand], "figures/a2-en/sekil-5.svg", yarim: false)

#kutu("teknik", [The holder binding JWT in SD-JWT VC])[
The last part of an SD-JWT VC presentation is a small JWT signed by the wallet (#{emph[Key Binding JWT]}). The #{raw("typ")} value in its header is #{raw("kb+jwt")}. Its content consists of four fields (values are examples):

#kod("json", "{
  \"iat\": 1794470400,
  \"aud\": \"https://hr.example\",
  \"nonce\": \"XZOUco1u_gEPknxS78sWWg\",
  \"sd_hash\": \"XqVtZy8NJutyLDb_vMSsQUKhNZIwrg7W6IQCwhClvlg\"
}", baslik: "Example: the content of the holder binding JWT")

- #{raw("aud")}: The verifier for which the presentation was prepared.
- #{raw("nonce")}: The one-time value the verifier sent for this transaction.
- #{raw("sd_hash")}: The digest of the rest of the presentation, that is, of the issuer’s JWT and the disclosures Aynur selected. Thanks to this field the holder signature also covers #{strong[which fields]} were shown; no one on the way can add or remove a disclosure.

The verifier checks the signature of this JWT with the #{raw("cnf")} key in the content signed by the issuer \[3, 4\]. In mdoc the same job is done by a structure called #{raw("DeviceAuth")}: the wallet signs data specific to the session established by the two devices (#{emph[SessionTranscript]}) with the device key in the MSO. The idea is the same; only the encoding differs.
]

== Where does the key live?

Holder binding relies on the private key truly being impossible to copy. If the key sat as a file in the phone’s ordinary memory, malware that broke into the phone could copy it together with the credential, and the binding would lose its meaning. This is why, for credentials requiring high assurance, the key is generated in the phone’s #{strong[secure hardware]} and stays there. This hardware is a separate small processor that can sign with the key without giving the key out; it may ask the user for a PIN or biometric authentication before signing. In the EU wallet, the issuing institution learns that the key really is stored in such hardware through a #{strong[key attestation]} signed by the wallet provider. The types of secure hardware, remote secure hardware and wallet attestations are described in the tenth article in this series.

Not every credential needs to be bound to a device. Some credentials by their nature belong not to a person but to an object or a situation (for example, a ticket or a product certificate); in others, binding is established through another credential. The EU’s Implementing Regulation 2026\/1731 also recognises the existence of attestations of attributes that are "not bound to a device" and provides that no key attestation is used for them \[13\]. But for person identification data and important person-specific credentials, device binding is the rule.

== Other binding methods

Besides key binding, two more methods are worth mentioning. In #{strong[biometric binding]} the credential contains the person’s photograph; in in-person presentation the official compares the photograph with the person, just as with a paper identity card. The mobile driving licence uses this method together with key binding. The EU has also defined the photograph as a field in person identification data, while making the sharing of the photograph subject to the person’s separate and explicit consent \[13\]. In #{strong[claim-based binding]}, a credential is bound to a claim in another credential: for example, a diploma carries fields that are expected to match the given name, family name and date of birth in Aynur’s identity credential, and the verifier requests both together. This method is easy, but it requires both credentials to be presented and therefore more data to be shared.

#kutu("onemli", [What to remember from this section])[
The signature proves that the credential has not changed but does not prevent it from being copied. Holder binding binds the credential to a private key on the person’s device and, at every presentation, has a one-time value sent by the verifier signed with that key. A copied credential cannot sign a new value without the key. The strength of the binding depends on the key truly living in hardware from which it cannot be copied.
]

= Comparing the Formats and the EU’s Choice

== The three formats side by side

Having got to know the three formats, we can put them side by side (Figure 6 and Table 2). When reading the comparison one point must be kept in mind: these formats emerged for different needs, and the same wallet often supports more than one of them at the same time.

#tablo([#{strong[Table 2.]} Comparison of the three verifiable credential formats.], (13fr, 29fr, 20fr, 32fr), ([Criterion], [W3C VC 2.0], [SD-JWT VC], [ISO mdoc (18013-5)],), (
  ([Publisher], [W3C], [IETF], [ISO\/IEC],),
  ([Status (November 2026)], [W3C Recommendation (May 2025)], [RFC 9901 + SD-JWT VC at final draft stage], [international standard (2021); remote presentation TS 18013-7 (first edition 2024, second edition 2025)],),
  ([Encoding], [JSON-LD (JSON)], [JSON], [CBOR (binary)],),
  ([Signature], [embedded (Data Integrity) or enveloping (JOSE\/COSE)], [enveloping (JWS)], [enveloping (COSE\_Sign1)],),
  ([Definition of meaning], [shared vocabularies on the internet (#{raw("@context")})], [type identifier (#{raw("vct")}) and type metadata], [document type (#{raw("docType")}) and namespaces],),
  ([Selective disclosure], [depends on the securing method (with SD-JWT or BBS)], [built in (salted digests)], [built in (MSO digests)],),
  ([Holder binding], [signing of the presentation], [#{raw("cnf")} + holder binding JWT], [#{raw("deviceKeyInfo")} + #{raw("DeviceAuth")}],),
  ([In-person use], [not defined], [not defined], [built in (QR, NFC, BLE)],),
  ([Strength], [semantic richness, education ecosystem], [simplicity, fit with web tools], [efficiency offline and on constrained devices],),
  ([Weakness], [many options, canonicalization complexity], [no in-person profile], [binary format, standard text is paid],),
))

#sekil(6, [The internal structure of the three credential formats side by side], "figures/a2-en/sekil-6.svg", yarim: false)

== The EU’s choice: PID and EAA

There are two kinds of credentials in the European Union’s wallet architecture, and we introduced both in the first article in this series. #{strong[Person identification data]} (#{emph[PID]}) is the basic identity information issued by the state or by an institution the state has authorised. #{strong[Electronic attestations of attributes]} (#{emph[EAA]}), on the other hand, are all other credentials, such as diplomas, driving licences and professional certificates.

For PID the EU’s preference is clear: person identification data is issued in #{strong[both SD-JWT VC and ISO mdoc]} formats. Implementing Regulation 2026\/1731 defines field by field how PID is encoded in these two formats: in SD-JWT VC the type is #{raw("urn:eudi:pid:1")}, in mdoc the document type is #{raw("eu.europa.ec.eudi.pid.1")}; the date of birth is carried under the name #{raw("birthdate")} in SD-JWT VC and #{raw("birth_date")} in mdoc \[13\]. The regulation also requires every PID field to be #{strong[selectively disclosable individually]}. The reason for this dual-format preference is simple: mdoc is strong in in-person presentation and SD-JWT VC in online presentation on the web, and an identity credential will be used in both settings.

For attestations of attributes the regulation takes as its basis the ETSI standard TS 119 472-1, which defines profiles for attestations of attributes \[13, 19\]. Besides SD-JWT VC and mdoc profiles, this standard also defines a profile for the W3C model. The recitals of the regulation refer to the W3C model separately: they state that, since the W3C model is used as the reference format especially in the education sector, EU wallets should also support it once new profiles for this format are available \[13\]. In other words, the education world’s investment in the W3C model is not wasted; but the mandatory core of the EU wallet today is built on SD-JWT VC and mdoc.

The protocols used to issue credentials to the wallet and to request them from the wallet are also designed to carry these formats. The OpenID Foundation’s credential presentation protocol, OpenID4VP 1.0 (July 2025), contains format identifiers #{raw("dc+sd-jwt")} for SD-JWT VC, #{raw("mso_mdoc")} for mdoc and separate ones for the W3C model \[17\]; the credential issuance protocol OpenID4VCI 1.0 (September 2025) supports the same formats \[18\]. These protocols are the subject of the eighth article in this series.

#kutu("ornek", [Aynur’s identity in two formats])[
If this system had been set up in Azerbaijan, identity data would be loaded into Aynur’s wallet twice: once as SD-JWT VC and once as mdoc. When Aynur opens an account on a bank’s website, the wallet uses the SD-JWT VC copy; when she brings her phone close to the reader at a hotel reception, the mdoc copy. Aynur never sees this distinction; the wallet chooses the copy in whichever format the request is in. The content of the two copies is the same; their signatures and keys are different.
]

== Which format should an institution choose?

An institution preparing to issue credentials usually asks "which format is best?". Where this article arrives is that the question should not be asked that way. The right question is #{strong[where and to whom]} the credential will be presented. Table 3 gives a practical starting point for common situations; these are tendencies, not strict rules.

#tablo([#{strong[Table 3.]} Format tendencies by use case.], (33fr, 19fr, 48fr), ([Use case], [Leading format], [Rationale],), (
  ([Identity data (PID), EU-compatible wallet], [SD-JWT VC and mdoc together], [the two encodings required by the EU regulation],),
  ([Presentation at the till, at the door, at the roadside], [mdoc], [proximity communication defined in the standard; no internet needed],),
  ([Online presentation on a website], [SD-JWT VC (or mdoc)], [fit with web tools; the browser interface can carry both],),
  ([Diploma, transcript, micro-credential], [W3C VC and SD-JWT VC], [the shared vocabularies of the education ecosystem rest on the W3C model; SD-JWT VC profile for the EU wallet],),
  ([Short-lived ticket, entry pass], [SD-JWT VC or mdoc], [small, quickly verified, may not be device-bound],),
  ([Cross-border, many issuers], [depends on agreement on a profile], [schema and trust list alignment matter more than the format],),
))

The last row of the table is perhaps the most practical lesson of this article. Whether a credential can cross a border is often determined not by the format but by whether the fields inside the format are used with a shared meaning, and whether the institution that made the signature is on a list the other side trusts. Two countries may use the same format and still not understand each other’s credentials; or they may use different formats and still verify each other easily because they have agreed on a shared profile and trust list.

= Limits and Open Questions

#{strong[Multiplicity of formats.]} Three formats, each with more than one option within it (especially the securing methods of the W3C model), place a considerable implementation burden on wallets, issuers and verifiers. It is not enough for a verifier to say "I accept verifiable credentials"; it has to say which format, which profile and which signature algorithm it accepts. The profiles of ETSI and the OpenID Foundation are trying to narrow these options; but translation between formats is not always lossless.

#{strong[Semantic alignment.]} Even if two institutions use the same format, their credentials will not understand each other if they do not use fields such as "degree" or "graduation date" with the same meaning. For verifiable credentials to really work across borders, agreement is needed on #{strong[schemas]} and #{strong[vocabularies]} more than on formats. This is slow-moving work, more about governance than technology.

#{strong[The signature also carries linkability.]} In all three formats described in this article the issuer’s signature is the same every time the credential is presented. If Aynur presents the same credential to two different verifiers, the two verifiers can compare the signatures they hold and realise that they are dealing with the same person. Selective disclosure does not solve this problem; the third article in this series explains why, and the fifth describes the ways to solve it.

#{strong[Freshness and revocation.]} The verifier not asking the issuer is a privacy gain, but it has a price: when a credential is revoked, the verifier learns of it only with the next update of the status list. In offline verification this delay can be even longer. Short-lived credentials and frequent renewal are one solution, but they require more frequent communication between the wallet and the issuer. The details of this balance are in the seventh article in this series.

#{strong[Key loss.]} Holder binding means that when a person loses their phone, their credentials also become unusable. In the EU model the solution is for the person to set up a new wallet and obtain their credentials again; this in turn requires issuers to keep their re-issuance processes easy and fast.

#{strong[The bridge to the real world.]} A verifiable credential is worth as much as the verifier that accepts it. Today most job applications, rental contracts and public transactions still run on PDFs and photocopies. The transition from paper to digital will take a long time; during this period institutions will have to accept both the old and the new way, and people without a wallet must not be excluded.

= Tamga Network in This Picture

Tamga Network, which publishes this article, is designed as a non-profit digital trust network for Türkiye and the Turkic world, built on the EU’s eIDAS 2.0 and EUDI profiles. The three roles described in this article are also the network’s basic model: institutions issue credentials to the person’s wallet, the person shares only the requested fields, and the verifier verifies the credential within seconds without asking the issuing institution.

On the format side, the network takes as its basis the two formats the EU has chosen for PID and EAA: SD-JWT VC and ISO\/IEC 18013-5 mdoc. The network’s open-source packages implement credential issuance, selective disclosure, holder binding and verification in these two formats. The place where the verifier answers the question "is the issuer authorised?" is the signed trust lists published by the network; these lists contain no personal data. The network itself does not operate a wallet; it lists wallets, issuing institutions and verifiers.

= Conclusion

Returning to the three forms of Aynur’s diploma, we see that the difference between them lies not between paper and screen but in #{strong[who can prove what]}. The paper diploma relies on the examiner recognising the seal. The scanned PDF proves nothing and leaves the verifier no choice but to ask the issuer. The verifiable credential, by contrast, answers four questions for the verifier without asking the issuer: Has the credential changed, who signed it, is it still valid, is the presenter its holder?

The answers to these four questions come from different places: the first from the signature, the second from the trust list, the third from the validity dates and the status list, the fourth from holder binding. When evaluating a verifiable credential system, one has to look at whether each of these four sources is sound and whether any of them forces the verifier to ask the issuer.

The question of formats is less divisive than it first appears. The W3C model, SD-JWT VC and mdoc write the same parts in different languages: claims, issuer, type, validity, status, holder key and signature. The European Union’s choice of two formats together for person identification data is an acknowledgement of this: JSON for the web, CBOR for the till and the door. What is really hard is agreeing on the meaning to be written inside these formats and on who the signers are.

In the next article in this series we will take a close look at a question we postponed several times in this article: When Aynur shows only one field of her credential, how do the remaining fields stay mathematically hidden, and where does this concealment fall short?

#heading(level: 1, numbering: none)[References]

#kaynak("1")[Sporny, M., Thibodeau Jr, T., Herman, I., Cohen, G. and Jones, M. B. (Eds.) (2025). #{emph[Verifiable Credentials Data Model v2.0.]} W3C Recommendation, 15 May 2025.]

#kaynak("2")[W3C (2019). #{emph[Verifiable Credentials Data Model 1.0.]} W3C Recommendation, 19 November 2019.]

#kaynak("3")[Fett, D., Yasuda, K. and Campbell, B. (2025). #{emph[Selective Disclosure for JSON Web Tokens.]} IETF RFC 9901, November 2025.]

#kaynak("4")[Terbu, O., Fett, D. and Campbell, B. (2026). #{emph[SD-JWT-based Verifiable Digital Credentials (SD-JWT VC).]} IETF Internet-Draft draft-ietf-oauth-sd-jwt-vc (work in progress; latest draft at the time of access: -26; accessed 11 November 2026).]

#kaynak("5")[ISO\/IEC (2021). #{emph[ISO\/IEC 18013-5:2021 Personal identification — ISO-compliant driving licence — Part 5: Mobile driving licence (mDL) application.]} September 2021.]

#kaynak("6")[ISO\/IEC (2025). #{emph[ISO\/IEC TS 18013-7:2025 Personal identification — ISO-compliant driving licence — Part 7: Mobile driving licence (mDL) add-on functions.]} Second edition, May 2025 (first edition October 2024).]

#kaynak("7")[Jones, M., Bradley, J. and Sakimura, N. (2015). #{emph[JSON Web Token (JWT).]} IETF RFC 7519, May 2015.]

#kaynak("8")[Jones, M., Bradley, J. and Tschofenig, H. (2016). #{emph[Proof-of-Possession Key Semantics for JSON Web Tokens (JWTs).]} IETF RFC 7800, April 2016.]

#kaynak("9")[Bormann, C. and Hoffman, P. (2020). #{emph[Concise Binary Object Representation (CBOR).]} IETF RFC 8949, December 2020.]

#kaynak("10")[Schaad, J. (2022). #{emph[CBOR Object Signing and Encryption (COSE): Structures and Process.]} IETF RFC 9052, August 2022.]

#kaynak("11")[European Parliament and Council (2024). #{emph[Regulation (EU) 2024\/1183 amending Regulation (EU) No 910\/2014 as regards establishing the European Digital Identity Framework.]} Official Journal of the European Union, 30 April 2024.]

#kaynak("12")[European Commission (2024). #{emph[Commission Implementing Regulation (EU) 2024\/2977 laying down rules for the application of Regulation (EU) No 910\/2014 as regards person identification data and electronic attestations of attributes issued to European Digital Identity Wallets.]} 28 November 2024.]

#kaynak("13")[European Commission (2026). #{emph[Commission Implementing Regulation (EU) 2026\/1731 amending Implementing Regulations (EU) 2024\/2977, (EU) 2024\/2979, (EU) 2024\/2980 and (EU) 2024\/2982 as regards applicable standards and specifications.]} 15 July 2026; Official Journal of the European Union, 22 July 2026.]

#kaynak("14")[ICAO (2021). #{emph[Doc 9303: Machine Readable Travel Documents.]} Eighth edition, International Civil Aviation Organization.]

#kaynak("15")[European Parliament and Council (2021). #{emph[Regulation (EU) 2021\/953 on a framework for the issuance, verification and acceptance of interoperable COVID-19 vaccination, test and recovery certificates (EU Digital COVID Certificate) to facilitate free movement during the COVID-19 pandemic.]} 14 June 2021.]

#kaynak("16")[European Commission. "EU Digital COVID Certificate" (information page, commission.europa.eu) and "The European Commission and WHO launch landmark digital health initiative to strengthen global health security." Press release IP\/23\/3043, 5 June 2023.]

#kaynak("17")[Terbu, O., Lodderstedt, T., Yasuda, K., Fett, D. and Heenan, J. (2025). #{emph[OpenID for Verifiable Presentations 1.0.]} OpenID Foundation, 9 July 2025.]

#kaynak("18")[Lodderstedt, T., Yasuda, K., Looker, T. and Bastian, P. (2025). #{emph[OpenID for Verifiable Credential Issuance 1.0.]} OpenID Foundation, 16 September 2025.]

#kaynak("19")[ETSI (2026). #{emph[ETSI TS 119 472-1 V1.2.1: Electronic Signatures and Trust Infrastructures (ESI); Profiles for Electronic Attestation of Attributes; Part 1: General requirements.]} February 2026.]

#kaynak("20")[W3C (2025). #{emph[Securing Verifiable Credentials using JOSE and COSE]} and #{emph[Verifiable Credential Data Integrity 1.0.]} W3C Recommendation, 15 May 2025.]

#heading(level: 1, numbering: none)[Reading list: Start here]

+ #{strong[W3C, #{emph[Verifiable Credentials Data Model v2.0]}, Sections 1 and 3.]} The introduction and core concepts sections explain the three roles and the parts of a credential with diagrams; they can be read without going into technical detail.
+ #{strong[IETF, RFC 9901 (SD-JWT), Sections 1 and 4.]} The purpose of the method and the steps on the issuer side, explained with short examples.
+ #{strong[EU Digital COVID Certificate technical specifications (eHealth Network).]} A short and instructive example for seeing how a signed credential and trust list system that worked at mass scale was built.
+ #{strong[Annex to Implementing Regulation 2026\/1731, Section 4.]} How EU person identification data is encoded field by field in SD-JWT VC and mdoc; the most concrete way to compare the two formats on the same data.
+ #{strong[OpenID for Verifiable Presentations 1.0, Appendix B.]} Format definitions showing how different credential formats are carried in the same protocol.

#heading(level: 1, numbering: none)[Appendix A — Glossary]

The terms used in this article, in the sense in which they are used here. Where a term is an abbreviation, its expansion is given in the first column.

#tablo([#{strong[Table A.1.]} Glossary of terms.], (20fr, 48fr), ([Term], [Meaning],), (
  ([Apostille], [International certification confirming that the signature and seal on a document belong to a competent authority],),
  ([Base64URL], [An encoding that converts binary data into text that can be carried safely in web addresses],),
  ([CBOR (Concise Binary Object Representation)], [A format that encodes a JSON-like data model in binary],),
  ([Claim], [A single piece of information said about a subject; consists of a name and a value],),
  ([COSE (CBOR Object Signing and Encryption)], [Structures for signing and encrypting CBOR data],),
  ([Cryptosuite], [In Data Integrity, a package that specifies the signature algorithm and the canonicalization method together],),
  ([Disclosure], [In SD-JWT, the part of a hideable field made up of salt, name and value, carried outside the signature],),
  ([EAA (electronic attestation of attributes)], [Attestations of attributes other than PID (diploma, driving licence, etc.)],),
  ([Embedded proof], [A method in which the signature sits inside the data as a separate field],),
  ([Enveloping proof], [A method in which the data is placed inside a signed envelope],),
  ([Holder binding], [Binding a credential to a key held by its holder, and proving this at every presentation],),
  ([JSON-LD (JSON for Linked Data)], [A JSON method that links field names to shared vocabularies on the internet],),
  ([JWT (JSON Web Token)], [A signed JSON structure made up of a header, a payload and a signature],),
  ([mdoc (mobile document)], [The CBOR-based mobile document format defined in ISO\/IEC 18013-5],),
  ([mDL (mobile driving licence)], [Mobile driving licence],),
  ([MSO (mobile security object)], [In mdoc, the signed object carrying the field digests, the device key and the validity],),
  ([Nonce], [A one-time, unpredictable value generated by the verifier for each transaction],),
  ([Phone home], [The verifier asking the issuer about the credential at every verification],),
  ([PID (person identification data)], [Basic person identification data issued by the state or an institution it has authorised],),
  ([Replay], [Reusing a previously recorded presentation at another time or place],),
  ([Schema], [A document that defines the fields, value formats and meanings of a credential type],),
  ([SD-JWT VC (SD-JWT-based verifiable digital credential)], [A verifiable credential format based on JWTs with selective disclosure],),
  ([Selective disclosure], [Being able to show only the necessary fields of a credential],),
  ([Status list], [A list published by the issuer showing whether credentials have been revoked],),
  ([Verifiable credential], [A credential made up of machine-readable claims, signed by the issuer],),
  ([Verifiable presentation], [A signed structure the holder prepares to present one or more credentials to a verifier],),
))
