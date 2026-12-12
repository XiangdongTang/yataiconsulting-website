// V2.1 guard: fails if any public file in dist/ (pages, sitemap, robots, CMS config, scripts,
// SVG, image file names) still matches the restricted-content list. Run after `astro build`.
// Font files and other binaries are skipped; their names are still checked.
//
// Log policy: GitHub Actions logs of a public repository are public, so the log shows only the
// file, the rule number (rules: scripts/restricted-terms.mjs) and the number of matches. It never
// prints a matched word or surrounding text. If a file's own path matches a rule, the path is
// replaced by a short fingerprint ("path#1a2b3c4d") that can be looked up locally with --reveal.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { countByRule, RESTRICTED_RULES } from './restricted-terms.mjs';

const root = new URL('../dist/', import.meta.url).pathname;
const reveal = process.argv.includes('--reveal'); // local use only: print real paths
const textExt = new Set(['.html', '.xml', '.txt', '.json', '.js', '.mjs', '.css', '.svg', '.yml', '.yaml', '.webmanifest', '']);
const findings = [];
if (!RESTRICTED_RULES.length) {
  console.error('Restricted-content check FAILED: no rules loaded.');
  process.exit(1);
}
let files = 0;

const label = (rel, hidden) =>
  hidden && !reveal ? `path#${createHash('sha256').update(rel).digest('hex').slice(0, 8)}` : rel;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const rel = relative(root, p);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    files++;
    // File names are also checked with hyphens, underscores, dots and slashes read as spaces, so a
    // name that spells a restricted phrase is fingerprinted in the log (it is not counted as a match
    // unless it matches as written).
    const pathRules = countByRule(rel);
    const pathHidden = pathRules.length || countByRule(rel.replace(/[-_/.]+/g, ' ')).length;
    const contentRules = textExt.has(extname(name).toLowerCase()) ? countByRule(readFileSync(p, 'utf8')) : [];
    if (pathRules.length || contentRules.length) {
      const fmt = (list) => list.map((r) => `${r.id}×${r.count}`).join(', ');
      findings.push(`${label(rel, pathHidden)}: ${[pathRules.length && `file name ${fmt(pathRules)}`, contentRules.length && `content ${fmt(contentRules)}`].filter(Boolean).join('; ')}`);
    }
  }
}
walk(root);
if (findings.length) {
  console.error(`Restricted-content check FAILED: ${findings.length} file(s) in the built site match the content policy.`);
  for (const f of findings.slice(0, 100)) console.error('  ' + f);
  console.error('Rule numbers refer to the owner\'s content-policy list. Run locally with --reveal to see full paths.');
  process.exit(1);
}
console.log(`Restricted-content check passed: ${files} built files, 0 matches.`);
