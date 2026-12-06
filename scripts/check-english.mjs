#!/usr/bin/env node
/**
 * English-only check of the built site (dist/). Fails (exit 1) if any page:
 *   - contains Chinese characters or Vietnamese-specific letters,
 *   - declares a page language other than English, or alternate-language (hreflang) links,
 *   - links to an old /en/, /zh/ or /vi/ address (redirect pages themselves are skipped).
 * Run after `npm run build`:  npm run check:english
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// fileURLToPath gives a correct native path on Windows (D:\...) and handles spaces and non-ASCII characters.
const dist = fileURLToPath(new URL('../dist', import.meta.url));

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const files = walk(dist).filter((f) => /\.(html|xml|txt|json|yml)$/.test(f));

// Chinese (CJK ideographs and punctuation) and letters used only in Vietnamese.
const nonEnglish = /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]|[\u0102\u0103\u00c2\u00e2\u0110\u0111\u00ca\u00ea\u00d4\u00f4\u01a0\u01a1\u01af\u01b0]|[\u1ea0-\u1ef9]/u;

let pages = 0;
const problems = [];
for (const file of files) {
  const rel = relative(dist, file);
  const text = readFileSync(file, 'utf8');
  const isRedirect = /<meta http-equiv="refresh"/i.test(text);
  if (file.endsWith('.html') && !isRedirect) pages++;

  const m = text.match(nonEnglish);
  if (m) {
    const i = text.indexOf(m[0]);
    problems.push(`${rel}: non-English text near "${text.slice(Math.max(0, i - 30), i + 30).replace(/\s+/g, ' ')}"`);
  }
  if (!file.endsWith('.html') || isRedirect) continue;

  const lang = text.match(/<html[^>]*\slang="([^"]+)"/i)?.[1];
  if (lang !== 'en') problems.push(`${rel}: page language is "${lang ?? 'missing'}", expected "en"`);
  if (/hreflang=/i.test(text)) problems.push(`${rel}: has alternate-language (hreflang) links`);
  if (/og:locale:alternate/i.test(text)) problems.push(`${rel}: has alternate-locale tags`);
  const oldLink = text.match(/href="(?:https:\/\/yataiconsulting\.com)?\/(?:en|zh|vi)\/[^"]*"/);
  if (oldLink) problems.push(`${rel}: links to an old address ${oldLink[0]}`);
}

if (problems.length) {
  console.log(`English-only check FAILED (${problems.length} problem(s)):`);
  for (const p of problems) console.log('  - ' + p);
  process.exit(1);
}
console.log(`English-only check passed: ${pages} pages and ${files.length} files checked, no Chinese or Vietnamese text, no language switching.`);
