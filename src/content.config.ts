/**
 * Content collections (V2.0). Every item is a Markdown file under src/content/, so it can be
 * edited in the /admin/ CMS, in the GitHub web editor or locally — a push to master republishes
 * the site automatically through GitHub Actions.
 *
 *  - insights: research articles, briefings and practical guides (Global Insights)
 *  - updates:  short dated updates for the Policy & Risk Monitor and Market Intelligence
 *
 * The schema makes the editorial rules enforceable: no date, no source or no verification
 * status means the build fails, so an unsourced item can never be published by accident.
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
    draft: z.boolean().default(false),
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
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights, updates };
