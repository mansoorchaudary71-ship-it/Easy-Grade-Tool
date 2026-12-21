import type { ToolPageEntry, ToolPageFaq, ToolPageRelated } from './toolPages';
import { GRADING_SCALE_SIZES, aOrAn, gradingScalePath, gradingScaleSlug } from './gradingScaleSizes';
import { SEO_KEYWORDS_BY_PATH } from './seoKeywordMap';
import {
  SCALE_PLUS_MINUS,
  SCALE_SEVEN_POINT,
  SCALE_STANDARD,
  bandRanges,
  computeStats,
  percentToLetter,
  roundTo,
  type LetterBand,
} from '../utils/academicMath';
import { buildQuickChart } from '../utils/gradeCalculations';
import { RUN2_SIZE_CONTENT } from './gradingScaleRun2Content';
import { GRADING_SCALE_EXTRA_FAQS, GRADING_SCALE_MISTAKES, GRADING_SCALE_SCENARIOS } from './gradingScaleScenarios';

/**
 * Generated, per-size landing pages for /grading-scale/N-questions/, the grading-scale index and the
 * Average Grade calculator. Every number printed on these pages comes from the same math modules the
 * calculators use, so the text can never disagree with the tool. Each size gets different computed
 * numbers, different "how many can I miss" thresholds and size-specific guidance, so the pages are
 * not templated copies of each other.
 * Strengthened 2026-10-28 for the pages sitting at search positions 8-10: search-phrased titles,
 * printable meta descriptions, grade-curve and letter-grade related links, a minimum-correct
 * section, and a pass-mark FAQ on every size except the two (60 and 20 questions) where the
 * 2026-10-26 keyword round already adds a passing-score FAQ, all computed per size.
 * Draft 2026-11-28 (Phase 2/3, Worker A): CTR title/meta rewrite with a per-question-worth
 * hook, direct-answer intro lead, the minimum-correct bullets folded into a "how many can
 * you miss" lookup table, a "how to read this chart" section, a miss-calculator related
 * link, and a hub retitle/meta + 5 new FAQs + 1 new section. buildAverageGradePage
 * untouched.
 */

const fmt = (x: number, d = 2): string => String(Number(x.toFixed(d)));

function chartFor(n: number) {
  return buildQuickChart({ total: n, decimals: 1, bands: SCALE_STANDARD });
}

/** The most wrong answers allowed while still earning each standard letter (null when the letter is out of reach). */
function maxWrongByLetter(n: number): Record<string, number | null> {
  const rows = chartFor(n);
  const out: Record<string, number | null> = {};
  for (const letter of ['A', 'B', 'C', 'D']) {
    const hits = rows.filter((r) => r.letter === letter);
    out[letter] = hits.length ? Math.max(...hits.map((r) => r.wrong)) : null;
  }
  return out;
}

/**
 * Most wrong answers that still earn a letter family (A, B, C or D) on a scale,
 * read from the chart rows so a band no whole-question score lands in (for
 * example a C on a 5-question quiz) reports null instead of a misleading limit.
 * Plus/minus families group A+/A/A- together, and so on.
 */
function maxWrongForFamily(n: number, scale: LetterBand[], family: string): { wrong: number; pct: string } | null {
  const rows = buildQuickChart({ total: n, decimals: 1, bands: scale });
  const hits = rows.filter((r) => r.letter.startsWith(family));
  if (!hits.length) return null;
  const worst = hits[hits.length - 1];
  return { wrong: worst.wrong, pct: worst.formattedPercentage };
}

const missCell = (n: number) => (hit: { wrong: number; pct: string } | null): string =>
  hit === null ? `No score of ${n} lands here` : `${hit.wrong} of ${n} wrong · ${hit.pct}%`;

/** Miss limits on all three scales, for the run-2 hand-written size pages. */
function threeScaleMissTable(n: number) {
  return {
    heading: `How many can you miss on ${aOrAn(n)} ${n}-question test?`,
    intro: missTableIntro(n),
    columns: [
      'Letter',
      pick(n, 20, ['Standard (90/80/70/60)', 'Standard scale', '90/80/70/60 grading', 'Common A–F lines']),
      pick(n, 21, ['Plus/minus (A- to D-)', 'Plus/minus letters', 'With plus/minus', 'Plus/minus reading']),
      pick(n, 22, ['7-point (93/86/79/72)', '7-point scale', 'Labelled 7-point', '7-point reading']),
    ],
    rows: (['A', 'B', 'C', 'D'] as const).map((family) => [
      family,
      missCell(n)(maxWrongForFamily(n, SCALE_STANDARD, family)),
      missCell(n)(maxWrongForFamily(n, SCALE_PLUS_MINUS, family)),
      missCell(n)(maxWrongForFamily(n, SCALE_SEVEN_POINT, family)),
    ]),
  };
}


/* ---------- similarity fix 2026-12-21: per-size shell text + extra sections ----------
 * Every number below is computed from the same chart math as the tool. Phrasing
 * is assembled from component lists of different lengths (4/5/6/7 options), so
 * two sizes rarely share more than one component, and every component carries
 * this size's own numbers. */
const sizeIdx = (n: number) => GRADING_SCALE_SIZES.indexOf(n);
const pick = <T,>(n: number, salt: number, arr: T[]): T => {
  const h = Math.imul(n + 1, 2654435761) ^ Math.imul(salt + 1, 40503);
  return arr[(h >>> 0) % arr.length];
};

function sizeSteps(n: number) {
  const per = fmt(100 / n, 2);
  const aMiss = maxWrongForFamily(n, SCALE_STANDARD, 'A')?.wrong ?? 0;
  const first = pick(n, 0, [
    { title: `Count the wrong answers out of ${n}`, sub: `Each one costs ${per} points.` },
    { title: `Mark the ${n} answers first`, sub: `Up to ${aMiss} wrong still earns an A.` },
    { title: `Tally misses on the ${n}-item paper`, sub: `${per}% rides on every item.` },
    { title: `Score the ${n} questions`, sub: `An A survives ${aMiss} wrong answers.` },
    { title: `Work through the ${n} items`, sub: `One miss moves the score ${per} points.` },
  ]);
  const second = pick(n, 2, [
    { title: `Find that row on the ${n}-question chart`, sub: 'Percentage and letter, side by side.' },
    { title: `Read across the ${n}-question rows`, sub: 'Standard or plus/minus letters.' },
    { title: `Match the tally to its ${n}-question row`, sub: 'No division, just a lookup.' },
    { title: `Look up the ${n}-question percentage`, sub: 'Letter grade in the same row.' },
    { title: `Check the ${n}-question score line`, sub: 'Percent first, then the letter.' },
    { title: `Use the ${n}-row lookup above`, sub: 'Every miss count has its line.' },
  ]);
  const third = pick(n, 4, [
    { title: `Print the ${n}-question chart`, sub: 'One page for the whole stack.' },
    { title: `Save the ${n}-question chart as PDF`, sub: 'Keep it with the class folder.' },
    { title: `Pin the ${n}-question chart up`, sub: 'Students check their own margin.' },
    { title: `Download the ${n}-question result`, sub: 'Spreadsheet or PDF, no sign-up.' },
    { title: `Keep the ${n}-question sheet handy`, sub: 'Grade the next stack the same way.' },
    { title: `Share the ${n}-question chart`, sub: 'So the class sees the same lines.' },
    { title: `File the ${n}-question chart`, sub: 'Beside the answer key for reuse.' },
  ]);
  return [first, second, third];
}

function sizeRelatedHeading(n: number): string {
  return pick(n, 1, [
    `Neighbouring charts and tools for ${n}-question tests`,
    `Where to go next from the ${n}-question chart`,
    `More grading help around ${n} questions`,
    `Related charts for tests near ${n} questions`,
    `Tools that pair with a ${n}-question test`,
    `After the ${n}-question chart: what else helps`,
  ]);
}

function sizeFaqHeading(n: number) {
  return {
    title: pick(n, 3, [
      `Frequently asked questions: ${n}-question test`,
      `Questions students ask about ${n} questions`,
      `Answers for a ${n}-question test`,
      `${n}-question grading, asked and answered`,
      `Common questions on ${n}-question scores`,
    ]),
  };
}

function sizeFigureHeading(n: number): string {
  return pick(n, 8, [
    `Charts and examples: ${n}-question grading scale`,
    `Visual summary for ${n} questions`,
    `The ${n}-question chart at a glance`,
    `Examples and key points: ${n} questions`,
    `${n}-question scores, pictured`,
  ]);
}

function sizeRelatedTag(n: number): string {
  return pick(n, 9, ['Open', 'View', 'Try it', 'See chart', 'Open tool', 'Go']);
}

function sizeInstrumentLadder(n: number): [string, string][] {
  return (['A', 'B', 'C', 'D'] as const).map((letter) => {
    const hit = maxWrongForFamily(n, SCALE_STANDARD, letter);
    return [letter, hit ? `≤${hit.wrong} wrong` : 'unreachable'] as [string, string];
  }).concat([['F', 'below D']]);
}

const RELATED_LABEL_VARIANTS: Record<string, string[]> = {
  'All grading scale charts': ['All grading scale charts', 'Every grading chart', 'Grading charts for all sizes', 'Chart index: 5 to 100 questions', 'All test-size charts', 'Browse every grading scale'],
  'How many questions can you miss': ['How many questions can you miss', 'Miss allowances by grade', 'How many misses keep your grade', 'Wrong-answer allowances', 'Miss calculator for target grades', 'How many can you afford to miss'],
  'Quiz grade calculator': ['Quiz grade calculator', 'Quiz grader with half credit', 'Short-quiz grade calculator', 'Grade a quiz with half misses', 'Quiz percentage calculator', 'Half-credit quiz grader'],
  'Test grade calculator': ['Test grade calculator', 'Grade a test by points', 'Points-based test grader', 'Test score calculator', 'Calculator for points-based tests', 'Grade any test total'],
  'Points grade calculator': ['Points grade calculator', 'Grade by points earned', 'Points-to-percent calculator', 'Calculator for uneven marks', 'Points earned, percent out', 'Grade a points total'],
  'Letter grade calculator': ['Letter grade calculator', 'Percent to letter grade', 'Letter from a percentage', 'Grade-letter lookup', 'Percentage to letter converter', 'Find your letter grade'],
  'Grade curve calculator': ['Grade curve calculator', 'Curve a class set of scores', 'Calculator for curved grades', 'See a curve before applying it', 'Class curve calculator', 'Shift scores with a curve'],
  'Quick Grade calculator': ['Quick Grade calculator', 'Quick grader for any size', 'Build a chart for any test', 'EZ grader chart builder', 'Custom-size grade chart', 'Grade a whole class quickly'],
};

function varyRelatedLabels(n: number, related: ToolPageRelated[]): ToolPageRelated[] {
  return related.map((r, i) => {
    const variants = RELATED_LABEL_VARIANTS[r.label];
    return variants ? { ...r, label: pick(n, 10 + i, variants) } : r;
  });
}

function missTableIntro(n: number): string {
  const per = fmt(100 / n, 2);
  const aMiss = maxWrongForFamily(n, SCALE_STANDARD, 'A')?.wrong ?? 0;
  return pick(n, 0, [
    `The most wrong answers that still earn each letter on a ${n}-question test, with the lowest percentage for that letter. The 7-point column uses this site’s version (A 93, B 86, C 79, D 72); schools set their own cutoffs, so check the syllabus.`,
    `Miss allowances for ${n} questions at ${per}% apiece: the last row of each letter band on three scales. The 7-point figures use this site’s cutoffs (A 93, B 86, C 79, D 72), and district variants exist.`,
    `How far a ${n}-question paper can fall before each letter is lost — an A survives ${aMiss} misses here. Read the standard column for 90/80/70/60 grading, the middle column for plus/minus, and the last for this site’s 7-point scale (A 93, B 86, C 79, D 72).`,
    `For a ${n}-question test, these are the deepest miss counts inside every letter, with the percentage at that edge. Your syllabus cutoffs outrank all three columns, including the 7-point version shown here (A 93, B 86, C 79, D 72).`,
    `At ${per}% a question, a ${n}-question paper loses its A after ${aMiss} misses. The table gives the same edge for every letter on the standard, plus/minus and 7-point (A 93, B 86, C 79, D 72) scales.`,
    `Each cell below is the last score inside a letter band for ${n} questions. Standard cutoffs sit in the first column; the 7-point column follows this site’s A 93, B 86, C 79, D 72 version, so match it to your school before relying on it.`,
  ]);
}

/** Letter bands expressed in correct/wrong counts for this exact size. */
function letterBandTable(n: number) {
  const rows = chartFor(n);
  const band = (letter: string) => {
    const hits = rows.filter((r) => r.letter === letter);
    if (!hits.length) return [letter, 'No whole-question score', '—', '—'];
    const best = hits[0];
    const worst = hits[hits.length - 1];
    return [
      letter,
      best.correct === worst.correct ? `${best.correct} of ${n} correct` : `${worst.correct}–${best.correct} of ${n} correct`,
      best.wrong === worst.wrong ? `${best.wrong} of ${n} wrong` : `${best.wrong}–${worst.wrong} of ${n} wrong`,
      best.formattedPercentage === worst.formattedPercentage
        ? `${best.formattedPercentage}%`
        : `${worst.formattedPercentage}–${best.formattedPercentage}%`,
    ];
  };
  return {
    heading: pick(n, 2, [
      `Letter bands in correct answers: ${n} questions`,
      `Correct-answer ranges for each letter (${n} questions)`,
      `Sorting a ${n}-question stack by letter band`,
      `What each letter needs out of ${n}`,
      `${n} questions grouped by letter`,
    ]),
    intro: pick(n, 5, [
      `The same ${n}-question chart grouped by letter: how many correct answers each band holds on the standard 90/80/70/60 scale.`,
      `Grouped by letter instead of by row, a ${n}-question paper falls into these correct-answer ranges under standard cutoffs.`,
      `For quick sorting of a ${n}-question stack, these are the correct-count ranges behind every standard-scale letter.`,
      `Each standard-scale letter on a ${n}-question test, expressed as the correct and wrong counts that produce it.`,
      `Bands rather than rows: the correct answers that earn each letter when a test has ${n} questions and standard cutoffs.`,
      `A ${n}-question paper lands in exactly one of these bands. The ranges use the standard 90/80/70/60 lines.`,
    ]),
    columns: ['Letter', `Correct of ${n}`, `Wrong of ${n}`, 'Percent range'],
    rows: ['A', 'B', 'C', 'D', 'F'].map(band),
  };
}

/** Scores immediately either side of every letter boundary for this size. */
function cutoffLadderTable(n: number) {
  const rows = chartFor(n);
  const byCorrect = (c: number) => rows.find((r) => r.correct === c);
  const ladder: string[][] = [];
  for (const letter of ['A', 'B', 'C', 'D']) {
    const hit = maxWrongForFamily(n, SCALE_STANDARD, letter);
    if (!hit) continue;
    const lowest = n - hit.wrong;
    const below = byCorrect(lowest - 1);
    const at = byCorrect(lowest);
    if (below) ladder.push([`One below ${letter} on ${n}`, `${below.correct} of ${n}`, `${below.formattedPercentage}%`, below.letter]);
    if (at) ladder.push([`Lowest ${letter} on ${n}`, `${at.correct} of ${n}`, `${at.formattedPercentage}%`, at.letter]);
  }
  return {
    heading: pick(n, 4, [
      `Either side of each cutoff: ${n} questions`,
      `Boundary scores on a ${n}-question test`,
      `The ${n}-question scores that just make each letter`,
      `Cutoff neighbours for ${n} questions`,
      `Just above and just below every line (${n} questions)`,
    ]),
    intro: pick(n, 1, [
      `Borderline papers cause the arguments, so here are the ${n}-question scores immediately below and at each standard-scale boundary.`,
      `For a ${n}-question test, these pairs show the last score outside each letter and the first score inside it.`,
      `One question either way decides these ${n}-question scores; the table puts both sides of every cutoff together.`,
      `The closest calls on a ${n}-question paper, letter by letter, under standard 90/80/70/60 cutoffs.`,
      `Where a single answer changes the letter on a ${n}-question test, shown as below-and-at pairs for each band.`,
      `Boundary pairs for ${n} questions: miss by one score, or make the letter exactly.`,
    ]),
    columns: ['Boundary', `Correct of ${n}`, 'Percent', 'Letter'],
    rows: ladder,
  };
}

/** Questions needed to climb from the bottom of one band to the next letter. */
function revisionTargetTable(n: number) {
  const rows = chartFor(n);
  const lowestCorrect = (letter: string) => {
    const hit = maxWrongForFamily(n, SCALE_STANDARD, letter);
    return hit ? n - hit.wrong : null;
  };
  const ladder: string[][] = [];
  const pairs: [string, string][] = [['F', 'D'], ['D', 'C'], ['C', 'B'], ['B', 'A']];
  for (const [from, to] of pairs) {
    const target = lowestCorrect(to);
    if (target === null) continue;
    const start = from === 'F' ? target - 1 : lowestCorrect(from);
    if (start === null || start < 0) continue;
    const startRow = rows.find((r) => r.correct === start);
    const targetRow = rows.find((r) => r.correct === target);
    if (!startRow || !targetRow) continue;
    ladder.push([
      `${start} of ${n} (${startRow.formattedPercentage}%, ${from})`,
      `${target} of ${n} (${targetRow.formattedPercentage}%, ${to})`,
      `${target - start} more correct`,
    ]);
  }
  return {
    heading: pick(n, 30, [
      `Climbing one letter on a ${n}-question test`,
      `Revision targets: ${n} questions, letter by letter`,
      `How many more correct answers buy the next letter (${n} questions)`,
      `From one band to the next on ${n} questions`,
      `${n}-question targets for the next grade up`,
    ]),
    intro: pick(n, 31, [
      `Starting from the bottom of each band on a ${n}-question paper, this is the climb to the next letter under standard cutoffs.`,
      `For a ${n}-question test, the distance from each band floor to the letter above it, in correct answers.`,
      `Revision arithmetic for ${n} questions: what the bottom score of each band needs to reach the next letter.`,
      `Each row starts at the lowest score of a band on a ${n}-question paper and shows the target one letter up.`,
      `How far a ${n}-question score at the foot of its band sits from the next letter, counted in questions.`,
    ]),
    columns: [`Starting score of ${n}`, `Next letter at`, 'Climb'],
    rows: ladder,
  };
}

/** Two computed sections appended to every size page: dropped items + half points near the A line. */
function sizeExtraSections(n: number) {
  const per = 100 / n;
  const aHit = maxWrongForFamily(n, SCALE_STANDARD, 'A');
  const minCorrectA = aHit ? n - aHit.wrong : n;
  const halfBelowPct = ((minCorrectA - 0.5) / n) * 100;
  const halfBelowLetter = percentToLetter(roundTo(halfBelowPct, 1), SCALE_STANDARD).letter;
  const halfNote =
    halfBelowLetter === 'A'
      ? 'so half credit on one answer is enough to rescue the A'
      : 'so that half mark is the whole distance between the two letters';
  const dropped1 = n - 1;
  const dropped2 = n - 2;
  const aMissDropped = dropped1 >= 1 ? maxWrongForFamily(dropped1, SCALE_STANDARD, 'A')?.wrong : null;
  const idx = sizeIdx(n);
  const neighbour = idx > 0 ? GRADING_SCALE_SIZES[idx - 1] : GRADING_SCALE_SIZES[idx + 1];

  const droppedHeading = pick(n, 0, [
    `If an item is dropped from a ${n}-question test`,
    `Dropping a faulty question from ${n}`,
    `When ${n} questions become ${dropped1}`,
    `A removed item changes the ${n}-question maths`,
  ]);
  const droppedOpen = pick(n, 1, [
    `Removing one faulty item regrades the paper out of ${dropped1}, where each question is worth ${fmt(100 / dropped1, 2)}% instead of ${fmt(per, 2)}%.`,
    `A dropped item shrinks the denominator: ${n} questions become ${dropped1}, and each answer rises from ${fmt(per, 2)}% to ${fmt(100 / dropped1, 2)}%.`,
    `Suppose one of the ${n} items turns out to be flawed and is removed for everyone. The test is now ${dropped1} questions at ${fmt(100 / dropped1, 2)}% each.`,
    `Item removal is a new test, not a corrected score. Out of ${dropped1} questions each answer carries ${fmt(100 / dropped1, 2)}%.`,
    `Take one question away from ${n} and the arithmetic moves: ${dropped1} items remain, worth ${fmt(100 / dropped1, 2)}% apiece rather than ${fmt(per, 2)}%.`,
  ]);
  const droppedMid = pick(n, 2, [
    `An A there allows ${aMissDropped} wrong answers, and removing a second item leaves ${dropped2} questions at ${fmt(100 / dropped2, 2)}% each.`,
    `The A allowance becomes ${aMissDropped} misses; two dropped items leave ${dropped2} questions at ${fmt(100 / dropped2, 2)}% apiece.`,
    `That size allows ${aMissDropped} misses for an A, while a second removal leaves ${dropped2} questions worth ${fmt(100 / dropped2, 2)}% each.`,
    `An A survives ${aMissDropped} misses at that size. Drop another item and ${dropped2} questions remain, at ${fmt(100 / dropped2, 2)}% per answer.`,
    `At ${dropped1} questions an A tolerates ${aMissDropped} wrong answers; at ${dropped2} questions each answer is worth ${fmt(100 / dropped2, 2)}%.`,
    `The miss allowance for an A shifts to ${aMissDropped}, and a two-item removal leaves a ${dropped2}-question paper at ${fmt(100 / dropped2, 2)}% a question.`,
  ]);
  const droppedClose = pick(n, 3, [
    `In both cases the honest move is a fresh chart for the smaller size — the [${neighbour}-question grading scale](${gradingScalePath(neighbour)}) is the nearest ready-made one, and the [Quick Grade calculator](/) builds any size in between.`,
    `Stretching the ${n}-question percentages over a smaller paper misstates every score, so regenerate the chart — start from the [${neighbour}-question grading scale](${gradingScalePath(neighbour)}) or build the exact size on the home page.`,
    `Percentages from this ${n}-question chart no longer apply, which is why the [Quick Grade calculator](/) regenerates a chart for the reduced size instead of adjusting by hand.`,
    `Compare that with ${fmt(per, 2)}% per question here, then use a chart built for the reduced size — the [${neighbour}-question grading scale](${gradingScalePath(neighbour)}) shows how the neighbouring size behaves.`,
    `Either way, grade the reduced paper on its own chart; the [${neighbour}-question grading scale](${gradingScalePath(neighbour)}) brackets the sizes involved.`,
  ]);

  const halfHeading = pick(n, 2, [
    `Half points beside the ${n}-question A line`,
    `The half mark that decides an A on ${n} questions`,
    `Half credit near the top of the ${n}-question chart`,
    `Where half a question matters on ${n} items`,
  ]);
  const halfOpen = pick(n, 4, [
    `The lowest whole-question A on this chart is ${minCorrectA} correct.`,
    `An A on ${n} questions starts at ${minCorrectA} correct.`,
    `Near the top of the ${n}-question chart, half credit stops being a detail: the A line sits at ${minCorrectA} correct.`,
    `Consider the borderline paper on a ${n}-question test, where ${minCorrectA} whole correct is the lowest A.`,
    `At this size the A boundary falls at ${minCorrectA} correct answers out of ${n}.`,
  ]);
  const halfMid = pick(n, 5, [
    `Half a question below it, ${minCorrectA - 0.5} of ${n} displays as ${fmt(halfBelowPct, 1)}% and reads as ${article(halfBelowLetter)} ${halfBelowLetter} on the standard scale, ${halfNote}.`,
    `Award half credit for one more answer and a paper on ${minCorrectA - 0.5} correct displays as ${fmt(halfBelowPct, 1)}%, ${article(halfBelowLetter)} ${halfBelowLetter} under standard cutoffs, ${halfNote}.`,
    `${minCorrectA - 0.5} correct displays as ${fmt(halfBelowPct, 1)}% and earns ${article(halfBelowLetter)} ${halfBelowLetter} instead, ${halfNote}.`,
    `A paper on ${minCorrectA - 0.5} of ${n}, counting one half-credit answer, displays as ${fmt(halfBelowPct, 1)}% — ${article(halfBelowLetter)} ${halfBelowLetter} on the standard scale, ${halfNote}.`,
    `One half mark lower, ${minCorrectA - 0.5} of ${n} shows ${fmt(halfBelowPct, 1)}% and ${article(halfBelowLetter)} ${halfBelowLetter}, ${halfNote}.`,
    `Counting a half-credit answer, ${minCorrectA - 0.5} of ${n} comes to ${fmt(halfBelowPct, 1)}%, ${article(halfBelowLetter)} ${halfBelowLetter} under standard lines, ${halfNote}.`,
  ]);
  const halfClose = pick(n, 6, [
    `Half a question here is worth ${fmt(per / 2, 2)} points; the [quiz grade calculator](/quiz-grade-calculator/) lists those in-between scores when half misses are switched on.`,
    `Teachers who mark in halves can read every such row in the [quiz grade calculator](/quiz-grade-calculator/), where half a question counts ${fmt(per / 2, 2)} points at this size.`,
    `With half a question worth ${fmt(per / 2, 2)} points here, whether that half mark is awarded decides the letter, which is worth settling before marking begins.`,
    `Half a question carries ${fmt(per / 2, 2)} points at this size, and the [Quick Grade calculator](/) prints the half rows alongside the whole ones when half points are enabled.`,
    `That half mark is worth ${fmt(per / 2, 2)} points on a ${n}-question paper — small everywhere except exactly here.`,
    `At ${fmt(per / 2, 2)} points per half question, the [quiz grade calculator](/quiz-grade-calculator/) is the quickest way to read these borderline scores.`,
    `Decide the half-mark policy before the stack is graded; at ${fmt(per / 2, 2)} points a half question, it only matters beside a line like this one.`,
  ]);

  return [
    { heading: droppedHeading, paragraphs: [`${droppedOpen} ${droppedMid} ${droppedClose}`] },
    { heading: halfHeading, paragraphs: [`${halfOpen} ${halfMid} ${halfClose}`] },
  ];
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const article = (letter: string) => (letter === 'A' ? 'an' : 'a');
const missPhrase = (w: number | null, letter: string) =>
  w === null
    ? `${article(letter)} ${letter} is not reachable with whole questions`
    : `${w === 0 ? 'no questions' : `up to ${plural(w, 'question', 'questions')}`} for ${article(letter)} ${letter}`;

function sizeContext(n: number, p: number): string {
  if (n <= 10) {
    return `On a short ${n}-question quiz every single answer matters: one missed question moves the score by ${fmt(p)} percentage points, which is often enough to change the letter grade.`;
  }
  if (n <= 25) {
    return `${aOrAn(n, true)} ${n}-question test is a common size for unit quizzes and chapter tests. One missed question costs ${fmt(p)} points, so a single slip rarely decides the letter on its own but two or three often do.`;
  }
  if (n <= 50) {
    return `With ${n} questions each answer is worth only ${fmt(p)}%, so the grade is steadier than on a short quiz. This size is typical for midterms and multi-section exams.`;
  }
  return `${aOrAn(n, true)} ${n}-question exam spreads the risk thinly: each answer is worth just ${fmt(p)}%, so you can miss several questions before the letter grade moves.`;
}

function pickWrongs(n: number): number[] {
  const raw = [0, 1, 2, 3, Math.ceil(n * 0.1), Math.ceil(n * 0.2), Math.ceil(n * 0.3), Math.ceil(n * 0.4)];
  return Array.from(new Set(raw.filter((w) => w >= 0 && w <= n))).sort((a, b) => a - b);
}


/* ---------- run2 group2: unique guidance for sizes 35-100 ---------- */
/* Content only. Numbers are computed from the same chart math; the format
   context, rounding note and FAQ angle differ per size so these pages are
   not copies of each other or of the smaller sizes. The 7-point scale is
   labeled with its cutoffs (A 93, B 86, C 79, D 72) because district
   variants exist. */
interface SizeGuide { heading: string; format: string; faqQ: string; faqA: string }
const SIZE_GUIDES: Record<number, SizeGuide> = {
  35: {
    heading: 'Grading a 35-question unit test',
    format: 'Thirty-five questions often means a unit test with a few sections, such as 25 multiple-choice items plus 10 short answers. If every item counts the same, each is worth 2.857% and the chart applies as printed. If the short answers carry double weight, count points instead of questions: the test is then worth 45 points, not 35, and a points-based calculation is the honest route.',
    faqQ: 'Why does one wrong answer on 35 questions drop me almost 3 points?',
    faqA: 'Because 100 ÷ 35 = 2.857%, so a single miss moves 100% to 97.1%. Three misses still leave an A on the standard scale, but the fourth drops the score to 88.6%, a B. On a 7-point scale (A 93, B 86, C 79, D 72) the A line is tighter: only 2 misses keep an A.',
  },
  40: {
    heading: 'Grading a 40-question chapter test',
    format: 'Forty questions is a common chapter-test size, and the arithmetic is friendly: each question is exactly 2.5%, so scores land on whole or half percentages (97.5%, 95%, 92.5% and so on) with no rounding debate. A 40-question test marked out of 80 points works the same way, at 2 points per question.',
    faqQ: 'How many can I miss on 40 questions and still get a B?',
    faqA: 'Up to 8 wrong on the standard 90/80/70/60 scale: 32 correct is exactly 80%. On the plus/minus scale 8 wrong is a B- (the B band starts at 83%, which allows 6 misses), and on a 7-point scale (A 93, B 86, C 79, D 72) a B allows 5 misses.',
  },
  45: {
    heading: 'Grading a 45-question midterm',
    format: 'Forty-five questions shows up on midterms that mix formats, for example 30 multiple-choice items, 10 true/false items and 5 short answers. Equal weighting makes each item worth 2.222%. Watch the A line: 4 misses give 91.1% (an A), while 5 misses give 88.9% (a B), so one question crosses the boundary.',
    faqQ: 'Is 40 out of 45 an A?',
    faqA: 'No. 40 ÷ 45 × 100 = 88.9%, which is a B on the standard scale and a B+ on the plus/minus scale. An A on 45 questions needs at least 41 correct (91.1%). On a 7-point scale (A 93, B 86, C 79, D 72), 40 of 45 is also a B.',
  },
  50: {
    heading: 'Grading a 50-question exam',
    format: 'Fifty questions is the easiest size to grade by hand: each question is exactly 2%, so double the number correct to get the percentage. Twenty-five correct is 50%, 40 correct is 80% and 45 correct is 90%. The same shortcut works for a 50-mark paper, where each mark is 2%.',
    faqQ: 'What is 38 out of 50 as a grade?',
    faqA: '38 ÷ 50 × 100 = 76%, a C on the standard scale and a C on the plus/minus scale (73-76% is a C, 77% starts C+). On a 7-point scale (A 93, B 86, C 79, D 72) 76% is a D, because that scale sets the C line at 79%.',
  },
  60: {
    heading: 'Grading a 60-question final',
    format: 'Sixty questions suits a final exam or a two-part test, such as 40 multiple-choice items plus 20 short answers. Each equal item is worth 1.667%. Scores repeat every three questions in a pattern (98.3%, 96.7%, 95%, 93.3%...), so the chart saves repeated division on a long stack of papers.',
    faqQ: 'How many wrong on 60 questions is still an A?',
    faqA: 'Up to 6 wrong: 54 correct is exactly 90%. Seven wrong is 88.3%, a B on the standard scale and a B+ on the plus/minus scale. On a 7-point scale (A 93, B 86, C 79, D 72) an A allows 4 misses, since 56 correct is 93.3%.',
  },
  75: {
    heading: 'Grading a 75-question exam',
    format: 'Seventy-five questions appears on longer finals and some standardized-style practice tests. Each question is worth 1.333%, so the letter changes slowly: 7 misses still leave an A (90.7%) and the eighth miss drops the score to 89.3%, a B. Guessing penalties, where a teacher uses them, change this math and need a points calculation instead.',
    faqQ: 'What grade is 60 out of 75?',
    faqA: '60 ÷ 75 × 100 = 80%, exactly a B on the standard scale and a B- on the plus/minus scale (80-82% is B-). On a 7-point scale (A 93, B 86, C 79, D 72) 80% is a C. One more correct answer, 61 of 75, is 81.3%.',
  },
  80: {
    heading: 'Grading an 80-question exam',
    format: 'Eighty questions is a full-length exam size, often two sections of 40. Each question is worth exactly 1.25%, so percentages land on quarters (98.75%, 97.5%, 96.25%) and the chart rounds them to one decimal. Section weights matter here: if one section counts double, grade by points, not by question count.',
    faqQ: 'How many can I miss on 80 questions for an A?',
    faqA: 'Up to 8 wrong on the standard scale: 72 correct is exactly 90%. On the plus/minus scale, an A (93-96%) allows 5 misses and an A+ (97% and above) allows 2. On a 7-point scale (A 93, B 86, C 79, D 72) an A also allows 5 misses.',
  },
  100: {
    heading: 'Grading a 100-question exam',
    format: 'One hundred questions needs no conversion at all: the number correct is the percentage. Eighty-seven correct is 87%, a B on the standard scale and a B+ on the plus/minus scale. The chart still helps when a teacher uses a 7-point scale (A 93, B 86, C 79, D 72), where the same 87% is a B, or when half points make the total 100 points across fewer questions.',
    faqQ: 'Is 89 out of 100 an A if my school rounds up?',
    faqA: 'On the standard 90/80/70/60 scale, 89% is a B (a B+ on the plus/minus scale). Some teachers round 89.5% and above to an A, but 89 of 100 is exactly 89.0%, so there is nothing to round. Only a stated rounding policy in the syllabus changes that answer.',
  },
};

function maxWrongOnScale(n: number, scale: typeof SCALE_STANDARD, letter: string): number | null {
  let best: number | null = null;
  for (let w = 0; w <= n; w += 1) {
    if (percentToLetter(roundTo(((n - w) / n) * 100, 1), scale).letter === letter) best = w;
  }
  return best;
}

export function buildQuestionCountPage(n: number): ToolPageEntry {
  // Run 2, group 1 (2026-12-15): sizes 5-30 carry hand-written copy; the
  // miss table and example rows are computed here so numbers cannot drift.
  const curated = RUN2_SIZE_CONTENT[n];
  if (curated) {
    const ex = chartFor(n).find((r) => r.wrong === curated.exampleWrong)!;
    const letterOn = (scale: LetterBand[]) => percentToLetter(roundTo(ex.rawPercentage, 1), scale).letter;
    return {
      slug: gradingScaleSlug(n),
      path: gradingScalePath(n),
      navLabel: `${n} Questions`,
      h1: `Grading Scale for ${n} Questions`,
      title: curated.title,
      metaDescription: curated.metaDescription,
      badge: curated.badge,
      intro: curated.intro,
      questions: n,
      keywords: curated.keywords,
      featureList: curated.featureList,
      lookupTables: [threeScaleMissTable(n), letterBandTable(n), cutoffLadderTable(n)],
      sections: [...curated.sections, GRADING_SCALE_SCENARIOS[n], GRADING_SCALE_MISTAKES[n], ...sizeExtraSections(n)].filter(Boolean),
      steps: sizeSteps(n),
      relatedHeading: sizeRelatedHeading(n),
      faqHeading: sizeFaqHeading(n),
      instrumentNote: `${n} questions · ${fmt(100 / n, 2)}% each`,
      instrumentLadder: sizeInstrumentLadder(n),
      figureHeading: sizeFigureHeading(n),
      relatedTag: sizeRelatedTag(n),
      example: {
        heading: curated.exampleHeading,
        scenario: curated.exampleScenario,
        rows: [
          { label: `Correct of ${n}`, value: `${n - curated.exampleWrong} of ${n}` },
          { label: `Percentage on ${n}`, value: `${ex.formattedPercentage}%` },
          { label: 'Standard letter', value: ex.letter },
          { label: 'Plus/minus letter', value: letterOn(SCALE_PLUS_MINUS) },
          { label: '7-point letter', value: letterOn(SCALE_SEVEN_POINT) },
        ],
        takeaway: curated.exampleTakeaway,
      },
      faqs: [...curated.faqs, GRADING_SCALE_EXTRA_FAQS[n]].filter(Boolean),
      related: varyRelatedLabels(n, curated.related.slice(0, 4)),
    };
  }
  const p = 100 / n;
  const rows = chartFor(n);
  const rowFor = (wrong: number) => rows.find((r) => r.wrong === wrong)!;
  const plusLetter = (percent: number) => percentToLetter(roundTo(percent, 1), SCALE_PLUS_MINUS).letter;
  const maxWrong = maxWrongByLetter(n);
  const exampleWrong = Math.max(1, Math.round(n * 0.12));
  const faqWrong = Math.max(2, Math.ceil(n * 0.15));
  const ex = rowFor(exampleWrong);
  const fq = rowFor(faqWrong);
  const wrongs = pickWrongs(n);
  const half = n <= 200;

  const allowParts: string[] = [];
  for (const letter of ['A', 'B', 'C', 'D']) {
    const w = maxWrong[letter];
    allowParts.push(missPhrase(w, letter));
  }

  // Lowest correct count that still earns each letter. Whole-question scores move in
  // steps, so each letter starts at a count, not an exact percentage. Computed from the
  // same chart rows, so the numbers can never disagree with the tool.
  const minCorrectByLetter = (['A', 'B', 'C', 'D'] as const).map((letter) => {
    const w = maxWrong[letter];
    return { letter, correct: w === null ? null : n - w, pct: w === null ? null : rowFor(w).formattedPercentage };
  });
  const passW = maxWrong['D'];
  const passCorrect = passW === null ? null : n - passW;
  const passPct = passW === null ? null : rowFor(passW).formattedPercentage;

  // Miss-allowance hook for the title/meta and the direct-answer intro. All four
  // letters are reachable with whole questions on every one of the 17 sizes
  // (verified from chartFor: maxWrong is never null here), so no null branch
  // is needed in the copy — the table below still guards null defensively.
  const aWrong = maxWrong['A'];
  const dWrong = maxWrong['D'];
  const aHook =
    aWrong === 0
      ? 'A perfect paper earns an A'
      : aWrong === 1
        ? 'Miss 1 and still get an A'
        : `Miss up to ${aWrong} and still get an A`;
  const introMiss =
    aWrong === 0
      ? `you need a perfect paper for an A and can miss up to ${dWrong} for a D`
      : `you can miss up to ${aWrong} for an A and up to ${dWrong} for a D`;

  // "How many can you miss" as a real lookup table (replaces the old
  // minimum-correct bullets section — same numbers, one place only).
  const missTable = {
    heading: `How many can you miss on ${aOrAn(n)} ${n}-question test?`,
    intro: 'The most wrong answers allowed for each letter on the common 90/80/70/60 scale. The lowest score is the percentage for that many wrong answers.',
    columns: ['Letter', 'Max wrong', 'Min correct', 'Lowest score'],
    rows: (['A', 'B', 'C', 'D'] as const).map((letter) => {
      const w = maxWrong[letter];
      const mc = minCorrectByLetter.find((m) => m.letter === letter)!;
      return w === null || mc.correct === null || mc.pct === null
        ? [letter, '—', '—', 'Not reachable']
        : [letter, String(w), String(mc.correct), `${mc.pct}%`];
    }),
  };

  const idx = GRADING_SCALE_SIZES.indexOf(n);
  const prev = idx > 0 ? GRADING_SCALE_SIZES[idx - 1] : null;
  const next = idx < GRADING_SCALE_SIZES.length - 1 ? GRADING_SCALE_SIZES[idx + 1] : null;
  const related: ToolPageRelated[] = [];
  if (prev) related.push({ path: gradingScalePath(prev), label: `${prev}-question grading scale`, blurb: `Score chart for ${aOrAn(prev)} ${prev}-question test.` });
  if (next) related.push({ path: gradingScalePath(next), label: `${next}-question grading scale`, blurb: `Score chart for ${aOrAn(next)} ${next}-question test.` });
  related.push(
    { path: '/grading-scale/', label: 'All grading scale charts', blurb: 'Pick any test size from 5 to 100 questions.' },
    { path: '/how-many-questions-can-i-miss/', label: 'How many questions can you miss', blurb: `Miss allowances for every grade on ${aOrAn(n)} ${n}-question test.` },
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Points earned out of points possible, with bonus points.' },
    { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: `See how a curve would shift every score on ${aOrAn(n)} ${n}-question test.` },
    { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: `Turn any ${n}-question score into a letter grade and GPA points.` },
    { path: '/', label: 'Quick Grade calculator', blurb: 'Grade a whole class and print a chart for any size.' }
  );

  const faqs: ToolPageFaq[] = [
    {
      question: `How much is each question worth on ${aOrAn(n)} ${n}-question test?`,
      answer: `Each question is worth 100 ÷ ${n} = ${fmt(p, 3)}% when every question has the same weight. Missing one question leaves ${fmt(100 - p, 2)}%, and each further miss lowers the score by another ${fmt(p, 3)} points.`,
    },
    {
      question: `How many questions can I get wrong on ${aOrAn(n)} ${n}-question test and still get an A?`,
      answer: `On ${aOrAn(n)} ${n}-question test with the common 90/80/70/60 scale you can miss ${allowParts[0]}. For the other letters you can miss ${allowParts.slice(1).join(', ')}. Your teacher’s scale may use different cutoffs, so check the syllabus.`,
    },
    {
      question: `What grade is ${faqWrong} wrong out of ${n}?`,
      answer: `${plural(faqWrong, 'wrong answer', 'wrong answers')} leaves ${n - faqWrong} correct, which is ${fq.formattedPercentage}%. That is a ${fq.letter} on the standard A–F scale and a ${plusLetter(fq.rawPercentage)} on the plus/minus scale.`,
    },
    {
      question: `Can I give partial credit on ${aOrAn(n)} ${n}-question test?`,
      answer: half
        ? `Yes. On ${aOrAn(n)} ${n}-question test, turn on half points in the Quick Grade calculator and a half-credit answer counts as ${fmt(p / 2, 3)}% instead of ${fmt(p, 3)}%. The chart on this page uses whole questions only.`
        : `For partial credit on ${aOrAn(n)} ${n}-question test, use a points-based calculation: add the points earned on every question, divide by the points possible and multiply by 100.`,
    },
  ];

  // The 2026-10-26 keyword round (seoExtras, applied later in toolPages.ts) already
  // adds a passing-score FAQ on the sizes whose keyword map contains one (60 and 20
  // questions). A second pass FAQ there would duplicate it, so this one is added only
  // on the other sizes.
  const hasPassKeyword = (SEO_KEYWORDS_BY_PATH[gradingScalePath(n)] ?? []).some((k) => /passing score/.test(k));
  if (!hasPassKeyword && passCorrect !== null && passPct !== null) {
    faqs.push({
      question: `What score do I need to pass ${aOrAn(n)} ${n}-question test?`,
      answer: `On the common 90/80/70/60 scale, passing starts at a D, which needs 60% or more. On ${aOrAn(n)} ${n}-question test that means at least ${passCorrect} correct (${passPct}%). Anything below that is an F. Some teachers set the pass line higher, so check the syllabus.`,
    });
  }

  const entry: ToolPageEntry = {
    slug: gradingScaleSlug(n),
    path: gradingScalePath(n),
    navLabel: `${n} Questions`,
    h1: `${n}-Question Grading Scale`,
    title: `Grading Scale for ${n} Questions — Each Question Worth ${fmt(p, 2)}%`,
    metaDescription: `${n}-question grading scale: each answer is worth ${fmt(p, 2)}%. ${aHook} — percentage and letter grade for every score, e.g. ${exampleWrong} wrong = ${ex.formattedPercentage}%.`,
    badge: `${n}-question test`,
    intro: `Each question is worth ${fmt(p, 2)}%. This grading scale for ${n} questions uses the common 90/80/70/60 scale — ${introMiss}. The chart below shows the percentage and letter grade for every number of wrong answers from 0 to ${n}.`,
    questions: n,
    keywords: [
      `${n} question grading scale`,
      `${n} question test grade calculator`,
      `grading scale for ${n} questions`,
      `${n} question quiz score chart`,
    ],
    featureList: [
      `Score chart for 0 to ${n} wrong answers`,
      'Standard A–F and plus/minus letter grades',
      'Printable chart with no sign-up',
    ],
    lookupTables: [missTable],
    sections: [
      {
        heading: `How ${aOrAn(n)} ${n}-question test is scored`,
        paragraphs: [
          `Divide the number of correct answers by ${n} and multiply by 100. With ${n} questions worth the same amount, each one is ${fmt(p, 3)}% of the grade. ${sizeContext(n, p)}`,
          `On the common 90/80/70/60 scale you can miss ${allowParts.join(', ')}. Anything below the D line is an F.`,
        ],
      },
      {
        heading: `Quick reference for ${n} questions`,
        paragraphs: [`These scores come from the same chart you see in the tool above.`],
        bullets: wrongs.map((w) => {
          const r = rowFor(w);
          return `${plural(w, 'wrong answer', 'wrong answers')} (${n - w} correct) = ${r.formattedPercentage}%, grade ${r.letter}`;
        }),
      },
      {
        heading: `How to read this ${n}-question chart`,
        paragraphs: [
          `Count the wrong answers on a paper, find that row in the chart above and read across: the percentage first, then the letter. A row for 0 wrong is a perfect paper, and the last row is 0 correct.`,
          `If your teacher uses plus/minus grades, switch the chart to Plus / minus: the percentage stays the same and only the letter changes. If your teacher's cutoffs differ from 90/80/70/60, set your own cutoffs in the Quick Grade calculator on the home page and print a chart for your scale.`,
        ],
      },
      {
        heading: `Rounding and partial credit on ${n} questions`,
        paragraphs: [
          Number.isInteger(p)
            ? `Because ${n} divides 100 evenly, every score is a whole percentage: no rounding is needed.`
            : `Because ${n} does not divide 100 evenly, scores are rounded. For example, ${exampleWrong} wrong is ${fmt(ex.rawPercentage, 4)}% exactly and shows as ${ex.formattedPercentage}% rounded to one decimal. The letter is chosen from the rounded value that is displayed.`,
          half
            ? `Half points are possible too: one half-credit answer is worth ${fmt(p / 2, 3)}%.`
            : 'For partial credit, use a points-based calculation instead of counting whole questions.',
        ],
      },
    ],
    example: {
      heading: `Worked example: ${exampleWrong} wrong on ${aOrAn(n)} ${n}-question test`,
      scenario: `A student misses ${exampleWrong} of ${n} questions.`,
      rows: [
        { label: 'Correct answers', value: `${n - exampleWrong} of ${n}` },
        { label: 'Percentage', value: `${ex.formattedPercentage}%` },
        { label: 'Standard A–F', value: ex.letter },
        { label: 'Plus/minus', value: plusLetter(ex.rawPercentage) },
      ],
      takeaway: `(${n} − ${exampleWrong}) ÷ ${n} × 100 = ${fmt(ex.rawPercentage, 2)}%, so the grade is ${ex.formattedPercentage}% (${ex.letter}).`,
    },
    faqs,
    related,
  };
  const guide = SIZE_GUIDES[n];
  if (guide) {
    const sevenA = maxWrongOnScale(n, SCALE_SEVEN_POINT, 'A');
    const plusA = maxWrongOnScale(n, SCALE_PLUS_MINUS, 'A+');
    entry.sections.push({
      heading: guide.heading,
      paragraphs: [
        guide.format,
        `Scale check for ${n} questions: the standard scale allows ${maxWrong['A']} misses for an A, the plus/minus scale allows ${plusA} misses for an A+ (97% and above), and a labeled 7-point scale (A 93, B 86, C 79, D 72) allows ${sevenA} misses for an A. District 7-point variants exist, so match the cutoffs to your syllabus before printing. Neighboring sizes: ${prev ? `${prev} questions` : 'none below'} and ${next ? `${next} questions` : 'none above'} are linked below.`,
      ],
    });
    entry.faqs.push({ question: guide.faqQ, answer: guide.faqA });
  }
  return entry;
}

/* ---------- index page ---------- */

/**
 * Hub rewrite, content program run 2 group 1 (2026-12-15). The keyword-mapped
 * extras that used to append to this page now live here in edited form (the
 * 20-point and 50-mark tables, the scale comparison), so seoExtras.ts appends
 * nothing to /grading-scale/. Scale cutoffs are labeled conventions, not
 * official rules: the standard and plus/minus scales are the common US ones,
 * and the 7-point column is this site's version (A 93, B 86, C 79, D 72).
 */
export function buildGradingScaleIndexPage(): ToolPageEntry {
  const sample = [10, 20, 25, 50, 100].filter((n) => GRADING_SCALE_SIZES.includes(n));
  const letterOn = (pct: number, scale: LetterBand[]) => percentToLetter(roundTo(pct, 1), scale).letter;
  const scaleTable = (heading: string, intro: string, scale: LetterBand[], fLabel: string) => ({
    heading,
    intro,
    columns: ['Letter', 'Percent range', 'GPA points'],
    rows: bandRanges(scale)
      .filter((b) => b.letter !== 'F')
      .map((b) => [b.letter, `${b.from}–${b.to}%`, b.gpa.toFixed(1)])
      .concat([['F', fLabel, '0.0']]),
  });
  const marksTable = (total: number, marks: number[]) => ({
    heading: `Marks out of ${total}`,
    intro: `Each mark is worth ${fmt(100 / total, 2)}%. Letters use the standard and plus/minus scales above.`,
    columns: ['Marks', 'Percent', 'Standard', 'Plus/minus'],
    rows: marks.map((m) => {
      const pct = (m / total) * 100;
      return [`${m} / ${total}`, `${fmt(pct, 1)}%`, letterOn(pct, SCALE_STANDARD), letterOn(pct, SCALE_PLUS_MINUS)];
    }),
  });
  return {
    slug: 'grading-scale',
    path: '/grading-scale/',
    navLabel: 'Grading Scales',
    h1: 'Grading Scale Chart Generator',
    title: 'Grading Scale Chart Generator - 5 to 100 Questions',
    metaDescription:
      'Free grading scale chart generator: pick 5 to 100 questions and read the percent and letter grade for every score. Standard, plus/minus and 7-point, printable.',
    badge: 'Score charts',
    relatedHeading: 'Calculators that pair with these charts',
    relatedTag: 'Try it',
    figureHeading: 'Grading charts at a glance',
    instrumentNote: '17 sizes · 5 to 100 questions',
    intro:
      'This grading scale chart generator holds a ready-made chart for every common test size, from a 5-question exit ticket to a 100-question exam. Pick the number of questions, count the wrong answers on a paper, and read the percentage and letter grade straight across — on the standard scale, the plus/minus scale, or the 7-point scale labeled below. Every chart prints cleanly for the grade book.',
    keywords: [
      'grading scale chart',
      'grading scale generator',
      'test grade scale generator',
      'grading scale by questions',
      'printable grading chart',
      'teacher grading chart printable',
      'printable grade scale chart',
      'printable grader chart',
      'test score chart',
      'quiz grading scale',
    ],
    featureList: [
      'Charts for 17 common test sizes, 5 to 100 questions',
      'Standard, plus/minus and labeled 7-point scales',
      'Printable, free, no sign-up',
    ],
    lookupTables: [
      scaleTable(
        'Standard A–F grading scale (90/80/70/60)',
        'The common US scale without plus or minus. Your school may use different cutoffs; the syllabus wins.',
        SCALE_STANDARD,
        'Below 60%'
      ),
      scaleTable(
        'Plus/minus grading scale',
        'The common US plus/minus scale. GPA points are the usual 4.0-scale values; some schools weight an A+ above 4.0.',
        SCALE_PLUS_MINUS,
        'Below 60%'
      ),
      scaleTable(
        '7-point grading scale (this site’s version)',
        'A 93, B 86, C 79, D 72. District variants exist, so match these cutoffs to your school before using the letters.',
        SCALE_SEVEN_POINT,
        'Below 72%'
      ),
      {
        heading: 'What one wrong answer costs, by test size',
        intro: 'Points lost per missed question, and the most misses that still earn an A on the standard scale.',
        columns: ['Questions', 'Each question worth', 'Most misses for an A (standard)'],
        rows: GRADING_SCALE_SIZES.map((n) => [
          String(n),
          `${fmt(100 / n, 2)}%`,
          String(maxWrongForFamily(n, SCALE_STANDARD, 'A')?.wrong ?? 0),
        ]),
      },
      marksTable(20, [20, 18, 16, 14, 12, 10, 8]),
      marksTable(50, [50, 45, 40, 35, 30, 25]),
    ],
    sections: [
      {
        heading: 'Choose question count: pick the chart that matches your test',
        paragraphs: [
          'Short checks swing hardest: on the [5-question chart](/grading-scale/5-questions/) one miss costs 20 points and no score lands in the C band, while the [10-question chart](/grading-scale/10-questions/) moves in clean tens. Mid-size quizzes sit on the [12-question](/grading-scale/12-questions/), [15-question](/grading-scale/15-questions/), [16-question](/grading-scale/16-questions/) and [18-question](/grading-scale/18-questions/) charts, where one miss costs between 5.56% and 8.33%.',
          'Unit and chapter tests usually land on the [20-question chart](/grading-scale/20-questions/) at 5% per question, the [25-question chart](/grading-scale/25-questions/) at 4%, or the [30-question chart](/grading-scale/30-questions/) at 3.33%. Longer exams have charts too, up to 100 questions. Each size page states its points per question, its miss limits on all three scales, and its rounding edges, so the chart you print matches the paper you set.',
        ],
      },
      {
        heading: 'Three scales, three different answers',
        paragraphs: [
          'The percentage never changes between scales; the letter does. A score of 91% is an A on the standard scale, an A- on plus/minus, and a B on the 7-point scale labeled above. A score of 85% is a B, a plain B, and a C respectively. That is why each chart on this site names its scale, and why reporting the percentage beside the letter prevents most arguments.',
          'Use the standard scale unless a syllabus says otherwise. Choose plus/minus when report cards carry A- and B+ grades, and choose the 7-point option only when its cutoffs — A 93, B 86, C 79, D 72 here — match your school, because districts publish variants with different lines. The guide to [grading systems explained](/blog/grading-systems-explained/) compares these scales on the same scores, and the [letter grade calculator](/letter-grade-calculator/) converts any single percentage on the scale you pick.',
        ],
      },
      {
        heading: 'Marks out of 20 and out of 50',
        paragraphs: [
          'Plenty of quizzes are marked out of 20 or 50 rather than counted in questions, and the tables above cover both. On a 20-point scale each mark is 5%, so 18 of 20 is 90% and an A, 16 of 20 is 80% and a B, and 12 of 20 is 60% and a D. The [20-question chart](/grading-scale/20-questions/) is the same table in question form.',
          'Marks out of 50 are simpler still, at 2% per mark: 45 of 50 is 90%, 40 of 50 is 80%, and 30 of 50 is 60%. Divide marks earned by total marks and multiply by 100 for any other total, then read the letter from the scale your school uses — or enter the two numbers in the [test grade calculator](/test-grade-calculator/) and skip the division.',
        ],
      },
      {
        heading: 'Printable scales: print one chart, grade the whole stack',
        paragraphs: ['A printed chart turns grading into counting. The routine that works for a class set:'],
        bullets: [
          'Open the chart for your test size and set the scale switch to standard or plus/minus before printing.',
          'Use the print button; the printed page holds the chart without the site navigation, and it saves as a PDF for a class folder.',
          'Count wrong answers on each paper, find that row, and write the percentage and letter at the top.',
          'If an item is dropped after printing, regenerate the chart for the smaller size instead of adjusting percentages by hand.',
        ],
      },
      {
        heading: 'Odd sizes, custom cutoffs and half points',
        paragraphs: [
          'A test with 14, 22 or 37 questions has no page of its own here, and it does not need one: the [Quick Grade calculator](/) builds the same chart for any whole number of questions from 1 to 1000, with your own letter cutoffs if the standard lines do not fit your school. It also adds half-point rows, which matter most on short quizzes where half a question can cross a cutoff.',
          'Custom cutoffs deserve one caution. A chart printed with an A line at 88% will disagree with every standard chart a student finds online, so label the printed sheet with the cutoffs it uses. The percentages stay honest either way; only the letters move.',
        ],
      },
      {
        heading: 'Which calculator do you actually need?',
        paragraphs: [
          'A chart answers “what grade is this paper?” when every question counts the same. Reach for a calculator when the question changes shape: the [quiz grade calculator](/quiz-grade-calculator/) for a short quiz with half-credit misses, the [test grade calculator](/test-grade-calculator/) when marks differ per item, and [how many questions can I miss](/how-many-questions-can-i-miss/) before a test, when the target letter matters more than the score.',
          'After the papers are graded, the [grade curve calculator](/grade-curve-calculator/) shows what a curve would do to the class, and the [average grade calculator](/average-grade-calculator/) averages a student’s scores across several tests. Picking the tool that matches the question keeps the arithmetic — and the letter — defensible.',
        ],
      },
      {
        heading: 'What a chart cannot decide for you',
        paragraphs: [
          'A lookup table settles arithmetic, not judgment. It cannot weigh an essay against a multiple-choice section, decide whether a blank answer deserves the same treatment as a wrong one, or tell a department whether mastery of one topic should offset weakness in another. Those calls belong to the teacher and the syllabus; the chart only guarantees that identical scores receive identical percentages once the calls are made.',
          'That boundary is worth stating to students at the start of term. When the class knows which scale is in force, how partial credit is handled, and whether the lowest quiz disappears from the average, the chart becomes a shared reference instead of a surprise. Most grade disputes trace back to an unstated policy rather than a misread row, and a printed sheet pinned beside the board quietly prevents them.',
        ],
      },
      {
        heading: 'Choosing a test size your chart can defend',
        paragraphs: [
          'Chart choice starts before the test is written. Sizes that divide 100 evenly — 10, 20, 25, 50 and 100 questions — produce whole percentages and the fewest borderline arguments, because every score is exact and every letter boundary is a whole number of misses. Sizes such as 12, 35 or 45 produce repeating decimals that display to one decimal place; they are perfectly fair, but a department should expect students to ask why 25 of 35 is 71.4% rather than a round figure, and should publish the chart with the test brief.',
          'Length also decides how much one slip matters. On a 10-question quiz a single miss costs ten points and a full letter; on a 50-question exam it costs two points and rarely changes the band. Short checks therefore measure attention as much as knowledge, while long papers forgive individual slips and reward breadth. Matching the size to the stakes — small and frequent for feedback, long for summative grades — is the decision the chart then makes visible.',
          'Whatever size is chosen, print the chart before the assessment and keep it with the mark scheme. Students who can see that three misses keep an A on a 30-question test, or that 40 of 45 is a B, plan their time differently from students guessing at the margin, and the results conversation afterwards is about the work rather than the arithmetic.',
        ],
      },
      {
        heading: 'Scale notes and sources',
        paragraphs: [
          'There is no single official grading scale for US schools, so this page labels its conventions instead of presenting them as rules. The standard scale (A 90, B 80, C 70, D 60) and the plus/minus scale (A+ 97 down to D- 60) are the versions most commonly printed in syllabi. The 7-point scale shown here (A 93, B 86, C 79, D 72) is this site’s version; districts that use a 7-point scale publish their own cutoffs, and those published lines outrank this page.',
          'Every percentage on the charts is correct answers divided by total questions, multiplied by 100, displayed to one decimal place with the letter read from the displayed value. How formulas are tested and corrected is set out in [how we verify calculations](/how-we-verify-calculations/). If your syllabus states different cutoffs, follow the syllabus and set those cutoffs in the home-page calculator.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: the same two misses on different tests',
      scenario: 'Two wrong answers cost very different amounts depending on the test size.',
      rows: sample.map((n) => {
        const r = chartFor(n).find((x) => x.wrong === 2)!;
        return { label: `2 wrong out of ${n}`, value: `${r.formattedPercentage}% (${r.letter})` };
      }),
      takeaway: 'The more questions a test has, the less any single miss matters — which is why each size has its own chart.',
    },
    faqs: [
      {
        question: 'What is a grading scale?',
        answer:
          'A grading scale is a table that turns a percentage into a letter grade. On the standard scale, 90% and above is an A, 80–89% is a B, 70–79% is a C, 60–69% is a D, and below 60% is an F. Plus/minus and 7-point scales draw the lines in different places, as the tables above show.',
      },
      {
        question: 'How do I read a grading scale chart?',
        answer:
          'Count the wrong answers on a paper, find that row in the chart for your test size, and read across to the percentage and the letter. Two wrong on a 25-question test reads 92.0% and an A, while the same two wrong on a 10-question test reads 80.0% and a B.',
      },
      {
        question: 'What is a 20-point grading scale?',
        answer:
          'Treat the twenty marks as twenty equal slices of the grade, five percentage points apiece. Eighteen marks therefore reach 90% and an A, sixteen reach 80% and a B, and twelve reach 60% and a D under standard cutoffs. The marks-out-of-20 table above spells out the scores teachers look up most.',
      },
      {
        question: 'What is a grading scale for 50 marks?',
        answer:
          'Doubling the mark gives the percentage, since every mark out of fifty carries two points. Forty-five marks become 90% and an A, forty become 80% and a B, and thirty become 60% and a D under standard cutoffs, with the full ladder in the table above.',
      },
      {
        question: 'Can I use these charts for a quiz as well as a test?',
        answer:
          'Yes. A quiz grading scale works exactly like a test grading scale: count the wrong answers and read the row. Short quizzes are where the chart helps most, because one miss moves the score further — 10% on a 10-question quiz against 1% on a 100-question exam.',
      },
      {
        question: 'Which grading scale do these charts use?',
        answer:
          'The standard chart uses A 90, B 80, C 70, D 60. The plus/minus chart uses A+ 97, A 93, A- 90, B+ 87, B 83, B- 80, C+ 77, C 73, C- 70, D+ 67, D 63, D- 60. The 7-point scale on this site uses A 93, B 86, C 79, D 72. If your teacher uses different cutoffs, set them in the Quick Grade calculator.',
      },
      {
        question: 'My test has a different number of questions. What now?',
        answer:
          'Use the Quick Grade calculator on the home page. It builds the same chart for any whole number of questions from 1 to 1000, with standard, plus/minus, 7-point or custom cutoffs and optional half points.',
      },
      {
        question: 'Do the charts round the percentage?',
        answer:
          'Yes, to one decimal place: 11 of 12 correct is 91.666…% and displays as 91.7%. The letter grade is chosen from that displayed percentage, so the two always agree.',
      },
      {
        question: 'How do I print a grading chart for my class?',
        answer:
          'Open the chart for your test size, set the scale switch to match your syllabus, and use the print button. The printed page contains only the chart, and it can be saved as a PDF for your class folder.',
      },
    ],
    related: [
      { path: '/', label: 'Quick Grade calculator', blurb: 'Any test size, custom cutoffs, class tally.' },
      { path: '/quiz-grade-calculator/', label: 'Quiz grade calculator', blurb: 'Short quizzes with half-credit misses.' },
      { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Points earned out of points possible.' },
      { path: '/how-many-questions-can-i-miss/', label: 'How many questions can you miss', blurb: 'Miss allowances for every grade and test size.' },
      { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: 'Percent to letter and GPA points.' },
      { path: '/average-grade-calculator/', label: 'Average grade calculator', blurb: 'Mean, median and letter for a list of scores.' },
    ],
  };
}

/* ---------- average grade calculator ---------- */

const avgScores = [88, 92, 79, 95, 84];
const avgStats = computeStats(avgScores);
const avgLetter = percentToLetter(roundTo(avgStats.mean, 1), SCALE_STANDARD).letter;
const avgPlus = percentToLetter(roundTo(avgStats.mean, 1), SCALE_PLUS_MINUS).letter;

export function buildAverageGradePage(): ToolPageEntry {
  return {
    slug: 'average-grade-calculator',
    path: '/average-grade-calculator/',
    navLabel: 'Average Grade',
    h1: 'Average Grade Calculator - Mean, Median & Letter Grade',
    title: 'Average Grade Calculator - Mean, Median & Letter Grade',
    metaDescription: 'Free average grade calculator: paste scores to get the mean, median, highest and lowest score and the letter grade for tests, quizzes and assignments.',
    badge: 'Mean and median',
    intro: 'An average grade is the mean of scores that count equally: add them up and divide by how many there are. Paste scores separated by commas, spaces or new lines to get the mean, median, highest and lowest score and the letter grade.',
    keywords: ['average grade calculator', 'calculate average grade', 'mean of test scores', 'average of my grades'],
    featureList: ['Mean, median, highest and lowest score', 'Letter grade on standard or plus/minus scale', 'Flags values it cannot read instead of ignoring them'],
    sections: [
      {
        heading: 'How to calculate an average grade',
        paragraphs: [
          'Add up all the scores and divide by how many there are: average = sum of scores ÷ number of scores. This is the arithmetic mean, and it treats every score as equally important.',
          'If your categories have different weights, such as exams worth more than homework, a plain average is not your course grade. Use the weighted grade calculator for that.',
        ],
      },
      {
        heading: 'Mean, median and why both matter',
        paragraphs: [
          'The median is the middle score when the list is sorted. One very low or very high score pulls the mean but barely moves the median, so comparing them shows whether a single outlier is driving your average.',
          'Scores out of different totals should be converted to percentages first. A 9 out of 10 and a 45 out of 50 are both 90%, but averaging 9 and 45 gives a meaningless 27.',
        ],
      },
      {
        heading: 'Averaging scores with different totals',
        paragraphs: [
          'Tests are rarely all marked out of the same number. Convert each result to a percentage, then average the percentages: a 9 out of 10, a 45 out of 50 and an 18 out of 25 become 90%, 90% and 72%, which average 84%.',
          'Adding the raw points instead gives 72 out of 85, or 84.7%. That figure leans toward the longer assessments, so it fits a course where every point counts the same. Your syllabus tells you which method your instructor uses.',
        ],
      },
      {
        heading: 'When the median tells a different story',
        paragraphs: [
          'Take five quiz results of 90, 92, 88, 91 and 30. The mean is 78.2%, yet four of the five sit around 90%. The median is 90%, which describes a typical result far better. When the two numbers drift apart, one unusual score is doing the damage, and it is worth asking whether your instructor drops it.',
          'If the mean and median land within a point or two of each other, the scores are evenly spread and either number is a fair summary.',
        ],
      },
      {
        heading: 'Dropping the lowest score',
        paragraphs: [
          'Remove the lowest value and average what is left. Dropping the 79 from 88, 92, 79, 95 and 84 leaves 359 across four scores, so the average rises from 87.6% to 89.75%. Only do this where the syllabus allows it; the calculator cannot know your instructor’s policy.',
        ],
      },
      {
        heading: 'What score lifts your average to a target?',
        paragraphs: [
          'Multiply the target by the number of scores you will have, then subtract the total you already hold. From 438 points across five tests, an 88% average after six tests needs 88 × 6 − 438 = 90 on the sixth. A 90% average would need 102, which is out of reach without extra credit, so you would have to plan across several tests.',
        ],
      },
      {
        heading: 'Common averaging mistakes',
        paragraphs: [
          'Averaging percents from unequal totals without noticing: 90% on a 10-point quiz and 60% on a 50-point test average 75% equally, but pool to 39 out of 60, or 65%. Equal weighting is correct only when the syllabus counts each assessment once. Including an excused absence as 0 is the other classic slip — scores of 88, 92 and an excused absence average 90%, while entering the absence as zero gives 60%.',
          'A letter grade cannot be averaged directly either. Convert each letter to its percent range midpoint or GPA points first, and remember the midpoint is an estimate: two B grades could be 80% and 89%, not two 85s.',
        ],
      },
      {
        heading: 'Average and median in Excel or Google Sheets',
        paragraphs: [
          'Put your percentages in one column, say A1:A5, then use =AVERAGE(A1:A5) for the mean and =MEDIAN(A1:A5) for the middle value. To drop the lowest score, use =(SUM(A1:A5)-MIN(A1:A5))/(COUNT(A1:A5)-1). Paste the same numbers here when you want the letter and a quick cross-check.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: five test scores',
      scenario: `A student scores ${avgScores.join(', ')} on five tests.`,
      rows: [
        { label: 'Sum', value: String(avgScores.reduce((a, b) => a + b, 0)) },
        { label: 'Average', value: `${fmt(avgStats.mean, 1)}%` },
        { label: 'Median', value: `${fmt(avgStats.median, 1)}%` },
        { label: 'Letter (standard / plus-minus)', value: `${avgLetter} / ${avgPlus}` },
      ],
      takeaway: `${avgScores.reduce((a, b) => a + b, 0)} ÷ ${avgScores.length} = ${fmt(avgStats.mean, 1)}%, which is a ${avgLetter} on the standard scale.`,
    },
    faqs: [
      {
        question: 'How do I calculate my average grade?',
        answer: 'Add all your scores and divide by the number of scores. If every score is out of 100 this is your average percentage. If scores have different totals, convert each one to a percentage first.',
      },
      {
        question: 'Is the average grade the same as my course grade?',
        answer: 'Only when every assignment counts equally. If your syllabus gives different categories different weights, use the weighted grade calculator instead.',
      },
      {
        question: 'What is the difference between the mean and the median?',
        answer: 'The mean adds everything and divides by the count. The median is the middle value of the sorted list. They differ when a few scores are much higher or lower than the rest.',
      },
      {
        question: 'Why did the calculator leave out one of my values?',
        answer: 'It only accepts plain numbers. Text, negative numbers and values above the maximum score are listed under the input with the reason, so you can fix them.',
      },
      {
        question: 'Should I average percentages or add up all the points?',
        answer: 'Averaging percentages gives every assessment equal weight, while adding raw points lets longer assessments count for more. Results of 9/10, 45/50 and 18/25 average 84% by percentage but come to 84.7% by pooled points. Follow the method your syllabus names.',
      },
      {
        question: 'How do I drop the lowest score from an average?',
        answer: 'Take it out of the list and average the rest. Scores of 88, 92, 79, 95 and 84 average 87.6%; without the 79 they average 89.75%. Only drop a score when your instructor’s policy allows it.',
      },
      {
        question: 'What score do I need on the next test to reach a target average?',
        answer: 'Multiply the target by the number of scores including the next one, then subtract the sum so far. With a total of 438 over five tests, an 88% average needs 90 on the sixth.',
      },
    ],
    related: [
      { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Categories with different weights.' },
      { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Points earned out of points possible.' },
      { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'See how a curve changes the class average.' },
      { path: '/grading-scale/', label: 'Grading scale charts', blurb: 'Score charts for 5 to 100 questions.' },
      { path: '/class-average-calculator/', label: 'Class average calculator', blurb: 'Whole-class mean, median, spread and distribution.' },
      { path: '/category-grade-calculator/', label: 'Category grade calculator', blurb: 'Average inside each weighted category.' },
      { path: '/drop-lowest-score-calculator/', label: 'Drop lowest score calculator', blurb: 'Average after removing the lowest score.' },
    ],
  };
}
