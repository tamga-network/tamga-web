// A2 (English) — Verifiable Credentials: figures 1–6. Run: node publications/figures/a2-en.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { C, svg, text, box, arrow, line, circle, person, phone, key, lock, halo } from "./svg.mjs";

const out = join(dirname(fileURLToPath(import.meta.url)), "a2-en");
mkdirSync(out, { recursive: true });
const save = (n, s) => writeFileSync(join(out, `sekil-${n}.svg`), s);

// small marks: tick, cross, question
const tick = (x, y, c = C.green) => `<path d="M${x - 7},${y} l5,6 l10,-12" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (x, y, c = C.red) => `<path d="M${x - 6},${y - 6} l12,12 M${x + 6},${y - 6} l-12,12" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
const ques = (x, y) => text(x, y + 0.5, "?", { size: 16, weight: 700, fill: C.gold });

// ---------- Figure 1: three forms of a diploma ----------
{
  let b = "";
  const cols = [
    { x: 20, title: "Paper diploma", note: ["If the verifier recognises the seal,", "it trusts it; if not, it writes", "to the issuer."], noteFill: C.muted, marks: ["q", "q", "x"] },
    { x: 315, title: "Scanned PDF or photo", note: ["Whether it was altered cannot", "be seen; the only way is", "to ask the issuer."], noteFill: C.red, marks: ["x", "x", "x"] },
    { x: 610, title: "Verifiable credential", note: ["The signature is checked;", "the issuer is not asked."], noteFill: C.green, marks: ["t", "t", "t"] },
  ];
  cols.forEach((c, i) => {
    const cx = c.x + 135;
    b += `<rect x="${c.x}" y="12" width="270" height="400" rx="8" fill="${i === 2 ? C.gok50 : C.paper}" stroke="${C.rule}"/>`;
    b += text(cx, 36, c.title, { size: 14, weight: 700, fill: C.gok });
    if (i === 0) {
      b += `<rect x="${cx - 55}" y="58" width="110" height="140" rx="3" fill="#FFFFFF" stroke="${C.ink}" stroke-width="1.4"/>`;
      for (let k = 0; k < 5; k++) b += line(cx - 40, 80 + k * 14, cx + 40, 80 + k * 14, { stroke: C.rule, sw: 2 });
      b += `<circle cx="${cx + 22}" cy="170" r="17" fill="none" stroke="${C.red}" stroke-width="2"/><circle cx="${cx + 22}" cy="170" r="11" fill="none" stroke="${C.red}" stroke-width="1.2"/>`;
      b += `<path d="M${cx - 42},176 q8,-14 16,0 t16,0" stroke="${C.ink}" stroke-width="1.6" fill="none"/>`;
    } else if (i === 1) {
      b += `<path d="M${cx - 50},58 h72 l28,28 v112 h-100 z" fill="#FFFFFF" stroke="${C.ink}" stroke-width="1.4"/>`;
      b += `<path d="M${cx + 22},58 v28 h28" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
      b += `<rect x="${cx - 36}" y="100" width="72" height="56" fill="${C.gok100}"/>`;
      b += `<path d="M${cx - 36},156 l22,-24 l16,14 l14,-12 l20,22 z" fill="${C.gok}" opacity="0.5"/>`;
      b += text(cx, 180, "PDF", { size: 12, weight: 700, fill: C.muted });
    } else {
      b += phone(cx - 45, 54, 90, 148, C.gok);
      b += `<rect x="${cx - 32}" y="78" width="64" height="92" rx="4" fill="${C.gok50}" stroke="${C.gok}"/>`;
      for (let k = 0; k < 4; k++) b += line(cx - 24, 94 + k * 13, cx + 10, 94 + k * 13, { stroke: C.gok, sw: 2 });
      b += key(cx - 8, 160, C.gold, 0.8);
      b += text(cx, 188, "signed data", { size: 11, fill: C.gok700 });
    }
    b += text(cx, 234, c.note, { size: 11.5, fill: c.noteFill, weight: 600 });
    const qs = ["Unaltered?", "Who issued it?", "Is the presenter the holder?"];
    qs.forEach((q, k) => {
      const y = 290 + k * 36;
      b += line(c.x + 16, y - 18, c.x + 254, y - 18, { stroke: C.rule });
      b += text(c.x + 24, y, q, { anchor: "start", size: 12.5 });
      const m = c.marks[k];
      b += m === "t" ? tick(c.x + 238, y) : m === "x" ? cross(c.x + 238, y) : ques(c.x + 238, y);
    });
  });
  b += text(880, 432, "? = depends on the examiner recognising the seal", { anchor: "end", size: 11, italic: true, fill: C.muted });
  save(1, svg(900, 445, b));
}

// ---------- Figure 2: roles ----------
{
  let b = "";
  b += box(20, 14, 860, 44, ["Trust list: which issuer is authorised, and what is its public key?"], { size: 13, weight: 600, fill: C.gold50, stroke: C.gold });
  b += box(40, 110, 240, 66, ["Issuer", "the university in Baku"], { size: 13.5 });
  b += box(620, 110, 240, 66, ["Verifier", "the company in Istanbul"], { size: 13.5 });
  b += box(330, 330, 240, 66, ["Holder", "Aynur's wallet"], { size: 13.5, fill: C.gold50, stroke: C.gold });
  // issuer → holder
  b += arrow(170, 178, 360, 326);
  b += halo(text(222, 268, ["issues the signed credential", "(once)"], { anchor: "end", size: 11.5, fill: C.gok700 }));
  // holder → verifier
  b += arrow(540, 326, 730, 180);
  b += halo(text(680, 268, ["presents the credential", "(each time, with consent)"], { anchor: "start", size: 11.5, fill: C.gok700 }));
  // no direct link
  b += line(284, 143, 616, 143, { stroke: C.muted, sw: 1.4, dash: true });
  b += cross(450, 143);
  b += text(450, 124, "no direct connection between issuer and verifier", { size: 11, italic: true, fill: C.red });
  // trust list arrows
  b += arrow(740, 60, 740, 106, { kind: "g", dash: true });
  b += text(750, 84, "downloaded in advance", { anchor: "start", size: 10.5, fill: C.muted });
  b += arrow(160, 106, 160, 60, { kind: "g", dash: true });
  b += text(150, 84, "listed", { anchor: "end", size: 10.5, fill: C.muted });
  // status list
  b += box(345, 200, 210, 48, ["Status list", "(published by the issuer)"], { size: 12, fill: C.paper, stroke: C.ink });
  b += arrow(250, 178, 342, 212, { kind: "m", dash: true });
  b += text(272, 210, "publishes", { anchor: "end", size: 10.5, fill: C.muted });
  b += arrow(557, 212, 650, 180, { kind: "m", dash: true });
  b += text(450, 268, ["downloaded by the verifier in bulk;", "no person-specific question"], { size: 10.5, fill: C.muted });
  // wallet provider
  b += box(330, 440, 240, 44, ["Wallet provider"], { size: 12.5, fill: C.paper, stroke: C.ink });
  b += arrow(450, 438, 450, 400, { kind: "m" });
  b += text(586, 462, "proves that the wallet is trustworthy", { anchor: "start", size: 10.5, fill: C.muted });
  save(2, svg(900, 500, b));
}

// ---------- Figure 3: the verifier's four questions ----------
{
  let b = "";
  const qs = [
    ["1. Is the credential", "intact?", "(issuer's signature)"],
    ["2. Is the issuer", "authorised?", "(trust list)"],
    ["3. Is it still valid?", "(expiry + status list)"],
    ["4. Is the presenter", "the holder?", "(key proof)"],
  ];
  const xs = [10, 200, 390, 580];
  // source brackets
  const brace = (x1, x2, label, color) =>
    `<path d="M${x1},44 v-10 h${x2 - x1} v10" fill="none" stroke="${color}" stroke-width="1.4"/>` + text((x1 + x2) / 2, 20, label, { size: 11, weight: 600, fill: color });
  b += brace(20, 170, "from the credential", C.gok);
  b += brace(210, 550, "from public lists downloaded in advance", C.gold);
  b += brace(590, 740, "from the wallet", C.gok);
  qs.forEach((q, i) => {
    b += box(xs[i], 56, 170, 72, q, { size: 12, fill: i === 1 || i === 2 ? C.gold50 : C.gok50, stroke: i === 1 || i === 2 ? C.gold : C.gok });
    if (i < 3) b += arrow(xs[i] + 172, 92, xs[i + 1] - 2, 92);
    b += arrow(xs[i] + 85, 130, xs[i] + 85, 200, { kind: "r" });
    b += text(xs[i] + 93, 166, "no", { anchor: "start", size: 11, fill: C.red });
  });
  b += arrow(752, 92, 778, 92);
  b += box(780, 66, 110, 52, ["Accept"], { size: 14, weight: 700, fill: "#EAF4EE", stroke: C.green, color: C.green });
  b += box(10, 202, 740, 36, ["Reject"], { size: 13, weight: 700, fill: C.red50, stroke: C.red, color: C.red });
  b += text(890, 270, "At no step is the issuer asked anything at that moment.", { anchor: "end", size: 11.5, italic: true, fill: C.muted });
  save(3, svg(900, 285, b));
}

// ---------- Figure 4: phoning home ----------
{
  let b = "";
  b += text(225, 22, "Verification that phones home", { size: 14.5, weight: 700, fill: C.red });
  b += text(675, 22, "Verification with a signed credential", { size: 14.5, weight: 700, fill: C.green });
  b += line(450, 10, 450, 420, { stroke: C.rule, sw: 1.2 });
  // left
  b += person(50, 205, 1.1, C.gold);
  b += text(50, 248, "Aynur", { size: 12, weight: 600 });
  const vy = [80, 180, 280];
  ["Company A", "Company B", "Bank"].forEach((n, i) => {
    b += box(120, vy[i], 110, 44, [n], { size: 12.5, fill: C.paper, stroke: C.ink });
    b += arrow(74, 205, 118, vy[i] + 22, { kind: "m", sw: 1.3 });
    b += arrow(232, vy[i] + 22, 318, 175 + i * 14, { kind: "r" });
  });
  b += halo(text(275, 72, ["“is this credential", "genuine?”"], { size: 11, fill: C.red }));
  b += box(320, 150, 110, 70, ["Issuer"], { size: 13.5, weight: 700 });
  b += `<rect x="292" y="250" width="152" height="92" rx="6" fill="${C.red50}" stroke="${C.red}"/>`;
  b += text(368, 266, "the issuer's record", { size: 10.5, weight: 600, fill: C.red });
  b += text(300, 304, ["Aynur · Company A · 3 Nov", "Aynur · Company B · 5 Nov", "Aynur · Bank · 7 Nov"], { anchor: "start", size: 10, fill: C.ink, lh: 1.45 });
  b += line(375, 222, 375, 248, { stroke: C.red, sw: 1.4 });
  b += text(225, 395, ["The issuer learns where and when", "the credential was presented."], { size: 12, weight: 600, fill: C.red });
  // right
  b += box(470, 50, 130, 50, ["Issuer"], { size: 13.5, weight: 700 });
  b += arrow(535, 102, 535, 146);
  b += text(545, 124, "once", { anchor: "start", size: 11, fill: C.gok700 });
  b += phone(495, 150, 80, 130, C.gold);
  b += text(535, 215, ["Aynur's", "wallet"], { size: 11.5, weight: 600 });
  b += box(650, 48, 235, 46, ["Trust list + status list", "(public, in bulk)"], { size: 11.5, fill: C.gold50, stroke: C.gold });
  const ry = [122, 200, 278];
  ["Company A", "Company B", "Bank"].forEach((n, i) => {
    b += box(700, ry[i], 130, 44, [n], { size: 12.5, fill: C.paper, stroke: C.ink });
    b += arrow(577, 215, 698, ry[i] + 22);
  });
  b += arrow(860, 120, 860, 96, { kind: "g", dash: true });
  b += text(852, 108, "in advance", { anchor: "end", size: 10.5, fill: C.muted });
  b += text(675, 395, ["The issuer does not know where", "the credential was presented."], { size: 12, weight: 600, fill: C.green });
  save(4, svg(900, 425, b));
}

// ---------- Figure 5: holder binding ----------
{
  let b = "";
  const V = 130, W = 450, D = 770;
  b += box(V - 100, 16, 200, 46, ["Issuer"], { size: 13.5, weight: 600 });
  b += box(W - 120, 16, 240, 46, ["Aynur's wallet", "(secure hardware)"], { size: 12.5, fill: C.gold50, stroke: C.gold });
  b += box(D - 100, 16, 200, 46, ["Verifier"], { size: 13.5, weight: 600 });
  [V, W, D].forEach((x) => (b += line(x, 62, x, 560, { stroke: C.rule, sw: 1.4, dash: true })));
  const msg = (y, x1, x2, label, kind = "") => {
    let s = arrow(x1, y, x2 + (x2 > x1 ? -2 : 2), y, { kind });
    s += halo(text((x1 + x2) / 2, y - 12, label, { size: 11.5 }));
    return s;
  };
  b += text(20, 84, "Receiving the credential", { anchor: "start", size: 12, weight: 700, fill: C.gok });
  b += box(W - 150, 94, 300, 44, ["1. A key pair is generated; the private", "key stays in the hardware"], { size: 11, fill: C.paper, stroke: C.ink });
  b += key(W + 160, 116, C.gold, 0.8);
  b += msg(170, W, V, "2. Public key + proof of possessing the private key");
  b += msg(220, V, W, "3. Credential: public key inside, issuer's signature");
  b += line(10, 252, 890, 252, { stroke: C.gok, sw: 1, dash: true });
  b += text(20, 272, "Presenting the credential", { anchor: "start", size: 12, weight: 700, fill: C.gok });
  b += msg(305, D, W, "4. Request + one-time value (nonce)");
  b += box(W - 175, 330, 350, 58, ["5. Aynur approves; nonce + verifier address +", "presentation digest signed with the private key"], { size: 11, fill: C.paper, stroke: C.ink });
  b += msg(420, W, D, "6. Credential + selected fields + holder signature");
  b += box(D - 165, 446, 280, 74, ["7. Issuer's signature: credential intact?", "Holder signature, with the public key", "in the credential: presenter is holder?"], { size: 11, fill: "#EAF4EE", stroke: C.green });
  b += box(30, 440, 300, 76, ["A copied credential cannot sign", "a new nonce without the", "private key."], { size: 11.5, weight: 600, fill: C.red50, stroke: C.red, color: C.red });
  save(5, svg(900, 570, b));
}

// ---------- Figure 6: structure of the three formats ----------
{
  let b = "";
  const mono = (x, y, lines, o = {}) =>
    lines.map((l, i) => `<text x="${x}" y="${y + i * 16}" font-family="IBM Plex Mono" font-size="${o.size || 11}" fill="${o.fill || C.ink}" dominant-baseline="middle">${l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/^ +/, (m) => " ".repeat(m.length))}</text>`).join("\n");
  const head = (cx, t) => text(cx, 22, t, { size: 14.5, weight: 700, fill: C.gok });
  // W3C
  b += head(150, "W3C VC 2.0");
  b += `<rect x="15" y="40" width="270" height="200" rx="6" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.3"/>`;
  b += mono(30, 62, ["{", '  "@context": [ … ],', '  "type": [ … ],', '  "issuer": "…",', '  "validFrom": "…",', '  "credentialSubject": {', "     name, degree, department …", "  },", '  "credentialStatus": { … }', "}"], { size: 10.5 });
  b += text(150, 262, "where does the signature go?", { size: 11, italic: true, fill: C.muted });
  b += box(15, 278, 130, 62, ["embedded:", "proof field", "(Data Integrity)"], { size: 10.5 });
  b += box(155, 278, 130, 62, ["envelope:", "JWT · SD-JWT", "· COSE"], { size: 10.5 });
  // SD-JWT VC
  b += head(450, "SD-JWT VC");
  b += box(315, 40, 270, 84, ["Issuer's JWT (signed)", "iss · vct · exp · cnf", "_sd: [digest, digest, digest …]"], { size: 11, fill: C.gok50, stroke: C.gok });
  const tl = (y) => text(450, y, "~", { size: 18, weight: 700, fill: C.muted });
  b += tl(136);
  b += box(315, 148, 270, 38, ["disclosure: [salt, name, value]"], { size: 11, fill: C.gold50, stroke: C.gold });
  b += tl(198);
  b += box(315, 210, 270, 38, ["disclosure: [salt, name, value]"], { size: 11, fill: C.gold50, stroke: C.gold });
  b += tl(260);
  b += box(315, 272, 270, 68, ["Holder binding JWT", "nonce · aud · sd_hash", "(the wallet's signature)"], { size: 11, fill: C.paper, stroke: C.ink });
  // mdoc
  b += head(750, "ISO mdoc");
  const items = [["0", "given_name"], ["1", "family_name"], ["2", "nationality"], ["3", "birth_date"]];
  items.forEach(([n, a], i) => {
    const x = 615 + (i % 2) * 138, y = 40 + Math.floor(i / 2) * 46;
    b += box(x, y, 130, 38, [`${n} · ${a}`], { size: 10.5, fill: C.gold50, stroke: C.gold });
  });
  b += text(750, 140, "each field a separate package (salted)", { size: 10.5, italic: true, fill: C.muted });
  b += arrow(750, 150, 750, 172);
  b += text(758, 161, "digests", { anchor: "start", size: 10.5, fill: C.gok700 });
  b += box(615, 174, 270, 84, ["MSO", "valueDigests · deviceKeyInfo", "validityInfo · docType"], { size: 11, fill: C.gok50, stroke: C.gok });
  b += arrow(750, 260, 750, 284);
  b += box(615, 286, 270, 54, ["COSE_Sign1", "(issuer's signature + certificate)"], { size: 11, fill: C.paper, stroke: C.ink });
  // labels
  const tag = (cx, t, f, s) => box(cx - 135, 362, 270, 30, [t], { size: 10.5, weight: 600, fill: f, stroke: s, r: 15 });
  b += tag(150, "JSON-LD · education, web", C.gok50, C.gok);
  b += tag(450, "JSON · online, web", C.gok50, C.gok);
  b += tag(750, "CBOR · in person, mobile driving licence", C.gok50, C.gok);
  save(6, svg(900, 405, b));
}

console.log("A2 (EN) figures written:", out);
