/**
 * The three core academic calculator pages (test grade, grade curve, letter
 * grade), extracted verbatim from toolPages.ts for route-splitting: the core
 * group chunk carries only these entries, not the whole registry.
 */
import { SCALE_PLUS_MINUS, SCALE_STANDARD, applyCurve, calculateTestGrade, computeStats, percentToLetter, roundTo } from '../utils/academicMath';
import type { CoreToolPageSlug, ToolPageEntry } from './toolPageTypes';

/* ---------- worked examples are computed, never typed by hand ---------- */

const testEx = calculateTestGrade({ earned: 42, possible: 50, bonus: 2 });
const testExLetter = percentToLetter(testEx.percent, SCALE_STANDARD).letter;
const testExPlain = calculateTestGrade({ earned: 42, possible: 50 });

const curveRaw = [55, 62, 70, 78, 85];
const curveStatsBefore = computeStats(curveRaw);
const curveFlat = applyCurve(curveRaw, { method: 'flat', flatPoints: 5 });
const curveTop = applyCurve(curveRaw, { method: 'scale-top' });
const curveSqrt = applyCurve(curveRaw, { method: 'sqrt' });
const curveTarget = applyCurve(curveRaw, { method: 'linear-target', targetAverage: 78, capAtMax: false });
const curveBell = applyCurve(curveRaw, { method: 'bell', bellMean: 75, bellSd: 10 });

const fmtList = (xs: number[]) => xs.map((x) => roundTo(x, 1)).join(', ');

export const CORE_TOOL_PAGES: Record<CoreToolPageSlug, ToolPageEntry> = {
  'test-grade-calculator': {
    slug: 'test-grade-calculator',
    path: '/test-grade-calculator/',
    navLabel: 'Test Grade',
    h1: 'Test Grade Calculator - Score, Percentage & Letter Grade',
    title: 'Test Grade Calculator - Score, Percentage & Letter Grade',
    metaDescription:
      'Free test grade calculator: enter points earned and points possible for the percentage and letter grade — 37 out of 45 is 82.2%, a B, with bonus points.',
    badge: 'Single test or quiz',
    intro:
      'Type the points you earned and the points the test was worth. You get the percentage, the letter grade on.',
    keywords: [
      'test grade calculator',
      'test score percentage calculator',
      'how to calculate test percentage',
      'how to calculate grade percentage',
      'points possible to percentage',
      'wrong answers to percentage',
      'points earned out of possible',
      'extra credit test grade',
    ],
    featureList: [
      'Percentage and letter grade from points earned and points possible',
      'Bonus points and late-penalty adjustments',
      'Points needed for A, B, C and D on any test size',
      'Standard and plus/minus letter scales',
    ],
    sections: [
      {
        heading: 'Score to percentage: how a test grade is calculated',
        paragraphs: [
          'A test grade is the share of the available points you earned: percentage = points earned ÷ points possible ×.',
          'The letter comes from the grading scale your teacher or school uses, not from the math itself. On the common 10-point scale 84% is a B; on a.',
        ],
      },
      {
        heading: 'Extra credit and late penalties',
        paragraphs: [
          'Most teachers add extra-credit points to the points you earned and leave the points possible unchanged, so a student can finish above 100%. Others.',
          'Penalties work the other way. A late-work deduction of 5 points is subtracted from the points earned before.',
        ],
      },
      {
        heading: 'What score do I need on the next test?',
        paragraphs: [
          'Multiply the target percentage by the points possible. To reach 90% on a 35-point quiz you need 0.90 × 35 = 31.5 points. Because teachers award whole.',
          'A single test is only one part of a course grade. To see how it moves your overall average, enter it as an.',
        ],
      },
      {
        heading: 'Partial credit, dropped questions and changing denominators',
        paragraphs: [
          'A test denominator is not sacred. If a question is dropped after marking because it was ambiguous, the fair calculation removes both its points from.',
          'Partial credit works the opposite way: the denominator stays fixed while rubric points accumulate inside it. A constructed-response item worth 6.',
        ],
      },
      {
        heading: 'Why two tests with the same percentage are not equal evidence',
        paragraphs: [
          'Eighteen out of 20 and 90 out of 100 both equal 90%, but they do not carry the same information. On the shorter test, one question is worth five.',
          'That distinction matters when a teacher drops a lowest quiz or averages several assessments. A short quiz can swing wildly from week to week without.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: 42 out of 50 with 2 bonus points',
      scenario:
        'A student earns 42 points on a 50-point chemistry test and receives 2 bonus points for a correct extra-credit question.',
      rows: [
        { label: 'Percentage without bonus', value: `${roundTo(testExPlain.percent, 1)}%` },
        { label: 'Points after bonus', value: `${testEx.adjustedEarned} of 50` },
        { label: 'Percentage with bonus', value: `${roundTo(testEx.percent, 1)}%` },
        { label: 'Letter grade (10-point scale)', value: testExLetter },
      ],
      takeaway:
        'Two bonus points lift the score from 84% to 88%, which is still a B. One more point (45 of 50) would have reached the 90% cutoff for an A.',
    },
    faqs: [
      {
        question: 'How do I calculate my test grade?',
        answer:
          'Divide the points you earned by the points the test was worth and multiply by 100. For example, 42 out of 50.',
      },
      {
        question: 'How do I add extra credit to a test grade?',
        answer:
          'Add the bonus points to the points you earned, keep the points possible the same, and divide. 42 + 2 bonus on.',
      },
      {
        question: 'Can a test grade be higher than 100%?',
        answer:
          'Yes, if extra credit is added without raising the points possible. Whether the gradebook keeps the value above 100% or caps it is a teacher or school policy.',
      },
      {
        question: 'How many questions can I miss and still get a B?',
        answer:
          'Multiply the points possible by 0.20 and round down. On a 25-question test worth one point each you can miss.',
      },
      {
        question: 'Is this the same as the Quick Grade chart?',
        answer:
          'The Quick Grade chart lists the score for every possible number of wrong answers so a teacher can grade a.',
      },
      {
        question: 'What is a passing grade on a test?',
        answer:
          'On the common 10-point scale 60% is the lowest passing mark (a D) and anything under 60% is an F. Some.',
      },
      {
        question: 'How do I apply a late penalty to a test score?',
        answer:
          'If the penalty is in points, subtract it from the points earned before dividing: 42 earned minus a 5-point penalty is 37 out of 50, or 74%. If the.',
      },
      {
        question: 'How do I convert wrong answers to a percentage?',
        answer:
          'Subtract the wrong answers from the total, divide by the total and multiply by 100. Missing 4 questions on a.',
      },
      {
        question: 'How do I turn a score out of 20, 25 or 30 into a percentage?',
        answer:
          'Divide the points you earned by the points possible and multiply by 100. A 17 out of 20 is 85%, a 22 out of.',
      },
    ],
    related: [
      { path: '/quiz-grade-calculator/', label: 'Quiz grade calculator', blurb: 'Quick percent and letter for short quizzes of 5–20 questions.' },
      { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Combine tests, homework and projects into a course grade.' },
      { path: '/final-exam-grade-calculator/', label: 'Final exam calculator', blurb: 'Find the exam score you need for your target grade.' },
      { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: 'Percent, letter and GPA points on common scales.' },
      { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'Curve a whole class of test scores five ways.' },
      { path: '/blog/how-to-grade-30-tests-in-15-minutes/', label: 'How to grade 30 tests in 15 minutes', blurb: 'Turn a stack of tests into lookups and finish in minutes.' },
      { path: '/grading-scale/20-questions/', label: 'grading scale for 20 questions', blurb: 'Printable chart for every score on a 20-question test.' },
      { path: '/grading-scale/25-questions/', label: 'grading scale for 25 questions', blurb: 'Printable chart for every score on a 25-question test.' },
      { path: '/grading-scale/30-questions/', label: 'grading scale for 30 questions', blurb: 'Printable chart for every score on a 30-question test.' },
      { path: '/blog/how-to-calculate-grades-in-moodle/', label: 'calculate grades in Moodle', blurb: 'Aggregation methods and category totals explained.' },
    ],
  },

  'grade-curve-calculator': {
    slug: 'grade-curve-calculator',
    path: '/grade-curve-calculator/',
    navLabel: 'Grade Curve',
    h1: 'Grade Curve Calculator',
    title: 'Grade Curve Calculator — 5 Curving Methods Compared',
    metaDescription:
      'Paste class scores and curve them five ways: flat points, top score to 100, square root, target average or bell curve. Before-and-after letters included.',
    badge: 'For teachers and TAs',
    intro:
      'Paste the raw scores, choose a curving method and compare before and after: every score, the class mean and median, and the letter grade each student ends up with.',
    keywords: [
      'grade curve calculator',
      'test curve calculator',
      'square root curve',
      'curve grades calculator',
      'how to curve a test',
    ],
    featureList: [
      'Flat-points, top-score, square-root, target-average and bell curves',
      'Before and after table with class mean and median',
      'Standard and plus/minus letter grades for each score',
      'Optional cap at 100 and printable results',
    ],
    sections: [
      {
        heading: 'The five curving methods',
        paragraphs: [
          'Curving means adjusting raw scores with a rule that is applied to everyone. These are the five most common rules, and the calculator applies each exactly as written.',
        ],
        bullets: [
          'Flat points: curved score = raw score + k. Everyone gains the same number of points, so gaps between students do not change.',
          'Top score to 100: curved score = raw score + (100 − highest raw score). The best score becomes 100 and everyone shifts up by the same amount.',
          'Square-root curve: curved score = 10 × √raw score (for a 100-point test). Low scores gain more than high scores, so the spread narrows.',
          'Target average: curved score = raw score + (target mean − current mean). The class average lands exactly on the value you choose.',
          'Bell curve: each score is converted to a z-score, (score − class mean) ÷ standard deviation, then rebuilt on the average and spread you choose. Rank.',
        ],
      },
      {
        heading: 'Which method fits which situation',
        paragraphs: [
          'Use flat points when a single question was ambiguous or a topic was not taught: it is easy to explain and.',
          'The square-root curve helps most when many scores are low, but it changes the ranking of gaps: a 36 becomes 60 (+24) while an 81 becomes 90 (+9). Use.',
        ],
      },
      {
        heading: 'Things to check before you publish curved grades',
        paragraphs: [
          'Capping at 100 compresses the top of the class: two students at 97 and 99 can both become 100 after a flat +5.',
          'A curve is an instructor decision. Students use this tool to estimate where a curve might put them; the official result is whatever your instructor or syllabus applies.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: five scores, five methods',
      scenario: `A small quiz returns the raw scores ${curveRaw.join(', ')} (mean ${roundTo(curveStatsBefore.mean, 1)}, median ${roundTo(curveStatsBefore.median, 1)}).`,
      rows: [
        { label: 'Flat +5', value: fmtList(curveFlat) },
        { label: 'Top score to 100 (+15)', value: fmtList(curveTop) },
        { label: 'Square-root curve', value: fmtList(curveSqrt) },
        { label: 'Target average 78', value: fmtList(curveTarget) },
        { label: 'Bell curve (average 75, spread 10)', value: fmtList(curveBell) },
      ],
      takeaway:
        'The target-average curve adds 8 points to everyone so the mean moves from 70 to 78. The square-root curve.',
    },
    faqs: [
      {
        question: 'How do you curve a test?',
        answer:
          'Pick one rule and apply it to every score: add the same points to everyone, raise the top score to 100, take the square root, shift scores so the.',
      },
      {
        question: 'What is a square root curve?',
        answer:
          'For a 100-point test the curved score is 10 times the square root of the raw score. A 64 becomes 80 and a 49 becomes 70. Lower scores are raised more than higher ones.',
      },
      {
        question: 'Does curving lower anyone’s grade?',
        answer:
          'Four of the five methods here never lower a score: flat points, top score to 100, square root and target average only move scores up or keep them.',
      },
      {
        question: 'Should curved scores be capped at 100?',
        answer:
          'That is a policy choice. Many instructors cap at 100 so no score exceeds the maximum. The cap is on by default here and can be switched off to see raw curved values.',
      },
      {
        question: 'Can students curve their own grade?',
        answer:
          'Only the instructor decides whether and how a curve is applied. Students can paste the class scores they know.',
      },
      {
        question: 'What is the difference between these curves and a bell curve?',
        answer:
          'Flat points, top score, square root and target average move every score by one fixed rule, so the gaps between students stay recognisable. The bell.',
      },
      {
        question: 'How does the bell curve method work?',
        answer:
          'Each raw score becomes a z-score: (score − class mean) ÷ standard deviation. The curved score is then bell average + z × bell spread. With the.',
      },
      {
        question: 'How do I find the class mean and median before curving?',
        answer:
          'The mean is the sum of all scores divided by the number of scores, and the median is the middle score once they are sorted. For 55, 62, 70, 78 and 85.',
      },
      {
        question: 'How many points should I add to curve a test?',
        answer:
          'There is no single right number, because it depends on your goal. To bring the class average from 70 up to 78 you add 8 points, and to make an 85 the.',
      },
    ],
    related: [
      { path: '/blog/how-grade-curving-works/', label: 'How grade curving works', blurb: 'Five methods compared on the same scores.' },
      { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Percentage and letter for one test, with bonus points.' },
      { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: 'See the cutoffs behind each letter.' },
      { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Turn curved scores into a course grade.' },
      { path: '/', label: 'Quick Grade chart', blurb: 'Print a score chart for a stack of tests.' },
      { path: '/blog/when-to-curve-grades/', label: 'When to curve grades', blurb: 'Pick the right method for your class, or skip curving.' },
      { path: '/class-average-calculator/', label: 'Class average calculator', blurb: 'Describe the class distribution before curving it.' },
    ],
  },

  'letter-grade-calculator': {
    slug: 'letter-grade-calculator',
    path: '/letter-grade-calculator/',
    navLabel: 'Letter Grade',
    h1: 'Letter Grade Calculator',
    title: 'Letter Grade Calculator — Percent to Letter & GPA',
    metaDescription:
      'Free letter grade calculator: enter any percent to see its letter grade and GPA points on A–F and plus/minus scales, with full cutoff tables for any score.',
    badge: 'Percent ↔ letter',
    intro:
      'Enter a percentage to see its letter grade and GPA points, or pick a letter to see the percentage range and.',
    keywords: [
      'letter grade calculator',
      'percent to letter grade',
      'percentage to gpa',
      'grade scale chart',
      'a-f grading scale',
      'letter grade percentage chart',
      'what percentage is an a grade',
    ],
    featureList: [
      'Percent to letter grade and 4.0 GPA points',
      'Letter to percentage range and midpoint',
      'Standard and plus/minus scales with full cutoff tables',
      'Printable grade scale reference',
    ],
    sections: [
      {
        heading: 'The two scales most US classes use',
        paragraphs: [
          'The standard scale has five letters with 10-point bands: A 90–100, B 80–89, C 70–79, D 60–69, F below 60. The.',
          'Both tables below are generated from the same data the calculator uses, so what you read is what you get. The cutoffs shown are the most common ones, not a universal law.',
        ],
      },
      {
        heading: 'Why your school’s cutoffs may differ',
        paragraphs: [
          'Schools set their own scales. Some start an A at 93 instead of 90, some treat 89.5 as 90 after rounding, and some give an A+ a higher value than an A.',
          'Two practical checks avoid surprises: ask whether the percentage is rounded before the letter is assigned.',
        ],
      },
      {
        heading: 'What GPA is a 73%? Common percentages in GPA points',
        paragraphs: [
          'A 73% is a C on both common scales, worth 2.0 on the 4.0 scale. On the plus/minus scale it is the lowest C: 70 to 72.99 is a C- (1.7) and 77 starts a C+ (2.3).',
          'The same logic applies to other scores. A 90% is an A (4.0) on the standard scale or an A- (3.7) on the.',
        ],
      },
      {
        heading: 'From letter grade to GPA points',
        paragraphs: [
          'GPA points come from the letter, not the percentage: on the common 4.0 scale A is 4.0, A- is 3.7, B+ is 3.3.',
          'To combine several courses, take the letters you calculated here to the GPA calculator. To convert a CGPA.',
        ],
      },
      {
        heading: 'Conduct marks, effort codes and incomplete letters',
        paragraphs: [
          'Not every letter printed near a subject grade is an academic letter grade. Report cards may add conduct, effort, attendance or citizenship codes.',
          'An incomplete is also not a low letter grade waiting for conversion. It records unfinished work and normally carries no GPA points until the missing.',
        ],
      },
      {
        heading: 'Reading a percentage beside a letter on a transcript',
        paragraphs: [
          'Some transcripts print both a percentage and a letter, and the pair can look inconsistent when the percentage was rounded for display. A printed 90.',
          'Do not repair such a pair by choosing whichever value looks better. Ask which figure the institution treats as official. Admissions offices and.',
          'Transfer records add another layer because the receiving school may preserve the sending school’s letter while discarding its percentage. That is not.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: 89.5% on both scales',
      scenario: 'A final course average of 89.5% earns a different letter and different GPA points depending on which scale the school uses.',
      rows: [
        { label: 'Standard A–F scale', value: `${percentToLetter(89.5, SCALE_STANDARD).letter} (${percentToLetter(89.5, SCALE_STANDARD).gpa.toFixed(1)} GPA points)` },
        { label: 'Plus/minus scale', value: `${percentToLetter(89.5, SCALE_PLUS_MINUS).letter} (${percentToLetter(89.5, SCALE_PLUS_MINUS).gpa.toFixed(1)} GPA points)` },
        { label: 'Percentage points short of an A (standard) or A- (plus/minus)', value: `${roundTo(90 - 89.5, 1)}` },
      ],
      takeaway:
        'The same 89.5% is a B (3.0) on the standard scale and a B+ (3.3) on the plus/minus scale, and half a point.',
    },
    faqs: [
      {
        question: 'What GPA is a 73%?',
        answer:
          'A 73% is a C, which is 2.0 GPA points on the 4.0 scale. On the plus/minus scale it is the lowest C (2.0).',
      },
      {
        question: 'What percentage is an A, B, C, D and F?',
        answer:
          'On the common 10-point scale an A is 90–100%, a B is 80–89%, a C is 70–79%, a D is 60–69% and anything below.',
      },
      {
        question: 'What is an A- on the percentage scale?',
        answer:
          'On the common plus/minus scale an A- covers 90 to 92.99%, an A covers 93 to 96.99% and an A+ starts at 97%. Check your syllabus because schools differ.',
      },
      {
        question: 'How do I convert a letter grade to a percentage?',
        answer:
          'Use the range for that letter on your scale. If you need a single number, the midpoint is the usual choice: 85 for a B on the standard scale. The calculator shows both.',
      },
      {
        question: 'Is an A+ worth more than an A in GPA?',
        answer:
          'On most 4.0 scales both are 4.0. Some schools use 4.3 for an A+. Your registrar’s scale decides.',
      },
      {
        question: 'Does 89.5% round up to an A?',
        answer:
          "Yes — this calculator rounds first, then reads the letter from the rounded value: halves round up, so 89.5% displays as 90% and shows an A on the standard scale (with decimals on, the same 89.5% shows a B). Your instructor's own rule still decides your official grade.",
      },
      {
        question: 'What is the lowest passing letter grade?',
        answer:
          'On most scales a D (60%) is the lowest passing grade, and a D- on the plus/minus scale. Many colleges require.',
      },
      {
        question: 'What percentage do you need to get an A?',
        answer:
          'Most classes need 90% for an A, and some schools require 93%. On a plus/minus scale 93% is a plain A and 90%.',
      },
      {
        question: 'How does the A to F grading scale work?',
        answer:
          'The A to F grading scale groups percentages into letters: A is 90–100%, B is 80–89%, C is 70–79%, D is 60–69%.',
      },
      {
        question: 'Is there a letter grade percentage chart I can print?',
        answer:
          'Yes. The standard and plus/minus cutoff tables on this page are a letter grade percentage chart you can.',
      },
      {
        question: 'What percentage is a B+?',
        answer:
          'On the common plus/minus scale a B+ covers 87% to 89.99%, a B covers 83% to 86.99% and a B- covers 80% to.',
      },
      {
        question: 'What letter grade is 87%?',
        answer:
          '87% is a B+ on the plus/minus scale, worth 3.3 GPA points, and a B on the standard A–F scale, worth 3.0 GPA points. It is the lowest percent that.',
      },
    ],
    related: [
      { path: '/blog/percentage-to-letter-grade-guide/', label: 'Percentage to letter guide', blurb: 'Standard, plus/minus and 7-point scales compared.' },
      { path: '/gpa-calculator/', label: 'GPA calculator', blurb: 'Combine letters and credits into semester and cumulative GPA.' },
      { path: '/cgpa-to-percentage-calculator/', label: 'CGPA to percentage', blurb: '10-point, 5-point and 4-point conversions by university.' },
      { path: '/gpa-to-letter-grade/', label: 'GPA to letter grade', blurb: 'Convert a GPA back to its letter grade.' },
      { path: '/letter-grade-to-gpa/', label: 'Letter grade to GPA', blurb: 'What each letter is worth in grade points.' },
      { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Get the percentage first, then the letter.' },
      { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Build the course percentage from every assessment.' },
      { path: '/how-many-questions-can-i-miss/', label: 'How many questions can you miss', blurb: 'The most wrong answers that still hold each letter grade.' },
      { path: '/points-grade-calculator/', label: 'Points grade calculator', blurb: 'Points earned vs possible, as a percent and letter.' },
    ],
  },
};

// Cross-links from the core pages to the new page types (internal linking for the grading-scale hub).
CORE_TOOL_PAGES['test-grade-calculator'].related.push({ path: '/grading-scale/', label: 'Grading scale charts', blurb: 'Score charts for tests of 5 to 100 questions.' });
CORE_TOOL_PAGES['letter-grade-calculator'].related.push({ path: '/grading-scale/', label: 'Grading scale charts', blurb: 'Percent and letter for every score on 5 to 100 questions.' });
CORE_TOOL_PAGES['grade-curve-calculator'].related.push({ path: '/average-grade-calculator/', label: 'Average grade calculator', blurb: 'Mean and median for a list of scores.' });

// Quick-answer content added by the SEO fix kit (search-intent audit): every figure is computed from the shared scales.
{
  const pct = (n: number) => roundTo(n, 1);
  const lookupRows: string[][] = [];
  for (let p = 100; p >= 60; p--) {
    const std = percentToLetter(p, SCALE_STANDARD);
    const pm = percentToLetter(p, SCALE_PLUS_MINUS);
    lookupRows.push([`${p}%`, std.letter, pm.letter, pm.gpa.toFixed(1)]);
  }
  lookupRows.push(['Below 60%', 'F', 'F', '0.0']);
  const p75std = percentToLetter(75, SCALE_STANDARD);
  const p75pm = percentToLetter(75, SCALE_PLUS_MINUS);
  CORE_TOOL_PAGES['letter-grade-calculator'].lookupTables = [
    {
      heading: 'Percent to letter grade chart',
      intro: 'Find any whole percentage from 60 to 100. The A–F column uses the 90/80/70/60 scale; the plus/minus column.',
      columns: ['Percent', 'Letter (A–F scale)', 'Letter (plus/minus)', 'GPA points (plus/minus)'],
      rows: lookupRows,
    },
  ];
  const pmSorted = [...SCALE_PLUS_MINUS].sort((a, b) => b.min - a.min);
  CORE_TOOL_PAGES['letter-grade-calculator'].lookupTables.push({
    heading: 'Letter grade to GPA points chart',
    intro: 'Each letter on the plus/minus scale with its percentage range and GPA points — the same table the converters use.',
    columns: ['Letter', 'Percent range', 'GPA points'],
    rows: pmSorted.map((b, i) => [
      b.letter,
      i === 0 ? `${b.min}–100%` : `${b.min}–${(pmSorted[i - 1].min - 0.01).toFixed(2)}%`,
      b.gpa.toFixed(1),
    ]),
  });
  CORE_TOOL_PAGES['letter-grade-calculator'].sections.unshift({
    heading: 'What grade is 75 percent?',
    paragraphs: [
      `A 75% is a ${p75std.letter} on the standard A–F scale and a ${p75pm.letter} on the plus/minus scale, which is ${p75pm.gpa.toFixed(1)} GPA points. Use the chart above to look up any other percentage from 60 to 100.`,
    ],
  });
  const t44 = calculateTestGrade({ earned: 44, possible: 60 });
  const t44pct = pct(t44.percent);
  CORE_TOOL_PAGES['test-grade-calculator'].sections.unshift({
    heading: 'What grade is 44 out of 60?',
    paragraphs: [
      `44 out of 60 is ${t44pct}%, which is a ${percentToLetter(t44pct, SCALE_STANDARD).letter} on the standard A–F scale and a ${percentToLetter(t44pct, SCALE_PLUS_MINUS).letter} on the plus/minus scale. The same method works for any score: divide points earned by points possible and multiply by 100.`,
    ],
  });
  const neededFor = (total: number, target: number) => Math.ceil((target * total) / 100);
  CORE_TOOL_PAGES['test-grade-calculator'].lookupTables = [
    {
      heading: 'Points needed for each grade on common test sizes',
      intro: 'Whole points needed to reach each grade boundary — rounded up, because a fraction of a point is not awarded.',
      columns: ['Points possible', 'A (90%)', 'B (80%)', 'C (70%)', 'D (60%)'],
      rows: [20, 25, 30, 50, 100].map((total) => [
        `${total}`,
        `${neededFor(total, 90)}`,
        `${neededFor(total, 80)}`,
        `${neededFor(total, 70)}`,
        `${neededFor(total, 60)}`,
      ]),
    },
  ];
}

// Competitor-gap revamps (2026-10-28): grade-curve and letter-grade pages
// get new FAQs here. NOTE: both pages render a long-form guide instead of
// entry.sections (ToolPage renders sections only for non-guide pages), so
// the matching methods content lives as visible guide blocks in
// toolGuideContent.ts — appending sections here would be invisible.
{
  CORE_TOOL_PAGES['grade-curve-calculator'].faqs.push(
    {
      question: 'What is a cube-root grade curve?',
      answer:
        'A cube-root curve replaces each raw score with 100 times the cube root of the raw score divided by 100. On a 100-point test a raw 27 becomes about.',
    },
    {
      question: 'Which curve method should a teacher choose?',
      answer:
        'Match the method to the problem. Flat points suit a uniformly hard test where everyone deserves the same lift. Top-score-to-100 suits a test where.',
    },
  );

  CORE_TOOL_PAGES['letter-grade-calculator'].faqs.push(
    {
      question: 'Is 91 an A or an A minus?',
      answer:
        'On the standard A–F scale, 91 is an A, because A covers 90–100%. On the plus/minus scale, 91 is an A−, because A covers 93–96.99% and A− covers.',
    },
    {
      question: 'Why do two schools give different letters for the same percent?',
      answer:
        'Because grading scales are local policy, not a universal standard. One school’s A starts at 90, another’s at 93 on a 7-point scale, and a third uses.',
    },
    {
      question: 'Does plus/minus help or hurt GPA?',
      answer:
        'It depends on where your percents fall. Plus/minus rewards scores at the top of each band — a 97 earns 4.0 where the standard scale also gives 4.0.',
    },
  );
}
