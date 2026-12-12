/**
 * Shared finalization for tool-page entries: keyword-mapped extras, on-page
 * SEO pass and per-page share-card URL. Applied once per entry record —
 * by each route group's data module in the client bundle, and by the full
 * registry (toolPages.ts) in build scripts. Idempotent per record so an
 * entry can never accumulate duplicated sections/FAQs.
 */
import { BASE_CANONICAL_ORIGIN } from './constants';
import { applySeoExtras } from './seoExtras';
import { applyOnPageSeo } from './onPageSeo';
import type { ToolPageEntry } from './toolPageTypes';

const finalized = new WeakSet<Record<string, ToolPageEntry>>();

export function finalizeToolPages(
  pages: Record<string, ToolPageEntry>,
): Record<string, ToolPageEntry> {
  if (finalized.has(pages)) return pages;
  finalized.add(pages);
  // Keyword-mapped sections, lookup tables and FAQs (SEO round 2026-10-26)
  applySeoExtras(pages);
  // Exact primary keyword in title, H1 and first paragraph of every page (SEO round 2026-11-02)
  applyOnPageSeo(pages);
  // Every page gets its own share card: public/og-cards/<slug with / replaced by ->-1200x630.png
  for (const entry of Object.values(pages)) {
    entry.ogImage = `${BASE_CANONICAL_ORIGIN}/og-cards/${entry.slug.replace(/\//g, '-')}-1200x630.png`;
  }
  return pages;
}

export function toolPageCanonical(entry: ToolPageEntry): string {
  return `${BASE_CANONICAL_ORIGIN}${entry.path}`;
}
