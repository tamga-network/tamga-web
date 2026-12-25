---
title: What Tamga Network never sees
slug: what-the-network-never-sees
description: What Tamga Network's lists, logs and services never contain, where its provisional services touch personal data, and what operators can and cannot access.
date: 2026-10-08
updated: 2026-12-25
lang: en
category: privacy
draft: false
related: status-list-privacy, trusting-a-wallet, what-is-a-trust-network, zero-knowledge-in-tamga
---

<!-- Sources: SPEC-TRUST-0001 TL11 (no personal data, credential or credential hash in any list, anchor log or change log); SPEC-BC-0001 DP1 (also once the ledger opens: no personal data, content or hash); ADR-0084 LS1–LS2 (signed lists and anchor log the single source, ledger only a witness; verification only from the list); ADR-0020 K2, K3 item 6, K7 + AS1–AS4 (no register of persons; data read from the authentic source at signing and dropped; persistent only subject_ref and keyed digest; Tamga never gets a contact address; offer with a PIN; sample source only in the sandbox); ADR-0041 TI3–TI5; SPEC-API-0001 AP3, AP4, AP7; ADR-0017 HV1–HV3 (values once, deleted ≤ 5 min); SPEC-WALLET-0001 WL4, WL9; ADR-0098 K1–K5, IDR1–IDR3 (remote identity verification path removed; no identity credential, pseudonym seed or driving licence information on the real network; identity credentials issued earlier stay valid until they expire and are not renewed; sample persons only in the sandbox; identity-bound offer and pseudonym only in the sandbox); ADR-0021 and Contact Rulebook CT1–CT2 (contact credentials: one-time code; address in memory only during the flow, afterwards only a keyed digest; address, number and code never logged); SPEC-ID-0003 §9 note and §9.1 erasure; ADR-0022 (non-qualified, I2); ADR-0031 PS1–PS3 and "known weakening" with mitigations; ARF architecture §2.7 (deletion by resetting the wallet), §4.5 item 4 (no IP), §7.2 items 1, 6, 7 (no images at Tamga; statistics only in aggregate, groups ≥ 50); ARF rulebook RB-GEN-05 (no IP raw, hashed or truncated; debug logs ≤ 7 days); ADR-0038 SB1–SB5; ADR-0041 TI4; ADR-0042 NW1 (no wallet operated). SPEC-TRUST-0001 security notes (single operator, quarterly transparency report, audit). Live check 2026-10-08: lotl.json / tl-tr.json fields and anchors.jsonl payloads contain no personal data. -->

> **Note:** Update, 25 December 2026: this article was rewritten to describe the situation today. The network no longer performs remote identity verification, and no identity credential is issued on the real network.

Tamga Network never sees the contents of people's credentials in its lists, its logs or its anchor log. It keeps no register of people, does not learn where or to whom a credential is shown, and records no IP addresses. The network does run a few provisional services that touch personal data for a short time. The identity service does so while it verifies a contact address, the hosted issuing service at the moment of signing, and the hosted verifier when a site chooses to use it. For each of these services the rules say what may be kept, for how long, and what may never be kept.

## What is in the public trust lists and the anchor log?

The signed trust lists at `trust.tamga.network` name institutions, verifiers and wallet providers. An entry carries a legal name, a certificate fingerprint, a status and its history, dates, addresses, and the credential types an institution may issue or a verifier may ask for. The rule is short. No list, anchor log or change log may contain personal data, a credential or even a hash of a credential.

![What each public part of the network contains](/blog/what-the-network-never-sees/en/fig-katman.png)

The anchor log records every publication of an institution's status list as a signed line that names the list, the version and the digest. No line says anything about a person, and no line contains a position in a status list. Once the conditions are met and a shared ledger opens as a witness to the lists, the same rule applies there too, and no contract will store personal data, credential content or a credential hash. You can check this yourself, because the lists have readable copies at `trust.tamga.network/lotl.json` and `tl-tr.json` ([How a signed trust list works](/blog/how-trust-lists-work)).

## Where do people's credentials live?

Credentials live with the person and nowhere in the network. A credential travels from the institution's system to the person's wallet. Tamga keeps no register of people. In hosted issuance the data is read from the institution's own system, its authentic source, at the moment of signing, and dropped from memory once the credential is issued.

Only two things are kept. The first is the institution's opaque reference for the person, so that the institution can later revoke or renew the credential. The second, for an offer bound to a person's identity, is a keyed digest of the matching keys, and never the plain identity number. The identity-bound offer works only in the sandbox today; on the real network a credential is issued through an offer whose PIN travels on a separate channel. Tamga never receives a person's e-mail address or phone number for an offer, because the institution sends the link itself.

The Institution Console has a "sample source" register for trying things out. It exists only in the sandbox, for test institutions, and is wiped every night, and it cannot be opened on the real network.

## Who sees a presentation?

In the normal case only the wallet and the verifier see a presentation, which goes straight from the wallet to the verifier. Status lists and the schema catalogue are fetched in bulk, ahead of time, so nothing is requested from the institution or the network at the moment a credential is shown ([Revocation without tracking](/blog/status-list-privacy)). The person's presentation history stays on the phone. It never goes to a server or into a backup, and it leaves the device only in a password-protected export the person makes. For an age check the verifier can see even less, because with a zero-knowledge proof it learns only that the person is over 18; since that proof rests on an identity credential, it can be tried only in the sandbox today ([Zero-knowledge in Tamga](/blog/zero-knowledge-in-tamga)).

A site that does not want to run its own verification software can use the hosted verifier, Tamga Verify. Then Tamga Verify does see the fields the person agreed to share, because it checks them on the site's behalf. The rules limit that exposure. The values are released only to the registered site that opened the request, at most once, and are deleted from memory at most five minutes after the result. The verification result itself carries field names, not values, and never a status list position.

## What does the identity service see?

Tamga runs a provisional identity service. On the real network it issues only the e-mail credential today. The phone credential is defined too, but it is not issued yet because SMS sending has not been switched on. A contact credential shows that an e-mail address or a phone number is in the person's hands; it says nothing about who the person is. The service is registered as a non-qualified service, because "qualified" is a legal title that needs an independent assessment Tamga does not have yet. When a contact credential is issued, the following applies:

- the person enters the address and then the one-time code sent to it; if the code is right, the credential is issued;
- the address stays in memory only while this flow runs and is deleted once the credential is issued;
- afterwards only a keyed digest of the address remains;
- the address, the number and the code are never written to logs.

![What the identity service sees on the real network today: the address, the one-time code and the keyed digest that remains](/blog/what-the-network-never-sees/en/fig-gecis.png)

On the real network the identity service does not issue an identity credential, a pseudonym seed or driving licence information; it refuses requests for these types with an explicit error. The network performs no remote identity verification and processes no identity document or face image. A person's core identity (PID) has to come from the state or a body the state authorises; an identity credential will be issued on the real network only once a real identity path is opened by a separate decision.

Identity credentials issued earlier on the real network, by invitation, stay valid until they expire and are not renewed. For these the service keeps only an opaque reference, a keyed hash of the document number, the expiry and the status list positions of the copies. Document images, selfies, video and raw text from the document were never stored at Tamga.

A person can erase their record without an account. The wallet presents the identity service's own credentials as proof of ownership, and the service then deletes the record and its event log lines and revokes all copies. Resetting the wallet does the same and also removes the wallet's record at its own provider.

## What about the pseudonyms used to sign in to websites?

"Sign in with Tamga" is designed to give each website its own stable pseudonym, so two websites cannot match the same person. The pseudonym is derived in the wallet from a seed. The seed is derived in the identity service from the person's unchanging identity with a separate key, delivered to the wallet in a credential type that is never shown to a site, and not stored by the service. Because the seed comes from the person's identity and no identity credential is issued on the real network, sign-in with a pseudonym can be tried only in the sandbox today.

The decision record states the limit of this method openly, and we repeat it here. Someone holding both that key and a person's identity number, for example the identity service's operator colluding with a website, could compute that person's pseudonym on that website. The planned mitigations are a protected key store, logged key access, key usage counts in the transparency report and the option to hand the key over to a state identity provider.

## What do the network's logs contain?

They contain less than most web services keep. No Tamga service records IP addresses, whether raw, hashed or truncated. Debug logs are kept for at most seven days ([Tamga ARF rulebook](https://arf.tamga.network/rulebook)). Logs and results contain no claim values, no identity numbers and no status list positions. The identity service logs the event type and an opaque session reference, and never a name, an address, a number or a code. Usage statistics are published only in aggregate, in groups of at least 50 ([Tamga ARF architecture](https://arf.tamga.network/architecture)).

## How is the sandbox kept apart?

The sandbox at `sandbox.tamga.network` is a separate test network with its own root certificate and its own lists. The real network's keys sign nothing there, the sandbox lists mark themselves as test, and a wallet or verifier set up for the real network refuses them. A sandbox credential therefore never passes at a real verifier.

In the sandbox the identity flow works only with made-up sample persons whose identity numbers are in an invalid format. The person picks one of the sample persons, and identity verification counts as done. No real person's identity document or face is processed. The identity credential, the zero-knowledge age check and sign-in with a pseudonym can be tried here with these sample persons. Test institutions cannot store a record carrying an 11-digit number that passes the Turkish identity number checksum.

## What can operators access, and what can they not?

![What the network's operators can and cannot access](/blog/what-the-network-never-sees/en/fig-isletmeci.png)

| Operators can access | Operators cannot access |
|---|---|
| data in transit while a hosted service works: at signing, while a contact address is verified, and for up to five minutes in Tamga Verify | the content of credentials after issuance |
| the identity service's records: opaque references, keyed digests, expiry, status positions | the person's presentation history, which stays on the phone |
| revocations an institution makes through the hosted issuing service | where, when or to whom a credential is shown |
| server access logs, which carry no IP addresses | keys on people's phones, or wallets' own records (the network runs no wallet) |

The right-hand column is enforced by design, because the data is not there. The left-hand column depends on the operator following rules, which is why it is short, time-limited and written down.

## What are the honest limits?

- **The identity service is a point of trust.** On the real network today it sees a contact address until the credential is issued. It also holds the key from which pseudonyms are derived; pseudonyms are used only in the sandbox today. The service is provisional by design, and issuing a person's core identity is the job of the state or a body it authorises.
- **One operator today.** The lists, the anchor log and the hosted services are run by a single, provisional operator. The public log, the change log, the quarterly transparency report the rules call for and independent audits deter misuse, but they do not make it impossible. Once the conditions are met and the shared ledger opens, each published list version will also carry the witness of a second, independent operator; the ledger will not replace the lists, and verification still reads only the signed lists ([Why we start without a blockchain](/blog/why-no-blockchain-yet)).
- **Hosted services see what they process.** An institution or a site that wants to see nothing pass through the network can run the open-source issuing and verification packages on its own servers.

## Frequently asked questions

### Does Tamga Network store my diploma or my identity data?

No. Your credentials are on your phone, and the lists contain only institution and verifier data. No identity credential is issued on the real network, and your identity document or face image is not processed. When the identity service issues you a contact credential, it keeps only a keyed digest of the address, not the address itself.

### Can Tamga see where I use my credentials?

No. Verifiers download status lists in advance, and presentations go straight from your wallet to the verifier. If a site uses Tamga Verify, Tamga Verify sees only the fields you agreed to share, for at most five minutes.

### Does Tamga log my IP address?

No. No Tamga service records IP addresses, whether raw, hashed or truncated.

### Can I have my data deleted?

Yes. Your wallet can ask the identity service to erase your record by presenting the service's credentials, and resetting the wallet does the same. You can also send an erasure request to an institution or a verifier from the wallet.

### Can I try the sandbox with my real identity?

No. In the sandbox the identity flow works only with made-up sample persons; no real identity document or face image is processed. Enter only made-up data in the sandbox.

## Sources

- [Regulation (EU) 2024/1183 (eIDAS 2.0)](https://eur-lex.europa.eu/eli/reg/2024/1183/oj) · [Regulation (EU) 2016/679 (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [EU Architecture and Reference Framework (GitHub)](https://github.com/eu-digital-identity-wallet/eudi-doc-architecture-and-reference-framework)
- [Tamga ARF: architecture (§2.7, §4.5, §7.2)](https://arf.tamga.network/architecture) · [Tamga ARF: rulebook](https://arf.tamga.network/rulebook)
- [Tamga Network: privacy](https://docs.tamga.network/concepts/privacy) · [Identity proofing](https://docs.tamga.network/specifications/identity-proofing) · [Trust lists](https://docs.tamga.network/specifications/trust-lists)
- [ADR-0017: access to verification results](https://docs.tamga.network/adr/0017-hosted-verifier-result-access) · [ADR-0020: authentic source at the institution](https://docs.tamga.network/adr/0020-authentic-source-at-institution) · [ADR-0031: per-site pseudonyms](https://docs.tamga.network/adr/0031-per-site-pseudonyms)
- [ADR-0038: sandbox](https://docs.tamga.network/adr/0038-sandbox) · [ADR-0098: no identity credential on the real network](https://docs.tamga.network/adr/0098-remove-commercial-identity-proofing-provider)
- [Data minimisation](/learn/data-minimisation) · [Consent and control](/learn/consent-and-control) · [What is a trust network?](/blog/what-is-a-trust-network)
