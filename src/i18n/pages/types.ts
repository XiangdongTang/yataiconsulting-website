import type { PageSlug } from '../config';

/**
 * Content model for inner pages. Each language file (zh.ts / en.ts / vi.ts in this folder)
 * provides a PageContent for every slug, written independently in that language.
 */

export interface CardItem {
  title: string;
  text: string;
  points?: string[];
}

export interface Article {
  category: string;
  title: string;
  summary: string;
  body: string[];
}

export type Block =
  | {
      type: 'prose';
      kicker?: string;
      title: string;
      paragraphs: string[];
      highlight?: { title: string; items: string[] };
    }
  | { type: 'cards'; kicker?: string; title: string; intro?: string; items: CardItem[]; columns?: 2 | 3 | 4 }
  | { type: 'checklist'; kicker?: string; title: string; intro?: string; groups: { title: string; items: string[] }[] }
  | { type: 'steps'; kicker?: string; title: string; intro?: string; items: { title: string; text: string }[] }
  | { type: 'faq'; kicker?: string; title: string; items: { q: string; a: string }[] }
  | { type: 'note'; title: string; text: string }
  | {
      type: 'links';
      kicker?: string;
      title: string;
      intro?: string;
      items: { title: string; text: string; href: string; label: string }[];
    }
  | { type: 'articles'; kicker?: string; title: string; intro?: string; items: Article[] }
  | { type: 'contact' };

export interface PageContent {
  /** Short page name (breadcrumbs, related links). */
  title: string;
  /** <title> tag — unique per page and language. */
  metaTitle: string;
  /** Meta description — roughly 70–160 characters. */
  description: string;
  /** One-line summary used on "related pages" cards. */
  summary: string;
  hero: { kicker: string; title: string; lead: string; points?: string[] };
  blocks: Block[];
  related: PageSlug[];
  cta: { title: string; text: string };
}

export type PageSet = Record<PageSlug, PageContent>;
