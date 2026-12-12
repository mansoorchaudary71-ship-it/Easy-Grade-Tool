/**
 * What-if planning calculators.
 * Route-group data module (route-splitting tranche, 2026-12-12): only this
 * group's entries are in its lazy chunk. The full registry for build scripts
 * is assembled from these groups in ../toolPages.ts.
 */
import { WHAT_IF_PAGES } from '../whatIfPages';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';

export const WHAT_IF_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages(
  Object.fromEntries(WHAT_IF_PAGES.map((entry) => [entry.slug, entry] as const)),
);
