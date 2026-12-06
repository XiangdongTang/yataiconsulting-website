#!/usr/bin/env node
/**
 * Checks the built site (dist/) against redirects/redirect-map.csv.
 * For every old address it confirms:
 *   1. a redirect page exists at the old path,
 *   2. it redirects to the expected new path and carries a canonical link to it,
 *   3. the new path exists as a real page (not another redirect).
 * Exit code 1 if anything fails. Run after `npm run build`:  npm run check:redirects
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// fileURLToPath gives a correct native path on Windows (D:\...) and handles spaces and non-ASCII characters.
const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const site = 'https://yataiconsulting.com';

const rows = readFileSync(join(root, 'redirects/redirect-map.csv'), 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((l) => l.split(',').map((x) => x.trim()));

const fileFor = (p) => join(dist, p, 'index.html');
const isRedirectPage = (html) => /<meta http-equiv="refresh"/i.test(html);

const lines = [];
let failures = 0;
for (const [from, to, status] of rows) {
  const problems = [];
  const fromFile = fileFor(from);
  if (!existsSync(fromFile)) {
    problems.push('no redirect page at old path');
  } else {
    const html = readFileSync(fromFile, 'utf8');
    if (!isRedirectPage(html)) problems.push('old path is a normal page, not a redirect');
    if (!html.includes(`content="0;url=${to}"`)) problems.push(`does not redirect to ${to}`);
    if (!html.includes(`rel="canonical" href="${site}${to}"`)) problems.push('canonical link missing or wrong');
  }
  const toFile = fileFor(to);
  if (!existsSync(toFile)) problems.push(`target ${to} does not exist`);
  else if (isRedirectPage(readFileSync(toFile, 'utf8'))) problems.push(`target ${to} is itself a redirect (chain)`);
  if (status !== '301') problems.push(`unexpected status ${status}`);

  if (problems.length) failures++;
  lines.push(`${problems.length ? 'FAIL' : 'OK  '}  ${from.padEnd(32)} -> ${to}${problems.length ? '   (' + problems.join('; ') + ')' : ''}`);
}

const summary = `Redirect check: ${rows.length - failures} of ${rows.length} old addresses OK, ${failures} failed.`;
const report = [summary, '', ...lines, ''].join('\n');
writeFileSync(join(root, 'redirect-report.txt'), report);
console.log(report);
process.exit(failures ? 1 : 0);
