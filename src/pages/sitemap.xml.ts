import type { APIRoute } from 'astro';
import { pagePath, pageSlugs } from '../i18n/config';
import { site } from '../config/site';
import { eventToFeedItem, getEvents, getFeed } from '../lib/content';

/** English sitemap. Every indexable page is listed once, at its root-level URL. */
const extraPaths: string[] = [
  '/services/',
  '/policy-risk/',
  '/industries/',
  '/industries/new-energy/',
  '/industries/climate-sustainability/',
  '/industries/ai-transformation/',
  '/market-intelligence/',
  '/events/',
];

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = astroSite ?? new URL(site.url);
  const { upcoming, past } = await getEvents();
  const feed = [...(await getFeed()), ...[...upcoming, ...past].map(eventToFeedItem)];
  const lastmod = new Map(feed.map((i) => [i.href, i.date.toISOString().slice(0, 10)]));
  const paths = ['/', ...pageSlugs.map((slug) => pagePath(slug)), ...extraPaths, ...feed.map((i) => i.href)];
  const unique = [...new Set(paths)];

  const urls = unique.map((p) => {
    const mod = lastmod.get(p);
    return `  <url>\n    <loc>${new URL(p, base).href}</loc>${mod ? `\n    <lastmod>${mod}</lastmod>` : ''}\n  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
