/**
 * Grading-scale pages: index, per-size charts, average grade.
 * Route-group data module (route-splitting tranche, 2026-12-12): only this
 * group's entries are in its lazy chunk. The full registry for build scripts
 * is assembled from these groups in ../toolPages.ts.
 */
import { buildAverageGradePage, buildGradingScaleIndexPage, buildQuestionCountPage } from '../gradingScalePages';
import { GRADING_SCALE_SIZES } from '../gradingScaleSizes';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';

export const SCALE_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages({
  'average-grade-calculator': buildAverageGradePage(),
  'grading-scale': buildGradingScaleIndexPage(),
  ...Object.fromEntries(GRADING_SCALE_SIZES.map((n) => {
    const entry = buildQuestionCountPage(n);
    return [entry.slug, entry] as const;
  })),
});
