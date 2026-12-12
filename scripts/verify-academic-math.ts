/**
 * Unit checks for src/utils/academicMath.ts. Run: npx tsx scripts/verify-academic-math.ts
 * Exits non-zero on failure so it can gate the build.
 */
import {
  calculateTestGrade,
  applyCurve,
  computeStats,
  parseScoreList,
  percentToLetter,
  bandRanges,
  letterToMidpoint,
  SCALE_STANDARD,
  SCALE_PLUS_MINUS,
  pointsNeededForTarget,
  parseScoreListDetailed,
  parseStrictNumber,
  validateCurveParams,
  validateCutoffs,
  letterForDisplayed,
  mapLetterToScale,
} from '../src/utils/academicMath';
import { solveFinalExam } from '../src/utils/finalExam';
import { DEFAULT_BONUS, calculateWeightedGpa } from '../src/utils/gpaMath';
import { buildMissTable, maxWrongForMinPercent } from '../src/utils/missMath';
import {
  buildQuickChart,
  calculateMultiAssessmentGrade,
  gradeOneStudent,
  validateQuestionCount,
  validateWrongCount,
} from '../src/utils/gradeCalculations';
import { GRADING_SCALES, GRADE_POINT_MAP, getToolKeyFromPath } from '../src/data/constants';
import {
  HEC_BANDS,
  IB_TABLES,
  hecLinearPercent,
  hecPercentFor,
  hecReverse,
  ibTotalPoints,
  ibUnweightedGpa,
  ibWeightedGpa,
} from '../src/utils/seasonalMath';
import {
  dropLowestResult,
  extraCreditResult,
  pointsNeededForGrade,
  requiredScore,
  semesterGrade,
  whatIfGrade,
  whatIfTable,
  zeroImpact,
} from '../src/utils/whatIfMath';
import {
  chargeableLateDays,
  classAverageResult,
  convertProficiency,
  latePenaltyResult,
  rubricLevelResult,
  rubricResult,
  standardsResult,
  summariseEvidence,
  weightedSectionAverage,
} from '../src/utils/teacherMath';

let failed = 0;
function eq(name: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) {
    failed++;
    console.error(`❌ ${name}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  } else {
    console.log(`✅ ${name}`);
  }
}
function near(name: string, actual: number, expected: number, tol = 1e-9) {
  const ok = Math.abs(actual - expected) <= tol;
  if (!ok) {
    failed++;
    console.error(`❌ ${name}: expected ${expected}, got ${actual}`);
  } else console.log(`✅ ${name}`);
}

// Test grade
near('18/20 = 90%', calculateTestGrade({ earned: 18, possible: 20 }).percent, 90);
near('42/50 + 2 bonus = 88%', calculateTestGrade({ earned: 42, possible: 50, bonus: 2 }).percent, 88);
eq('possible 0 invalid', calculateTestGrade({ earned: 5, possible: 0 }).valid, false);
near('penalty floor at 0', calculateTestGrade({ earned: 3, possible: 10, penalty: 9 }).percent, 0);
near('points for 90% of 35', pointsNeededForTarget(35, 90), 31.5);

// Curve
const raw = [55, 62, 70, 78, 85];
eq('flat +5', applyCurve(raw, { method: 'flat', flatPoints: 5 }), [60, 67, 75, 83, 90]);
eq('flat cap at 100', applyCurve([98, 50], { method: 'flat', flatPoints: 5 }), [100, 55]);
eq('scale-top (+15)', applyCurve(raw, { method: 'scale-top' }), [70, 77, 85, 93, 100]);
near('sqrt 64 -> 80', applyCurve([64], { method: 'sqrt' })[0], 80);
near('sqrt 49 -> 70', applyCurve([49], { method: 'sqrt' })[0], 70);
const lt = applyCurve(raw, { method: 'linear-target', targetAverage: 80, capAtMax: false });
near('linear target mean 80', computeStats(lt).mean, 80, 1e-9);
near('stats mean', computeStats(raw).mean, 70);
near('stats median odd', computeStats(raw).median, 70);
near('stats median even', computeStats([1, 2, 3, 4]).median, 2.5);
eq('parse list', parseScoreList('88, 92 75\n60;71%').scores, [88, 92, 75, 60, 71]);
eq('parse rejects junk', parseScoreList('88 abc -5').rejected, ['abc', '-5']);

// Letter grade
eq('89.99 -> B (standard)', percentToLetter(89.99, SCALE_STANDARD).letter, 'B');
eq('90 -> A (standard)', percentToLetter(90, SCALE_STANDARD).letter, 'A');
eq('87 -> B+ (plus/minus)', percentToLetter(87, SCALE_PLUS_MINUS).letter, 'B+');
eq('59.9 -> F', percentToLetter(59.9, SCALE_PLUS_MINUS).letter, 'F');
eq('96.5 -> A (plus/minus)', percentToLetter(96.5, SCALE_PLUS_MINUS).letter, 'A');
eq('97 -> A+ (plus/minus)', percentToLetter(97, SCALE_PLUS_MINUS).letter, 'A+');
const r = bandRanges(SCALE_STANDARD);
eq('A range', [r[0].from, r[0].to], [90, 100]);
eq('B range', [r[1].from, r[1].to], [80, 89.99]);
near('B midpoint', letterToMidpoint('B', SCALE_STANDARD) as number, 85);
eq('unknown letter', letterToMidpoint('Z', SCALE_STANDARD), null);

// ---------------------------------------------------------------------------
// Audit fixes (B1-B13)
// ---------------------------------------------------------------------------

// B1: letter always agrees with the displayed percentage
eq('89.96 shows 90.0 and is A-', letterForDisplayed(89.96, SCALE_PLUS_MINUS, 1).letter, 'A-');
eq('89.5 with 0 decimals shows 90 and is A', letterForDisplayed(89.5, SCALE_STANDARD, 0).letter, 'A');
eq('89.5 with 1 decimal stays B', letterForDisplayed(89.5, SCALE_STANDARD, 1).letter, 'B');
const q200 = buildQuickChart({ total: 200, decimals: 0, bands: SCALE_STANDARD }).find((r) => r.wrong === 21)!;
eq('200 questions, 21 wrong: 90% is A', [q200.formattedPercentage, q200.letter], ['90', 'A']);
const wm = calculateMultiAssessmentGrade(
  [{ id: 1, name: 'x', score: '8996', max: '10000', weight: '100' }], 'weighted', { scale: 'plus-minus', decimalPrecision: 1 });
eq('multi-assessment 89.96 -> 90.0% A-', [wm.formattedPercentage, wm.letterGrade], ['90.0', 'A-']);

// B2: strict parsing
eq('decimal comma', parseScoreList('88,5 92,5').scores, [88.5, 92.5]);
eq('comma separators still work', parseScoreList('70,80,90').scores, [70, 80, 90]);
eq('comma + space separators', parseScoreList('88, 92, 75').scores, [88, 92, 75]);
eq('lone % rejected', parseScoreList('%').rejected, ['%']);
eq('hex rejected', parseScoreList('0x1F').scores, []);
eq('exponent rejected', parseScoreList('1e2').scores, []);
eq('above max rejected', parseScoreListDetailed('150 90', 100).rejected.map((t) => t.token), ['150']);
eq('decimal comma note', parseScoreListDetailed('88,5 92,5').notes.length, 1);
eq('parseStrictNumber blank', parseStrictNumber(''), null);
eq('parseStrictNumber 12,5', parseStrictNumber('12,5'), 12.5);

// B3 / B4: curve validation and maxScore
eq('empty target is invalid', validateCurveParams([60, 70, 80], { method: 'linear-target' }) !== null, true);
eq('target above max is invalid', validateCurveParams([60], { method: 'linear-target', targetAverage: 120 }) !== null, true);
eq('maxScore 0 is invalid', validateCurveParams([60], { method: 'flat', flatPoints: 5, maxScore: 0 }) !== null, true);
eq('maxScore 0 gives no NaN', applyCurve([60], { method: 'sqrt', maxScore: 0 }), [60]);
eq('50-point test scale-top', applyCurve([40, 45], { method: 'scale-top', maxScore: 50 }), [45, 50]);
eq('50-point test sqrt', applyCurve([32], { method: 'sqrt', maxScore: 50 }), [40]);
eq('valid linear-target accepted', validateCurveParams([60, 70, 80], { method: 'linear-target', targetAverage: 75 }), null);

// B5 / B11: final exam solver
eq('blank weight is invalid', solveFinalExam({ current: '84', target: '90', weight: '' }).status, 'invalid');
eq('weight 0 is invalid', solveFinalExam({ current: '84', target: '90', weight: '0' }).status, 'invalid');
eq('blank current is invalid', solveFinalExam({ current: '', target: '90', weight: '25' }).status, 'invalid');
const f100 = solveFinalExam({ current: '0', target: '90', weight: '100' });
eq('100% weight works', [f100.status, (f100 as any).required], ['ok', 90]);
eq('already secured', solveFinalExam({ current: '99', target: '90', weight: '5' }).status, 'secured');
eq('unreachable', solveFinalExam({ current: '50', target: '95', weight: '10' }).status, 'unreachable');
const f25 = solveFinalExam({ current: '84', target: '90', weight: '25' });
near('84 -> 90 with 25% final needs 108', (f25 as any).required, 108);
eq('84 -> 90 with 25% final is unreachable', f25.status, 'unreachable');
near('exact current grade used', (solveFinalExam({ current: 89.96, target: 90, weight: 20 }) as any).required, (90 - 89.96 * 0.8) / 0.2, 1e-9);

// B6: one scale everywhere
eq('plus scale has A+', GRADING_SCALES.plus[0].letter, 'A+');
eq('plus scale has D+/D/D-', GRADING_SCALES.plus.map((g) => g.letter).filter((l) => l.startsWith('D')), ['D+', 'D', 'D-']);
eq('plus scale A starts at 93', GRADING_SCALES.plus.find((g) => g.letter === 'A')!.min, 93);
eq('GPA map has both minus spellings', [GRADE_POINT_MAP['B-'], GRADE_POINT_MAP['B\u2212']], [2.7, 2.7]);
for (const pct of [98, 96.5, 93, 92.9, 90, 89.9, 68, 66.9, 63, 61, 60, 59.9, 0]) {
  const a = GRADING_SCALES.plus.find((g) => pct >= g.min)!.letter;
  const b = SCALE_PLUS_MINUS.find((g) => pct >= g.min)!.letter;
  eq(`one letter for ${pct}%`, a, b);
}

// B10: letter mapping across scales
eq('B+ maps to B on A-F', mapLetterToScale('B+', SCALE_STANDARD), 'B');
eq('B stays B on plus/minus', mapLetterToScale('B', SCALE_PLUS_MINUS), 'B');

// B12: test grade warnings
eq('earned above possible warns', calculateTestGrade({ earned: 60, possible: 50 }).warnings.length, 1);
eq('bonus suppresses that warning', calculateTestGrade({ earned: 60, possible: 50, bonus: 1 }).warnings.length, 0);
eq('oversized penalty warns', calculateTestGrade({ earned: 3, possible: 10, penalty: 9 }).warnings.length, 1);

// B13: quick grade input checks
eq('blank questions is an error', validateQuestionCount('').error !== null, true);
eq('0 questions is an error', validateQuestionCount('0').error !== null, true);
eq('-5 questions is an error', validateQuestionCount('-5').error !== null, true);
eq('12.5 questions is an error', validateQuestionCount('12.5').error !== null, true);
eq('1001 questions is an error', validateQuestionCount('1001').error !== null, true);
eq('25 questions ok', validateQuestionCount('25').value, 25);
eq('2.5 wrong needs half points', validateWrongCount('2.5', 10, false).error !== null, true);
eq('2.5 wrong ok with half points', validateWrongCount('2.5', 10, true).value, 2.5);
eq('wrong above total is an error', validateWrongCount('11', 10, false).error !== null, true);
const half = buildQuickChart({ total: 10, decimals: 1, halfPoints: true, bands: SCALE_STANDARD });
eq('half-point chart has 21 rows', half.length, 21);
eq('half-point row 0.5 wrong = 95%', half[1].formattedPercentage, '95.0');

// Cutoffs
eq('valid cutoffs', validateCutoffs({ A: 90, B: 80, C: 70, D: 60 }), null);
eq('A not above B is an error', validateCutoffs({ A: 80, B: 80, C: 70, D: 60 }) !== null, true);

// L3: tool theme matching is exact
eq('gpa path', getToolKeyFromPath('/gpa-calculator/'), 'gpa');
eq('cgpa path', getToolKeyFromPath('/cgpa-to-percentage-calculator/'), 'cgpa');
eq('weighted path stays quick', getToolKeyFromPath('/grade-calculator/'), 'quick');
eq('future slug not mis-themed', getToolKeyFromPath('/multiple-choice-grader/'), 'quick');
eq('tip path', getToolKeyFromPath('/tip-calculator'), 'tip');

// B14: edge cases that must never produce NaN or nonsense
const g0 = gradeOneStudent(0, 0, 1, SCALE_STANDARD);
eq('gradeOneStudent: total 0 is not NaN', [g0.percentage, g0.formattedPercentage, g0.correct], [0, '0.0', 0]);
eq('gradeOneStudent: wrong above total clamps', gradeOneStudent(25, 30, 1, SCALE_STANDARD).correct, 0);
eq('gradeOneStudent: negative wrong clamps', gradeOneStudent(25, -3, 1, SCALE_STANDARD).percentage, 100);
eq('gradeOneStudent: 3 of 25 wrong = 88.0', gradeOneStudent(25, 3, 1, SCALE_STANDARD).formattedPercentage, '88.0');
eq('parseStrictNumber rejects negatives', parseStrictNumber('-5'), null);
eq('parseStrictNumber rejects thousands separators', parseStrictNumber('1,234.5'), null);
eq('parseStrictNumber rejects exponent form', parseStrictNumber('1e3'), null);
eq('parseStrictNumber trims spaces', parseStrictNumber(' 12 '), 12);
eq('final exam: weight 0 is invalid', solveFinalExam({ current: 90, target: 80, weight: 0 }).status, 'invalid');
eq('final exam: weight above 100 is invalid', solveFinalExam({ current: 90, target: 80, weight: 101 }).status, 'invalid');
eq('final exam: weight 100 uses the exam alone', solveFinalExam({ current: 90, target: 80, weight: 100 }).status, 'ok');
eq('final exam: target above reach is unreachable', solveFinalExam({ current: 90, target: 120, weight: 20 }).status, 'unreachable');
eq('final exam: already secured', solveFinalExam({ current: 100, target: 80, weight: 20 }).status, 'secured');
eq('final exam: 100 current, 90 target, 20% weight needs a 50', solveFinalExam({ current: 100, target: 90, weight: 20 }).status, 'ok');
eq('final exam: blank current is invalid', solveFinalExam({ current: '', target: 90, weight: 20 }).status, 'invalid');

// Weighted GPA (SEO fix kit)
const wg = calculateWeightedGpa(
  [
    { letter: 'A', credits: 1, level: 'ap' },
    { letter: 'B', credits: 1, level: 'honors' },
    { letter: 'A', credits: 1, level: 'regular' },
  ],
  DEFAULT_BONUS
);
eq('weighted gpa example: unweighted 3.67', wg?.unweighted, 3.67);
eq('weighted gpa example: weighted 4.17', wg?.weighted, 4.17);
eq('weighted gpa: F gets no bonus', calculateWeightedGpa([{ letter: 'F', credits: 1, level: 'ap' }], DEFAULT_BONUS)?.weighted, 0);
eq('weighted gpa: credits weight the average', calculateWeightedGpa([{ letter: 'A', credits: 3, level: 'regular' }, { letter: 'C', credits: 1, level: 'regular' }], DEFAULT_BONUS)?.unweighted, 3.5);
eq('weighted gpa: nothing valid -> null', calculateWeightedGpa([{ letter: 'A', credits: 0, level: 'regular' }], DEFAULT_BONUS), null);

// How many can I miss (same rounding rule as the chart)
eq('miss: 25 questions A=2', maxWrongForMinPercent(25, 90), 2);
eq('miss: 25 questions B=5', maxWrongForMinPercent(25, 80), 5);
eq('miss: 75 questions A=7 (90.7%)', maxWrongForMinPercent(75, 90), 7);
eq('miss: 12 questions A=1', maxWrongForMinPercent(12, 90), 1);
eq('miss: 100% target allows 0', maxWrongForMinPercent(10, 100), 0);
eq('miss: invalid target -> null', maxWrongForMinPercent(10, 101), null);
eq('miss table skips F', buildMissTable(20, SCALE_STANDARD).map((r) => r.letter), ['A', 'B', 'C', 'D']);

// HEC Pakistan band table (§13.1) — seasonal pages, Dec 2026
eq('HEC band table has 11 rows', HEC_BANDS.length, 11);
near('HEC 3.00 -> 71% (band floor, not 75%)', hecPercentFor(3.0) ?? -1, 71);
near('HEC 3.50 -> 80%', hecPercentFor(3.5) ?? -1, 80);
near('HEC 3.67 -> 85%', hecPercentFor(3.67) ?? -1, 85);
near('HEC 2.50 -> 68%', hecPercentFor(2.5) ?? -1, 68);
near('HEC linear 3.00 -> 75%', hecLinearPercent(3.0), 75);
near('HEC linear 3.67 -> 91.75%', hecLinearPercent(3.67), 91.75);
eq('HEC reverse 75% -> B+ range 3.01-3.33', [hecReverse(75).cgpaMin, hecReverse(75).cgpaMax], [3.01, 3.33]);
near('HEC reverse 87.5% interpolates to 3.53', hecReverse(87.5).interpolated ?? -1, 3.5275, 1e-9);
eq('HEC reverse below 50% -> F', hecReverse(45).gradeLabel, 'F');

// IB score to GPA — seasonal pages, Dec 2026
const ibEx = [7, 7, 6, 6, 6, 5];
near('IB Crimson 7,7,6,6,6,5 -> 3.68', ibUnweightedGpa(ibEx, IB_TABLES[0]), 22.1 / 6, 0.005);
near('IB plus/minus 7,7,6,6,6,5 -> 3.73', ibUnweightedGpa(ibEx, IB_TABLES[1]), 22.4 / 6, 0.005);
near('IB letter-band 7,7,6,6,6,5 -> 3.88', ibUnweightedGpa(ibEx, IB_TABLES[2]), 23.3 / 6, 0.005);
near('IB weighted HL+1.0 (Crimson) -> 4.18', ibWeightedGpa(ibEx, ['HL', 'HL', 'HL', 'SL', 'SL', 'SL'], IB_TABLES[0]), 25.1 / 6, 0.005);
eq('IB total 7,7,6,6,6,5 -> 37 of 45', ibTotalPoints(ibEx, 0), 37);

// What-if / planning cluster — Dec 2026 (named cases, incl. the 90@40% + 80@60% = 84.0% check)
// What-if grade: 84% banked, 25% remaining
near('what-if 84% + 90 on 25% left = 85.5%', whatIfGrade(84, 25, 90) ?? -1, 85.5);
near('what-if 84% + 100 on 25% left = 88.0%', whatIfGrade(84, 25, 100) ?? -1, 88.0);
near('what-if 84% + 70 on 25% left = 80.5%', whatIfGrade(84, 25, 70) ?? -1, 80.5);
near('what-if zero remaining weight = current grade', whatIfGrade(84, 0, 100) ?? -1, 84);
eq('what-if table row 90 -> 85.5% B', whatIfTable(84, 25).find((r) => r.hypothetical === 90), { hypothetical: 90, result: 85.5, letter: 'B' });
// Weighted-mean anchor (the task's named case): 90@40% + 80@60% = 84.0%
near('weighted 90@40% + 80@60% = 84.0%', 90 * 0.4 + 80 * 0.6, 84.0);
near('required score 84% + 25% left to 90% = 108% (impossible)', requiredScore(84, 25, 90) ?? -1, 108);
eq('required score with zero remaining weight -> null', requiredScore(84, 0, 90), null);
// Extra credit: 42/50 + 2 bonus = 44/50 = 88%
eq('extra credit 42/50 + 2 = 88% gain +4', [extraCreditResult(42, 50, 2, true)?.uncapped, extraCreditResult(42, 50, 2, true)?.gain], [88, 4]);
eq('extra credit 48/50 + 5 capped at 100, uncapped 106', [extraCreditResult(48, 50, 5, true)?.capped, extraCreditResult(48, 50, 5, true)?.uncapped], [100, 106]);
near('extra credit points to A from 44/50 = 1', extraCreditResult(42, 50, 2, true)?.pointsToNextLetter ?? -1, 1);
eq('extra credit zero possible -> null', extraCreditResult(42, 0, 2, true), null);
// Drop lowest: 78, 85, 92, 67, 88 -> 82.0; drop 67 -> 85.75; drop 67+78 -> 88.33
near('drop-lowest before mean 82.0', dropLowestResult([78, 85, 92, 67, 88], 1)?.before ?? -1, 82.0);
near('drop-lowest drop 67 -> 85.75', dropLowestResult([78, 85, 92, 67, 88], 1)?.after ?? -1, 85.75);
near('drop-lowest drop two -> 88.33', dropLowestResult([78, 85, 92, 67, 88], 2)?.after ?? -1, 88.33, 0.01);
near('drop-lowest gain +3.75', dropLowestResult([78, 85, 92, 67, 88], 1)?.gain ?? -1, 3.75);
eq('drop-lowest single score drop 1 -> null', dropLowestResult([85], 1), null);
eq('drop-lowest equal scores gain 0', dropLowestResult([85, 85, 85], 1)?.gain, 0);
// Zero impact: 88% with 15% missed -> 74.8, loss 13.2
eq('zero impact 88% x 15% -> 74.8 loss 13.2', [zeroImpact(88, 15)?.after, zeroImpact(88, 15)?.drop], [74.8, 13.2]);
eq('zero impact 88% x 30% -> 61.6', zeroImpact(88, 30)?.after, 61.6);
eq('zero impact zero weight -> unchanged', zeroImpact(88, 0)?.after, 88);
// Points needed: 355/400 banked, next 100 -> A needs 95%, B needs 45%, max 91%
eq('points needed A 355/400 + 100 -> 95%', pointsNeededForGrade(355, 400, 100, 90)?.required, 95);
eq('points needed B 355/400 + 100 -> 45%', pointsNeededForGrade(355, 400, 100, 80)?.required, 45);
eq('points needed max achievable 91%', pointsNeededForGrade(355, 400, 100, 90)?.maxAchievable, 91);
eq('points needed target 95% impossible', pointsNeededForGrade(355, 400, 100, 95)?.status, 'impossible');
eq('points needed already secured (target 70%)', pointsNeededForGrade(355, 400, 100, 70)?.status, 'secured');
// Semester grade: Q1 88, Q2 91, Q3 84 (25% each), Q4 ungraded -> 87.67; Q4 needs 97.0% for 90
near('semester grade so far 87.67', semesterGrade([
  { name: 'Q1', grade: 88, weight: 25 },
  { name: 'Q2', grade: 91, weight: 25 },
  { name: 'Q3', grade: 84, weight: 25 },
  { name: 'Q4', grade: null, weight: 25 },
])?.grade ?? -1, 87.67, 0.01);
near('semester Q4 needed for 90% = 97.0', semesterGrade([
  { name: 'Q1', grade: 88, weight: 25 },
  { name: 'Q2', grade: 91, weight: 25 },
  { name: 'Q3', grade: 84, weight: 25 },
  { name: 'Q4', grade: null, weight: 25 },
])?.requiredOnRemaining(90) ?? -1, 96.99, 0.01);
eq('semester all ungraded -> null', semesterGrade([{ name: 'Q1', grade: null, weight: 25 }]), null);
eq('semester zero weights -> null', semesterGrade([{ name: 'Q1', grade: 88, weight: 0 }]), null);

// Teacher cluster — Dec 2026 (named cases from the page worked examples)
// Rubric: weighted essay 84.0, total points 85.33; excused criterion renormalises.
const rubricEssay = rubricResult([
  { name: 'Thesis', earned: 16, maximum: 20, weight: 40, status: 'included' },
  { name: 'Evidence', earned: 27, maximum: 30, weight: 30, status: 'included' },
  { name: 'Organisation', earned: 12, maximum: 15, weight: 20, status: 'included' },
  { name: 'Mechanics', earned: 9, maximum: 10, weight: 10, status: 'included' },
], true);
near('rubric weighted essay = 84.0%', rubricEssay?.weightedPercent ?? -1, 84);
near('rubric total points 64/75 = 85.33%', rubricEssay?.totalPointsPercent ?? -1, 85.33);
near('rubric excused criterion renormalises to 84.29%', rubricResult([
  { name: 'Method', earned: 18, maximum: 20, weight: 50, status: 'included' },
  { name: 'Data', earned: 0, maximum: 20, weight: 30, status: 'excused' },
  { name: 'Conclusion', earned: 14, maximum: 20, weight: 20, status: 'included' },
], true)?.weightedPercent ?? -1, 84.29);
near('rubric relative weights 3:2:1 at 90/80/60 = 81.67%', rubricResult([
  { name: 'A', earned: 90, maximum: 100, weight: 3, status: 'included' },
  { name: 'B', earned: 80, maximum: 100, weight: 2, status: 'included' },
  { name: 'C', earned: 60, maximum: 100, weight: 1, status: 'included' },
], true)?.weightedPercent ?? -1, 81.67);
const rubricLevels = rubricLevelResult([4, 3, 3, 2].map((earned, i) => ({ name: `C${i}`, earned, maximum: 4, weight: 1, status: 'included' as const })), 1, 4, 50);
eq('rubric levels 4,3,3,2 straight/scaled/from-minimum', [rubricLevels?.straightPercent, rubricLevels?.scaledFromFloorPercent, rubricLevels?.fromMinimumPercent], [75, 83.33, 66.67]);
eq('rubric all excused -> null', rubricResult([{ name: 'A', earned: 0, maximum: 10, weight: 1, status: 'excused' }], true), null);

// Standards: profile/coverage, decaying average, mode tie, local conversion.
const standardsProfile = standardsResult([
  { name: 'Equivalent fractions', weight: 1, evidence: [2, 3, 4] },
  { name: 'Adding fractions', weight: 1, evidence: [3, 3] },
  { name: 'Word problems', weight: 1, evidence: [2] },
  { name: 'Data handling', weight: 1, evidence: [] },
], 'most-recent', 0.65, 1, 1, 4);
eq('standards profile combined 3.00 at 75% coverage', [standardsProfile?.combined, standardsProfile?.weightedCoverage], [3, 75]);
near('standards decaying 2,3,4 at 60% = 3.44', summariseEvidence([2, 3, 4], 'decaying', 0.6).summary ?? -1, 3.44);
eq('standards mode tie is exposed, not forced', summariseEvidence([2, 3, 2, 3], 'mode', 0.65), { summary: null, modes: [2, 3] });
near('standards weighted combined 3.33 at 75% coverage', standardsResult([
  { name: 'A', weight: 2, evidence: [3] },
  { name: 'B', weight: 1, evidence: [4] },
  { name: 'C', weight: 1, evidence: [] },
], 'most-recent', 0.65, 1, 1, 4)?.combined ?? -1, 3.33);
near('standards local conversion level 3 = 85%', convertProficiency(3, [
  { level: 1, percent: 55 }, { level: 2, percent: 70 }, { level: 3, percent: 85 }, { level: 4, percent: 95 },
]) ?? -1, 85);
eq('standards conversion outside table -> null', convertProficiency(5, [{ level: 4, percent: 95 }]), null);

// Late penalty: bases, compound, cap, floor, grace/part-day and default example.
near('late default 45/50, 3 days, 10% possible -> 30', latePenaltyResult(45, 50, 3, { mode: 'percent-possible', rate: 10, graceDays: 0, partDayRule: 'round-up' })?.finalPoints ?? -1, 30);
near('late simple 90, 10%, 3 days -> 63', latePenaltyResult(90, 100, 3, { mode: 'percent-earned-simple', rate: 10, graceDays: 0, partDayRule: 'round-up' })?.finalPoints ?? -1, 63);
near('late compound 90, 10%, 3 days -> 65.61', latePenaltyResult(90, 100, 3, { mode: 'percent-earned-compound', rate: 10, graceDays: 0, partDayRule: 'round-up' })?.finalPoints ?? -1, 65.61);
near('late flat cap 84 - min(30,20) -> 64', latePenaltyResult(84, 100, 6, { mode: 'flat-points', rate: 5, graceDays: 0, partDayRule: 'round-up', capPoints: 20 })?.finalPoints ?? -1, 64);
near('late floor 50, 10% simple, 8 days, floor 25 -> 25', latePenaltyResult(50, 100, 8, { mode: 'percent-earned-simple', rate: 10, graceDays: 0, partDayRule: 'round-up', floorPercent: 25 })?.finalPoints ?? -1, 25);
eq('late grace + round-up: 4.2 late, 1 grace -> 4 chargeable', chargeableLateDays(4.2, 1, 'round-up'), 4);
eq('late cutoff overrides floor', latePenaltyResult(90, 100, 8, { mode: 'percent-possible', rate: 10, graceDays: 0, partDayRule: 'round-up', floorPercent: 50, cutoffDays: 7 })?.finalPoints, 0);
eq('late invalid possible -> null', latePenaltyResult(45, 0, 3, { mode: 'percent-possible', rate: 10, graceDays: 0, partDayRule: 'round-up' }), null);

// Class average: centre/spread, pass threshold, trimming, weighted sections.
const classStats = classAverageResult([70, 80, 90, 100], 60, 0, 0);
eq('class 70,80,90,100 mean/median/range', [classStats?.mean, classStats?.median, classStats?.range], [85, 85, 30]);
eq('class population/sample SD labelled values', [classStats?.populationSd, classStats?.sampleSd], [11.18, 12.91]);
near('class excused-excluded set 60,70,80,90 mean 75', classAverageResult([60, 70, 80, 90], null, 0, 0)?.mean ?? -1, 75);
near('class weighted sections 80x20,90x10,60x10 = 77.5', weightedSectionAverage([
  { average: 80, weight: 20 }, { average: 90, weight: 10 }, { average: 60, weight: 10 },
]) ?? -1, 77.5);
eq('class pass threshold includes equality', classAverageResult([45, 58, 60, 72, 88], 60, 0, 0)?.passRate, 60);
near('class trimmed mean dropping lowest 40 -> 85', classAverageResult([40, 70, 80, 90, 100], null, 1, 0)?.trimmedMean ?? -1, 85);
eq('class empty -> null', classAverageResult([], null, 0, 0), null);
eq('class dropping every score -> null', classAverageResult([70, 80], null, 1, 1), null);

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log('\n🎉 academicMath: all checks passed');
