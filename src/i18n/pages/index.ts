import type { Lang, PageSlug } from '../config';
import type { PageContent, PageSet } from './types';
import { zhPages } from './zh';
import { enPages } from './en';
import { viPages } from './vi';

const sets: Record<Lang, PageSet> = { zh: zhPages, en: enPages, vi: viPages };

export function getPage(lang: Lang, slug: PageSlug): PageContent {
  return sets[lang][slug];
}

export type { PageContent, Block, CardItem, Article } from './types';
