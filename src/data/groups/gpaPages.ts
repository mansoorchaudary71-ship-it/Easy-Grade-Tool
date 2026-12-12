/**
 * GPA pages: weighted/semester/cumulative, conversions, school/college, planner, miss chart.
 * Route-group data module (route-splitting tranche, 2026-12-12): only this
 * group's entries are in its lazy chunk. The full registry for build scripts
 * is assembled from these groups in ../toolPages.ts.
 */
import { buildCumulativeGpaPage, buildMissCalculatorPage, buildSemesterGpaPage, buildWeightedGpaPage, buildWeightedVsUnweightedPage } from '../gpaPages';
import { buildGpaToLetterPage, buildLetterToGpaPage } from '../gpaLetterPages';
import { buildCollegeGpaPage, buildHighSchoolGpaPage } from '../schoolGpaPages';
import { buildFinalPlannerPage } from '../finalPlannerPage';
import { finalizeToolPages } from '../toolPageFinalize';
import type { ToolPageEntry } from '../toolPageTypes';

export const GPA_GROUP_PAGES: Record<string, ToolPageEntry> = finalizeToolPages({
  'weighted-gpa-calculator': buildWeightedGpaPage(),
  'semester-gpa-calculator': buildSemesterGpaPage(),
  'cumulative-gpa-calculator': buildCumulativeGpaPage(),
  'weighted-vs-unweighted-gpa': buildWeightedVsUnweightedPage(),
  'how-many-questions-can-i-miss': buildMissCalculatorPage(),
  'gpa-to-letter-grade': buildGpaToLetterPage(),
  'letter-grade-to-gpa': buildLetterToGpaPage(),
  'high-school-gpa-calculator': buildHighSchoolGpaPage(),
  'college-gpa-calculator': buildCollegeGpaPage(),
  'final-grade-planner': buildFinalPlannerPage(),
});
