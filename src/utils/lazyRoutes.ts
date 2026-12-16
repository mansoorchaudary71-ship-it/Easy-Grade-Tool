import { lazy } from 'react';
import type { ComponentType } from 'react';

/**
 * Route-level code splitting. Every route — including the homepage grade
 * calculator — is its own lazy chunk, and programmatic tool pages split by
 * route group (core / scale / gpa / what-if / blog / cgpa / gap) so a page
 * downloads only its group's content and widgets, never every page's
 * (route-splitting tranche, 2026-12-12; before it, every page preloaded
 * ~1.37 MB of JS including all 93 pages' content).
 *
 * Pre-rendered HTML is unaffected (prerender passes real components via
 * `syncComponents`), and main.tsx awaits the current route's chunk before
 * hydrating, so there is never a visible loading state on first load.
 */
const loaders = {
  grade: () => import('../components/GradeCalculator').then((m) => ({ default: m.GradeCalculator as ComponentType<any> })),
  gpa: () => import('../components/GpaCalculator').then((m) => ({ default: m.GpaCalculator as ComponentType<any> })),
  cgpa: () => import('../components/CgpaToPercentage').then((m) => ({ default: m.CgpaToPercentage as ComponentType<any> })),
  tip: () => import('../components/TipCalculator').then((m) => ({ default: m.TipCalculator as ComponentType<any> })),
  percentage: () => import('../components/PercentageCalculator').then((m) => ({ default: m.PercentageCalculator as ComponentType<any> })),
  loan: () => import('../components/LoanCalculator').then((m) => ({ default: m.LoanCalculator as ComponentType<any> })),
  mortgage: () => import('../components/MortgageCalculator').then((m) => ({ default: m.MortgageCalculator as ComponentType<any> })),
  password: () => import('../components/PasswordGenerator').then((m) => ({ default: m.PasswordGenerator as ComponentType<any> })),
  privacy: () => import('../components/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy as ComponentType<any> })),
  terms: () => import('../components/TermsOfService').then((m) => ({ default: m.TermsOfService as ComponentType<any> })),
  about: () => import('../components/AboutMethodology').then((m) => ({ default: m.AboutMethodology as ComponentType<any> })),
  contact: () => import('../components/ContactPage').then((m) => ({ default: m.ContactPage as ComponentType<any> })),
  disclaimer: () => import('../components/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage as ComponentType<any> })),
  cookie: () => import('../components/CookiePolicy').then((m) => ({ default: m.CookiePolicy as ComponentType<any> })),
  programmatic: () => import('../components/ProgrammaticCalculatorView').then((m) => ({ default: m.ProgrammaticCalculatorView as ComponentType<any> })),
  coreToolPage: () => import('../components/groups/CoreToolPage').then((m) => ({ default: m.CoreToolPage as ComponentType<any> })),
  scaleToolPage: () => import('../components/groups/ScaleToolPage').then((m) => ({ default: m.ScaleToolPage as ComponentType<any> })),
  gpaToolPage: () => import('../components/groups/GpaToolPage').then((m) => ({ default: m.GpaToolPage as ComponentType<any> })),
  whatIfToolPage: () => import('../components/groups/WhatIfToolPage').then((m) => ({ default: m.WhatIfToolPage as ComponentType<any> })),
  blogToolPage: () => import('../components/groups/BlogToolPage').then((m) => ({ default: m.BlogToolPage as ComponentType<any> })),
  cgpaToolPage: () => import('../components/groups/CgpaToolPage').then((m) => ({ default: m.CgpaToolPage as ComponentType<any> })),
  gapToolPage: () => import('../components/groups/GapToolPage').then((m) => ({ default: m.GapToolPage as ComponentType<any> })),
  mathToolPage: () => import('../components/groups/MathToolPage').then((m) => ({ default: m.MathToolPage as ComponentType<any> })),
  financeToolPage: () => import('../components/groups/FinanceToolPage').then((m) => ({ default: m.FinanceToolPage as ComponentType<any> })),
  teacherToolPage: () => import('../components/groups/TeacherToolPage').then((m) => ({ default: m.TeacherToolPage as ComponentType<any> })),
  palette: () => import('../components/CommandPalette').then((m) => ({ default: m.CommandPalette as ComponentType<any> })),
};

export const LazyGrade = lazy(loaders.grade);
export const LazyGpa = lazy(loaders.gpa);
export const LazyCgpa = lazy(loaders.cgpa);
export const LazyTip = lazy(loaders.tip);
export const LazyPercentage = lazy(loaders.percentage);
export const LazyLoan = lazy(loaders.loan);
export const LazyMortgage = lazy(loaders.mortgage);
export const LazyPassword = lazy(loaders.password);
export const LazyPrivacy = lazy(loaders.privacy);
export const LazyTerms = lazy(loaders.terms);
export const LazyAbout = lazy(loaders.about);
export const LazyContact = lazy(loaders.contact);
export const LazyDisclaimer = lazy(loaders.disclaimer);
export const LazyCookie = lazy(loaders.cookie);
export const LazyProgrammatic = lazy(loaders.programmatic);
export const LazyCoreToolPage = lazy(loaders.coreToolPage);
export const LazyScaleToolPage = lazy(loaders.scaleToolPage);
export const LazyGpaToolPage = lazy(loaders.gpaToolPage);
export const LazyWhatIfToolPage = lazy(loaders.whatIfToolPage);
export const LazyBlogToolPage = lazy(loaders.blogToolPage);
export const LazyCgpaToolPage = lazy(loaders.cgpaToolPage);
export const LazyGapToolPage = lazy(loaders.gapToolPage);
export const LazyMathToolPage = lazy(loaders.mathToolPage);
export const LazyFinanceToolPage = lazy(loaders.financeToolPage);
export const LazyTeacherToolPage = lazy(loaders.teacherToolPage);
export const LazyPalette = lazy(loaders.palette);

const CORE_SLUGS = new Set(['/test-grade-calculator', '/grade-curve-calculator', '/letter-grade-calculator']);
const SCALE_SLUGS = new Set(['/average-grade-calculator', '/grading-scale']);
const GPA_SLUGS = new Set([
  '/weighted-gpa-calculator', '/semester-gpa-calculator', '/cumulative-gpa-calculator',
  '/weighted-vs-unweighted-gpa', '/how-many-questions-can-i-miss', '/gpa-to-letter-grade',
  '/letter-grade-to-gpa', '/high-school-gpa-calculator', '/college-gpa-calculator',
  '/final-grade-planner',
]);
const WHAT_IF_SLUGS = new Set([
  '/what-if-grade-calculator', '/extra-credit-calculator', '/drop-lowest-score-calculator',
  '/zero-impact-calculator', '/points-needed-for-an-a-calculator', '/semester-grade-calculator',
]);
const MATH_SLUGS = new Set(['/gcf-calculator','/pythagorean-theorem-calculator','/mean-median-mode-calculator']);
const FINANCE_SLUGS = new Set(['/heloc-calculator','/texas-paycheck-calculator','/future-value-calculator']);
const TEACHER_SLUGS = new Set([
  '/rubric-calculator', '/standards-based-grading-calculator',
  '/late-penalty-calculator', '/class-average-calculator',
]);
const GAP_SLUGS = new Set([
  '/for-schools', '/quiz-grade-calculator', '/target-gpa-calculator',
  '/assignment-grade-calculator', '/points-grade-calculator', '/category-grade-calculator',
  '/gpa-converter',
]);

/** Loads the chunk for a pathname (used before hydration and on hover/focus intent). */
export function preloadForPath(pathname: string): Promise<unknown> {
  const p = (pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  if (p === '/' || p === '/grade-calculator') return loaders.grade();
  if (p === '/gpa-calculator') return loaders.gpa();
  if (p === '/cgpa-to-percentage-calculator') return loaders.cgpa();
  if (p === '/tip-calculator') return loaders.tip();
  if (p === '/percentage-calculator') return loaders.percentage();
  if (p === '/loan-calculator') return loaders.loan();
  if (p === '/mortgage-calculator') return loaders.mortgage();
  if (p === '/password-generator') return loaders.password();
  if (p === '/privacy') return loaders.privacy();
  if (p === '/terms') return loaders.terms();
  if (p === '/about') return loaders.about();
  if (p === '/contact') return loaders.contact();
  if (p === '/disclaimer') return loaders.disclaimer();
  if (p === '/final-exam-grade-calculator') return loaders.programmatic();
  if (CORE_SLUGS.has(p)) return loaders.coreToolPage();
  if (SCALE_SLUGS.has(p) || p.startsWith('/grading-scale/')) return loaders.scaleToolPage();
  if (GPA_SLUGS.has(p)) return loaders.gpaToolPage();
  if (WHAT_IF_SLUGS.has(p)) return loaders.whatIfToolPage();
  if (p === '/blog' || p.startsWith('/blog/')) return loaders.blogToolPage();
  if (p === '/ib-score-to-gpa-converter' || p.startsWith('/cgpa-to-percentage/')) return loaders.cgpaToolPage();
  if (MATH_SLUGS.has(p)) return loaders.mathToolPage();
  if (FINANCE_SLUGS.has(p)) return loaders.financeToolPage();
  if (TEACHER_SLUGS.has(p)) return loaders.teacherToolPage();
  if (GAP_SLUGS.has(p)) return loaders.gapToolPage();
  return Promise.resolve();
}
