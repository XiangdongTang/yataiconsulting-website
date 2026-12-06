import { en, type Dictionary } from './en';

/**
 * The site is English-only. Every page lives at the domain root with no language prefix.
 * (Older /zh/, /vi/ and /en/ addresses are redirected; see redirects/redirect-map.csv.)
 */
export const siteLang = { htmlLang: 'en', ogLocale: 'en_US' } as const;

/** Interface text. Kept as a function so components read it the same way everywhere. */
export function t(): Dictionary {
  return en;
}

/** All content pages that come from src/i18n/pages/en.ts. */
export const pageSlugs = [
  'about',
  'consulting',
  'operations-consulting',
  'cross-border',
  'china-to-vietnam',
  'vietnam-to-china',
  'trade-supply-chain',
  'market-expansion',
  'resources',
  'news',
  'contact',
] as const;
export type PageSlug = (typeof pageSlugs)[number];

/** The existing advisory service pages, served under /services/<slug>/. */
export const serviceSlugs = [
  'consulting',
  'operations-consulting',
  'cross-border',
  'china-to-vietnam',
  'vietnam-to-china',
  'trade-supply-chain',
  'market-expansion',
  'resources',
] as const satisfies readonly PageSlug[];
export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(slug);
}

/** Sub-pages and the page they belong to (for breadcrumbs). */
export const parentOf: Partial<Record<PageSlug, PageSlug>> = {
  'operations-consulting': 'consulting',
  'china-to-vietnam': 'cross-border',
  'vietnam-to-china': 'cross-border',
  'trade-supply-chain': 'cross-border',
};

/**
 * URL of a content page, always with a trailing slash.
 *   ''          -> /
 *   about       -> /about/
 *   contact     -> /contact/
 *   news        -> /insights/
 *   service     -> /services/<slug>/
 */
export function pagePath(slug: string = ''): string {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  if (!clean) return '/';
  if (clean === 'about' || clean === 'contact') return `/${clean}/`;
  if (clean === 'news') return '/insights/';
  if (isServiceSlug(clean)) return `/services/${clean}/`;
  return `/${clean}/`;
}

/** Main navigation order. */
export const navItems: { key: keyof Dictionary['nav']; slug: '' | PageSlug }[] = [
  { key: 'home', slug: '' },
  { key: 'about', slug: 'about' },
  { key: 'consulting', slug: 'consulting' },
  { key: 'crossBorder', slug: 'cross-border' },
  { key: 'market', slug: 'market-expansion' },
  { key: 'resources', slug: 'resources' },
  { key: 'news', slug: 'news' },
  { key: 'contact', slug: 'contact' },
];
