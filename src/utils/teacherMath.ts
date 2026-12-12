import { percentToLetter, roundTo, SCALE_STANDARD } from './academicMath';

/**
 * Teacher-cluster maths (2026-12-12): rubric scoring, standards-based
 * evidence summaries, late-penalty policies and whole-class statistics.
 *
 * Every function is pure and shared by the widgets and the worked examples
 * in src/data/teacherPages.ts, so printed numbers cannot drift from the
 * calculators. Policies that belong to a school or teacher — proficiency
 * conversion tables, late rates, pass thresholds, floors — are inputs,
 * never hidden constants presented as universal rules.
 */

const finite = (...xs: number[]) => xs.every((x) => Number.isFinite(x));
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const medianOf = (xs: number[]) => {
  const sorted = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

/* ------------------------------------------------------------------ */
/* Rubric calculator                                                   */
/* ------------------------------------------------------------------ */

export type RubricStatus = 'included' | 'excused' | 'not-assessed';

export interface RubricCriterion {
  name: string;
  earned: number;
  maximum: number;
  weight: number;
  status: RubricStatus;
}

export interface RubricCriterionResult extends RubricCriterion {
  percent: number;
  normalisedWeight: number;
  contribution: number;
}

export interface RubricResult {
  /** Weighted mean of criterion percentages; weights renormalised. */
  weightedPercent: number;
  /** Straight earned ÷ possible across included criteria. */
  totalPointsPercent: number;
  earnedTotal: number;
  possibleTotal: number;
  includedWeight: number;
  includedCount: number;
  excludedCount: number;
  criteria: RubricCriterionResult[];
}

/**
 * Scores a rubric two ways at once. Weighted mode converts each criterion
 * to a percentage first, then weights it, so a criterion with a large raw
 * maximum cannot dominate merely because its point scale is bigger.
 * Total-points mode is the straight sum. Excused / not-assessed criteria
 * leave both numerator and denominator; an entered zero stays in.
 */
export function rubricResult(
  criteria: RubricCriterion[],
  capAtMaximum: boolean,
): RubricResult | null {
  if (!Array.isArray(criteria) || criteria.length === 0) return null;
  const included = criteria.filter((c) => c.status === 'included');
  if (included.length === 0) return null;
  if (
    !included.every(
      (c) =>
        finite(c.earned, c.maximum, c.weight) &&
        c.earned >= 0 &&
        c.maximum > 0 &&
        c.weight >= 0 &&
        (capAtMaximum || c.earned <= c.maximum * 2),
    )
  ) {
    return null;
  }
  const includedWeight = included.reduce((a, c) => a + c.weight, 0);
  if (includedWeight <= 0) return null;

  const rows = included.map((c) => {
    const countedEarned = capAtMaximum ? Math.min(c.earned, c.maximum) : c.earned;
    const percent = (countedEarned / c.maximum) * 100;
    const normalisedWeight = (c.weight / includedWeight) * 100;
    return {
      ...c,
      percent: roundTo(percent, 2),
      normalisedWeight: roundTo(normalisedWeight, 2),
      contribution: roundTo((percent * c.weight) / includedWeight, 2),
    };
  });
  const earnedTotal = included.reduce(
    (a, c) => a + (capAtMaximum ? Math.min(c.earned, c.maximum) : c.earned),
    0,
  );
  const possibleTotal = included.reduce((a, c) => a + c.maximum, 0);
  return {
    weightedPercent: roundTo(rows.reduce((a, c) => a + c.contribution, 0), 2),
    totalPointsPercent: roundTo((earnedTotal / possibleTotal) * 100, 2),
    earnedTotal: roundTo(earnedTotal, 2),
    possibleTotal: roundTo(possibleTotal, 2),
    includedWeight: roundTo(includedWeight, 2),
    includedCount: included.length,
    excludedCount: criteria.length - included.length,
    criteria: rows,
  };
}

export interface RubricLevelResult {
  weightedLevel: number;
  straightPercent: number;
  scaledFromFloorPercent: number;
  fromMinimumPercent: number;
  includedWeight: number;
  includedCount: number;
  excludedCount: number;
}

/**
 * Converts level scores (for example 1–4) three transparent ways:
 * straight (level ÷ highest), scaled from a chosen floor, and
 * from-the-minimum. The three answers differ because a level describes
 * quality, not a share of the work; the page shows all three rather than
 * pretending one is the official conversion.
 */
export function rubricLevelResult(
  criteria: RubricCriterion[],
  lowestLevel: number,
  highestLevel: number,
  floorPercent: number,
): RubricLevelResult | null {
  if (!finite(lowestLevel, highestLevel, floorPercent)) return null;
  if (highestLevel <= lowestLevel || floorPercent < 0 || floorPercent > 100) return null;
  const included = criteria.filter((c) => c.status === 'included');
  if (included.length === 0) return null;
  if (
    !included.every(
      (c) =>
        finite(c.earned, c.weight) &&
        c.earned >= lowestLevel &&
        c.earned <= highestLevel &&
        c.weight >= 0,
    )
  ) {
    return null;
  }
  const includedWeight = included.reduce((a, c) => a + c.weight, 0);
  if (includedWeight <= 0) return null;
  const weightedLevel =
    included.reduce((a, c) => a + c.earned * c.weight, 0) / includedWeight;
  const span = highestLevel - lowestLevel;
  return {
    weightedLevel: roundTo(weightedLevel, 2),
    straightPercent: roundTo((weightedLevel / highestLevel) * 100, 2),
    scaledFromFloorPercent: roundTo(
      floorPercent + ((100 - floorPercent) * (weightedLevel - lowestLevel)) / span,
      2,
    ),
    fromMinimumPercent: roundTo(((weightedLevel - lowestLevel) / span) * 100, 2),
    includedWeight: roundTo(includedWeight, 2),
    includedCount: included.length,
    excludedCount: criteria.length - included.length,
  };
}

/* ------------------------------------------------------------------ */
/* Standards-based grading                                             */
/* ------------------------------------------------------------------ */

export type StandardsRule = 'most-recent' | 'highest' | 'mean' | 'median' | 'mode' | 'decaying';

export interface StandardInput {
  name: string;
  weight: number;
  /** Scored evidence in chronological order. Blank/not assessed = empty. */
  evidence: number[];
}

export interface StandardSummary {
  name: string;
  weight: number;
  evidence: number[];
  evidenceCount: number;
  sufficient: boolean;
  /** Null when there is no scored evidence, evidence is insufficient, or mode ties. */
  summary: number | null;
  modes: number[];
  trend: number | null;
}

export interface StandardsResult {
  standards: StandardSummary[];
  combined: number | null;
  evidencedCount: number;
  totalCount: number;
  weightedCoverage: number;
  distribution: { level: number; count: number }[];
}

export function summariseEvidence(
  evidence: number[],
  rule: StandardsRule,
  decayWeight: number,
): { summary: number | null; modes: number[] } {
  if (evidence.length === 0) return { summary: null, modes: [] };
  if (rule === 'most-recent') return { summary: evidence[evidence.length - 1], modes: [] };
  if (rule === 'highest') return { summary: Math.max(...evidence), modes: [] };
  if (rule === 'mean') return { summary: roundTo(mean(evidence), 2), modes: [] };
  if (rule === 'median') return { summary: roundTo(medianOf(evidence), 2), modes: [] };
  if (rule === 'mode') {
    const counts = new Map<number, number>();
    evidence.forEach((x) => counts.set(x, (counts.get(x) ?? 0) + 1));
    const best = Math.max(...counts.values());
    const modes = [...counts.entries()]
      .filter(([, count]) => count === best)
      .map(([value]) => value)
      .sort((a, b) => a - b);
    return { summary: modes.length === 1 ? modes[0] : null, modes };
  }
  if (!Number.isFinite(decayWeight) || decayWeight <= 0 || decayWeight > 1) {
    return { summary: null, modes: [] };
  }
  let running = evidence[0];
  for (const next of evidence.slice(1)) {
    running = decayWeight * next + (1 - decayWeight) * running;
  }
  return { summary: roundTo(running, 2), modes: [] };
}

/**
 * Summarises each standard from its evidence, then combines only the
 * standards with sufficient evidence. A standard with no evidence is
 * reported through coverage — never converted into zero or the scale
 * minimum. Weights are relative and renormalised over evidenced rows.
 */
export function standardsResult(
  standards: StandardInput[],
  rule: StandardsRule,
  decayWeight: number,
  minimumEvidence: number,
  scaleMinimum: number,
  scaleMaximum: number,
): StandardsResult | null {
  if (!Array.isArray(standards) || standards.length === 0) return null;
  if (!finite(scaleMinimum, scaleMaximum) || scaleMaximum <= scaleMinimum) return null;
  if (!Number.isInteger(minimumEvidence) || minimumEvidence < 1) return null;
  if (
    !standards.every(
      (s) =>
        finite(s.weight) &&
        s.weight >= 0 &&
        s.evidence.every((x) => finite(x) && x >= scaleMinimum && x <= scaleMaximum),
    )
  ) {
    return null;
  }

  const summaries = standards.map((s) => {
    const sufficient = s.evidence.length >= minimumEvidence;
    const { summary, modes } = sufficient
      ? summariseEvidence(s.evidence, rule, decayWeight)
      : { summary: null, modes: [] as number[] };
    return {
      name: s.name,
      weight: s.weight,
      evidence: s.evidence,
      evidenceCount: s.evidence.length,
      sufficient,
      summary,
      modes,
      trend:
        s.evidence.length >= 2
          ? roundTo(s.evidence[s.evidence.length - 1] - s.evidence[0], 2)
          : null,
    };
  });

  const usable = summaries.filter((s) => s.summary !== null);
  const usableWeight = usable.reduce((a, s) => a + s.weight, 0);
  const totalWeight = summaries.reduce((a, s) => a + s.weight, 0);
  const combined =
    usable.length > 0 && usableWeight > 0
      ? roundTo(
          usable.reduce((a, s) => a + (s.summary as number) * s.weight, 0) / usableWeight,
          2,
        )
      : null;

  const distributionMap = new Map<number, number>();
  usable.forEach((s) => {
    const level = Math.round(s.summary as number);
    distributionMap.set(level, (distributionMap.get(level) ?? 0) + 1);
  });

  return {
    standards: summaries,
    combined,
    evidencedCount: usable.length,
    totalCount: summaries.length,
    weightedCoverage:
      totalWeight > 0 ? roundTo((usableWeight / totalWeight) * 100, 2) : 0,
    distribution: [...distributionMap.entries()]
      .map(([level, count]) => ({ level, count }))
      .sort((a, b) => b.level - a.level),
  };
}

export interface ConversionPoint {
  level: number;
  percent: number;
}

/**
 * Applies a teacher-defined representative-value table. Fractional
 * summaries are linearly interpolated only because the caller selected
 * that stated rule; outside the table the result is null, never guessed.
 */
export function convertProficiency(
  summary: number,
  table: ConversionPoint[],
): number | null {
  if (!Number.isFinite(summary) || table.length === 0) return null;
  const sorted = [...table].sort((a, b) => a.level - b.level);
  if (!sorted.every((p) => finite(p.level, p.percent) && p.percent >= 0 && p.percent <= 100)) {
    return null;
  }
  if (summary < sorted[0].level || summary > sorted[sorted.length - 1].level) return null;
  const exact = sorted.find((p) => p.level === summary);
  if (exact) return exact.percent;
  for (let i = 1; i < sorted.length; i += 1) {
    const lower = sorted[i - 1];
    const upper = sorted[i];
    if (summary > lower.level && summary < upper.level) {
      const fraction = (summary - lower.level) / (upper.level - lower.level);
      return roundTo(lower.percent + fraction * (upper.percent - lower.percent), 2);
    }
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Late-penalty calculator                                             */
/* ------------------------------------------------------------------ */

export type LateMode =
  | 'percent-possible'
  | 'percent-earned-simple'
  | 'percent-earned-compound'
  | 'flat-points';

export type PartDayRule = 'exact' | 'round-up' | 'completed';

export interface LatePolicy {
  mode: LateMode;
  /** Percent per chargeable day for percentage modes; points per day for flat-points. */
  rate: number;
  graceDays: number;
  partDayRule: PartDayRule;
  /** Optional maximum deduction, in points. */
  capPoints?: number | null;
  /** Optional minimum final percentage. Never raises a score already below it. */
  floorPercent?: number | null;
  /** Optional chargeable-day cutoff: beyond this, the score counts as zero. */
  cutoffDays?: number | null;
  excused?: boolean;
}

export interface LateResult {
  chargeableDays: number;
  rawDeduction: number;
  appliedDeduction: number;
  finalPoints: number;
  originalPercent: number;
  finalPercent: number;
  originalLetter: string;
  finalLetter: string;
  capApplied: boolean;
  floorApplied: boolean;
  cutoffApplied: boolean;
  excused: boolean;
}

export function chargeableLateDays(
  daysLate: number,
  graceDays: number,
  partDayRule: PartDayRule,
): number | null {
  if (!finite(daysLate, graceDays) || daysLate < 0 || graceDays < 0) return null;
  const afterGrace = Math.max(0, daysLate - graceDays);
  if (partDayRule === 'round-up') return Math.ceil(afterGrace);
  if (partDayRule === 'completed') return Math.floor(afterGrace);
  return roundTo(afterGrace, 2);
}

/**
 * Applies one stated late policy in a fixed order: grace, part-day rule,
 * cutoff, raw deduction, cap, zero bound, floor. The floor never raises
 * a score that was already below it before the penalty.
 */
export function latePenaltyResult(
  earned: number,
  possible: number,
  daysLate: number,
  policy: LatePolicy,
): LateResult | null {
  if (!finite(earned, possible, daysLate, policy.rate, policy.graceDays)) return null;
  if (earned < 0 || possible <= 0 || daysLate < 0 || policy.rate < 0 || policy.graceDays < 0) {
    return null;
  }
  if (policy.mode !== 'flat-points' && policy.rate > 100) return null;
  if (policy.capPoints != null && (!Number.isFinite(policy.capPoints) || policy.capPoints < 0)) return null;
  if (
    policy.floorPercent != null &&
    (!Number.isFinite(policy.floorPercent) || policy.floorPercent < 0 || policy.floorPercent > 100)
  ) {
    return null;
  }
  if (policy.cutoffDays != null && (!Number.isFinite(policy.cutoffDays) || policy.cutoffDays < 0)) {
    return null;
  }

  const chargeableDays = chargeableLateDays(daysLate, policy.graceDays, policy.partDayRule);
  if (chargeableDays === null) return null;
  const originalPercent = (earned / possible) * 100;
  const base = {
    chargeableDays,
    originalPercent: roundTo(originalPercent, 2),
    originalLetter: percentToLetter(roundTo(originalPercent, 1), SCALE_STANDARD).letter,
  };

  if (policy.excused) {
    return {
      ...base,
      rawDeduction: 0,
      appliedDeduction: 0,
      finalPoints: roundTo(earned, 2),
      finalPercent: roundTo(originalPercent, 2),
      finalLetter: base.originalLetter,
      capApplied: false,
      floorApplied: false,
      cutoffApplied: false,
      excused: true,
    };
  }

  const cutoffApplied = policy.cutoffDays != null && chargeableDays > policy.cutoffDays;
  let rawDeduction: number;
  if (policy.mode === 'percent-possible') {
    rawDeduction = possible * (policy.rate / 100) * chargeableDays;
  } else if (policy.mode === 'percent-earned-simple') {
    rawDeduction = earned * (policy.rate / 100) * chargeableDays;
  } else if (policy.mode === 'percent-earned-compound') {
    rawDeduction = earned - earned * Math.pow(1 - policy.rate / 100, chargeableDays);
  } else {
    rawDeduction = policy.rate * chargeableDays;
  }

  const cappedDeduction =
    policy.capPoints != null ? Math.min(rawDeduction, policy.capPoints) : rawDeduction;
  let finalPoints = cutoffApplied ? 0 : Math.max(0, earned - cappedDeduction);
  let floorApplied = false;
  if (!cutoffApplied && policy.floorPercent != null && chargeableDays > 0) {
    const floorPoints = (policy.floorPercent / 100) * possible;
    if (finalPoints < floorPoints && earned >= floorPoints) {
      finalPoints = floorPoints;
      floorApplied = true;
    }
  }
  const finalPercent = (finalPoints / possible) * 100;
  return {
    ...base,
    rawDeduction: roundTo(rawDeduction, 2),
    appliedDeduction: roundTo(Math.max(0, earned - finalPoints), 2),
    finalPoints: roundTo(finalPoints, 2),
    finalPercent: roundTo(finalPercent, 2),
    finalLetter: percentToLetter(roundTo(finalPercent, 1), SCALE_STANDARD).letter,
    capApplied: policy.capPoints != null && rawDeduction > policy.capPoints && !cutoffApplied,
    floorApplied,
    cutoffApplied,
    excused: false,
  };
}

/* ------------------------------------------------------------------ */
/* Class-average calculator                                            */
/* ------------------------------------------------------------------ */

export interface ClassAverageResult {
  count: number;
  total: number;
  mean: number;
  median: number;
  modes: number[];
  minimum: number;
  maximum: number;
  range: number;
  firstQuartile: number;
  thirdQuartile: number;
  interquartileRange: number;
  populationSd: number;
  sampleSd: number | null;
  sorted: number[];
  letterDistribution: { letter: string; count: number; percent: number }[];
  bands: { label: string; count: number; percent: number }[];
  passCount: number | null;
  passRate: number | null;
  trimmedMean: number | null;
  trimmedCount: number;
  meanWithoutLowest: number | null;
  meanWithoutHighest: number | null;
}

function tukeyQuartiles(sorted: number[]): { q1: number; q3: number } {
  if (sorted.length === 1) return { q1: sorted[0], q3: sorted[0] };
  const mid = Math.floor(sorted.length / 2);
  const lower = sorted.slice(0, mid);
  const upper = sorted.length % 2 ? sorted.slice(mid + 1) : sorted.slice(mid);
  return { q1: medianOf(lower), q3: medianOf(upper) };
}

/**
 * Whole-class descriptive statistics for scores already converted to
 * percentages. Population SD describes the entered class as the complete
 * group; sample SD is returned separately and labelled by the widget.
 * Quartiles use Tukey halves, stated on the page because conventions vary.
 */
export function classAverageResult(
  percentages: number[],
  passThreshold: number | null,
  dropLowest: number,
  dropHighest: number,
): ClassAverageResult | null {
  if (!Array.isArray(percentages) || percentages.length === 0) return null;
  if (!percentages.every((x) => finite(x) && x >= 0)) return null;
  if (!Number.isInteger(dropLowest) || !Number.isInteger(dropHighest)) return null;
  if (dropLowest < 0 || dropHighest < 0 || dropLowest + dropHighest >= percentages.length) return null;
  if (passThreshold !== null && (!Number.isFinite(passThreshold) || passThreshold < 0)) return null;

  const sorted = [...percentages].sort((a, b) => a - b);
  const count = sorted.length;
  const total = sorted.reduce((a, b) => a + b, 0);
  const avg = total / count;
  const variance = sorted.reduce((a, x) => a + (x - avg) ** 2, 0);
  const { q1, q3 } = tukeyQuartiles(sorted);

  const frequencies = new Map<number, number>();
  sorted.forEach((x) => frequencies.set(x, (frequencies.get(x) ?? 0) + 1));
  const bestFrequency = Math.max(...frequencies.values());
  const modes =
    bestFrequency > 1
      ? [...frequencies.entries()]
          .filter(([, frequency]) => frequency === bestFrequency)
          .map(([value]) => value)
          .sort((a, b) => a - b)
      : [];

  const letterDistribution = SCALE_STANDARD.map((band) => {
    const bandCount = sorted.filter(
      (x) => percentToLetter(roundTo(x, 1), SCALE_STANDARD).letter === band.letter,
    ).length;
    return {
      letter: band.letter,
      count: bandCount,
      percent: roundTo((bandCount / count) * 100, 1),
    };
  });
  const bandDefs = [
    { label: '90–100', test: (x: number) => x >= 90 },
    { label: '80–89.9', test: (x: number) => x >= 80 && x < 90 },
    { label: '70–79.9', test: (x: number) => x >= 70 && x < 80 },
    { label: '60–69.9', test: (x: number) => x >= 60 && x < 70 },
    { label: 'Below 60', test: (x: number) => x < 60 },
  ];
  const bands = bandDefs.map((band) => {
    const bandCount = sorted.filter(band.test).length;
    return {
      label: band.label,
      count: bandCount,
      percent: roundTo((bandCount / count) * 100, 1),
    };
  });

  const trimmed = sorted.slice(dropLowest, count - dropHighest || undefined);
  const passCount =
    passThreshold === null ? null : sorted.filter((x) => x >= passThreshold).length;

  return {
    count,
    total: roundTo(total, 2),
    mean: roundTo(avg, 2),
    median: roundTo(medianOf(sorted), 2),
    modes,
    minimum: sorted[0],
    maximum: sorted[count - 1],
    range: roundTo(sorted[count - 1] - sorted[0], 2),
    firstQuartile: roundTo(q1, 2),
    thirdQuartile: roundTo(q3, 2),
    interquartileRange: roundTo(q3 - q1, 2),
    populationSd: roundTo(Math.sqrt(variance / count), 2),
    sampleSd: count > 1 ? roundTo(Math.sqrt(variance / (count - 1)), 2) : null,
    sorted,
    letterDistribution,
    bands,
    passCount,
    passRate: passCount === null ? null : roundTo((passCount / count) * 100, 1),
    trimmedMean:
      dropLowest + dropHighest > 0 ? roundTo(mean(trimmed), 2) : null,
    trimmedCount: trimmed.length,
    meanWithoutLowest: count > 1 ? roundTo(mean(sorted.slice(1)), 2) : null,
    meanWithoutHighest: count > 1 ? roundTo(mean(sorted.slice(0, -1)), 2) : null,
  };
}

/** Weighted mean for combining section averages by section size. */
export function weightedSectionAverage(
  sections: { average: number; weight: number }[],
): number | null {
  if (!Array.isArray(sections) || sections.length === 0) return null;
  if (!sections.every((s) => finite(s.average, s.weight) && s.average >= 0 && s.weight >= 0)) {
    return null;
  }
  const totalWeight = sections.reduce((a, s) => a + s.weight, 0);
  if (totalWeight <= 0) return null;
  return roundTo(
    sections.reduce((a, s) => a + s.average * s.weight, 0) / totalWeight,
    2,
  );
}
