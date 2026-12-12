/**
 * Public-content policy rules (V2.1). Shared by the build-time content filter
 * (src/config/contentPolicy.ts) and the post-build guard (scripts/check-restricted-content.mjs).
 *
 * The terms are not stored here in readable form. Each rule keeps only salted SHA-256
 * fingerprints of its terms; text is checked by fingerprinting its candidate words, phrases and
 * substrings and comparing. Matching is exact, so the result is the same as matching the plain
 * list. The plain list is kept by the site owner outside this repository; after editing it, run
 * scripts/restricted-rules-hash.mjs and paste the output below.
 *
 * Note: fingerprints hide the list from casual reading only. Anyone who guesses a word can test
 * it against a fingerprint, so this is not a secret in the cryptographic sense.
 *
 * Matching rules (identical to a case-insensitive Unicode regular expression):
 *  - kind "w": a whole word or a phrase of up to 3 words (word = letters, digits, underscore);
 *  - kind "p": a whole word immediately followed by a hyphen;
 *  - kind "s": n characters anywhere in the text, also inside a longer word.
 * Logs refer to a rule number only, never to the matched text, because GitHub Actions logs of a
 * public repository are public.
 */
import { createHash } from 'node:crypto';

const SALT = 'yatai-content-policy-v1';

/** Salted fingerprint of one candidate (24 hex characters of SHA-256). */
export const fingerprint = (kind, candidate) =>
  createHash('sha256').update(`${SALT}\u0000${kind}\u0000${candidate}`).digest('hex').slice(0, 24);

// Case folding used by a case-insensitive Unicode regular expression for word characters:
// A-Z, plus U+017F (long s) and U+212A (Kelvin sign), which fold to "s" and "k".
const foldChar = (c) => (c === 'ſ' ? 's' : c === 'K' ? 'k' : c.toLowerCase());
export const foldWord = (s) => s.replace(/[A-ZſK]/g, foldChar);
/** Fold for "s" rules: every character that has a single-character lower-case form. */
const foldCp = (c) => {
  if (c === 'ſ') return 's';
  const l = c.toLowerCase();
  return [...l].length === 1 ? l : c;
};
export const foldText = (s) => [...s].map(foldCp).join('');

// prettier-ignore
export const RESTRICTED_RULES = [
  {"id":"R01","kind":"w","h":["c603d274cb177f652fc337ad"]},
  {"id":"R02","kind":"w","h":["0568de809d0bea5bb37e45a2"]},
  {"id":"R03","kind":"w","h":["abd529a60be70885e51c27b5"]},
  {"id":"R04","kind":"w","h":["0702a0005828865f0fcdba85","d040567e4815abf6ecf8313c"]},
  {"id":"R05","kind":"w","h":["b434cc343e1a60f9041d35b3"]},
  {"id":"R06","kind":"p","h":["97a8211488f4d194971a62c6"]},
  {"id":"R07","kind":"w","h":["27b14276f976796475c1953d"]},
  {"id":"R08","kind":"w","h":["1804cf40c7e56fe64a055aa2"]},
  {"id":"R09","kind":"w","h":["a64ad9191854af743484ae37"]},
  {"id":"R10","kind":"w","h":["96df22fd9a0a894efafeb25f"]},
  {"id":"R11","kind":"w","h":["c47a31e7ea5ab53e1acede62"]},
  {"id":"R12","kind":"w","h":["afc2a09442ff1e64b60f42c3"]},
  {"id":"R13","kind":"w","h":["bb288d8e143cdb91d02d0a12"]},
  {"id":"R14","kind":"w","h":["c851f6db7dd7249c8e1ce3d2"]},
  {"id":"R15","kind":"w","h":["7bea7476b2bf5690d529a55a"]},
  {"id":"R16","kind":"w","h":["c64a7463a46939c102e1d5c8"]},
  {"id":"R17","kind":"w","h":["feab9c05c9791ebf8976ccf8"]},
  {"id":"R18","kind":"w","h":["370753d6ca98407689f8754c"]},
  {"id":"R19","kind":"w","h":["29aa95ef19d0892e49d1731e"]},
  {"id":"R20","kind":"w","h":["63f0c389b5f1523905b7826f"]},
  {"id":"R21","kind":"s","n":10,"h":["77a5e175a5f223874f8d4590","8aed3ea8c29461ded6de2381"]},
  {"id":"R22","kind":"s","n":2,"h":["0ab34c5d4c490bb42723b950"]},
  {"id":"R23","kind":"s","n":2,"h":["7d1aef145f75e8c2ae688bb1"]},
  {"id":"R24","kind":"s","n":2,"h":["0d8ea480772fa54aefc4253a"]},
  {"id":"R25","kind":"s","n":2,"h":["4c4a1d9e65247aaee33781ed"]},
  {"id":"R26","kind":"s","n":2,"h":["9dbbcef5e4a18589a2694ab5"]},
];

const byKind = { w: new Map(), p: new Map(), s: new Map() };
const lengths = new Set();
for (const r of RESTRICTED_RULES) {
  for (const h of r.h) byKind[r.kind].set(h, r.id);
  if (r.kind === 's') lengths.add(r.n);
}

const WORD = /[A-Za-z0-9_ſK]+/g;

/** Number of matches per rule in a text: [{ id, count }], only rules that matched, in rule order. */
export function countByRule(text) {
  text = String(text ?? '');
  const counts = new Map();
  const hit = (map, kind, cand) => {
    const id = map.get(fingerprint(kind, cand));
    if (id) counts.set(id, (counts.get(id) || 0) + 1);
  };
  // Words and phrases of up to 3 words, with the exact text between the words.
  const toks = [...text.matchAll(WORD)].map((m) => [m.index, m.index + m[0].length]);
  for (let i = 0; i < toks.length; i++) {
    for (let j = i; j < Math.min(i + 3, toks.length); j++) {
      hit(byKind.w, 'w', foldWord(text.slice(toks[i][0], toks[j][1])));
    }
    if (text[toks[i][1]] === '-') hit(byKind.p, 'p', foldWord(text.slice(toks[i][0], toks[i][1])) + '-');
  }
  // Substrings of the rule lengths, anywhere in the text.
  if (lengths.size) {
    const cps = [...text].map(foldCp);
    for (const n of lengths) {
      for (let i = 0; i + n <= cps.length; i++) hit(byKind.s, 's', cps.slice(i, i + n).join(''));
    }
  }
  return RESTRICTED_RULES.filter((r) => counts.has(r.id)).map((r) => ({ id: r.id, count: counts.get(r.id) }));
}

/** True when the text matches any rule. */
export const matchesAny = (text) => countByRule(text).length > 0;
