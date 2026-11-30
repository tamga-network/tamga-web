// A1 — The Evolution of Digital Identity. ÜRETİLMİŞ DOSYA: Markdown kaynağından md2typ.mjs ile üretilir; elle düzenleme.
// Derleme: powershell -File publications/build.ps1
#import "template.typ": conf, sekil, tablo, kutu, kod, kaynak, formul, adimlar
#let kutu = kutu.with(dil: "en")
#let sekil = sekil.with(dil: "en")

#show: conf.with(
  lang: "en",
  dizi: "Tamga Network Publications",
  baslik: "The Evolution of Digital Identity",
  altbaslik: "From Username to Identity Wallet: Four Eras, Four Trust Models",
  yazar: "Berke Karataş",
  kurum: "Tamga Network",
  tarih: "November 2026",
  surum: "1.0",
  lisans: "© 2026 Berke Karataş. This work is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0): it may be shared and adapted with attribution. https://creativecommons.org/licenses/by/4.0/",
  anahtar: ("digital identity", "authentication", "federation", "OpenID Connect", "self-sovereign identity", "verifiable credential", "eIDAS 2.0", "EUDI Wallet", "level of assurance",),
  atif: "Karataş, B. (2026). The Evolution of Digital Identity: From Username to Identity Wallet: Four Eras, Four Trust Models. Tamga Network Publications, A1. https://tamga.network/files/publications/evolution-of-digital-identity-en.pdf",
  ozet-sayfasi: true,
  kisa-baslik: none,
  icindekiler: true,
  ozet: [
For thousands of years people recognised one another face to face, or by looking at a seal, a letter or a paper issued by a state. The internet broke this order: we cannot see the person we are dealing with, everything they send can be copied without limit, and we transact with millions of people at once. The answers given to this problem over the last sixty years can be grouped into four great eras. In the first era, every system kept its own usernames and passwords. In the second, large identity providers emerged and the "Sign in with Google" button entered our lives. In the third, the self-sovereign identity movement was born, aiming to keep identity in the person’s own hands. In the fourth, states took some of these ideas and combined them with legal guarantees; the eIDAS 2.0 regulation adopted by the European Union in 2024 and the European Digital Identity Wallet are the most comprehensive example of this era.

This article describes these four eras without assuming any prior knowledge. For each era we ask three questions: who issues the identity, who stores it, and who sees what during verification? We do not skip the technical workings either: we explain step by step how passwords are stored, which messages travel back and forth behind the scenes during "Sign in with Google", and why a digital signature cannot be forged. At the end of the article we place the four models side by side, discuss the questions that remain unsolved today, and lay the groundwork for the later parts of this series. This is an English translation of the Turkish original (November 2026).
  ],
)

= Introduction: From a Seal to a Phone

The Turkic peoples living on the steppes of Central Asia used to mark their herds and belongings with signs called #{emph[tamga]}. A tamga on a horse’s rump told, at first glance and without any need for words, which tribe the horse belonged to. The same signs were carved into rocks, gravestones and coins. A tamga looks like nothing more than a simple mark, but it carries a very powerful idea: #{strong[a sign that everyone in a community recognises gives you reliable information about someone you do not know.]} You may not know the owner of the horse, but you know the tamga; and because you trust the tamga, you trust whom the horse belongs to.

Digital identity, the subject of this article, is at its core a modern answer to the same question. How does a website know that the person in front of it really is that person? How does a university tell that a diploma coming from another country is not fake? How does a bank verify the identity of someone who wants to open an account without asking them to come to a branch? And perhaps most importantly: how is the person’s information protected from being shared more than necessary while all this is going on?

In the physical world the answers to these questions settled over centuries. We show our national identity card; the officer looks at the photo and at our face, and tells from the hologram and the texture that the card is not fake. We hand over the original of our diploma or a notarised copy. People look at the handwritten signature and the seal at the bottom of an official letter. All of these methods rest on three things: the document being #{strong[physically hard to forge]}, the transaction taking place #{strong[face to face]}, and the institution that issued the document being #{strong[known to everyone]}.

In the digital world all three of these pillars collapse at once. A file, a photo, a PDF can be copied endlessly and perfectly; there is no difference at all between the copy and the original. Most transactions are not face to face; we do not see the other party, and often there is not even a human on the other side, only a server. And we do business at the same time with millions of institutions and people all over the world who have never met one another. In a famous cartoon published in #{emph[The New Yorker]} in 1993, a dog sitting at a computer says to another dog beside it: #{emph["On the Internet, nobody knows you’re a dog."]} \[1\] Nearly all of the work done in the field of digital identity for more than thirty years can be read as an effort to solve the problem this cartoon points to.

In this article we tell the story of that effort in four eras (Figure 1):

+ #{strong[The island (silo) era]} — the era in which every system kept its own user accounts and passwords.
+ #{strong[The federation era]} — the era in which identity was concentrated in large providers, the era of "Sign in with Google".
+ #{strong[The self-sovereign identity era]} — the movement that aimed to move identity into the person’s own wallet.
+ #{strong[The era of state-backed identity wallets]} — the era in which these ideas were combined with legal guarantees, the one we live in today.

#sekil(1, [The four eras of digital identity (with approximate dates)], "figures/a1-en/sekil-1.svg", yarim: false)

As we describe these eras we will ask the same three questions in each of them, because the shortest way to understand an identity system is to look at the answers it gives to these three questions:

- #{strong[Who issues the identity?]} Who says that a piece of information is true?
- #{strong[Who stores the identity?]} Where does the information sit, and under whose control?
- #{strong[Who sees what during verification?]} When a person introduces themselves somewhere, who learns about the transaction?

We should begin with a caveat: these eras did not replace one another. Today we still log in to many sites with a username and password, and we still press the "Sign in with Google" button. The eras were added on top of one another like the floors of a building. Each new floor tried to solve a problem the previous one could not, and often brought new problems of its own.

The plan of the article is as follows. Section 2 defines the basic concepts of digital identity without assuming any prior knowledge. Sections 3–7 describe the four eras in order; Section 6 covers self-sovereign identity and Section 7 the European Union’s new model. Section 8 discusses levels of assurance, Section 9 compares the four models, and Section 10 the questions that are still open. Section 11 briefly describes where Tamga Network, the publisher of this article, stands in this picture. Appendix A contains a glossary of the terms used in the article.

= Basic Concepts: What Do We Mean by "Identity"?

In everyday language, "identity" usually brings to mind the card in our wallet. In the field of digital identity, however, this single word covers several concepts that are close to one another but different. Separating these concepts from the start makes the rest of the article much easier to follow. Let us proceed with an example.

#kutu("ornek", [Aynur’s story])[
Aynur is a student who has completed her bachelor’s degree in Baku and wants to do a master’s degree in Istanbul. To apply, she has to submit her identity document, diploma, transcript and language certificate to the university. The university, in turn, wants to be sure that these documents are genuine, that they belong to Aynur, and that the person applying really is Aynur. Throughout this article we will look at how Aynur’s application would play out differently in each era.
]

== Entity, identity and attribute

An #{strong[entity]} is the thing whose identity we are talking about: a person, an institution, a device or a piece of software. Aynur is an entity; so is the university.

An #{strong[attribute]} is a single piece of information about an entity: Aynur’s name, date of birth, nationality, the programme she graduated from, her grade point average. Some attributes hardly ever change (date of birth), some change over time (address), and some are a status granted by an institution (being a student, a driving licence category).

An #{strong[identity]} is the set of an entity’s attributes in a particular context. The most important part of this definition is the phrase "in a particular context". Aynur’s identity for the university consists of her name, her diploma and her grades; her identity for her bank consists of her name, her identity number and her income; and her identity for a social media site is perhaps just a nickname and a profile photo. So a person does not have a single identity; they have #{strong[many partial identities]} that change with context. A well-designed identity system keeps these contexts apart; a badly designed one merges them all into a single file.

== Identifier

An #{strong[identifier]} is a value used to distinguish an entity from others within a particular system: a national identity number, a student number, an email address, a username. An identifier is an attribute, but a special one; its job is not to give information but #{strong[to distinguish]}.

An important property of identifiers is their #{strong[scope]}. A student number is meaningful only within that university. Türkiye’s national identity number, by contrast, is the same across the whole country and in every institution. Identifiers with a broad scope are practical, but they come at a price: they make it very easy to combine the records held by different institutions, that is, to gather a person’s partial identities from different contexts into a single profile. We will return to this topic in detail under the name of #{emph[linkability]} in the fifth article in this series.

== Credential

A #{strong[credential]} (in everyday terms, a #{emph[document]}) is a record that carries what an institution says about an entity and that has been endorsed by that institution. An identity card, a diploma, a driving licence, a passport and a medical report are credentials of the physical world. The most important feature of a credential is #{strong[the separation between the one who issues it and the one who uses it]}: the university issues the diploma, but it is the graduate who uses it in a job application and the employer who examines it. We will return to this three-way structure often.

== Authentication and authorisation

#{strong[Authentication]} is answering the question "are you really who you claim to be?" When you tell a system "I am Aynur", the system checking this is authentication.

#{strong[Authorisation]} is the second question, asked after identity has been verified: "Fine, but is this person allowed to do this?" Aynur logging in to the university system is authentication; her being able to see her own grades but not anyone else’s is authorisation. The two concepts are often confused, but they need to be kept apart, because, as we will see in the federation era, many technologies were in fact designed for authorisation and only later came to be used for authentication as well.

Authentication traditionally relies on three kinds of evidence, called #{strong[authentication factors]}:

#tablo([#{strong[Table 1.]} Authentication factors.], (15fr, 25fr, 24fr, 29fr), ([Factor], [Meaning], [Examples], [Weakness],), (
  ([Something you know], [A secret only the person knows], [password, PIN, security question], [forgotten, guessed, stolen, reused on other sites],),
  ([Something you have], [An object only the person holds], [phone, smart card, security key], [lost, stolen],),
  ([Something you are], [A feature of the person’s body], [fingerprint, face, iris], [cannot be changed; once leaked, leaked forever],),
))

Using two or more factors of different kinds together is called #{strong[multi-factor authentication]}. Logging in to your bank’s app with your fingerprint is in fact two factors: your fingerprint (something you are) and a key that the fingerprint unlocks only on your phone (something you have).

== Roles: issuer, holder, verifier

There are three roles in the life of a credential, and these three roles will appear in every article in this series:

- #{strong[Issuer]}: the institution that issues the credential and vouches for the accuracy of the information in it. Aynur’s university in Baku, which issued her diploma.
- #{strong[Holder]}: the person who carries the credential and presents it when needed. Aynur.
- #{strong[Verifier]} or #{strong[relying party]}: the institution that examines the credential and makes a decision based on it. The university in Istanbul.

#sekil(2, [The three roles of a credential], "figures/a1-en/sekil-2.svg", yarim: true)

The dashed line in Figure 2 represents one of the most important questions of this article: #{strong[does the verifier have to ask the issuer in order to tell that the credential is genuine?]} In the physical world it usually does not; it looks at the diploma, the seal and the signature and decides. But if it is suspicious, it writes to the university the person graduated from. In the digital world the answer to this question makes a very big difference for privacy. If the verifier asks the issuer every time, the issuing institution learns #{strong[to whom and when]} Aynur showed her credential. In the literature this is called the "phone home" problem. We will return to this question each time as we describe the four eras.

= From the Physical to the Digital World: Why Did the Three Pillars of Trust Collapse?

Before turning to the history of digital identity, it is worth thinking in a little more detail about why the order of the physical world works so well and why it cannot be carried over to the digital world as it is. All the technologies in the field of digital identity are in fact trying to build the digital counterpart of the following three pillars of the physical world.

#{strong[The first pillar: difficulty of forgery.]} The watermarks, special inks, holograms and embedded chips in a passport serve a single purpose: to make copying the document more expensive than whatever copying would gain. Forgery is not impossible, but it is hard, costly and can be spotted by a careful eye. In the digital world, however, a copy of a file is #{strong[bit-for-bit identical]} to the original. A scanned PDF of a diploma can be altered in minutes with a photo-editing program, and no eye can tell that it was altered. So in the digital world the difficulty of forgery cannot come from the physical make-up of the document; it has to come from somewhere else, from mathematics. That mathematics is called #{strong[cryptography]}, and the tool from it that we use for this job is called the #{strong[digital signature]} (described in detail in Section 6.3).

#{strong[The second pillar: face-to-face presence.]} When you hand your identity card to a bank teller, the teller checks two things at once: whether the card is genuine and whether the photo on the card belongs to the person standing in front of them. In other words, the teller verifies both the document and the link between the document and the person. On the internet this link is broken. You can upload a photo of an identity card to a website, but proving that the card is yours is much harder. Digital identity systems build this link by #{strong[binding]} the credential to a device in the person’s hands or to a secret only they know. We will return to this concept in detail under the name #{emph[holder binding]} in the second article in this series.

#{strong[The third pillar: a recognised issuer.]} The value of an identity card comes from the recognition of the state that issued it. Which institution is authorised to issue which document is something everyone in society knows or can easily find out. In the digital world, however, scale breaks this knowledge. There are tens of thousands of universities, hundreds of thousands of companies and millions of websites in the world. How will a verifier know that the digital signature on a credential really belongs to "Baku State University" and that this university really is an institution authorised to issue diplomas? This is perhaps the least discussed yet hardest question of digital identity: the question of #{strong[the source of trust]}. The sixth article in this series is devoted entirely to this question.

#kutu("onemli", [What to remember from this section])[
In the physical world, trust rests on three things: the difficulty of forging a document, the transaction taking place face to face, and the issuer of the document being known to everyone. All digital identity systems try to build the digital counterpart of these three pillars: the #{strong[digital signature]} instead of difficulty of forgery, #{strong[binding the credential to the person or their device]} instead of face-to-face presence, and #{strong[lists of trusted institutions]} instead of a recognised issuer. Each of the four eras built one or more of these three pillars in a different way.
]

= The First Era: Islands and Passwords

== It all began in a time-sharing system

At the beginning of the 1960s computers were huge, expensive and very few in number. A university would have a single computer, and researchers took turns using it. #{strong[CTSS]} (#{emph[Compatible Time-Sharing System]}), developed at the Massachusetts Institute of Technology (MIT), was one of the first systems that let several people use the same computer at the same time from their own terminals. But this new arrangement created a new problem: every user had their own files and an allotted amount of computing time. The system had to know who was sitting at the terminal.

The solution was simple enough to feel very familiar to us today: every user was given a name and a #{strong[password]}. The first passwords in computing history are generally considered to have been used at CTSS in the early 1960s \[2\]. Interestingly, the first known password theft did not take long either: in the spring of 1962 a researcher, in order to use more than his allotted time, found a way to print out the system’s password file \[2\]. So in its very first years the password became both the most basic method of authentication and the most basic security weakness. For more than sixty years this double nature has not changed.

== How is a password stored?

The first systems stored passwords in plain text, that is, as they were, in a file. Anyone who got hold of this file got hold of all the passwords. The solution to this problem came from one of the most basic tools of cryptography: the #{strong[hash function]}.

#kutu("teknik", [What is a hash function?])[
A hash function is a mathematical operation that takes an input of any length and turns it into an output of fixed length. A good hash function has three properties:

+ #{strong[It is one-way.]} Computing the output from the input takes a millionth of a second; finding the input back from the output is practically impossible.
+ #{strong[It reacts strongly to small changes.]} If a single letter of the input changes, the output turns into something completely different.
+ #{strong[It is collision-resistant.]} Finding two different inputs that give the same output is practically impossible.

One of the most widely used hash functions today is SHA-256. For example, the SHA-256 hash of the word "password" is:

#kod("text", "password  →  5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8", baslik: "Example: the SHA-256 hash of the word “password”")

This 64-character string is a kind of fingerprint of the word "password". The same input always gives the same fingerprint; but there is no way to compute the word back from the fingerprint.
]

Thanks to the hash function, the system can store not the password itself but only its hash. When Aynur logs in she types her password; the system computes the hash of this password and compares it with the hash on record. If the two are the same, the password is correct. Someone who steals the file gets only the hashes, not the passwords.

One of the first works to set out this idea systematically is the paper "Password Security: A Case History", published by Robert Morris and Ken Thompson in 1979 \[3\]. While describing how passwords were protected in the Unix operating system, the paper also exposed another problem: people choose guessable passwords. Even if an attacker cannot compute the password back from its hash, they can compute the hashes of a million commonly used passwords in advance and write them into a table. They then look up the stolen hashes in this table. In the example above, the attacker would recognise the hash of the word "password" the moment they saw it, because that hash is in every table.

The solution to this is a method called #{strong[salting]}: a random value, the #{emph[salt]}, is generated for every user, the password is combined with this value before being hashed, and the salt is stored next to the hash. This way, even if two users choose the same password their hashes differ, and precomputed tables become useless. Well-designed systems today add one more step and use special functions that are #{strong[deliberately slow]} (such as bcrypt, scrypt and Argon2) when hashing a password. A delay of a hundred milliseconds that a user would not notice when logging in can stretch the work of an attacker trying billions of passwords to thousands of years.

#sekil(3, [Storing a password salted and hashed, and checking it at login], "figures/a1-en/sekil-3.svg", yarim: false)

== The problems of the island model

Storing passwords securely was great progress. But the real problem was structural rather than technical, and it came fully into view as the internet spread. In this era every website, every application and every institution keeps #{strong[its own user database]}. That is why this is called the #{strong[island]} or #{strong[silo]} model: every system lives on its own island, unaware of the others (Figure 4).

#sekil(4, [The island (silo) model: every service keeps its own user record], "figures/a1-en/sekil-4.svg", yarim: true)

The first consequence of this model for the user is #{strong[password fatigue]}. An average internet user has dozens, perhaps hundreds of accounts. Choosing a separate, strong, impossible-to-remember password for each of them goes against human nature. The result is predictable: people use the same password in many places or repeat it with small changes.

The second consequence is a new kind of attack that this behaviour opens up: #{strong[credential stuffing]}. When a site’s database leaks, attackers take the email and password pairs from it and try them on hundreds of other sites with automated tools. If the database of a small forum that Aynur joined years ago and has since forgotten leaks, her email account, where she used the same password, is put at risk too. So in the island model the security of a system is only as good as the security of the user’s #{strong[weakest island]}.

The third consequence is #{strong[phishing]}. Because the password is the same password whether it is typed into the real site or into a fake one, directing the user to a fake page that looks very much like the real one is enough to steal it. A password is, by its nature, a secret that #{strong[does not know whom it is being told to]}.

The fourth consequence is the accumulation of data. Every island asks the person for their name, surname, date of birth, address and phone number in its own registration form. The same information is stored in dozens of different places with dozens of different levels of security. The person often does not even know where their information is; when their address changes, they cannot keep track of which records have become outdated.

And the fifth, perhaps most fundamental problem: #{strong[in the island model nobody verifies anybody.]} When you register on a site saying "my name is Aynur, I was born in 1999", the site cannot know whether this is true. A password proves only that "the person who opened this account and the person logging in now are the same person", not who that person really is. That is why the island model does not solve the problem of #{strong[reliable identity]} that a bank or a university needs; it only ensures the continuity of an account.

#kutu("ornek", [Aynur in the island era])[
Aynur signs up for the application system of the university in Istanbul with her email address and a new password. She fills in the form and uploads scanned copies of her diploma, transcript and passport. The university cannot tell whether these files are genuine; nobody can see whether a scan has been edited. So Aynur is also asked to send notarised and apostilled originals of her documents by post. A process lasting weeks begins. The only "digital" part of her identity is the password that lets Aynur log in to that system again.
]

== The legacy of the island era today

The island model is still alive and will probably live on for many years. But two developments that strengthen it are worth mentioning. The first is #{strong[two-factor authentication]}, done with one-time codes sent to a phone or with authenticator apps. The second, and far more fundamental, is #{strong[passkeys]}. WebAuthn \[4\], standardised by the W3C in 2019, replaces the password with a cryptographic key pair stored on a phone or computer that #{strong[responds only to the site it is registered with]}. A passkey removes both of the password’s two great weaknesses at once: no secret that could be stolen is stored on the server, and the key gives nothing to a fake site, because it knows which site it is talking to.

Still, passkeys too sit within the island model: they let a site tell you securely "it’s you again", but not "you really are Aynur and this diploma really is yours". To look for an answer to that second question, identity had to be carried beyond the islands.

= The Second Era: Federation and "Sign in with Google"

== The idea: verify identity once, use it everywhere

As the internet became commercial at the end of the 1990s, the problems of the island model multiplied. The idea of a solution was simple: instead of every site verifying the user’s identity separately, let an #{strong[identity provider]} take on this job. The user logs in only to the identity provider, and the other sites ask the identity provider the question "who is this user?" Because they hand over the work of authentication, these sites are called #{strong[relying parties]}: they rely on the word of the identity provider.

This model is called #{strong[federated identity]}, because independent institutions agree on common rules and form a kind of identity union. The most familiar example of the idea is the "Sign in with Google" and "Sign in with Apple" buttons we see on every site today. But federation’s first and strongest field of use was in fact inside organisations: an employee logs in once in the morning and throughout the day reaches their email, the human resources system and the accounting software without typing a separate password for each. This experience is called #{strong[single sign-on]} (SSO).

== A short history

#kutu("tarihce", [The road of federation: from Passport to OpenID Connect])[
#{strong[1999 — Microsoft Passport.]} Microsoft launched a service that let users sign in to Hotmail and partner sites with a single account. Technically it was a pioneer, but it was highly centralised: all identity data was gathered in a single company. Other companies did not trust it; privacy and security criticism prevented it from being widely adopted.

#{strong[2001 — Liberty Alliance.]} In response to Microsoft’s single-centre model, a group of companies, among them Sun Microsystems, formed an alliance to develop open standards under which several identity providers could work together.

#{strong[2005 — SAML 2.0.]} The OASIS standards body published the SAML (#{emph[Security Assertion Markup Language]}) 2.0 standard, which also absorbed the work of the Liberty Alliance \[5\]. SAML is still the backbone of enterprise single sign-on and of university identity federations today.

#{strong[2005 — OpenID.]} Against the heavy standards of the enterprise world, a lightweight, decentralised model for individual users: the person chooses any OpenID provider and uses a web address as their identity. The idea was elegant, but the user experience was hard and it did not catch on.

#{strong[2008 and after — social login.]} Large social networks opened their user bases to other sites. Buttons such as "Connect with Facebook" quickly spread all over the internet.

#{strong[2012 — OAuth 2.0.]} The IETF published the OAuth 2.0 authorisation framework, which allows an application to access a user’s data in another service without learning the user’s password \[6\].

#{strong[2014 — OpenID Connect.]} The OpenID Foundation published OpenID Connect, adding an identity layer on top of OAuth 2.0 \[7\]. This is largely the technology behind the "Sign in with Google" button today.
]

The most interesting lesson in this history is this: the technically best solution did not always win. Microsoft Passport was the first attempt, but it could not spread because nobody wanted to trust a single company. OpenID was elegant but incomprehensible to users. In the end, the winner was a simple button offered by companies that #{strong[already had billions of users]}. In digital identity, what decides adoption is often not the technology but #{strong[where the user already is]}. This lesson also matters for understanding why states stepped in during the fourth era.

== What happens when you press "Sign in with Google"?

To really understand federation, let us take a close look at what happens in the roughly two seconds between the moment you press that familiar button and the moment you are logged in to the site. The flow we will describe is the "authorization code flow", the most common form of OpenID Connect (Figure 5). In the example, Aynur is signing in to a language course’s website with her Google account.

#sekil(5, [Signing in with OpenID Connect: the authorization code flow], "figures/a1-en/sekil-5.svg", yarim: false)

Let us go step by step:

#{strong[1–2. Redirect.]} When Aynur presses the button, the language course site redirects Aynur’s browser to Google’s sign-in page. Several pieces of information are added to the address of this redirect: the site’s registration number at Google (#{emph[client\_id]}), which information the site is asking for (for example name and email; this is called the #{emph[scope]}), the address Aynur will be sent back to when the process is finished, and one-time random values generated for protection against attacks.

#{strong[3–4. Sign-in and consent.]} Aynur is now on Google’s page. If she has signed in to Google before, this step passes unnoticed; if not, she uses her password or her passkey. Google then shows her a consent screen: "The language course site wants to see your name, email address and profile photo." The point to note here is this: #{strong[the language course site never sees Aynur’s password.]} The password is entered only at Google. Compared with the island model this is a big security gain: even if the language course’s database leaks, there is no password there to steal.

#{strong[5\. Return with a code.]} When Aynur gives her consent, Google redirects the browser back to the language course site and appends a short-lived, one-time #{strong[authorization code]} to the address. This code is of no use on its own; it can be used only once, in the next step, within a short time.

#{strong[6–7. Back channel.]} The language course site takes this code and, cutting the browser out, sends it directly, server to server, to Google. While doing so it also proves its own identity (with a secret or a key it received when it registered with Google). Google checks the code and in return gives two things: an #{strong[access token]}, so that the site can later ask Google for information on Aynur’s behalf, and an #{strong[ID token]}, the actual identity credential.

#{strong[8\. Verifying the signature.]} The ID token is in a format called JSON Web Token (JWT) \[8\] and is digitally signed by Google. The site verifies this signature with the key that Google publishes openly. If the signature is valid, the site is sure that the token’s content really came from Google and was not altered on the way, and lets Aynur in.

#kutu("teknik", [Inside an ID token])[
A JWT consists of three parts separated by dots: #{strong[header.payload.signature]}. The header states which signature algorithm was used, the payload carries the actual information, and the signature carries the first two parts signed with Google’s private key. Each part is converted to text with a method called Base64URL so that it can be carried safely over the internet; this is why a JWT looks at first sight like a meaningless string of letters. When the payload is decoded, however, we find something like this (the values are examples):

#kod("json", "{
  \"iss\": \"https://accounts.google.com\",
  \"sub\": \"110169484474386276334\",
  \"aud\": \"language-course-site-client-id\",
  \"iat\": 1793606400,
  \"exp\": 1793610000,
  \"nonce\": \"n-0S6_WzA2Mj\",
  \"email\": \"aynur@example.com\",
  \"email_verified\": true,
  \"name\": \"Aynur …\"
}", baslik: "Example: the decoded payload of an ID token (JWT)")

- #{raw("iss")} (#{emph[issuer]}): who issued the token — Google.
- #{raw("sub")} (#{emph[subject]}): the permanent identifier Google has given this user.
- #{raw("aud")} (#{emph[audience]}): whom the token was produced for — only this site should accept it.
- #{raw("iat")} and #{raw("exp")}: when it was produced and when it will expire (timestamps in seconds). The token is valid for a few minutes or an hour.
- #{raw("nonce")}: the one-time value the site generated in step 2; it prevents the same token from being reused.

Note: this token is a #{strong[verifiable]} record bearing Google’s signature. But it is short-lived and was produced for a single site only. Aynur cannot take it and use it somewhere else. In federation the credential #{strong[passes through]} the person’s hands, but the person does not #{strong[keep]} it; for every sign-in the identity provider produces a new token.
]

== What did federation solve?

Federation solved many of the island model’s heaviest problems. The user protects a single strong account and does not have to juggle dozens of passwords. Small sites are freed from the responsibility of storing passwords, while large identity providers can invest far more in security, detect suspicious sign-ins and spread multi-factor authentication. In the enterprise world, when an employee leaves, closing a single account is enough to cut their access to all systems. Thanks to federations set up between universities, a researcher can log in to the library of a university in another country with their own institution’s account.

More importantly, federation also opened the way to carrying #{strong[verified attributes]}. An identity provider does not just say "this person owns this account"; it can also pass on, signed, information such as "this person’s email is verified" or "this person is a student at this university". States adopted this model too: the #{strong[e-Devlet Gateway]}, Türkiye’s e-government portal, which went into service in 2008, is in essence a state identity provider; the citizen logs in once with an e-Devlet password, an e-signature or a mobile signature and reaches hundreds of public services. National identity infrastructures such as Estonia’s identity card and the digital services tied to it, or India’s Aadhaar system, are likewise built, albeit with different architectures, on models in which a central identity provider answers the questions.

== The price of federation

Federation brought the user convenience, but that convenience had a hidden price. To see this price, let us ask the three questions from Section 2 again.

#{strong[Who issues the identity?]} The identity provider. #{strong[Who stores the identity?]} Again the identity provider. #{strong[Who sees what during verification?]} This is where the problem starts. Look at steps 6 and 7 in Figure 5: every time Aynur signs in, the language course site connects directly to Google. So #{strong[Google learns which site Aynur signed in to, on which day and at what time]}. This is exactly the "phone home" problem we mentioned in Section 2. In federation, the identity provider is like #{strong[a gatekeeper waiting at every door]} of the user’s digital life. There is a single institution that knows which sites Aynur has joined, how often she signs in and at what hours she is active.

This information is very valuable. It is one of the reasons why social login buttons spread so quickly: the company offering the button gains in return rich data about the user’s movements across the internet. Perhaps the most striking example of how such data can be used is the Cambridge Analytica affair, which came to public attention in 2018. According to Facebook’s own statement, the data of about 87 million people had ended up, through a personality quiz app and without those people’s knowledge, in the hands of a political consultancy \[9\]. The affair was not directly a flaw in a sign-in protocol; but it showed everyone that clicking "allow this app" on a platform can open up far more data than the person thinks.

The second price is #{strong[dependence]}. Your identity is in the hands of the identity provider and subject to its rules, not yours. If one day your account is closed for any reason (a wrong automated detection, an alleged rule violation, the company pulling out of a country), you can lose access in an instant to every site you signed in to with that account. Federation replaced the dozens of fragile locks of the island model with #{strong[a single big lock]}. And the key to that lock is not in your hands.

The third price is #{strong[the limited nature of the trust]}. A social network saying "this person’s email is verified" may be enough for a shopping site; but it is not the assurance a bank or a university needs. Social identity providers usually do not verify a person’s real identity; even when they do, they do not do so under legal liability. State identity providers, on the other hand, offer high assurance, but usually #{strong[only in their own country]} and mostly only for public services. A university in Istanbul cannot directly use Aynur’s state identity from Azerbaijan.

#kutu("ornek", [Aynur in the federation era])[
This time Aynur signs in to the university’s application system with her Google account; she does not need to create a new password. But the university learns only her name and email from Google. Nothing has changed regarding her diploma, transcript and passport: again scanned copies, again notarised and apostilled originals, again weeks. Even if her university in Baku runs an identity provider for its own students, the university in Istanbul is not a member of that federation; and even if it were, the university in Baku would know about every application Aynur made.
]

#kutu("onemli", [What to remember from this section])[
Federation made authentication easier and passwords more secure. But it took identity out of the person’s hands and handed it to a large provider, and that provider began to see where the person went at every sign-in. In federation, a credential is not an #{strong[object]} but a #{strong[service]}: the person does not carry it but asks the provider for it again each time.
]

== An interim stop: the Laws of Identity

In the years when federation was on the rise, one of the people who most clearly articulated the limits of this model was a Microsoft engineer. In his 2005 paper #{strong["The Laws of Identity"]}, Kim Cameron listed seven principles that a lasting and widely used internet identity system should follow \[10\]. Read today, these principles look surprisingly current, because they point in advance to almost every topic debated over the next twenty years:

#tablo([#{strong[Table 2.]} Kim Cameron’s seven laws (2005) and their counterparts today.], (5fr, 25fr, 48fr, 38fr), ([\#], [Law], [Meaning], [Where we meet it today],), (
  ([1], [User Control and Consent], [The person should knowingly consent to their information being shared], [consent screen before every sharing in wallets],),
  ([2], [Minimal Disclosure for a Constrained Use], [No more information should be disclosed than a task requires], [selective disclosure (article 3 in this series)],),
  ([3], [Justifiable Parties], [Information should go only to parties with a legitimate place in the transaction], [rejection of the "phone home" problem],),
  ([4], [Directed Identity], [Public identifiers and person-specific identifiers should be kept apart], [site-specific pseudonyms (article 5 in this series)],),
  ([5], [Pluralism of Operators and Technologies], [There should not be a single provider or technology], [multiple wallets, multiple credential formats],),
  ([6], [Human Integration], [The user should be designed in as part of the system], [wallet interface design],),
  ([7], [Consistent Experience Across Contexts], [The person should see what they share in the same way across contexts], [common wallet experience rules],),
))

Cameron’s principles turned into a product Microsoft introduced in 2006 called #{emph[CardSpace]}. CardSpace stored identities on the computer as "cards" and let the user choose which card to show to a site; it was a surprisingly early forerunner of today’s identity wallets. But websites did not adopt it, and in February 2011 Microsoft announced that it would not release a new version of the product. CardSpace’s failure confirmed the lesson of federation’s history once again: the right idea does not spread unless it meets the right time and the right conditions for adoption. Another ten years would have to pass before these ideas returned.

= The Third Era: Self-Sovereign Identity

== The birth of a manifesto

In April 2016 a technologist named Christopher Allen published an essay titled "The Path to Self-Sovereign Identity" \[11\]. Allen divided the history of internet identity into four stages: centralised identity (our island era), federated identity, user-centric identity (Cameron’s ideas and initiatives such as OpenID) and finally the not-yet-built #{strong[self-sovereign identity]} (SSI). In his view, the common problem of the first three stages was that identity always lived #{strong[in someone else’s system]}. The person rented their identity from an institution, and that institution could take it back whenever it wished.

SSI’s core claim was this: #{strong[identity should belong to the person.]} The person should keep their credentials in software under their own control, a #{strong[digital wallet]}; they should decide for themselves to whom, when and how much to show; and a verifier should not have to ask the issuing institution in order to tell that a credential is genuine. Allen made this idea concrete with ten principles: existence, control, access, transparency, persistence, portability, interoperability, consent, minimalisation and protection.

These ideas were not born in a vacuum. In the same years blockchain technology was attracting great interest, and a large part of the SSI movement merged with the idea of moving an identity system’s "source of trust" from a single institution to a decentralised ledger. This merger became a source both of the movement’s energy and, as we will see below, of a large share of its problems.

== The triangle model: issuer, holder, verifier

The real innovation SSI brought was #{strong[truly separating]}, in the digital world, the three roles we defined in Section 2.5. In federation the identity provider was both the issuer and the intermediary of every verification. In SSI these two jobs come apart (Figure 6):

#sekil(6, [The triangle model of self-sovereign identity and how it differs from federation], "figures/a1-en/sekil-6.svg", yarim: false)

+ The #{strong[issuer]} issues a credential once and signs it digitally. For example, Aynur’s university produces Aynur’s diploma as a digital credential, signs it and sends it to Aynur’s wallet.
+ The #{strong[holder]}, Aynur, keeps this credential in her own wallet. The credential is no longer a service but an #{strong[object]} in Aynur’s hands, just like a paper diploma.
+ The #{strong[verifier]} receives the credential from Aynur and, without asking the issuing institution, tells whether it is genuine simply by checking the signature.

In this model the issuing institution #{strong[does not know to whom]} Aynur shows her diploma. The "gatekeeper waiting at every door" of federation has disappeared. The same level of privacy as a paper diploma has been reached, but with the speed of the digital and with resistance to forgery. This is the lasting contribution of the SSI movement, and the systems of the fourth era have adopted this model as it is.

== Digital signatures: building the difficulty of forgery with mathematics

In Section 3 we said that in the digital world the difficulty of forgery cannot come from the physical make-up of a document and has to come from mathematics. Since the whole triangle model rests on this mathematics, it is worth unpacking a little.

A digital signature rests on a method called #{strong[public-key cryptography]}. In this method each party generates a #{strong[key pair]} made up of two keys that are mathematically linked to each other:

- #{strong[Private key]}: stays only with its owner and is never shared with anyone.
- #{strong[Public key]}: can be shared with everyone; in fact everyone needs to know it.

The relationship between these two keys can be thought of as #{strong[a seal and its specimen impression]}. The private key is the seal: only its owner can stamp with it. The public key is a specimen of that seal held by everyone: anyone can compare the impression on a document with this specimen and tell whether the seal is genuine; but nobody can stamp a new seal by looking at the specimen.

Mathematically, the process works like this:

+ #{strong[Signing.]} The issuing institution first takes the hash of the credential’s content (as in Section 4.2). It then puts this hash through a mathematical operation with its private key. The resulting value is the #{strong[signature]}. The signature is attached to the credential.
+ #{strong[Verification.]} The verifier recomputes the hash of the credential’s content itself. It then puts the signature through another mathematical operation with the issuer’s public key. This operation answers yes or no to the question "was this signature, for this hash, produced with the private key that is the partner of this public key?"

#sekil(7, [Producing and verifying a digital signature], "figures/a1-en/sekil-7.svg", yarim: false)

This method has two strengths. First, if even a single letter of the credential is changed, the hash changes and the signature no longer holds; so the credential #{strong[cannot be altered]}. Second, only the holder of the private key can produce the signature; knowing the public key is not enough to produce one. So the credential #{strong[cannot be forged]}. The signature algorithms in wide use today (for example ECDSA, based on elliptic curves) are designed so that such forgery is practically impossible even for the most powerful computers. (How quantum computers might change this picture is the subject of the last article in this series.)

Notice that this is the same mechanism as the signature on the ID token we saw in Section 5.3. The difference lies in #{strong[what]} the signature is placed on and #{strong[for how long]}. In federation Google signed a token that lived for an hour and was meant for a single site. In the triangle model the issuing institution signs a credential that may be valid for years and that the person can take wherever they like.

== Decentralized identifiers and verifiable credentials

To standardise these ideas, the SSI movement developed two basic structures. Both were published within the W3C (#{emph[World Wide Web Consortium]}), which sets the core standards of the web.

A #{strong[Decentralized Identifier]} (DID) \[12\] is an identifier that a person or an institution can create on its own, without depending on any central registration authority (for example a domain name registrar or a government office). A DID looks like this:

#kod("text", "did:example:123456789abcdefghi", baslik: "Example: a decentralized identifier (DID)")

The first part (#{raw("did")}) shows that this is a DID, the second part (#{raw("example")}) which #{strong[method]} it is resolved with, and the third part the unique identifier within that method. When a DID is "resolved", that is, looked up, a #{strong[DID document]} comes out. The most important content of this document is the #{strong[public keys]} belonging to the owner of the identifier. So the DID is SSI’s answer to the question "where does the public key come from?" from Section 6.3: resolve the issuer’s DID, take its public key from there, and verify the signature with it. Different DID methods keep this document in different places: on a blockchain, on a web server, or simply inside the identifier itself.

A #{strong[Verifiable Credential]} (VC) \[13\], in turn, is the standard format of the credential in the triangle model. Its first version was published as a W3C Recommendation in 2019 and its second in 2025. A simplified example can give an idea of what Aynur’s diploma looks like:

#kod("json", "{
  \"@context\": [\"https://www.w3.org/ns/credentials/v2\"],
  \"type\": [\"VerifiableCredential\", \"DiplomaCredential\"],
  \"issuer\": \"did:example:baku-university\",
  \"validFrom\": \"2026-06-30T00:00:00Z\",
  \"credentialSubject\": {
    \"id\": \"did:example:aynur-wallet-key\",
    \"name\": \"Aynur …\",
    \"degree\": \"Bachelor's\",
    \"programme\": \"Computer Engineering\",
    \"graduationDate\": \"2026-06-30\"
  },
  \"proof\": { \"…\": \"the issuer's digital signature\" }
}", baslik: "Example: a simplified W3C verifiable credential (diploma)")

In this structure, #{raw("issuer")} shows who issued the credential, #{raw("credentialSubject")} whom the credential is about and what it says, and #{raw("proof")} the issuer’s signature. The #{raw("id")} field inside #{raw("credentialSubject")} is important: it #{strong[binds]} the credential to a key in Aynur’s wallet. When Aynur presents the credential she also signs with this key, and so proves not only that the credential is true but also that it is #{strong[hers]}. This is the "binding the credential to the person" we mentioned in Section 3 as the digital counterpart of face-to-face presence.

#kutu("ornek", [Aynur in the triangle model])[
When she graduates, Aynur’s university in Baku sends her diploma as a signed digital credential to Aynur’s wallet. The application page of the university in Istanbul shows a QR code; Aynur scans it with her phone, her wallet says "This university wants to see your diploma", and Aynur approves. Within a few seconds the university in Istanbul checks the credential’s signature: the credential has not been altered, it was signed by the university in Baku and it belongs to Aynur. The university in Baku never learns of this transaction. No notary, no post, no weeks.

But one question remains open: how does the university in Istanbul know that the identifier #{raw("did:example:baku-university")} really belongs to that university, and that the university really is a higher education institution authorised to issue diplomas?
]

== Promises and what happened in the field

After 2016 the idea of SSI caused great excitement. Hundreds of start-ups were founded, many governments and international organisations launched pilot projects, and blockchain-based identity networks were set up. Yet in the years since, very few of these projects have made it past the pilot stage into the everyday lives of millions of people. Understanding why is essential for understanding the fourth era.

#{strong[The first reason: the trust question had not been solved.]} The question left open at the end of Aynur’s example was SSI’s weakest point. The technology proved flawlessly that a credential had been signed by a particular DID. But it did not prove who stood behind that DID, nor whether that someone was really authorised. Since anyone could create their own DID, anyone could call themselves "Baku State University". To solve this problem, "trust frameworks" and "governance rules" were developed; but every project had its own framework, and these frameworks did not recognise one another. So a system that was technologically decentralised split, in terms of trust, into new islands.

#{strong[The second reason: blockchain and personal data.]} Many of the first SSI systems wrote identifiers, keys and sometimes the revocation information of credentials to a blockchain. Here the immutability of the blockchain became not an advantage but a problem: Europe’s General Data Protection Regulation (GDPR) and Türkiye’s Personal Data Protection Law (KVKK) give a person the right to request the erasure of their data. Personal data written to an immutable ledger, however, cannot be erased. Even a person’s identifiers, once written to the chain, can be used to link that person’s different transactions to one another. So over time a broad consensus formed that nothing belonging to a person should be written to the chain; but this consensus also opened up the role of the chain in an identity system to debate. (We will return to this topic in detail in the twelfth article in this series.)

#{strong[The third reason: key loss.]} Keeping identity in the person’s own hands has an unavoidable consequence: if the person loses their key, they lose their identity. In federation, when you forget your password you click the "forgot password" link; the identity provider recognises you by other means and gives you your account back. In a pure SSI model there is no such authority. Someone whose phone is lost, stolen or broken can lose all the credentials in it. Solutions such as social recovery and backups were proposed for this; but each of them either made the user experience harder or made the system dependent on some kind of centre again.

#{strong[The fourth reason: chicken and egg.]} A wallet’s value depends on the number of institutions that will issue credentials into it and of verifiers that will accept those credentials. Institutions did not want to issue credentials because nobody used wallets; users did not download wallets because there were no useful credentials in them; and verifiers did not invest in a system that had neither. The lesson we drew from the history of federation applied here too: adoption comes not from the elegance of the technology but from #{strong[where the user already is]}.

#{strong[The fifth reason: the absence of legal standing.]} The signature on a digital diploma may be mathematically correct. But for an employer, a bank or a government office to make a decision based on that credential, the credential also has to be valid #{strong[in law]}. The great majority of SSI projects lacked this legal framework.

#kutu("onemli", [What to remember from this section])[
The self-sovereign identity movement gave digital identity two lasting things: the #{strong[triangle model]} (the issuer not knowing where the credential is presented) and the idea of #{strong[a wallet in the person’s hands]}. But it could not solve the question "whom do we trust?", key loss or legal validity. The technology was ready; what was missing was scale, governance and law.
]

= The Fourth Era: State-Backed Identity Wallets

== Why states?

The three problems SSI could not solve (the source of trust, key loss and legal validity) are in fact problems that states have been solving for centuries. It is the state that determines who is a university and who is authorised to issue diplomas. It is the state that gives a new identity card to a citizen who has lost theirs. And it is the state that defines the legal validity of a document. What is more, states are among the few actors able to bring a system to millions of people.

The entry of states into digital identity was not new, however. As we saw in Section 5.4, many countries had set up national identity providers. The real novelty was that this time states adopted #{strong[the triangle model instead of the federation model]}. The most comprehensive and best documented example of this shift is the European Union.

== eIDAS: Europe’s first step

The European Union’s first major piece of legislation on digital identity is the #{strong[eIDAS Regulation]} (Regulation (EU) No 910\/2014), adopted in 2014 \[14\]. Its name comes from #{emph[electronic IDentification, Authentication and trust Services]}. The regulation addressed two main subjects.

The first was #{strong[electronic identification]}: if a Member State notified the EU of the electronic identification scheme it provides to its citizens, the public services of the other Member States became obliged to recognise that identity. This obligation began on 29 September 2018. For example, a German citizen would be able to log in to an Italian public service with their own country’s electronic identity. To make this possible, every country set up an "eIDAS node"; the nodes were connected to one another to form a cross-border federation.

The second was #{strong[trust services]}: electronic signatures, electronic seals, timestamps, website certificates and the supervision of the organisations providing them. eIDAS made a #{strong[qualified electronic signature]} that meets certain conditions legally equivalent to a handwritten signature throughout the EU. It also required every Member State to publish the supervised trust service providers in its country in a signed #{strong[trust list]} (#{emph[trusted list]} in eIDAS terminology), and the EU to maintain a list of all these lists. This "list of lists" architecture is the foundation of Europe’s answer to the question "whom do we trust?", which we said in Section 6.5 SSI could not solve, and it carries the whole structure of the fourth era (the sixth article in this series).

The electronic identification pillar of eIDAS, however, did not have the expected impact. The notified schemes were mandatory only for public services; the private sector made little use of them. The system was built entirely on the logic of federation and carried all the limitations described in Section 5.5: the person did not carry a credential but was redirected each time to their own country’s identity provider. Only basic identity data (name, surname, date of birth, personal identifier) could be carried; information such as diplomas, driving licences and professional qualifications was out of scope. And many EU citizens were not even aware that the system existed.

== eIDAS 2.0 and the European Digital Identity Wallet

The limits of eIDAS and the ideas of the SSI movement led the European Commission to put forward a new proposal in 2021. After long negotiations, #{strong[Regulation (EU) 2024\/1183]}, commonly known as #{strong[eIDAS 2.0]}, was adopted on 11 April 2024 and entered into force on 20 May 2024 \[15\]. The regulation did not repeal the old eIDAS; it amended and extended it. But the essence of the change it brought was moving Europe’s digital identity model #{strong[from federation to the triangle model]}.

At the centre of the regulation is the #{strong[European Digital Identity Wallet]} (EUDI Wallet). Under the regulation, every Member State must provide at least one wallet to its citizens and residents; this wallet must be ready for use within twenty-four months of the entry into force of the implementing acts, that is, by 24 December 2026. The state may develop the wallet itself, or it may be provided by an organisation that the state has mandated or recognised.

The core principles the regulation introduces can be summarised as follows:

- #{strong[Voluntary and free of charge.]} Using a wallet is not mandatory; a person who does not use one cannot be excluded from any service. The wallet is free of charge for natural persons.
- #{strong[The person’s control.]} The person decides which information is shown to whom. The wallet offers a dashboard showing with whom the person has shared their information, and makes it easier for the person to ask a verifier to delete their data and to report misuse to the data protection authority.
- #{strong[Selective disclosure.]} The person can show not the whole credential but only the part that is needed; for example, not their entire identity card but only the fact "is over 18".
- #{strong[No tracking.]} The wallet provider cannot collect information about where and how the person uses their wallet. The issuing institution does not learn where the credential is presented either. So the privacy promise of the triangle model becomes a legal obligation.
- #{strong[Registered verifiers.]} Institutions that want to request information from the wallet (relying parties) must first register in their own country and declare which information they will request and for what purpose. The wallet can warn the person if an institution asks for more than it has registered.
- #{strong[Mandatory acceptance.]} Besides public services, after a certain transition period, private-sector organisations that are legally required to use strong user authentication (for example banks) and very large online platforms must also accept the wallet if the user so wishes. This is a legal answer to the "chicken and egg" problem of the SSI era.
- #{strong[Certification and open source.]} Wallets are certified by independent bodies; the source code of the wallet application is published under an open-source licence, apart from certain security exceptions.

== The wallet ecosystem: who is who?

eIDAS 2.0 keeps the three roles of Section 2.5 but turns each of them into a legally defined actor, and adds several new roles (Figure 8).

#sekil(8, [The European Digital Identity Wallet ecosystem (simplified)], "figures/a1-en/sekil-8.svg", yarim: false)

#{strong[Person Identification Data]} (#{strong[PID]}) is the identity data that forms the foundation of the wallet: name, surname, date of birth, nationality and so on. Only the state or an organisation mandated by the state can issue PID. It is the first credential loaded when the wallet is set up, and it becomes the basis for proving that the other credentials belong to the person. This solves the problem of #{strong[legal validity]} that SSI could not solve: PID is identity data that bears a state’s signature and is recognised across the EU.

#{strong[Electronic Attestations of Attributes]} (#{strong[EAA]}) are all credentials other than PID: diplomas, driving licences, professional qualifications, membership cards, health information. The regulation divides them into three types according to their level of assurance: #{strong[qualified]} attestations issued by qualified trust service providers (QEAA), attestations issued by a public body on behalf of an authentic source (PuB-EAA) and attestations issued by other institutions (EAA). A qualified attestation, just like a qualified electronic signature, has the same legal effect throughout the EU as its paper counterpart; an attestation issued by a public body carries the same effect (Article 45b).

#{strong[Relying parties]} are the banks, universities, public services and platforms that request information from the wallet. They register, obtain a certificate and present this certificate to the wallet with every request; this way the wallet too can verify who they are. So verification is #{strong[two-way]}: while the verifier verifies the credential, the wallet verifies the verifier.

The #{strong[wallet provider]} is the organisation that develops and operates the wallet application. It produces evidence that lets the wallet say to issuing institutions "I am a certified, trustworthy wallet and my keys are stored in secure hardware". This evidence also brings a framework to SSI’s key loss problem: when a phone is lost, the person sets up a new wallet, obtains their PID again and reloads their credentials; the wallet on the lost phone can be invalidated remotely.

And above them all stands the #{strong[trust infrastructure]}: signed lists that say which institutions may issue PID, which institutions may issue qualified attestations, which wallets are certified and which relying parties are registered. In Section 6.5 we said that SSI could not solve the question "whom do we trust?". The answer of eIDAS 2.0 is to extend the trust list architecture, in operation since the first eIDAS regulation, to these new roles. The verifier learns the issuer’s public key not from a blockchain or a DID but from a trust list signed by a state and included in the EU’s list of lists.

== Technical architecture and standards

The regulation sets the principles and the roles; but for a French wallet to talk to a German bank, or a Spanish university to a Polish student’s wallet, common technical rules are needed. These rules are set by the #{strong[Architecture and Reference Framework]} (#{strong[ARF]}) \[16\], prepared by experts from the Member States at the call of the European Commission, and by a series of #{strong[implementing regulations]} published from the end of 2024 onwards. The ARF is a living document, developed in the open and updated regularly.

Rather than committing to a single technology, the ARF has chosen a set of mature international standards. Their details are the subject of later articles in this series; here we confine ourselves to a general map:

#tablo([#{strong[Table 3.]} The main standards on which the EUDI Wallet is built.], (15fr, 30fr, 48fr, 12fr), ([Layer], [Standard], [What it does], [Covered in this series],), (
  ([Credential format], [#{strong[SD-JWT VC]} (IETF) — JSON Web Token with selective disclosure \[17\]], [A variant of the JWT from Section 5.3 in which fields can be hidden one by one], [Articles 2 and 3],),
  ([Credential format], [#{strong[mdoc]} — ISO\/IEC 18013-5 \[18\]], [Developed for the mobile driving licence; suited to in-person use; binary (CBOR) format], [Articles 2 and 9],),
  ([Issuance], [#{strong[OpenID4VCI]} (OpenID Foundation)], [Protocol for an institution to issue a credential to a wallet], [Article 8],),
  ([Presentation], [#{strong[OpenID4VP]} (OpenID Foundation)], [Protocol for a verifier to request a credential from a wallet], [Article 8],),
  ([In-person presentation], [#{strong[ISO\/IEC 18013-5]}], [Offline presentation over QR, NFC and Bluetooth], [Article 9],),
  ([Revocation], [#{strong[Token Status List]} (IETF)], [Finding out whether a credential has been revoked without asking the issuer], [Article 7],),
  ([Trust], [#{strong[ETSI trusted lists]} (TS 119 612, TS 119 602)], [Signed lists stating which institution is authorised in which role], [Article 6],),
))

What stands out in this table is its relationship to SSI’s two basic structures (DID and W3C VC). As credential formats the ARF has mainly adopted SD-JWT VC and mdoc, and as the source of trust it has chosen trust lists rather than DIDs. The reasons for this are the maturity of these standards, their native support for selective disclosure and their compatibility with existing public key infrastructure. Even so, the W3C VC model continues to be used and discussed in the EU’s large-scale pilot projects, especially in education. So the fourth era has adopted the #{strong[ideas]} of the third, but replaced some of its #{strong[tools]} with others.

To test this architecture in the field, in 2023 the EU launched four #{strong[large-scale pilot]} projects. Joined by hundreds of public bodies, companies and universities, these pilots tested scenarios such as mobile driving licences, opening a bank account, diploma verification, travel, health prescriptions and social security documents in real settings. In this series we will touch from time to time on the lessons learned from these pilots.

#kutu("ornek", [Aynur in the fourth era])[
Once the system of this era is fully in place, Aynur’s experience could be like this: Aynur installs a wallet recognised by her state on her phone and obtains her identity data (PID) by reading her chip-based identity card with the phone or through a government service. When she graduates, her university sends her diploma to her wallet. The university in Istanbul asks Aynur for her diploma and only her name, date of birth and nationality; Aynur’s wallet checks that the university sending the request is a registered institution and is authorised to request this information, and shows this to Aynur. Aynur approves. The university in Istanbul verifies the diploma’s signature with the key of the university in Baku listed in Azerbaijan’s trust list. The university in Baku remains unaware of the transaction. The whole process takes less than a minute.

For countries outside the European Union, an important question still has to be solved before this scenario can happen: neither Azerbaijan’s nor Türkiye’s trust list is in the EU’s list of lists. We will return to this question in Section 10.
]

== Beyond Europe

The fourth era does not belong to Europe alone. The mobile driving licence standard ISO\/IEC 18013-5 has begun to be used in phone wallets in many states of the United States. Many countries around the world are also developing their own digital identity wallets or adding a wallet layer to their existing national identity systems. Some of these countries follow their own path, while a growing number take the EU’s architecture and standards as a reference, because this architecture is open, documented and based on international standards. This creates an important opportunity for countries outside the EU as well: systems that use the same standards are systems that will be able to recognise one another in the future.

= Levels of Assurance: How Sure Do We Need to Be?

Before comparing the four eras, we need to introduce an important concept used to evaluate digital identity systems. Not every transaction requires the same level of trust. An email address is enough to post a comment on a news site; opening a bank account requires an identity verified with official documents; and a transfer of land title requires much more.

To express this difference systematically, #{strong[levels of assurance]} (LoA) are used. eIDAS defines three levels for electronic identification schemes \[14, 19\]:

#tablo([#{strong[Table 4.]} Levels of assurance in eIDAS.], (15fr, 41fr, 48fr, 40fr), ([Level], [Purpose], [How identity must have been verified], [Example use],), (
  ([#{strong[Low]}], [Limited confidence in the claimed identity], [the person’s own statement or a simple check], [signing up for a service, low-risk transactions],),
  ([#{strong[Sub­stantial]}], [Substantial confidence in the claimed identity], [verification against an official document; at least two-factor login], [most public services, many banking transactions],),
  ([#{strong[High]}], [Highest confidence in the claimed identity; aimed at preventing fraud], [verification in person or with equivalent security; keys protected by hardware that cannot be copied], [qualified signatures, PID, high-risk public transactions],),
))

These levels measure two different things together: #{strong[how firmly was the person’s identity verified at the outset?]} (for example in person, or merely on their own statement) and #{strong[how firmly is the person recognised at each login?]} (for example with a password only, or with a key stored in secure hardware). In the United States, NIST’s digital identity guidelines SP 800-63 \[20\] measure these dimensions separately: identity assurance level (IAL), authenticator assurance level (AAL) and federation assurance level (FAL).

Levels of assurance are also a useful lens for comparing the four eras. The island model usually stays at the low level, because nobody verifies anybody. Social federation is mostly low as well. State identity providers can reach substantial or high, but usually only in their own country. Pure SSI systems are as reliable as the content of the credential; but because the question "who issued the credential?" is unsolved, no level of assurance can be defined. The PID of the EUDI Wallet, by contrast, is required by the regulation to be at the #{strong[high]} level; this is one of the most distinctive differences of the fourth era.

= Comparing the Four Models

We can now place the four eras side by side. Table 5 brings together the three questions we asked at the beginning of the article and a few additional criteria.

#tablo([#{strong[Table 5.]} Comparison of the four digital identity models.], (21fr, 14fr, 18fr, 18fr, 27fr), ([Criterion], [Island (silo)], [Federation], [Self-sovereign identity], [State-backed wallet (EUDI)],), (
  ([Who issues the identity?], [each service itself (often the person’s own statement)], [identity provider], [any issuer], [authorised, listed issuers],),
  ([Who stores the identity?], [each service separately], [identity provider], [the person, in their wallet], [the person, in their wallet],),
  ([Does the issuer learn of verification?], [— (no issuer)], [#{strong[yes]}, at every sign-in], [no], [no (legal obligation)],),
  ([Is the credential an object or a service?], [account], [service], [object], [object],),
  ([Source of trust], [none], [reputation of the identity provider], [DID \/ blockchain \/ trust framework], [trust lists signed by states],),
  ([Selective disclosure], [none], [limited (scope on the consent screen)], [yes], [yes (mandatory)],),
  ([Legal validity], [none], [limited], [mostly none], [yes (qualified attestations and PID)],),
  ([Loss of key or account], [password reset], [provider recovers it], [unsolved], [obtain PID again and reload credentials],),
  ([Level of assurance], [low], [low – high], [undefined], [high (PID)],),
  ([Scale and adoption], [universal], [very high], [low], [rising with legally mandated acceptance],),
  ([Main risk], [leaks, password reuse], [tracking, dependence], [uncertain trust, key loss], [over-identification, platform dependence (Section 10)],),
))

There are a few points to keep in mind when reading the table.

First, the transition between the eras is not #{strong[linear progress]}. Each model gained something while losing something else. Federation brought convenience but cost privacy. SSI brought back privacy and the person’s control but remained weak on trust and legal validity. State-backed wallets are trying to strike this balance; but, as we will see in Section 10, they carry risks of their own.

Second, the models do not replace one another; they #{strong[complement one another]}. Even in a world where the EUDI Wallet is widespread, we will go on using a username and password (or a passkey) to comment on a news story, because high assurance is not needed there and we do not want to show our identity. We will still log in to company systems through federation. The wallet itself can even be used together with an identity provider: a site can verify a person once with the PID in their wallet and open an account of its own for them. The right question is not "which model is best?" but #{strong["which model is enough for this job, and which is more than necessary?"]}

Third, the row "does the issuer learn of verification?" is something like a summary of the privacy history of digital identity. In the island model the absence of an issuer was a shortcoming; in federation the issuer seeing everything was a danger; in the triangle model the issuer seeing nothing is a design goal. In the fourth era this goal has ceased to be a technology choice and has become #{strong[a legal obligation]}.

= Limits and Open Questions

The fourth era is the most comprehensive undertaking in the history of digital identity. But no technology or regulation solves every problem; and some problems it solves only by creating new ones. In this section we list the open questions that we will return to again and again throughout this series.

#{strong[Over-identification.]} As long as showing one’s identity is a chore, institutions avoid asking for it unless it is really needed. But once requesting identity data from a wallet comes down to a single tap, the tendency to ask for identity even when it is not needed may grow. Services that used to be used anonymously may start asking for identity "since it is easy anyway". The regulation tries to limit this risk by requiring relying parties to register and to declare in advance the information they may request. But who decides, and how, whether an institution #{strong[has the right to request]} a piece of information will remain one of the hardest questions in practice.

#{strong[Linkability.]} The triangle model prevents the issuer from learning where a credential is presented. But two different verifiers that have seen the same credential could get together, compare notes and, by recognising the same signature or the same key, realise that they have been dealing with the same person. There are solutions to this problem, such as single-use copies of credentials, site-specific pseudonyms and zero-knowledge proofs; but each has a price. The fourth and fifth articles in this series are devoted to this topic.

#{strong[The digital divide.]} The wallet is designed for people who have a smartphone, can use it and have access to a secure phone. For older people, people with disabilities, the poor and those with low digital literacy, the wallet may be an obstacle rather than a convenience. The regulation’s principles of voluntariness and non-discrimination acknowledge this risk; but whether a service is really offered with equal quality to those who do not use a wallet is a question that has to be monitored in practice.

#{strong[Platform dependence.]} Wallets run on smartphones, and almost all of the world’s smartphones use the operating system of one of two companies. The security of the wallet rests to a large extent on these operating systems’ secure hardware and device attestation services. That a system set up to avoid handing identity over to big companies, as happened in the federation era, should become dependent on the same companies again at another layer is a paradox that deserves reflection.

#{strong[State power.]} A state-backed wallet carries the state’s power to define identity into the digital world. Where the rule of law is strong, this is a safeguard; where it is weak, it risks turning into a tool of surveillance. The regulation’s principles, such as the wallet provider not being able to see the person’s transactions and the open-source requirement, are important technical safeguards against this risk. But it should not be forgotten that technical safeguards are meaningful only within a legal order that protects them.

#{strong[Cross-border recognition and countries outside the EU.]} eIDAS 2.0 ensures that the wallets of 27 countries recognise one another within the EU. But what about countries outside the EU? The regulation provides ways for the trust services and identity systems of third countries to be recognised under certain conditions; but these are long, complex processes that require political negotiation. For the mobility of students, workers or entrepreneurs stretching from Azerbaijan to Türkiye, as in Aynur’s example, or from Kazakhstan to Uzbekistan, there is not yet a common trust infrastructure. Each country of the Turkic world has its own strong e-government and identity systems; but getting these systems to recognise one another and to talk to the EU in a compatible way requires a separate effort. The thirteenth article in this series will be devoted to this topic.

#{strong[Fast-changing standards.]} Some of the standards in Table 3 are still under development. The design choices a wallet or a verification system makes today may have to be updated within a few years in the face of revised standards. For early adopters this is both a cost and an opportunity to contribute to the development of the standards.

= Tamga Network in This Picture

This series of articles is published by Tamga Network. So that readers know from which perspective the authors write, it is right to explain this position briefly.

Tamga Network is designed as a non-profit digital trust network for Türkiye and the Turkic world. It aims to make the model of the fourth era described in this article, that is, the European Union’s eIDAS 2.0 and EUDI architecture, applicable to countries that are not members of the European Union. Of the roles described in Section 7.4, the network publishes the #{strong[signed trust lists]} that say who the issuing institutions and the wallets are, and it defines the rules of this ecosystem in an open framework document. Institutions issue credentials to the person’s wallet; the person shares only the requested fields; and the verifier verifies the credential within seconds without asking the issuing institution. The trust lists contain no personal data. The network does not itself operate a wallet; it lists the wallets, the issuing institutions and the verifiers.

So Tamga Network is an initiative trying to produce an answer, compatible with the EU’s own standards, to one of the last questions left open in Section 10 of this article: a #{strong[common trust infrastructure among countries outside the EU]}. It takes its name from the sign described at the beginning of the article, the one that everyone in a community recognises and that gives reliable information about someone you do not know.

= Conclusion

Over more than sixty years, digital identity has travelled a long road, from the password file of a time-sharing computer to wallets that bear the signatures of states and sit in the person’s pocket. Each stop on this road tried to solve the problem of the one before.

In the island era every system lived on its own island; users carried the burden of dozens of passwords, and nobody could really verify anybody. Federation handed this burden over to the large identity providers; but in return it created a gatekeeper waiting at every door of the person’s digital life. The self-sovereign identity movement gave the credential back to the person and built the triangle model, in which the issuer does not learn where the credential is presented; but it left the question "whom do we trust?" unanswered. In the fourth era, states gave an answer to this question by combining the triangle model with their own trust lists and legal guarantees.

Perhaps the most important lesson to be drawn from this story is this: digital identity is at bottom not a technology problem but a problem of #{strong[trust]}. Technology can prove flawlessly that a credential has not been altered and who signed it. But technology alone cannot decide who the signer is, whether that signer is authorised to issue that credential, and whether the institution seeing the credential has the right to ask for that information. These decisions rest on a society’s shared rules, institutions and law. The power of the tamga on the steppe, too, came not from the mark itself but from everyone recognising that mark.

In the later parts of this series we will look closely at each of the concepts introduced here in broad outline: the internal structure of verifiable credentials, the mathematics of selective disclosure, zero-knowledge proofs, unlinkability, trust lists, revocation mechanisms, the protocols for issuing and presenting credentials, and what all of this means for the Turkic world.

#heading(level: 1, numbering: none)[References]

#kaynak("1")[Steiner, P. (1993). "On the Internet, nobody knows you’re a dog." #{emph[The New Yorker]}, 5 July 1993.]

#kaynak("2")[McMillan, R. (2012). "The World’s First Computer Password? It Was Useless Too." #{emph[Wired]}, 27 January 2012.]

#kaynak("3")[Morris, R. and Thompson, K. (1979). "Password Security: A Case History." #{emph[Communications of the ACM]}, 22(11), 594–597.]

#kaynak("4")[W3C (2019). #{emph[Web Authentication: An API for accessing Public Key Credentials, Level 1.]} W3C Recommendation, March 2019.]

#kaynak("5")[OASIS (2005). #{emph[Assertions and Protocols for the OASIS Security Assertion Markup Language (SAML) V2.0.]} OASIS Standard, March 2005.]

#kaynak("6")[Hardt, D. (Ed.) (2012). #{emph[The OAuth 2.0 Authorization Framework.]} IETF RFC 6749.]

#kaynak("7")[Sakimura, N., Bradley, J., Jones, M., de Medeiros, B. and Mortimore, C. (2014). #{emph[OpenID Connect Core 1.0.]} OpenID Foundation, 25 February 2014.]

#kaynak("8")[Jones, M., Bradley, J. and Sakimura, N. (2015). #{emph[JSON Web Token (JWT).]} IETF RFC 7519.]

#kaynak("9")[Schroepfer, M. (2018). "An Update on Our Plans to Restrict Data Access on Facebook." Meta Newsroom, 4 April 2018.]

#kaynak("10")[Cameron, K. (2005). #{emph[The Laws of Identity.]} Microsoft Corporation, May 2005.]

#kaynak("11")[Allen, C. (2016). "The Path to Self-Sovereign Identity." #{emph[Life With Alacrity]}, 25 April 2016.]

#kaynak("12")[W3C (2022). #{emph[Decentralized Identifiers (DIDs) v1.0.]} W3C Recommendation, 19 July 2022.]

#kaynak("13")[W3C (2025). #{emph[Verifiable Credentials Data Model v2.0.]} W3C Recommendation, 15 May 2025.]

#kaynak("14")[European Parliament and Council (2014). #{emph[Regulation (EU) No 910\/2014 on electronic identification and trust services for electronic transactions in the internal market (eIDAS).]} Official Journal of the European Union, L 257, 28 August 2014.]

#kaynak("15")[European Parliament and Council (2024). #{emph[Regulation (EU) 2024\/1183 amending Regulation (EU) No 910\/2014 as regards establishing the European Digital Identity Framework.]} Official Journal of the European Union, 30 April 2024.]

#kaynak("16")[European Commission and eIDAS Expert Group. #{emph[European Digital Identity Wallet — Architecture and Reference Framework (ARF).]} github.com\/eu-digital-identity-wallet (living document; the version consulted is the latest one at the article’s publication date).]

#kaynak("17")[Fett, D., Yasuda, K. and Campbell, B. (2025). #{emph[Selective Disclosure for JSON Web Tokens.]} IETF RFC 9901, November 2025. See also: #{emph[SD-JWT-based Verifiable Credentials (SD-JWT VC)]}, IETF OAuth Working Group draft.]

#kaynak("18")[ISO\/IEC (2021). #{emph[ISO\/IEC 18013-5:2021 Personal identification — ISO-compliant driving licence — Part 5: Mobile driving licence (mDL) application.]}]

#kaynak("19")[European Commission (2015). #{emph[Commission Implementing Regulation (EU) 2015\/1502 on setting out minimum technical specifications and procedures for assurance levels for electronic identification means.]}]

#kaynak("20")[Grassi, P. A., Garcia, M. E. and Fenton, J. L. (2017). #{emph[Digital Identity Guidelines.]} NIST Special Publication 800-63-3, June 2017. (Fourth revision: SP 800-63-4, July 2025.)]

#heading(level: 1, numbering: none)[Reading list: Start here]

For a reader new to the subject, five sources to read after this article:

+ #{strong[Kim Cameron, #{emph[The Laws of Identity]} (2005).]} Short, plain and still valid twenty years later. The best starting point for understanding what the "right" question is in digital identity.
+ #{strong[Christopher Allen, #{emph[The Path to Self-Sovereign Identity]} (2016).]} The manifesto of the SSI movement; also one of the sources of the periodisation in this article.
+ #{strong[W3C, #{emph[Verifiable Credentials Data Model v2.0]} — introductory sections.]} The first sections of the standard explain the triangle model and the basic concepts with examples; they can be read without going into technical detail.
+ #{strong[The recitals of Regulation (EU) 2024\/1183.]} The recitals at the beginning of the regulation are far more readable than the articles and explain in the EU’s own words what it intends with the wallet.
+ #{strong[The "Introduction" and "Ecosystem" sections of the EUDI ARF.]} The official definitions of the roles in Section 7.4 and the relationships between them.

#heading(level: 1, numbering: none)[Appendix A — Glossary]

The terms used in this article, in the sense in which they are used here.

#tablo([#{strong[Table A.1.]} Glossary of terms.], (18fr, 48fr), ([Term], [Meaning],), (
  ([ARF (Architecture and Reference Framework)], [The technical architecture and reference framework of the EU digital identity wallet],),
  ([Attribute], [A single piece of information about an entity],),
  ([Authentication], [Answering the question "are you who you claim to be?"],),
  ([Authorisation], [Answering the question "is this person allowed to do this?"],),
  ([Credential], [A record, endorsed by an institution, carrying what that institution says about a person],),
  ([Decentralized identifier (DID)], [An identifier created without depending on a central registration authority],),
  ([EAA \/ QEAA \/ PuB-EAA], [(Qualified \/ public body) electronic attestation of attributes: attestations other than PID and their assurance types],),
  ([Federated identity], [The model in which authentication is delegated to an identity provider],),
  ([Hash function], [An operation that produces an irreversible, fixed-length fingerprint from an input],),
  ([Holder], [The person who carries and presents the credential],),
  ([ID token], [In OpenID Connect, a short-lived identity record signed by the identity provider],),
  ([Identifier], [A value that distinguishes an entity from others within a particular system],),
  ([Identity], [The set of an entity’s attributes in a particular context],),
  ([Identity provider (IdP)], [In federation, the institution that authenticates users],),
  ([Island (silo) model], [The model in which every service keeps its own user records],),
  ([Issuer], [The institution that issues the credential and vouches for its content],),
  ([Level of assurance (LoA)], [A measure of how far a claimed identity can be trusted],),
  ([Passkey], [A cryptographic key that replaces the password and responds only to the site it is registered with],),
  ([Phishing], [Directing the user to a fake page in order to steal their information],),
  ([PID (person identification data)], [The basic personal identity data issued by the state or an institution it has mandated],),
  ([Private key], [The half of a key pair that stays only with its owner; used to produce signatures],),
  ([Public key], [The half of a key pair shared with everyone; used to verify signatures],),
  ([Public-key cryptography], [A method of signing and encryption using pairs made up of a private and a public key],),
  ([Salt], [A random, user-specific value combined with the password before hashing],),
  ([Selective disclosure], [Being able to show only the needed part of a credential],),
  ([Self-sovereign identity (SSI)], [The model in which identity is kept in the person’s own wallet],),
  ([Single sign-on (SSO)], [Logging in once and gaining access to many systems],),
  ([Trust list (trusted list)], [A signed official list stating which institution is authorised in which role],),
  ([Verifiable credential (VC)], [A credential digitally signed by the issuer that can be verified],),
  ([Verifier, relying party], [The institution that examines the credential and makes a decision based on it],),
))
