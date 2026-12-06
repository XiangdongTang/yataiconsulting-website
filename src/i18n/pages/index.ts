import type { PageSlug } from '../config';
import type { PageContent } from './types';
import { enPages } from './en';

export function getPage(slug: PageSlug): PageContent {
  return enPages[slug];
}

export type { PageContent, Block, CardItem, Article } from './types';
