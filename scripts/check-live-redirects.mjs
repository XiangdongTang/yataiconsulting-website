#!/usr/bin/env node
/**
 * LIVE check, for use only AFTER the Cloudflare redirect rules have been approved and applied.
 * Requests every old address on the live domain (apex and www) without following redirects and
 * confirms a single 301 to the correct new page. Read-only: it only sends GET requests.
 *   node scripts/check-live-redirects.mjs
 */
import { readFileSync } from 'node:fs';

const rows = readFileSync(new URL('../redirects/redirect-map.csv', import.meta.url), 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((l) => l.split(',').map((x) => x.trim()));

const hosts = ['https://yataiconsulting.com', 'https://www.yataiconsulting.com'];
let failures = 0;
for (const host of hosts) {
  for (const [from, to] of rows) {
    const want = `https://yataiconsulting.com${to}`;
    try {
      const res = await fetch(host + from, { redirect: 'manual' });
      const loc = res.headers.get('location') ?? '';
      const okDirect = res.status === 301 && loc === want;
      // www may first redirect to the apex; accept that only if the apex then answers 301 correctly.
      let ok = okDirect;
      if (!ok && host.includes('www.') && [301, 308].includes(res.status) && loc === `https://yataiconsulting.com${from}`) {
        const res2 = await fetch(loc, { redirect: 'manual' });
        ok = res2.status === 301 && res2.headers.get('location') === want;
      }
      if (!ok) failures++;
      console.log(`${ok ? 'OK  ' : 'FAIL'}  ${host}${from} -> ${res.status} ${loc}`);
    } catch (e) {
      failures++;
      console.log(`FAIL  ${host}${from} -> ${e.message}`);
    }
  }
}
console.log(`\nLive redirect check: ${failures ? failures + ' failed' : 'all passed'}.`);
process.exit(failures ? 1 : 0);
