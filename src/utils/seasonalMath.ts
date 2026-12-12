/**
 * Verified conversion math for the two seasonal pages (Dec 2026):
 * the HEC Pakistan CGPA-to-percentage band table and the IB 1–7 to GPA
 * mapping tables. Every worked number on both pages is computed from
 * these functions — nothing is typed by hand.
 *
 * SOURCES (see ~/workspace/egt-seo-audit/seasonal-2026-12-07/RUN-REPORT.md §2):
 * - HEC bands: HEC "Policy Guidelines for Implementation of Uniform
 *   Semester System" §13.1 (fractionalized grading table). Four independent
 *   sources agree on the table (thecgpacalculator.com, gradeatlas.org,
 *   freebooks.pk, gradewisecalculator.com — all citing clause 13.1).
 * - IB tables: the IB publishes NO official conversion formula (Lanterna;
 *   Crimson). The three table families below are the published tables
 *   guides actually use, with their sources named on the page.
 */

// ---------------------------------------------------------------------------
// HEC Pakistan — CGPA (4.0 scale) to percentage, band table (§13.1)
// ---------------------------------------------------------------------------

export interface HecBand {
  grade: string;
  cgpaMin: number;
  cgpaMax: number;
  /** Minimum percentage HEC assigns to this band. */
  percent: number;
}

/** A CGPA takes the minimum percentage of its band (HEC's own rule). */
export const HEC_BANDS: HecBand[] = [
  { grade: 'A', cgpaMin: 3.67, cgpaMax: 4.0, percent: 85 },
  { grade: 'A−', cgpaMin: 3.34, cgpaMax: 3.66, percent: 80 },
  { grade: 'B+', cgpaMin: 3.01, cgpaMax: 3.33, percent: 75 },
  { grade: 'B', cgpaMin: 2.67, cgpaMax: 3.0, percent: 71 },
  { grade: 'B−', cgpaMin: 2.34, cgpaMax: 2.66, percent: 68 },
  { grade: 'C+', cgpaMin: 2.01, cgpaMax: 2.33, percent: 64 },
  { grade: 'C', cgpaMin: 1.67, cgpaMax: 2.0, percent: 61 },
  { grade: 'C−', cgpaMin: 1.31, cgpaMax: 1.66, percent: 58 },
  { grade: 'D+', cgpaMin: 1.01, cgpaMax: 1.3, percent: 54 },
  { grade: 'D', cgpaMin: 0.1, cgpaMax: 1.0, percent: 50 },
  { grade: 'F', cgpaMin: 0, cgpaMax: 0, percent: 0 },
];

/**
 * The band a CGPA falls in. CGPA 0 is F; anything below 0.10 (other than 0)
 * has no band. The published bands are 2-decimal ranges (A- ends 3.66, A
 * starts 3.67), so a 3-decimal input like 3.665 is rounded to 2 decimals
 * (3.67) before lookup — otherwise it falls in the gap between bands and
 * was wrongly reported as "Below 50%" (mass audit 2026-12-12, M1).
 */
export function hecBandFor(cgpa: number): HecBand | null {
  const rounded = Math.round((cgpa + Number.EPSILON) * 100) / 100;
  if (rounded === 0) return HEC_BANDS[10];
  for (const band of HEC_BANDS) {
    if (band.grade === 'F') continue;
    if (rounded >= band.cgpaMin && rounded <= band.cgpaMax) return band;
  }
  return null;
}

/**
 * HEC official percentage for a CGPA: the minimum percentage of its band.
 * Returns null for F / below the D band, which the table records as
 * "below 50%" rather than a number.
 */
export function hecPercentFor(cgpa: number): number | null {
  const band = hecBandFor(cgpa);
  if (!band || band.grade === 'F') return null;
  return band.percent;
}

/** Linear estimate: percentage = CGPA × 25. An everyday estimate, not the HEC rule. */
export function hecLinearPercent(cgpa: number): number {
  return cgpa * 25;
}

export interface HecReverseResult {
  /** Lowest CGPA the percentage could correspond to. */
  cgpaMin: number;
  /** Highest CGPA the percentage could correspond to. */
  cgpaMax: number;
  /** Grade band(s) the percentage spans, for display. */
  gradeLabel: string;
  /**
   * Point estimate by interpolation — ONLY for percentages in the 80–89
   * band, the one reverse row verified against a published formula
   * (studycalctools.online): CGPA = 3.25 + (pct − 80) × 0.037.
   * Undefined for every other band: the remaining rows were not verified
   * and must not be filled in from memory.
   */
  interpolated?: number;
}

/**
 * Percentage → CGPA (HEC band method). A percentage identifies a band, and a
 * band is a CGPA *range* — the table cannot return a single CGPA, except by
 * the one verified interpolation in the 80–89 band.
 */
export function hecReverse(pct: number): HecReverseResult {
  if (pct < 50) return { cgpaMin: 0, cgpaMax: 0, gradeLabel: 'F' };
  let base: HecReverseResult;
  if (pct >= 85) {
    // At or above the A floor: the A band.
    base = { cgpaMin: 3.67, cgpaMax: 4.0, gradeLabel: 'A' };
  } else {
    // Exact band floor maps to that band's CGPA range.
    const exact = HEC_BANDS.find((b) => b.grade !== 'F' && pct === b.percent);
    if (exact) {
      base = { cgpaMin: exact.cgpaMin, cgpaMax: exact.cgpaMax, gradeLabel: exact.grade };
    } else {
      // Between two floors: the percentage could sit in either neighbouring band.
      const sorted = [...HEC_BANDS].filter((b) => b.grade !== 'F').sort((a, b) => a.percent - b.percent);
      const span = sorted.find((b, i) => i < sorted.length - 1 && pct > b.percent && pct < sorted[i + 1].percent);
      if (span) {
        const hi = sorted[sorted.indexOf(span) + 1];
        base = { cgpaMin: span.cgpaMin, cgpaMax: hi.cgpaMax, gradeLabel: `${span.grade}–${hi.grade}` };
      } else {
        base = { cgpaMin: 0, cgpaMax: 0, gradeLabel: 'F' };
      }
    }
  }
  // 80–89: the one verified interpolation row, shown alongside the band
  // range — it is a published estimate, not HEC's rule, and it disagrees
  // with the band range above 85%. That disagreement is the point.
  if (pct >= 80 && pct < 90) {
    base = { ...base, interpolated: 3.25 + (pct - 80) * 0.037 };
  }
  return base;
}

// ---------------------------------------------------------------------------
// IB Diploma — subject scores (1–7) to GPA (4.0 scale)
// ---------------------------------------------------------------------------

export type IbTableId = 'crimson' | 'plusminus' | 'letterband';

export interface IbTable {
  id: IbTableId;
  /** Display name used in the tool and the mapping table. */
  name: string;
  /** Named source(s) for this table family — shown on the page, never linked (CHK-12). */
  source: string;
  /** Unweighted GPA points for each IB subject score 1–7. */
  points: Record<number, number>;
}

/**
 * Three published unweighted table families. The IB publishes no official
 * conversion (Lanterna; Crimson), so the page presents all three and never
 * presents one as official.
 */
export const IB_TABLES: IbTable[] = [
  {
    id: 'crimson',
    name: 'Crimson (5 = 3.0)',
    source: 'Crimson Education',
    points: { 7: 4.0, 6: 3.7, 5: 3.0, 4: 2.3, 3: 1.7, 2: 1.0, 1: 0.0 },
  },
  {
    id: 'plusminus',
    name: 'Plus/minus (5 = 3.3)',
    source: 'Doris School; TS-Tutoring; onlyprepy.org',
    points: { 7: 4.0, 6: 3.7, 5: 3.3, 4: 2.7, 3: 2.0, 2: 1.0, 1: 0.0 },
  },
  {
    id: 'letterband',
    name: 'Letter-band (6 = 4.0)',
    source: 'cumgpacalculator.com; onlyprepy.org',
    points: { 7: 4.0, 6: 4.0, 5: 3.3, 4: 2.7, 3: 2.0, 2: 1.0, 1: 0.0 },
  },
];

/** Unweighted GPA: the mean of the per-subject points under one table. */
export function ibUnweightedGpa(scores: number[], table: IbTable): number {
  const total = scores.reduce((sum, s) => sum + (table.points[s] ?? 0), 0);
  return total / scores.length;
}

/**
 * Weighted GPA (Lanterna): higher-level subjects add +1.0 (so an HL 7 is
 * 5.0). Disagreement, stated on the page: cumgpacalculator.com also adds
 * +0.5 for standard-level subjects in its weighted scale; Lanterna adds
 * HL only. The tool implements HL +1.0 and names the other variant.
 */
export function ibWeightedGpa(scores: number[], levels: Array<'HL' | 'SL'>, table: IbTable): number {
  const total = scores.reduce(
    (sum, s, i) => sum + (table.points[s] ?? 0) + (levels[i] === 'HL' ? 1.0 : 0),
    0,
  );
  return total / scores.length;
}

/** IB diploma total: six subjects (max 42) plus TOK/EE core points (max 3). */
export function ibTotalPoints(scores: number[], corePoints: number): number {
  return scores.reduce((sum, s) => sum + s, 0) + corePoints;
}
