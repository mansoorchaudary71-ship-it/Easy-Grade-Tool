import { percentToLetter, roundTo, SCALE_STANDARD } from './academicMath';

/**
 * What-if / planning grade maths (Dec 2026 cluster).
 *
 * Every function here is pure and shared by the tool components and by the
 * worked examples in src/data/whatIfPages.ts, so the numbers on the page and
 * the numbers in the tool can never drift apart. All formulas are standard
 * weighted-mean arithmetic:
 *
 *   course grade = Σ(score × weight) ÷ Σ(weight)
 *
 * Scores and weights are percentages (0–100). A null return means "no valid
 * answer for these inputs" — the tool explains why instead of printing a
 * misleading number.
 */

/** Score needed on work worth `remainingWeight`% to finish at `target`% overall. */
export function requiredScore(current: number, remainingWeight: number, target: number): number | null {
  if (![current, remainingWeight, target].every((n) => Number.isFinite(n))) return null;
  if (current < 0 || current > 100 || target < 0 || target > 100) return null;
  if (remainingWeight <= 0 || remainingWeight > 100) return null;
  const w = remainingWeight / 100;
  return roundTo((target - current * (1 - w)) / w, 2);
}

export interface WhatIfRow {
  hypothetical: number;
  result: number;
  letter: string;
}

/** Course grade after scoring `hypothetical` on work worth `remainingWeight`% of the course. */
export function whatIfGrade(current: number, remainingWeight: number, hypothetical: number): number | null {
  if (![current, remainingWeight, hypothetical].every((n) => Number.isFinite(n))) return null;
  if (current < 0 || current > 100 || hypothetical < 0 || hypothetical > 100) return null;
  if (remainingWeight < 0 || remainingWeight > 100) return null;
  const w = remainingWeight / 100;
  return roundTo(current * (1 - w) + hypothetical * w, 2);
}

/** Scenario table: the course grade for hypothetical scores of 60/70/80/90/100. */
export function whatIfTable(current: number, remainingWeight: number): WhatIfRow[] {
  return [60, 70, 80, 90, 100].map((h) => {
    const result = whatIfGrade(current, remainingWeight, h);
    return {
      hypothetical: h,
      result: result ?? NaN,
      letter: result === null ? '—' : percentToLetter(result, SCALE_STANDARD).letter,
    };
  });
}

export interface ExtraCreditResult {
  /** Points earned after the bonus is added. */
  newEarned: number;
  /** Percentage without any cap (can exceed 100). */
  uncapped: number;
  /** Percentage after the cap, when capping is on. */
  capped: number;
  /** Percentage points gained by the bonus (uncapped). */
  gain: number;
  /** Points still needed to reach the next whole-letter boundary (null when already at/above 90 or capped at 100). */
  pointsToNextLetter: number | null;
  nextLetter: string | null;
}

/**
 * Extra credit: bonus points are added to the points earned, the points
 * possible stay the same. `capAt100` mirrors the common teacher policy of
 * capping the recorded grade at 100%.
 */
export function extraCreditResult(
  earned: number,
  possible: number,
  bonus: number,
  capAt100: boolean,
): ExtraCreditResult | null {
  if (![earned, possible, bonus].every((n) => Number.isFinite(n))) return null;
  if (possible <= 0 || earned < 0 || bonus < 0 || earned > possible * 2) return null;
  const newEarned = earned + bonus;
  const uncapped = roundTo((newEarned / possible) * 100, 2);
  const capped = capAt100 ? Math.min(uncapped, 100) : uncapped;
  const before = (earned / possible) * 100;
  const gain = roundTo(uncapped - before, 2);
  // Next letter boundary above the uncapped result on the standard scale.
  // (The cap only matters above 100%, where every boundary is already passed.)
  const boundaries = [90, 80, 70, 60];
  const next = boundaries.find((b) => uncapped < b);
  let pointsToNextLetter: number | null = null;
  let nextLetter: string | null = null;
  if (next !== undefined) {
    pointsToNextLetter = roundTo((next / 100) * possible - newEarned, 2);
    nextLetter = percentToLetter(next, SCALE_STANDARD).letter;
  }
  return { newEarned, uncapped, capped, gain, pointsToNextLetter, nextLetter };
}

export interface DropLowestResult {
  before: number;
  after: number;
  dropped: number[];
  kept: number[];
  gain: number;
}

/**
 * Drop-lowest: the mean of an equal-weight set of scores with the `dropCount`
 * lowest removed. Returns null when dropping would leave nothing to average
 * (one score and drop 1, or dropCount >= scores) or when inputs are invalid.
 */
export function dropLowestResult(scores: number[], dropCount: number): DropLowestResult | null {
  if (!Array.isArray(scores) || scores.length === 0) return null;
  if (!Number.isInteger(dropCount) || dropCount < 1) return null;
  if (dropCount >= scores.length) return null;
  if (!scores.every((s) => Number.isFinite(s) && s >= 0 && s <= 100)) return null;
  const sorted = [...scores].sort((a, b) => a - b);
  const dropped = sorted.slice(0, dropCount);
  const kept = sorted.slice(dropCount);
  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const before = roundTo(mean(scores), 2);
  const after = roundTo(mean(kept), 2);
  return { before, after, dropped, kept, gain: roundTo(after - before, 2) };
}

export interface ZeroImpactResult {
  /** Course grade after the zero. */
  after: number;
  /** Percentage points lost to the zero. */
  drop: number;
}

/** A zero on work worth `weight`% of the course: the rest of the grade is unchanged. */
export function zeroImpact(current: number, weight: number): ZeroImpactResult | null {
  if (![current, weight].every((n) => Number.isFinite(n))) return null;
  if (current < 0 || current > 100 || weight < 0 || weight > 100) return null;
  const after = roundTo(current * (1 - weight / 100), 2);
  return { after, drop: roundTo(current - after, 2) };
}

export interface PointsNeededResult {
  /** Score needed on the next assessment (percent). Null when the target is already met. */
  required: number | null;
  /** Highest grade reachable with a perfect score on the next assessment. */
  maxAchievable: number;
  status: 'secured' | 'possible' | 'impossible';
}

/**
 * Points needed: with `earned` of `possible` banked and a next assessment
 * worth `nextPossible` points, what score (as a percent of that assessment)
 * reaches `target`% overall? Same rearranged weighted-mean formula as the
 * final-exam solver: required = (target × (possible + next) − earned) ÷ next.
 */
export function pointsNeededForGrade(
  earned: number,
  possible: number,
  nextPossible: number,
  target: number,
): PointsNeededResult | null {
  if (![earned, possible, nextPossible, target].every((n) => Number.isFinite(n))) return null;
  if (possible <= 0 || nextPossible <= 0 || earned < 0 || target < 0 || target > 100) return null;
  const total = possible + nextPossible;
  const maxAchievable = roundTo(((earned + nextPossible) / total) * 100, 2);
  const requiredRaw = ((target / 100) * total - earned) / nextPossible * 100;
  const required = roundTo(requiredRaw, 2);
  if (required <= 0) return { required: null, maxAchievable, status: 'secured' };
  if (required <= 100) return { required, maxAchievable, status: 'possible' };
  return { required, maxAchievable, status: 'impossible' };
}

export interface SemesterTerm {
  name: string;
  grade: number | null;
  weight: number;
}

export interface SemesterGradeResult {
  /** Weighted grade across the graded terms (weights renormalised over graded terms only). */
  grade: number;
  letter: string;
  gradedWeight: number;
  ungradedWeight: number;
  /** Score needed on the remaining (ungraded) work to finish at `target`%. Null when no work remains. */
  requiredOnRemaining: (target: number) => number | null;
}

/**
 * Semester / quarter grade: the weighted mean of the graded terms. Terms with
 * no grade yet are excluded and the weights of the graded terms are
 * renormalised, so a half-finished semester shows the grade so far — not a
 * grade dragged down by ungraded work counted as zero. Returns null when no
 * term has a grade or when every weight is zero.
 */
export function semesterGrade(terms: SemesterTerm[]): SemesterGradeResult | null {
  if (!Array.isArray(terms) || terms.length === 0) return null;
  if (!terms.every((t) => Number.isFinite(t.weight) && t.weight >= 0 && (t.grade === null || (t.grade >= 0 && t.grade <= 100)))) {
    return null;
  }
  const graded = terms.filter((t) => t.grade !== null);
  const gradedWeight = graded.reduce((a, t) => a + t.weight, 0);
  const ungradedWeight = terms.reduce((a, t) => a + t.weight, 0) - gradedWeight;
  if (graded.length === 0 || gradedWeight <= 0) return null;
  const weightedSum = graded.reduce((a, t) => a + (t.grade as number) * t.weight, 0);
  const grade = roundTo(weightedSum / gradedWeight, 2);
  return {
    grade,
    letter: percentToLetter(grade, SCALE_STANDARD).letter,
    gradedWeight,
    ungradedWeight,
    requiredOnRemaining: (target: number) => {
      if (ungradedWeight <= 0) return null;
      const totalWeight = gradedWeight + ungradedWeight;
      // grade so far covers gradedWeight/totalWeight of the course.
      const required = (target * totalWeight - grade * gradedWeight) / ungradedWeight;
      return roundTo(required, 2);
    },
  };
}
