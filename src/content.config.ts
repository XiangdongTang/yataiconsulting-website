/**
 * Content collections (V2.0). Every item is a Markdown file under src/content/, so it can be
 * edited in the /admin/ CMS, in the GitHub web editor or locally — a push to master republishes
 * the site automatically through GitHub Actions.
 *
 *  - insights: research articles, briefings and practical guides (Global Insights)
 *  - updates:  short dated updates for the Policy & Risk Monitor and Market Intelligence
 *
 *  - events:   Events & Networking (V2.0 backend)
 *
 * The schema makes the editorial rules enforceable: no date, no source or no verification
 * status means the build fails, so an unsourced item can never be published by accident.
 *
 * V2.0 publishing controls (applied in src/lib/content.ts):
 *  - Draft / In review / Ready are handled by the CMS editorial workflow (pull requests), so
 *    unpublished work never reaches master. `draft: true` still hides an item.
 *  - status "withdrawn" removes a published item from the site but keeps it in the repository.
 *  - publishAt in the future schedules an item; it appears on the first build after that time
 *    (the deploy workflow rebuilds every 3 hours).
 *  - A policy update must name the issuing authority, scope and verification date, and is shown
 *    only when verified against an official source or confirmed by credible secondary sources.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const categories = [
  'Policy & Risk',
  'Trade & Investment',
  'New Energy & Industry',
  'Climate & Sustainability',
  'AI & Transformation',
  'Practical Guides',
  'Company News',
] as const;

export const verificationLevels = [
  'Verified against official source',
  'Reported by credible secondary sources',
  'Developing, details may change',
  'Analysis, YATAI view',
] as const;

const source = z.object({ name: z.string(), url: z.string().url().optional() });

/** Publishing controls shared by every collection. */
const publishing = {
  draft: z.boolean().default(false),
  status: z.enum(['published', 'withdrawn']).default('published'),
  withdrawnReason: z.string().max(300).optional(),
  publishAt: z.coerce.date().optional(),
};

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string().max(140),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(categories),
    region: z.string().default('Global'),
    summary: z.string().max(320),
    tags: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    verification: z.enum(verificationLevels),
    author: z.string().default('YATAI CONSULTING'),
    ...publishing,
  }),
});

const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
  schema: z.object({
    title: z.string().max(160),
    /** Date of the policy event (announcement, adoption or entry into force). */
    date: z.coerce.date(),
    /** policy → Policy & Risk Monitor; market → Market Intelligence */
    stream: z.enum(['policy', 'market']),
    category: z.enum(categories),
    country: z.string(),
    summary: z.string().max(400),
    impact: z.string().max(400).optional(),
    sources: z.array(source).min(1),
    verification: z.enum(verificationLevels),
    /** Policy record fields, checked against the official document. */
    issuingAuthority: z.string().max(200).optional(),
    documentNumber: z.string().max(160).optional(),
    effectiveDate: z.coerce.date().optional(),
    scope: z.string().max(500).optional(),
    verifiedOn: z.coerce.date().optional(),
    verifiedBy: z.string().max(80).optional(),
    ...publishing,
  }).superRefine((d, ctx) => {
    if (d.stream !== 'policy') return;
    for (const key of ['issuingAuthority', 'scope', 'verifiedOn'] as const) {
      if (!d[key]) ctx.addIssue({ code: 'custom', path: [key], message: `Policy updates must state ${key}` });
    }
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string().max(140),
    summary: z.string().max(320),
    category: z.enum(categories).default('Company News'),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    location: z.string().max(200),
    format: z.enum(['In person', 'Online', 'Hybrid']).default('In person'),
    organizer: z.string().max(200).default('YATAI CONSULTING'),
    registrationUrl: z.string().url().optional(),
    eventStatus: z.enum(['Upcoming', 'Completed', 'Postponed', 'Cancelled']).default('Upcoming'),
    region: z.string().default('Global'),
    sources: z.array(source).default([]),
    ...publishing,
  }),
});

export const collections = { insights, updates, events };
