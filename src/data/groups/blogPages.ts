/**
 * Blog index and guide articles.
 * Route-group data module (route-splitting tranche, 2026-12-12): only this
 * group's entries are in its lazy chunk. The full registry for build scripts
 * is assembled from these groups in ../toolPages.ts.
 */
import {
  buildBlogIndexPage,
  buildCurveGuidePost,
  buildGradeFasterPost,
  buildGradingSystemsPost,
  buildHighSchoolVsCollegePost,
  buildEasyGradeCalculatorGuidePost,
} from '../blogPages';
import { finalizeToolPages } from '../toolPageFinalize';
import { GUIDE_ENGINE_PAGES } from '../guideEnginePages';
import { CGPA_GUIDE_PAGES } from '../cgpaGuidePages';
import type { ToolPageEntry } from '../toolPageTypes';

export const BLOG_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages({
  'blog': buildBlogIndexPage(),
  'blog/how-to-grade-30-tests-in-15-minutes': buildGradeFasterPost(),
  'blog/when-to-curve-grades': buildCurveGuidePost(),
  'blog/grading-systems-explained': buildGradingSystemsPost(),
  'blog/high-school-vs-college-gpa': buildHighSchoolVsCollegePost(),
  'blog/easy-grade-calculator-guide': buildEasyGradeCalculatorGuidePost(),
  ...GUIDE_ENGINE_PAGES,
  ...CGPA_GUIDE_PAGES,
});
