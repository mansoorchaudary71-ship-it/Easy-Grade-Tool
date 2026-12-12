/**
 * Core calculator pages: test grade, grade curve, letter grade.
 * Route-group data module (route-splitting tranche, 2026-12-12): only this
 * group's entries are in its lazy chunk. The full registry for build scripts
 * is assembled from these groups in ../toolPages.ts.
 */
import { CORE_TOOL_PAGES } from '../coreToolPages';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';

export const CORE_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages({
  ...CORE_TOOL_PAGES,
});
