/**
 * Full tool-page registry, assembled from the per-route-group data modules
 * (route-splitting tranche, 2026-12-12). Build scripts (prerender, sitemap,
 * verify) use this registry; the client bundle never imports it — each lazy
 * route group imports only its own group module, so a page downloads only
 * its group's content instead of every page's.
 */
import { CORE_GROUP_PAGES } from './groups/corePages';
import { SCALE_GROUP_PAGES } from './groups/scalePages';
import { GPA_GROUP_PAGES } from './groups/gpaPages';
import { WHAT_IF_GROUP_PAGES } from './groups/whatIfPages';
import { BLOG_GROUP_PAGES } from './groups/blogPages';
import { CGPA_GROUP_PAGES } from './groups/cgpaPages';
import { GAP_GROUP_PAGES } from './groups/gapPages';
import { TEACHER_GROUP_PAGES } from './groups/teacherPages';
import { MATH_GROUP_PAGES } from './groups/mathPages';
import { FINANCE_GROUP_PAGES } from './groups/financePages';
import type { ToolPageEntry } from './toolPageTypes';

export type {
  CoreToolPageSlug,
  ToolPageSlug,
  ToolPageFaq,
  ToolPageSubsection,
  ToolPageSection,
  ToolPageTable,
  ToolPageRelated,
  ToolPageEntry,
} from './toolPageTypes';
export { toolPageCanonical } from './toolPageFinalize';

export const TOOL_PAGES: Record<string, ToolPageEntry> = {
  ...CORE_GROUP_PAGES,
  ...SCALE_GROUP_PAGES,
  ...GPA_GROUP_PAGES,
  ...WHAT_IF_GROUP_PAGES,
  ...BLOG_GROUP_PAGES,
  ...CGPA_GROUP_PAGES,
  ...GAP_GROUP_PAGES,
  ...TEACHER_GROUP_PAGES,
  ...MATH_GROUP_PAGES,
  ...FINANCE_GROUP_PAGES,
};

export const TOOL_PAGE_LIST: ToolPageEntry[] = Object.values(TOOL_PAGES);

export function getToolPageByPath(rawPath: string): ToolPageEntry | undefined {
  const clean = (rawPath.split(/[?#]/)[0].replace(/\/+$/, '') || '/').toLowerCase();
  return TOOL_PAGE_LIST.find((p) => p.path.replace(/\/+$/, '') === clean);
}
