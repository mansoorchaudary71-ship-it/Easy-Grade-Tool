/**
 * Test sizes that get their own /grading-scale/N-questions/ page.
 * Kept in a tiny dependency-free module so App.tsx, the homepage links and the router can read the list
 * without pulling the page content into the main bundle.
 */
export const GRADING_SCALE_SIZES: number[] = [5, 10, 12, 15, 16, 18, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80, 100];

/**
 * Sizes rewritten in content program run 2, group 1 (2026-12-15), plus the hub.
 * These pages carry hand-written, size-specific copy in gradingScaleRun2Content.ts,
 * so seoExtras.ts must not append its keyword-mapped sections/FAQs to them.
 */
export const RUN2_GROUP1_SIZES: number[] = [5, 10, 12, 15, 16, 18, 20, 25, 30];

export const gradingScaleSlug = (n: number): string => `grading-scale/${n}-questions`;
export const gradingScalePath = (n: number): string => `/grading-scale/${n}-questions/`;

/** True for "25-questions" style route params that have a page. */
export function isGradingScaleParam(param: string | undefined): boolean {
  if (!param) return false;
  const m = /^(\d+)-questions$/.exec(param);
  return !!m && GRADING_SCALE_SIZES.includes(Number(m[1]));
}

/**
 * "a" or "an" for a number said aloud: "an 8-question", "an 18-question", "an 80-question" but "a 20-question".
 * Used wherever a question count follows an article so headings and body copy read correctly.
 */
export function aOrAn(n: number, capital = false): string {
  const digits = String(Math.trunc(Math.abs(n)));
  const an = digits[0] === '8' || digits === '11' || digits === '18';
  const word = an ? 'an' : 'a';
  return capital ? word[0].toUpperCase() + word.slice(1) : word;
}
