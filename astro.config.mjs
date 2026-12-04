// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

/**
 * Old multilingual addresses (/en/..., /zh/..., /vi/...) -> new English pages.
 * Single source: redirects/redirect-map.csv (from,to,status). On GitHub Pages each old address
 * gets a small page with an instant redirect and a canonical link to the new URL.
 * True 301s at the edge are prepared separately in redirects/cloudflare-bulk-redirects.csv
 * (not applied until approved).
 */
const redirects = Object.fromEntries(
  readFileSync(new URL('./redirects/redirect-map.csv', import.meta.url), 'utf8')
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split(','))
    .map(([from, to]) => [from.trim(), to.trim()]),
);

// https://astro.build/config
export default defineConfig({
  // Production domain — used for canonical URLs, Open Graph and the sitemap.
  site: 'https://yataiconsulting.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
});
