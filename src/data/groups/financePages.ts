import { FINANCE_PAGES } from '../financePages';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';
export const FINANCE_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages(
  Object.fromEntries(FINANCE_PAGES.map((entry) => [entry.slug, entry] as const)),
);
