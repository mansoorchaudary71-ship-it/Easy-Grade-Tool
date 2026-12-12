/**
 * Routes whose own component renders <SEO>. The shared SEOHead must stay out of the way on these,
 * otherwise two SEO instances rewrite the same <head> (title, canonical, Open Graph, JSON-LD).
 *
 * Single list used by both App.tsx and SEOHead.tsx.
 */
import { normalizePath } from '../utils/paths';

/** Exact routes (trailing slash and case ignored). */
export const SELF_MANAGED_SEO_PATHS: string[] = [
  '/',
  '/grade-calculator',
  '/final-exam-grade-calculator',
  '/test-grade-calculator',
  '/grade-curve-calculator',
  '/letter-grade-calculator',
  '/average-grade-calculator',
  '/weighted-gpa-calculator',
  '/weighted-vs-unweighted-gpa',
  '/how-many-questions-can-i-miss',
  '/grading-scale',
  '/semester-gpa-calculator',
  '/cumulative-gpa-calculator',
  '/for-schools',
  '/blog',
  '/gpa-to-letter-grade',
  '/letter-grade-to-gpa',
  '/high-school-gpa-calculator',
  '/college-gpa-calculator',
  '/final-grade-planner',
  '/rubric-calculator',
  '/standards-based-grading-calculator',
  '/late-penalty-calculator',
  '/class-average-calculator',
];

/** Route prefixes whose pages render their own <SEO>. */
export const SELF_MANAGED_SEO_PREFIXES: string[] = ['/easy-grade-calculator/', '/calculator/', '/grading-scale/', '/blog/', '/cgpa-to-percentage/'];

export function isSelfManagedSeoPath(pathname: string): boolean {
  const clean = normalizePath(pathname);
  if (SELF_MANAGED_SEO_PATHS.includes(clean)) return true;
  const withSlash = clean === '/' ? '/' : `${clean}/`;
  return SELF_MANAGED_SEO_PREFIXES.some((p) => withSlash.startsWith(p.endsWith('/') ? p : `${p}/`) || clean === p);
}
