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

/**
 * V2.1 (F02, step A): Content Security Policy delivered as an HTML <meta> tag on every Astro page.
 * Astro adds the SHA-256 hashes of its own inline scripts and styles, so no 'unsafe-inline' is
 * needed for scripts. Limits: a <meta> policy cannot set frame-ancestors, report-uri or sandbox,
 * and it is NOT a replacement for HTTP response headers (HSTS, X-Frame-Options, nosniff ...).
 * The CMS page public/admin/index.html is a static file and is not affected.
 * If Web3Forms or Cloudflare Turnstile are switched on in src/config/site.ts, add their origins here.
 */
const INQUIRY_API_ORIGIN = 'https://yatai-backend.georgetxd.workers.dev';

// https://astro.build/config
export default defineConfig({
  // Production domain — used for canonical URLs, Open Graph and the sitemap.
  site: 'https://yataiconsulting.com',
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src 'self' ${INQUIRY_API_ORIGIN}`,
        `form-action 'self' ${INQUIRY_API_ORIGIN}`,
        "frame-src 'none'",
        "object-src 'none'",
        "base-uri 'self'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: { resources: ["'self'"] },
      // style="" attributes are used for animation delays and map positions; allow those only.
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
});
