/**
 * CGPA converter pages: per-university pages plus HEC Pakistan and IB converter.
 * Route-group data module (route-splitting tranche, 2026-12-12): only this
 * group's entries are in its lazy chunk. The full registry for build scripts
 * is assembled from these groups in ../toolPages.ts.
 */
import { buildCgpaUniversityPages } from '../cgpaUniversityPages';
import { SEASONAL_PAGES } from '../seasonalPages';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';

export const CGPA_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages({
  ...Object.fromEntries(SEASONAL_PAGES.map((entry) => [entry.slug, entry] as const)),
  ...Object.fromEntries(buildCgpaUniversityPages().map((entry) => [entry.slug, entry] as const)),
});
