// Maintenance tool for the site owner: turns the PRIVATE rule list (kept outside this repository)
// into the fingerprints used by scripts/restricted-terms.mjs. It never prints the terms themselves.
//
//   node scripts/restricted-rules-hash.mjs <path-to-private-rules.json>
//
// Private file format: { "rules": [ { "id": "R01", "kind": "w" | "p" | "s", "terms": ["..."] } ] }
//   w = whole word or phrase (up to 3 words), p = word followed by a hyphen (write the hyphen),
//   s = text anywhere, including inside a word.
import { readFileSync } from 'node:fs';
import { fingerprint, foldWord, foldText } from './restricted-terms.mjs';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/restricted-rules-hash.mjs <private-rules.json>');
  process.exit(2);
}
const { rules } = JSON.parse(readFileSync(file, 'utf8'));
const out = rules.map(({ id, kind, terms }) => {
  if (kind === 's') {
    const lengths = new Set(terms.map((t) => [...t].length));
    if (lengths.size !== 1) throw new Error(`${id}: all terms of an "s" rule must have the same length`);
    return { id, kind, n: [...lengths][0], h: terms.map((t) => fingerprint('s', foldText(t))) };
  }
  if (kind === 'p' && !terms.every((t) => t.endsWith('-'))) throw new Error(`${id}: "p" terms end with a hyphen`);
  if (kind === 'w' && !terms.every((t) => t.split(/[^A-Za-z0-9_]+/).filter(Boolean).length <= 3)) {
    throw new Error(`${id}: "w" terms have at most 3 words`);
  }
  return { id, kind, h: terms.map((t) => fingerprint(kind, foldWord(t))) };
});
console.log(JSON.stringify(out, null, 0).replace(/\},\{/g, '},\n  {').replace(/^\[/, '[\n  ').replace(/\]$/, ',\n]'));
