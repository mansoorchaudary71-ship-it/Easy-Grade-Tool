import { MATH_PAGES } from '../mathPages';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';
export const MATH_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages(
  Object.fromEntries(MATH_PAGES.map((entry) => [entry.slug, entry] as const)),
);
