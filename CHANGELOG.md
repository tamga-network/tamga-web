# Changelog — tamga-web

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The site stays at 1.0.0 until the public announcement;
changes before it are folded into this release. The user-facing release notes are at `/changelog`.

## [1.0.0] — 2026-10-16

- 2026-12-26 (design, roles): drawings use one colour code for roles (trust list gold accent, issuer light Gök, wallet solid
  Gök, verifier ink) and two connector kinds with a one-line legend (dashed gold "checks the list", solid Gök "credential
  flow"); see `DESIGN.md`, Roles & Connectors. The sector pages (`/sectors/*`) moved to the home page's design language. The
  trust chain diagram on the Learn pages labels the Türkiye list as signed by the list operator, in four languages.
- 2026-12-26 (design): the home page was rebuilt as the sample of a calmer design language — about half the length, one idea and
  one visual per section, a layered drawing of the trust lists in the hero, soft cards on a three-step shadow scale (see
  `DESIGN.md`, Elevation & Depth). Detail moved to the Learn pages. The Network menu lists Sectors once instead of each sector.
- 2026-12-26 (second pass): five blog posts state that the Android proof library is built but not yet tried on a phone, and
  no longer tie device tests to a store release; one post adds that a request without a registration certificate is refused
  without asking the person. The privacy page no longer names the former identity verification provider. The Azerbaijani and
  Turkmen whitepaper and manifesto (PDF, figures and page summary) were reprinted with the shared glossary of terms.
- 2026-12-26: review corrections in four languages. The wallet warns when a verifier asks for a field outside its registered
  scope and the person decides; the careers page no longer says such a request is refused. Ticket and campus gate claims were
  narrowed to what is checked (a 60-second pass, single use; an expired screenshot is of no use). Design items on the public
  services page are conditional in every language; the sandbox trust list, the hotel example and the zero-knowledge age proof
  are described as they stand. The "how it works" diagram carries a note that it is an example flow. The academic paper
  "Unlinkability" (Turkish) was reprinted with a corrected status paragraph in section 12. Azerbaijani and Turkmen site texts were
  aligned to one glossary of terms; the translation notice stays until a native reading is done.
- 2026-12-26: `/about` opens with the calm "how it works" diagram used on the home page, in place of the earlier animated scene.
  Unused files and styles were removed: the animated scene, the animated letter background, the earlier dark diagram set (its label
  types moved next to the current diagrams), the Old Turkic font file, and the CSS rules only they used. The header menu panel
  now stays within short screens (it scrolls inside itself), since the network menu grew by two sector entries.
- 2026-12-26: `/sectors/events` labels each step by evidence. "Works in the sandbox" is kept for four steps:
  issuing the ticket, the pass at the gate, refusal of a second pass, rejection of a revoked ticket. Offline checking by the
  terminal, the "used" list shared by the gates of a group, ticket transfer (revoke and issue again) and the 18+ check are labelled
  "design · defined in the rulebook" and moved to the "design, or not there yet" list. The hotel check-in example is not a sector; it
  is listed on `/scenarios` as a single example marked "sandbox only · with an example person". In the Learn pages the data
  minimisation comparison now carries text for screen readers, and "the animated diagram above" became "the diagram above". Four
  languages throughout.
- 2026-12-25: two new sector pages in four languages, in the shared sector view. `/sectors/events` (events and ticketing), for
  organisers, ticket sellers and venues: a ticket with no personal data, the gate check step by step with a status on each step, what
  works in the sandbox today and what is not there yet; the age check is described as a separate question to an identity credential
  (design; see the 2026-12-26 entry). `/sectors/public` (municipal and public services) is a design page: the general building blocks that run today, and what
  does not exist yet (a municipal credential type, a joined public body, state identity). The "Public services and travel" card was
  rewritten to match. The "Work and professions" section was merged into careers and hiring; `/sectors/work` and
  `/scenarios/work` redirect to `/sectors/careers`. Both new pages are in the menu.
- 2026-12-25: new sector page `/sectors/careers` (careers and hiring; four languages), for employers, recruiting teams and career
  sites: three points of view, one diploma check step by step with a status on each step, what the network adds, how it fits a hiring
  process, what works in the sandbox today and what is design or not there yet, common questions. Listed on `/sectors`, in the menu
  and as a new group on `/scenarios`. The sector pages share one view; the education page is unchanged.
- 2026-12-25: new publication in the academic series: "Unlinkability" (Turkish, 26 pages), listed on `/publications` and the
  author's profile. Final accuracy pass before printing: the network section states what runs in the sandbox only, Token Status List
  reference moved to draft-22.
- 2026-12-25: diagrams redrawn in one calm style across the home page, the sector and scenario pages and the Learn chapters, from a
  shared set of server-rendered parts (`diagram-kit`). Looping and decorative animations removed; the only motion left is the single dot
  on the diploma journey, which stops under reduced-motion. Page text unchanged.
- 2026-12-25: academic series correction reprints. "Selective disclosure" (Turkish and English): the reference list follows the
  current drafts (SD-JWT VC draft-28, BBS signatures draft-16, W3C BBS cryptosuites draft of 16 December 2026), the standards table
  and the cover are dated December 2026. "Zero-knowledge proofs and identity" (Turkish): BBS signatures reference moved to draft-16.
  "Verifiable credentials" and "Selective disclosure" (Turkish and English) describe the network as designed to be non-profit.
  Page counts unchanged.
- 2026-12-25: home page "how it works" scene redrawn as a three-panel diploma journey (university, wallet, employer; four languages,
  no client script). Whitepaper and manifesto corrected and reprinted in four languages (wallet migration and PIN rules, decision
  count, package version 0.14.0, sandbox-only status of pseudonym sign-in and the zero-knowledge proof, the employer scenario's four
  fields, the ledger's opening conditions, Figures 22 and 30). Remaining inconsistencies in Learn, roadmap and five blog posts fixed;
  two blog figures redrawn.
- 2026-12-25: text review of Learn, home, roadmap, join and twelve blog posts (four languages): identity credential, site sign-in with
  pseudonyms and the zero-knowledge age proof are described as sandbox-only today; the real network issues the e-mail credential only;
  suspension and compromised-key rules, the witness role of the future ledger, revocation limited to diplomas and the employer scenario
  follow the current decisions. "What the network never sees" rewritten for the current state.
- 2026-12-25: new publication in the academic series: "Zero-knowledge proofs and identity" (Turkish, 32 pages), listed on
  `/publications` and the author's profile.
- 2026-12-25: new section `/sectors`: an index of sectors, each with its own page (`/sectors/<sector>`). Education has a full
  page in four languages (three points of view, the student's journey with a status on each step, what the network adds, how it
  connects to existing systems, what is ready and what is not, common questions); the other seven open with their scenario
  content until their detailed pages are prepared. `/scenarios` lists the individual examples grouped by sector. The diploma
  mock-up and two sentences now show the fields a verifier really receives (graduate, degree, EQF level; institution in the card header; grade hidden).
- 2026-12-24: `NPM_VERSION` 0.14.0 with its release note in four languages (breaking removals in the verifier and wallet core
  packages, the mdoc integer-range fix).
- 2026-12-08: home page partners band heading made neutral in four languages ("Institutions and organisations"); academic works
  that are prepared but not yet published stay out of the public copy until their publication day. Their PDFs now live in
  `publications/drafts/`, which the site never serves; `publications/build.ps1` prints a work there until it is in the catalogue,
  and the publishing guide (`src/content/team/README.md`) moves the PDF to `public/files/publications/` on publication day.
  Whitepaper and manifesto reprinted in four languages (December 2026, packages 0.12.0): the signed lists stay the source of
  trust and a ledger is only a witness (ADR-0084), no identity credential on the real network (ADR-0098), age thresholds 15/18/21
  (ADR-0092), hard revocation after a key compromise (ADR-0099), network signing keys to hardware decided (ADR-0106), decision
  count 106 with a new section 21.5 and Appendix B rows 0076–0106; figure 30 relabelled. `/whitepaper` page data and `/manifesto`
  text follow the PDFs. `NPM_VERSION` 0.9.0 → 0.12.0 and a release note for packages 0.10.0–0.12.0 on `/changelog`.
  Later the same day: `NPM_VERSION` 0.13.0 with its release note; the blog article on adding verification (four languages) keeps
  the presentation id in the server session of the browser that opened it and the page posts an empty body, as the code examples
  already did (the earlier snippet took the id from the request, so a bystander who read the QR code could be signed in).


- 2026-12-06: the on-demand image optimizer (`/_next/image`) is switched off (`images.unoptimized`); no page uses `next/image`,
  so pages, images and feeds are unchanged. Takes effect with the next build and deploy.

- 2026-11-25 (network ADR-0098, commercial identity verification provider removed): privacy page identity section (4 languages),
  roadmap phase 1 and identity card, network addresses (identity service, sandbox), blog "What the network never sees" dated
  update note, whitepaper (4 languages) note in the remote identity verification section and two table cells; whitepaper PDFs rebuilt.

tamga.network with the network's 1.0 documentation set, in four languages: English, Turkish, Turkmen and Azerbaijani
(machine translation, marked on every page until a native speaker has reviewed it).

- Design: N1 mark at every size (one favicon across the network's sites), Gök palette, Onest + IBM Plex; mega menus;
  entry-level homepage with the animated "How it works".
- Pages: Learn (`/learn`, a step-by-step path from digital identity to Tamga Network), Network addresses (`/network`),
  Partners, Events, Join, Brand, Roadmap, SDK, Release notes, Blog, Whitepaper and Manifesto.
- Content follows the network's current state: the network runs no wallet and lists wallet providers (ADR-0042; Tamga
  Wallet's provider is listed as active); one sandbox for wallet, institution and verifier developers; the
  `@tamga-network/*` packages at the 0.6.0 test release.
- Links: every external link opens in a new tab (`ExternalLink` / `EXTERNAL_ATTRS`, blog markdown via `SmartLink`;
  `npm run check:links` fails on a raw external anchor); Tamga Wallet, the first listed wallet, links to its own site
  tamgawallet.com (partners, home band, Learn "first wallet", two blog posts; tr → /tr, other languages → /en).
- Tagline: "The digital trust network for the Turkic world" (TR "Türk dünyası için dijital güven ağı", TK "Türki
  dünýäsi üçin sanly ynam tory") in the page title, description, OG card, footer, homepage hero and the Learn page.

### Folded in after 2026-10-16

- 2026-10-20: Azerbaijani (`az`) opened on the site — `/az`, language switcher, blog, whitepaper and manifesto PDFs (draft
  languages stay in their own folders and out of the public copy; AZ term check fixed). Share image and description carry the
  full tagline. Packages shown at npm 0.7.0 (SDK page, homepage, roadmap, blog notes, release note). CI: an automated diff-review
  and translation workflow lives in the dev repo only (manual trigger, per-run spend cap, API key scrubbed from subprocesses;
  not part of the public repo).
- 2026-10-21: external links open in a new tab (`ExternalLink` / `EXTERNAL_ATTRS`; `npm run check:links`); Tamga Wallet links
  to tamgawallet.com. Packages at npm 0.7.1 everywhere a version is shown; release note dated 2026-10-21. AZ wording fix
  ("deter").
- 2026-10-23: Next.js 16.4.0 → 16.4.3 (security patch; check + build clean, `npm audit` 0). Blog currency pass: wallet
  provider record ACTIVE since 14 Oct 2026, bits per credential type (ADR-0048), short-lived ZK copies since 0.4.0, Digital
  Credentials API status, refresh token bound to the client-instance key (ADR-0060), hosted issuer keeps the key at the
  institution (ADR-0057); three claims re-verified against source; `updated: 2026-10-23` on changed posts (en, tr, az).
  Code comments no longer reference private workspace paths; `brand:sync` takes the logo kit location from
  `TAMGA_BRAND_KIT` or `--kit`.
- 2026-10-27: packages at npm 0.7.2 everywhere a version is shown (SDK page, home, roadmap, blog notes); release note dated
  2026-10-27 (OpenID self-test fixes, gate terminal keys); code examples re-synced (the verify-own-server example no longer
  passes a `purpose` to `createPresentationRequest`).
- 2026-10-27: new blog post `openid-conformance-self-test` (en, tr, az, tk): the OpenID Foundation issuer and verifier test
  plans run as a self-test on the sandbox (results, the fixes by theme, what a self-test does not show) and the open-source
  oidf-conformance-kit; three figures (`fig-plans`, `fig-fixes`, `fig-triage`; en + tr).
- 2026-10-27: whitepaper and manifesto revised edition (version stays 1.0; title page and masthead dated 2026-10-27 with a
  "revised edition · first published 2026-10-03" line). Both rewritten in plain language in en, tr, tk and az following the
  writing guide; same section structure. Facts brought up to date: the network runs no wallet and lists wallet providers
  (Tamga Wallet's record active since 2026-10-14; ADR-0042); the ledger is a projection of the signed lists, contracts written
  and tested, switched off until two independent operators (ADR-0051…0055, 0063); packages on npm 0.7.2 with 0.7.3 in the
  sandbox; the OpenID self-test (issuer 63 modules, verifier 14, no failed module) and the oidf-conformance-kit;
  `age_over_15` next to `age_over_18` (ADR-0064); gate terminal keys (ADR-0065); hosted issuance with remote signing
  (ADR-0057); access-certificate profile (ADR-0058); token rules from the self-test (ADR-0059…0062); Digital Credentials API
  (Android module written, not device-tested; no iOS) and Bluetooth (coded, device tests pending); foundation handover scripted
  and rehearsed; LOTL slots incl. observers. Typst templates: Onest headings, `date` and `edition` parameters; whitepaper
  masthead comes from the generated content (`masthead`); blog links in generated TSX use the typed `/blog/[slug]` route.
- 2026-10-27 (evening): packages at npm 0.7.3 everywhere a version is shown (SDK page, home, roadmap, blog notes); release note
  for 0.7.3 (verifier self-test fixes, canonical display locales); the self-test post no longer says that some fixes are not on npm;
  whitepaper says the nine packages are on npm as 0.7.3 (PDFs rebuilt; version 1.0, edition date unchanged).
- 2026-10-29: fonts come from the site's own files (`src/fonts/`, `next/font/local`; Onest, IBM Plex Sans, IBM Plex Mono and
  Noto Sans Old Turkic, SIL OFL 1.1 licence files alongside) instead of `next/font/google`: the build no longer fetches from
  Google Fonts (visitors were already served the fonts from tamga.network).
- 2026-10-29: currency check after the 0.7.4 package release. Packages at npm 0.7.4 everywhere a version is shown (SDK page,
  home, roadmap, blog notes); release note for 0.7.4 (en/tr/tk/az: protection against forged declines, registration-certificate
  policy and status list, gate groups in the trust list, ETSI XML view in the sandbox, strict CSP and self-hosted fonts, EU test
  wallet fixes; a note on the breaking changes points to the package changelog). Roadmap "Signed trust lists" card names gate
  groups and the sandbox ETSI XML view. Blog: the trust-lists post says registration certificates carry their policy and a
  status list; the OpenID self-test post says the verifier results predate the 29 October request-branch change and the plan
  has not been run again. Whitepaper revised in place (version 1.0, edition 2026-10-29): forged-decline protection and
  registration-certificate status in the presentation flow, ETSI XML view (sandbox; real network once the foundation exists),
  gate groups, 0.7.4, the verifier self-test caveat; four PDFs rebuilt. The manifesto needed no change.
- 2026-11-03: currency check after the 0.8.0 package release. Packages at npm 0.8.0 everywhere a version is shown (SDK page,
  home, roadmap, blog notes); release note for 0.8.0 (en/tr/tk/az: a fresh request for every fetch by default, wallet-unit status
  read strictly, gate groups follow their institution, real-network gate keys only from the trust list, per-branch answer limit,
  status cache never rolls back; a note on the one breaking change for developers points to the package changelog). Whitepaper
  version sentence says 0.8.0 (0.7.4 added the forged-decline protection and the rest; 0.8.0 makes the safe mode the default);
  version 1.0, edition date unchanged; four PDFs rebuilt.
- 2026-11-05: currency check after the 0.8.1 package release. Packages at npm 0.8.1 everywhere a version is shown (SDK page,
  home, roadmap, blog notes; source notes "0.8.1 since 2026-11-05"); release note for 0.8.1 (en/tr/tk/az: per-copy lock and
  one-step acceptance, so a fake answer cannot hold up the real wallet; browser-path audience from the page origin; warning when
  an issuer's registration status cannot be checked; mdoc scope by namespace; ambiguous identities across countries fail
  closed, a move only with the old list's structured record; new anchor line kinds with the ledger still off; a note on the
  behaviour changes points to the package changelog). The "add verification to your site" code accepts with `tryConsume()`
  (the old `consume()` pattern throws since 0.8.1); code examples re-synced. Whitepaper: current-version sentences 0.8.1 (four
  languages; the "0.8.0 made the safe mode the default" sentence stays), version 1.0, edition date unchanged; four PDFs rebuilt
  (page counts and sizes unchanged).
- 2026-11-05: currency check after the 0.8.2 package release. Packages at npm 0.8.2 everywhere a version is shown (SDK page,
  home, roadmap — "ten packages including the joining tool" —, blog notes; source notes "0.8.2 since 2026-11-05"); the SDK
  page lists `@tamga-network/onboard` (joining tool, node steps, local MCP server). Release note for 0.8.2 (en/tr/tk/az, kind
  Feature: the joining tool on npm for the first time; Security: the wallet core treats a verifier whose name is ambiguous
  between countries as unregistered on every lookup path; a note on installing and the first release without provenance).
  Whitepaper: current-version sentences 0.8.2 (four languages × 6 places), four PDFs rebuilt; page counts on the whitepaper
  page follow the rebuilt PDFs (en 138, az 132 — the reflow comes from the build environment: the previous `.typ` also builds
  to these counts now).
- 2026-11-12: currency check after the 0.8.3 package release. Packages at npm 0.8.3 everywhere a version is shown (SDK
  page, home, roadmap, blog notes; source notes "0.8.3 since 2026-11-12"). Release note for 0.8.3 (en/tr/tk/az, kind
  Security: the verifier returns only the requested fields; a bound on how far a revocation list may run ahead of its
  anchor; the wallet core ties a registration certificate to the request signer and refuses http by default; removal
  protection in the trust list publisher; a migration note for applications — `allowLocalDevHost`, `signerTrust`,
  `callbackUri`); code examples re-synced. The whitepaper keeps its edition sentences (0.8.2 at the time the edition was prepared); PDFs not
  rebuilt.
- 2026-11-12: the npm package version comes from one constant (`NPM_VERSION` in `src/lib/package-version.ts`): SDK page,
  home, roadmap and the blog notes (`{{NPM_VERSION}}` placeholder, filled at build time) read it, so a patch release is a
  one-line change; release notes and "since 0.8.1" sentences stay as written. The whitepaper page shows the package version
  its edition was prepared with (`WHITEPAPER_PRINT_NPM_VERSION`, 0.8.2) next to the current one, with a link to `/sdk`.
- 2026-11-18: design pass. "How it works" is a dark, animated trust-flow scene: arrows draw and the real object moves along
  them (credential, request, shared fields, list query and answer); the viewer can pick which fields to share and try an
  altered name to see the signature fail. On phones a fixed-height mini map plus one panel (no layout jumps). The five
  technology diagrams and the governance roles diagram were redrawn in the same dark screen style (also on Learn pages).
  About opens with the same scene; name, mission/vision, layers and contact were redesigned (seal mark, statement band, layer
  cross-section, contact rows); the unused platform diagram was removed. Home "Why" shows each problem next to how the
  network answers it (sentences drawn from existing site copy). Next.js 16.4.3 → 16.4.6 (security advisories).
- 2026-11-19: ledger wording follows the EU model (ADR-0084). Home (layers, governance) and the roadmap's stage 4 say the
  signed lists stay the source and the ledger is a witness and immutable second record; the roadmap title reads "witness
  ledger" and stage 4 names the conditions: test network first, written acceptance by two independent operators, key
  decisions and an independent security audit. "Why we start without a blockchain" adds that the ledger is never read in a
  verification decision and its code is written and switched off (`updated: 2026-11-19`). The OpenID self-test post title
  says "running" rather than "passing" the conformance tests. README and changelog say four languages; README build steps
  point to `publications/build.ps1`; source comments on the privacy page no longer carry private paths or an internal date.
- 2026-11-22: two blog posts follow ADR-0084 in all four languages (`updated: 2026-11-22`). "Why Tamga Network is non-profit and
  bound for a foundation" no longer says the records will move to a shared ledger: once there are two independent operators the
  same records are also written to the ledger as a witness, the signed lists stay the single source at every stage, verification
  reads only the lists, any difference raises an alarm, the code is written and switched off, and a test network comes before the
  real one; the gap paragraph says a second operator adds an independent witness to each list version and the ledger will not
  replace the lists (figure alt text and sources updated, ADR-0084 linked; the
  `fig-yol` image itself is unchanged). "Why we start without a blockchain" (description and opening) no longer says the
  destination stayed the same: the chain will not replace the trust anchor and is added as a witness (decided 15 November 2026);
  wallets and verifiers read trust from the signed lists, which stays the same when the ledger is added.
- 2026-12-24: three more blog posts follow ADR-0084 in all four languages (`updated: 2026-12-24`). In "How a signed trust
  list works", "Revocation without tracking" and "What the network never sees", the honest-limits bullets no longer say the
  shared ledger closes the gap or removes the single-signer limit: once a second independent operator joins and the ledger
  opens, each published list version also carries that operator's independent witness, the ledger does not replace the lists
  (in "Revocation without tracking", also the anchor log); the other two posts also say that verification still reads only
  the signed lists. "What the network never sees" no longer says the records move to a ledger; the no-personal-data rule (DP1) holds for the witness ledger too. Source comments cite ADR-0084.
