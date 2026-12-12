/**
 * Competitor-gap calculators plus the for-schools embed page.
 * Route-group data module (route-splitting tranche, 2026-12-12): only this
 * group's entries are in its lazy chunk. The full registry for build scripts
 * is assembled from these groups in ../toolPages.ts.
 */
import { COMPETITOR_GAP_PAGES } from '../competitorGapPages';
import { buildForSchoolsPage } from '../forSchoolsPage';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';

export const GAP_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages({
  'for-schools': buildForSchoolsPage(),
  ...Object.fromEntries(COMPETITOR_GAP_PAGES.map((entry) => [entry.slug, entry] as const)),
});
