import type { APIRoute } from 'astro';
import { defaultLang, languages, langs, localizePath, pageSlugs } from '../i18n/config';
import { site } from '../config/site';

/** Multilingual sitemap with hreflang alternates — no extra dependency needed. */
export const GET: APIRoute = ({ site: astroSite }) => {
  const base = astroSite ?? new URL(site.url);
  const slugs = ['', ...pageSlugs];

  const urls = slugs.flatMap((slug) =>
    langs.map((lang) => {
      const links = langs
        .map((alt) => `    <xhtml:link rel="alternate" hreflang="${languages[alt].htmlLang}" href="${new URL(localizePath(alt, slug), base).href}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${new URL(localizePath(defaultLang, slug), base).href}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${new URL(localizePath(lang, slug), base).href}</loc>\n${links}\n  </url>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
