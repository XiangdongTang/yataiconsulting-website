/**
 * V2.1 public content policy.
 *
 * Items covered by the site owner's public-content policy are not published on the public site.
 * The check is applied to the WHOLE item: a matching article, update or event is held back in
 * full. Text is never trimmed out of an item, so a mixed-topic news item is not turned into
 * something its source did not say.
 *
 * Applied in src/lib/content.ts to every collection (CMS, manual edits and any future automated
 * collection that writes Markdown), and checked again after the build by
 * scripts/check-restricted-content.mjs, which fails the deploy if the built site still matches.
 * Held-back items stay in the repository; nothing is deleted automatically.
 *
 * The rules live in scripts/restricted-terms.mjs (fingerprints only; one source for both checks).
 */
import { countByRule } from '../../scripts/restricted-terms.mjs';

const itemText = (fields: unknown[]) =>
  fields
    .flat(3)
    .map((v) => (v && typeof v === 'object' ? Object.values(v as Record<string, unknown>).join(' ') : String(v ?? '')))
    .join('\n');

/**
 * Null when the item may be published; otherwise a log-safe summary such as "R03×2, R11×1"
 * (rule numbers and counts only, never the matched words).
 */
export function restrictedMatch(fields: unknown[]): string | null {
  const hits = countByRule(itemText(fields)) as { id: string; count: number }[];
  if (!hits.length) return null;
  return hits.map((r) => `${r.id}×${r.count}`).join(', ');
}

/**
 * An item id that is safe for public logs: a fingerprint when the id itself matches a rule,
 * also when its words are joined by hyphens or underscores (as in file names).
 */
export const logSafeId = (id: string): string => {
  if (!(countByRule(id) as unknown[]).length && !(countByRule(id.replace(/[-_/.]+/g, ' ')) as unknown[]).length) return id;
  let h = 0x811c9dc5; // FNV-1a fingerprint (not for security, only to avoid printing the id)
  for (const ch of id) h = Math.imul(h ^ ch.codePointAt(0)!, 0x01000193) >>> 0;
  return `item#${h.toString(16).padStart(8, '0')}`;
};

/** True when any text field of an item matches the restricted-content list. */
export const isRestricted = (fields: unknown[]): boolean => restrictedMatch(fields) !== null;
