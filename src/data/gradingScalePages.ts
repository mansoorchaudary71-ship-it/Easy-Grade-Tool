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

const missCell = (hit: { wrong: number; pct: string } | null): string =>
  hit === null ? 'No score lands here' : `${hit.wrong} wrong · ${hit.pct}%`;

/** Miss limits on all three scales, for the run-2 hand-written size pages. */
function threeScaleMissTable(n: number) {
  return {
    heading: `How many can you miss on ${aOrAn(n)} ${n}-question test?`,
    intro:
      'The most wrong answers that still earn each letter, with the lowest percentage for that letter. The 7-point column uses this site’s version (A 93, B 86, C 79, D 72); schools set their own cutoffs, so check the syllabus.',
    columns: ['Letter', 'Standard (90/80/70/60)', 'Plus/minus (A- to D-)', '7-point (93/86/79/72)'],
    rows: (['A', 'B', 'C', 'D'] as const).map((family) => [
      family,
      missCell(maxWrongForFamily(n, SCALE_STANDARD, family)),
      missCell(maxWrongForFamily(n, SCALE_PLUS_MINUS, family)),
      missCell(maxWrongForFamily(n, SCALE_SEVEN_POINT, family)),
    ]),
  };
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
      lookupTables: [threeScaleMissTable(n)],
      sections: curated.sections,
      example: {
        heading: curated.exampleHeading,
        scenario: curated.exampleScenario,
        rows: [
          { label: 'Correct answers', value: `${n - curated.exampleWrong} of ${n}` },
          { label: 'Percentage', value: `${ex.formattedPercentage}%` },
          { label: 'Standard A–F', value: ex.letter },
          { label: 'Plus/minus', value: letterOn(SCALE_PLUS_MINUS) },
          { label: '7-point (site version)', value: letterOn(SCALE_SEVEN_POINT) },
        ],
        takeaway: curated.exampleTakeaway,
      },
      faqs: curated.faqs,
      related: curated.related,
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
