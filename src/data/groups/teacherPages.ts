/**
 * Teacher-cluster calculators.
 * Route-group data module: only this group's entries are in its lazy chunk.
 * The full registry for build scripts is assembled in ../toolPages.ts.
 */
import { TEACHER_PAGES } from '../teacherPages';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';

export const TEACHER_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages(
  Object.fromEntries(TEACHER_PAGES.map((entry) => [entry.slug, entry] as const)),
);
