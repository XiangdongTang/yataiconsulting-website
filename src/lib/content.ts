/**
 * One list of everything published (research articles + policy/market updates), newest first,
 * with the address of its full page. Used by the homepage, section pages, search and sitemap.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type FeedItem = {
  kind: 'article' | 'policy' | 'market';
  slug: string;
  href: string;
  title: string;
  date: Date;
  category: string;
  region: string;
  summary: string;
  verification: string;
  sources: { name: string; url?: string }[];
};

export const updateHref = (slug: string) => `/updates/${slug}/`;
export const articleHref = (slug: string) => `/insights/${slug}/`;

const fromArticle = (e: CollectionEntry<'insights'>): FeedItem => ({
  kind: 'article',
  slug: e.id,
  href: articleHref(e.id),
  title: e.data.title,
  date: e.data.date,
  category: e.data.category,
  region: e.data.region,
  summary: e.data.summary,
  verification: e.data.verification,
  sources: e.data.sources,
});

const fromUpdate = (e: CollectionEntry<'updates'>): FeedItem => ({
  kind: e.data.stream,
  slug: e.id,
  href: updateHref(e.id),
  title: e.data.title,
  date: e.data.date,
  category: e.data.category,
  region: e.data.country,
  summary: e.data.summary,
  verification: e.data.verification,
  sources: e.data.sources,
});

const byDate = (a: FeedItem, b: FeedItem) => b.date.getTime() - a.date.getTime();

export async function getArticles() {
  return (await getCollection('insights', (e) => !e.data.draft)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export async function getUpdates() {
  return (await getCollection('updates', (e) => !e.data.draft)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getFeed(filter?: (i: FeedItem) => boolean): Promise<FeedItem[]> {
  const all = [...(await getArticles()).map(fromArticle), ...(await getUpdates()).map(fromUpdate)].sort(byDate);
  return filter ? all.filter(filter) : all;
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const kindLabel = { article: 'Insight', policy: 'Policy update', market: 'Market update' } as const;

/** Which published items belong on each section page. */
export const sectionFilters: Record<string, (i: FeedItem) => boolean> = {
  insights: () => true,
  'policy-risk': (i) => i.kind === 'policy',
  'market-intelligence': (i) => i.kind === 'market' || i.category === 'Trade & Investment',
  'new-energy': (i) => i.category === 'New Energy & Industry',
  'climate-sustainability': (i) => i.category === 'Climate & Sustainability',
  'ai-transformation': (i) => i.category === 'AI & Transformation',
  industries: (i) => ['New Energy & Industry', 'Climate & Sustainability', 'AI & Transformation'].includes(i.category),
  events: () => false,
};
