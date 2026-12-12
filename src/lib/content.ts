/**
 * One list of everything published (research articles + policy/market updates), newest first,
 * with the address of its full page. Used by the homepage, section pages, search and sitemap.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { logSafeId, restrictedMatch } from '../config/contentPolicy';

export type FeedItem = {
  kind: 'article' | 'policy' | 'market' | 'event';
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
export const eventHref = (slug: string) => `/events/${slug}/`;

/** Time of this build. Items scheduled with a later publishAt stay hidden until a later build. */
const BUILD_TIME = Date.now();

/** Verification levels a policy update needs before it may appear on the site. */
export const PUBLISHABLE_POLICY_LEVELS = ['Verified against official source', 'Reported by credible secondary sources'];

type Publishable = { draft: boolean; status: 'published' | 'withdrawn'; publishAt?: Date };

/** V2.0 publishing rules: not a draft, not withdrawn, publish time reached. */
export const isLive = (d: Publishable) =>
  !d.draft && d.status === 'published' && (!d.publishAt || d.publishAt.getTime() <= BUILD_TIME);

/** V2.1 content policy: the whole entry (front matter + body) is checked; see src/config/contentPolicy.ts. */
const reported = new Set<string>();
const isAllowed = (e: { id: string; collection?: string; data: Record<string, unknown>; body?: string }) => {
  // Only published items are reported, so drafts and withdrawn items stay quiet in the build log.
  const hit = restrictedMatch([Object.values(e.data), e.body ?? '']);
  if (hit && !reported.has(e.id)) {
    reported.add(e.id);
    console.warn(`[content-policy] held back from the website: ${e.collection ?? 'item'}/${logSafeId(e.id)} (rules ${hit})`);
  }
  return hit === null;
};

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
  return (await getCollection('insights', (e) => isLive(e.data) && isAllowed(e))).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export async function getUpdates() {
  return (
    await getCollection(
      'updates',
      (e) => isLive(e.data) && isAllowed(e) && (e.data.stream !== 'policy' || PUBLISHABLE_POLICY_LEVELS.includes(e.data.verification)),
    )
  ).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
/** Events, soonest upcoming first, then past events newest first. */
export async function getEvents() {
  const list = await getCollection('events', (e) => isLive(e.data) && isAllowed(e));
  const now = BUILD_TIME;
  const upcoming = list.filter((e) => e.data.startDate.getTime() >= now).sort((a, b) => a.data.startDate.getTime() - b.data.startDate.getTime());
  const past = list.filter((e) => e.data.startDate.getTime() < now).sort((a, b) => b.data.startDate.getTime() - a.data.startDate.getTime());
  return { upcoming, past };
}
export const eventToFeedItem = (e: CollectionEntry<'events'>): FeedItem => ({
  kind: 'event',
  slug: e.id,
  href: eventHref(e.id),
  title: e.data.title,
  date: e.data.startDate,
  category: e.data.category,
  region: e.data.region,
  summary: e.data.summary,
  verification: `Event status: ${e.data.eventStatus}`,
  sources: e.data.sources,
});

export async function getFeed(filter?: (i: FeedItem) => boolean): Promise<FeedItem[]> {
  const all = [...(await getArticles()).map(fromArticle), ...(await getUpdates()).map(fromUpdate)].sort(byDate);
  return filter ? all.filter(filter) : all;
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const kindLabel = { article: 'Insight', policy: 'Policy update', market: 'Market update', event: 'Event' } as const;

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
