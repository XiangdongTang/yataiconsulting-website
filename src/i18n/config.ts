import { zh } from './zh';
import { en } from './en';
import { vi } from './vi';
import type { Dictionary } from './zh';

export const languages = {
  zh: { label: '中文', short: '中', htmlLang: 'zh-CN', ogLocale: 'zh_CN' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
  vi: { label: 'Tiếng Việt', short: 'VI', htmlLang: 'vi', ogLocale: 'vi_VN' },
} as const;

export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'zh';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in languages;
}

const dictionaries: Record<Lang, Dictionary> = { zh, en, vi };

export function t(lang: Lang): Dictionary {
  return dictionaries[lang];
}

/** All inner pages (slug = URL segment), generated for every language. */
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

/** Sub-pages and the main-navigation section they belong to (for nav highlight and breadcrumbs). */
export const parentOf: Partial<Record<PageSlug, PageSlug>> = {
  'operations-consulting': 'consulting',
  'china-to-vietnam': 'cross-border',
  'vietnam-to-china': 'cross-border',
  'trade-supply-chain': 'cross-border',
};

/** Main navigation order. `slug: ''` is the language home page. */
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

/** Build a localized URL path, always with a trailing slash: /zh/, /en/about/ */
export function localizePath(lang: Lang, slug: string = ''): string {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}
