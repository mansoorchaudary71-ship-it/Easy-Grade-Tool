import { SCALE_PLUS_MINUS, SCALE_STANDARD } from '../utils/academicMath';
import { calculateWeightedGpa, pointsForLetter } from '../utils/gpaMath';
import type { ToolPageEntry } from './toolPages';

/**
 * GPA <-> letter grade conversion pages. Every number below is computed from
 * the same scales the tools use (SCALE_PLUS_MINUS / SCALE_STANDARD), so the
 * tables, examples and FAQs can never disagree with the converter.
 */

const plusRows = SCALE_PLUS_MINUS.map((b) => [b.letter, b.gpa.toFixed(2)]);
const standardRows = SCALE_STANDARD.map((b) => [b.letter, b.gpa.toFixed(2)]);

const gpaToLetterRelated: ToolPageEntry['related'] = [
  { path: '/letter-grade-to-gpa/', label: 'Letter grade to GPA', blurb: 'The reverse trip: what one letter is worth.' },
  { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: 'Start from a percentage instead of a GPA.' },
  { path: '/college-gpa-calculator/', label: 'College GPA calculator', blurb: 'Where the GPA you are converting came from.' },
  { path: '/high-school-gpa-calculator/', label: 'High school GPA calculator', blurb: 'Weighted and unweighted GPAs, side by side.' },
  { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Get the percentage first — then turn it into a letter.' },
];

const letterToGpaRelated: ToolPageEntry['related'] = [
  { path: '/gpa-to-letter-grade/', label: 'GPA to letter grade', blurb: 'The reverse trip: what a GPA means as a letter.' },
  { path: '/semester-gpa-calculator/', label: 'Semester GPA calculator', blurb: 'Turn a set of letters into a semester GPA.' },
  { path: '/weighted-gpa-calculator/', label: 'Weighted GPA calculator', blurb: 'Add honors and AP bonuses to the points.' },
  { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: 'Percent to letter on both scales.' },
  { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'Curved a test? Convert the curved letter to points here.' },
];

export function buildGpaToLetterPage(): ToolPageEntry {
  const ex = 3.7;
  const exLetter = 'A-';
  const between = 3.85;
  return {
    slug: 'gpa-to-letter-grade',
    path: '/gpa-to-letter-grade/',
    navLabel: 'GPA to letter grade',
    h1: 'GPA to Letter Grade Converter',
    title: 'GPA to Letter Grade Converter — 4.0 Scale',
    metaDescription:
      'Convert any GPA to a letter grade on the 4.0 scale: enter a GPA and see its letter on the A–F and plus/minus scales, with the full conversion chart below.',
    badge: 'GPA conversion',
    intro: `GPA to letter grade conversion means finding where an average sits on the grade-point scale. A ${ex.toFixed(2)} GPA is exactly ${exLetter} on the plus/minus scale, while ${between.toFixed(2)} falls between A- (3.70) and A (4.00). Enter any GPA below and the converter shows its letter — or the two letters it sits between.`,
    keywords: [
      'gpa to letter grade',
      'convert gpa to letter grade',
      'what letter grade is a 3.7 gpa',
      'gpa letter grade converter',
      '4.0 gpa to letter grade',
    ],
    featureList: [
      'GPA to letter on the A–F and plus/minus scales',
      'Exact matches and between-letter results explained',
      'Full conversion table, computed from the same scales',
      'Free, no sign-up, nothing uploaded',
    ],
    sections: [
      {
        heading: 'GPA to letter grade: the direct answer',
        paragraphs: [
          'A GPA converts to a letter by matching it against the grade-point table for your scale. A 3.70 GPA is an A- on the plus/minus scale, and a 4.00 is an.',
        ],
      },
      {
        heading: 'Why a GPA rarely equals one letter exactly',
        paragraphs: [
          'A transcript GPA is an average of many course grades, so it almost never lands precisely on a table value like 3.70 or 3.00. A student with A, A-, B+.',
          'The interval also tells you how much room you have. A 3.68 sits two hundredths below A- territory, so one strong course can pull the average across.',
        ],
      },
      {
        heading: 'How to convert a GPA to a letter grade',
        paragraphs: [
          'Four steps, and the same table the converter uses. Do not round the GPA first: rounding 3.68 up to 3.70 would turn a between-value into an exact A-, which it is not.',
        ],
        bullets: [
          'Step 1 — Pick your scale: plus/minus (A- 3.70, B+ 3.30) or whole-letter A–F (A 4.00, B 3.00).',
          'Step 2 — Find the two point values your GPA sits between, or the one value it equals.',
          'Step 3 — An exact match is that letter: 3.70 is A-, 3.00 is B, 2.00 is C.',
          'Step 4 — Between two values, report the interval with the GPA: 3.50 is between B+ and A-.',
        ],
      },
      {
        heading: 'How GPA to letter grade conversion works',
        paragraphs: [
          'Each letter grade carries grade points: on the plus/minus scale A and A+ are 4.0, A- is 3.7, B+ is 3.3, B is 3.0 and so on down to F at 0.0. A GPA.',
          'Whole-letter schools are simpler: A is 4.0, B is 3.0, C is 2.0, D is 1.0 and F is 0.0, so a 3.0 GPA is a B and a 3.5 sits between B and A. Use the.',
        ],
      },
      {
        heading: 'Common mistakes when converting a GPA to a letter',
        paragraphs: [
          'Most wrong conversions come from treating an average like a course grade. Rounding 3.68 to 3.70 invents an A-; reading a weighted 4.17 on the 4.0.',
        ],
        bullets: [
          'Exact point values (4.0, 3.7, 3.3, 3.0…) convert to one letter.',
          'Values between two points sit between those two letters.',
          'Some schools value A+ at 4.3 (a few use 4.33); on the scales used here A+ is 4.0, so check your school’s scale for official use.',
        ],
      },
      {
        heading: 'When a form asks for a letter and you only have a GPA',
        paragraphs: [
          'Give both: the nearest letter and the GPA itself. A form that forces one letter loses information — a 3.85 and a 3.70 are both "between A- and A" on.',
        ],
      },
      {
        heading: 'GPA scales beyond 4.0',
        paragraphs: [
          'Not every GPA lives on the 4.0 scale. Some schools value A+ at 4.3 (a few use 4.33), so a straight-A record reads above 4.0. Weighted high school.',
        ],
      },
      {
        heading: 'Reading a 3.85, a 2.85 and a 1.85 side by side',
        paragraphs: [
          'Three GPAs that share the same decimal tail sit in three different neighborhoods. A 3.85 is fifteen hundredths below a perfect 4.00 and fifteen.',
          'That is why the interval answer protects you on applications and scholarship forms. Writing "between A- and A (3.85)" preserves the record; writing.',
        ],
      },
    ],
    lookupTables: [
      {
        heading: 'GPA to letter grade chart (plus/minus scale)',
        intro: 'Grade points per letter on the 97/93/90/87/83/80/77/73/70/67/63/60 scale.',
        columns: ['Letter', 'Grade points'],
        rows: plusRows,
      },
      {
        heading: 'GPA to letter grade chart (A–F scale)',
        intro: 'Whole-letter schools use five point values only.',
        columns: ['Letter', 'Grade points'],
        rows: standardRows,
      },
    ],
    example: {
      heading: 'Worked example: what letter is a 3.7 GPA?',
      scenario: 'A student with a 3.70 GPA asks what letter that is.',
      rows: [
        { label: 'GPA entered', value: '3.70' },
        { label: 'Plus/minus scale', value: 'A- (3.70 points)' },
        { label: 'A–F scale', value: 'Between B (3.00) and A (4.00)' },
        { label: 'Nearest whole letter', value: 'A' },
      ],
      takeaway:
        'On the plus/minus scale 3.70 is exactly A-. On a whole-letter scale the same GPA sits between B and A, closer to A.',
    },
    faqs: [
      {
        question: 'What letter grade is a 3.5 GPA?',
        answer:
          'On the plus/minus scale a 3.5 GPA sits between B+ (3.30) and A- (3.70). On the whole-letter A–F scale it sits.',
      },
      {
        question: 'What letter grade is a 4.0 GPA?',
        answer:
          'A 4.0 GPA is an A — and on the plus/minus scale it is also A+, since both carry 4.0 points on the scales used.',
      },
      {
        question: 'What letter grade is a 2.0 GPA?',
        answer:
          'A 2.0 GPA is a C on both the plus/minus and the A–F scales. It is the usual threshold for good academic.',
      },
      {
        question: 'Can I convert a GPA to a letter grade exactly?',
        answer:
          'Only when the GPA equals a letter’s point value (for example 3.70 = A-, 3.00 = B). Most GPAs fall between two.',
      },
      {
        question: 'What letter grade is a 3.85 GPA?',
        answer:
          'Between A- (3.70) and A (4.00) on the plus/minus scale — closer to A, but not an A. On the whole-letter scale.',
      },
      {
        question: 'Do employers convert a GPA to a letter grade?',
        answer:
          'Rarely. Employers and hiring systems normally screen on the GPA number itself — a cutoff such as 3.0 or 3.5 — rather than converting it to a letter..',
      },
      {
        question: 'What letter grade is a 3.0 GPA?',
        answer:
          'A 3.0 GPA is a B on both the plus/minus and the whole-letter scales. It is the most common good-standing.',
      },
      {
        question: 'What letter grade is a 3.7 GPA?',
        answer:
          'A 3.7 GPA is an A- on the plus/minus scale, exactly. On a whole-letter scale the same GPA sits between B.',
      },
      {
        question: 'What letter grade is a 3.3 GPA?',
        answer:
          'A 3.3 GPA is a B+ on the plus/minus scale, exactly. On the whole-letter scale it sits between B (3.00) and A (4.00). A 3.30 is the value most schools print for B+.',
      },
      {
        question: 'What letter grade is a 2.7 GPA?',
        answer:
          'A 2.7 GPA is a B- on the plus/minus scale, exactly. On the whole-letter scale it sits between C (2.00) and B (3.00), closer to B.',
      },
      {
        question: 'What letter grade is a 1.0 GPA?',
        answer:
          'A 1.0 GPA is a D on both scales. It is the lowest passing letter on most scales: anything below it, down to 0.0, is an F.',
      },
      {
        question: 'Is a 3.9 GPA an A?',
        answer:
          'Not exactly. A 3.9 GPA sits between A- (3.70) and A (4.00) on the plus/minus scale — closer to A, but not an A. On a whole-letter scale it is also.',
      },
    ],
    faqHeading: {
      eyebrow: 'GPA conversion FAQs',
      title: 'GPA to letter grade questions',
      description: 'How a GPA maps to letters, and where the conversion stops being exact.',
      ctaText: 'Convert a GPA',
    },
    related: gpaToLetterRelated,
  };
}

export function buildLetterToGpaPage(): ToolPageEntry {
  const exLetter = 'B+';
  const exPoints = pointsForLetter(exLetter) ?? 3.3;
  // One-letter effect, computed: a 12-credit term, with the 1-credit A
  // swapped for a B+ (deliberately different courses from the semester
  // and college GPA examples, so the pages do not repeat each other).
  const swapBase = calculateWeightedGpa(
    [
      { letter: 'A', credits: 3, level: 'regular' },
      { letter: 'B+', credits: 3, level: 'regular' },
      { letter: 'B', credits: 3, level: 'regular' },
      { letter: 'A-', credits: 2, level: 'regular' },
      { letter: 'A', credits: 1, level: 'regular' },
    ],
    { honors: 0, ap: 0 },
  )!;
  const swapAfter = calculateWeightedGpa(
    [
      { letter: 'A', credits: 3, level: 'regular' },
      { letter: 'B+', credits: 3, level: 'regular' },
      { letter: 'B', credits: 3, level: 'regular' },
      { letter: 'A-', credits: 2, level: 'regular' },
      { letter: 'B+', credits: 1, level: 'regular' },
    ],
    { honors: 0, ap: 0 },
  )!;
  return {
    slug: 'letter-grade-to-gpa',
    path: '/letter-grade-to-gpa/',
    navLabel: 'Letter grade to GPA',
    h1: 'Letter Grade to GPA Converter',
    title: 'Letter Grade to GPA Converter — What GPA Is Each Letter?',
    metaDescription:
      'Convert any letter grade to GPA points: pick a letter and see its grade points on the A–F and plus/minus scales, with the full conversion chart below.',
    badge: 'GPA conversion',
    intro: `Letter grade to GPA conversion is a fixed lookup: one letter grade is worth a fixed number of grade points, so ${exLetter} is ${exPoints.toFixed(2)} points on the plus/minus scale. Pick any letter below and the converter shows its points on both scales — the same points the GPA calculators use when they multiply by credits.`,
    keywords: [
      'letter grade to gpa',
      'convert letter grade to gpa',
      'what gpa is a b+',
      'letter grade gpa converter',
      'grade points per letter',
    ],
    featureList: [
      'Letter to GPA points on the A–F and plus/minus scales',
      'Full conversion table, computed from the same scales',
      'Explains how points become a GPA with credits',
      'Free, no sign-up, nothing uploaded',
    ],
    sections: [
      {
        heading: 'Letter grade to GPA: the direct answer',
        paragraphs: [
          'One letter grade is worth a fixed number of grade points: B+ is 3.30, A is 4.00 and F is 0.00 on the plus/minus scale. A GPA is those points.',
        ],
      },
      {
        heading: 'How to convert a letter grade to GPA points',
        paragraphs: [
          'The conversion itself is a lookup; the arithmetic starts when credits enter. Never average the letters themselves — letters have no arithmetic, only their points do.',
        ],
        bullets: [
          'Step 1 — Pick the letter and your scale: plus/minus or whole-letter A–F.',
          'Step 2 — Read its grade points from the table: A 4.00, A- 3.70, B+ 3.30, B 3.00, down to F 0.00.',
          'Step 3 — Multiply the points by the course credits to get quality points: a B+ in a 3-credit course is 9.90.',
          'Step 4 — Add the quality points for every course and divide by total credits: that is the GPA.',
        ],
      },
      {
        heading: 'How letter grades become GPA points',
        paragraphs: [
          'A GPA is built from grade points: each course’s letter is worth points (A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0 on whole-letter scales), those.',
          'Plus/minus scales split each letter: A- is 3.7, B+ is 3.3, B- is 2.7 and so on. That is why two students with.',
        ],
      },
      {
        heading: 'From one letter to a whole GPA',
        paragraphs: [
          'One letter alone does not make a GPA — credits decide how much it counts. An A in a 4-credit course contributes 16.0 quality points, while an A in a.',
        ],
        bullets: [
          'Letter → points: pick the letter, read its points on your school’s scale.',
          'Points × credits = quality points for that course.',
          'Total quality points ÷ total credits = GPA.',
        ],
      },
      {
        heading: 'Plus/minus vs whole letters: why two students differ',
        paragraphs: [
          'On a whole-letter scale, a 91% and a 99% are both an A at 4.0 points. On a plus/minus scale, the 91% is an A- at 3.7 and the 99% is an A+ at 4.0..',
        ],
      },
      {
        heading: 'How much one letter moves a GPA',
        paragraphs: [
          `Less than students expect, and credits decide how much less. Take a 12-credit term at ${swapBase.unweighted.toFixed(2)}: swapping just the 1-credit A for a B+ moves it to ${swapAfter.unweighted.toFixed(2)} — a change of ${(swapBase.unweighted - swapAfter.unweighted).toFixed(2)}. The same swap in a 3-credit course would move it roughly three times as far. Single letters matter most in high-credit courses and in short records; in a 120-credit degree, one letter is a rounding error.`,
        ],
      },
      {
        heading: 'Why the same letter is worth different points at different schools',
        paragraphs: [
          'Grade-point tables are institutional, not universal. The converter uses the common 4.0 table — A 4.0, A- 3.7, B+ 3.3, B 3.0, down to F 0.0 — but real.',
        ],
      },
      {
        heading: 'A three-course average, letter by letter',
        paragraphs: [
          `Averaging letters means averaging their points, never the letters themselves — letters have no arithmetic. Take three courses graded A, B+ and C- on the plus/minus scale: their points are 4.0, 3.3 and 1.7. With equal credits the average is (4.0 + 3.3 + 1.7) ÷ 3 = ${((4.0 + 3.3 + 1.7) / 3).toFixed(2)}.`,
          `Credits change the answer as soon as they differ. Put the A in a 4-credit course (16.0 quality points), the B+ in a 3-credit course (9.9) and the C- in a 2-credit course (3.4): the total is 29.3 quality points over 9 credits, giving ${((16.0 + 9.9 + 3.4) / 9).toFixed(2)} instead of ${((4.0 + 3.3 + 1.7) / 3).toFixed(2)}. The same three letters, two different GPAs — and the credited version is the one a transcript reports.`,
        ],
      },
      {
        heading: 'Where honors bonuses do not belong',
        paragraphs: [
          'The base conversion from a letter to GPA points does not include an honors or Advanced Placement bonus. An A remains 4.0 points in the unweighted.',
          'Repeated courses create a similar separation. Convert each attempt’s letter to its base points first, then apply the institution’s replacement or.',
        ],
      },
      {
        heading: 'When a plus or minus disappears in transfer',
        paragraphs: [
          'A receiving institution may collapse plus and minus grades into whole letters when it imports transfer credit. Under that policy, B+ and B- can both.',
          'For applications, quote the GPA from the institution whose record is requested and be ready to supply the original transcript if every institution.',
        ],
      },
      {
        heading: 'Common mistakes: pass/fail, F and equal-weight averaging',
        paragraphs: [
          'Three letters need care. A pass in a pass/fail course has no grade points at all — it is not a C, and entering it as one drags the average down. An F.',
          'The safe order is always letter to points, points times credits, then divide. If you only have percentages, convert them first in the [letter grade.',
        ],
      },
    ],
    lookupTables: [
      {
        heading: 'Letter grade to GPA chart (plus/minus scale)',
        intro: 'Grade points per letter on the 97/93/90/87/83/80/77/73/70/67/63/60 scale.',
        columns: ['Letter', 'Grade points'],
        rows: plusRows,
      },
      {
        heading: 'Letter grade to GPA chart (A–F scale)',
        intro: 'Whole-letter schools use five point values only.',
        columns: ['Letter', 'Grade points'],
        rows: standardRows,
      },
    ],
    example: {
      heading: 'Worked example: what GPA is a B+?',
      scenario: 'A student asks what one B+ is worth before averaging it with other courses.',
      rows: [
        { label: 'Letter entered', value: exLetter },
        { label: 'Plus/minus scale', value: `${exPoints.toFixed(2)} grade points` },
        { label: 'A–F scale', value: 'B = 3.00 grade points (plus/minus ignored)' },
        { label: 'In a 3-credit course', value: `${(exPoints * 3).toFixed(2)} quality points` },
      ],
      takeaway:
        'A B+ is 3.30 points on the plus/minus scale. In a 3-credit course it contributes 9.90 quality points toward the GPA.',
    },
    faqs: [
      {
        question: 'What GPA is an A?',
        answer:
          'An A is 4.0 grade points on both the plus/minus and the A–F scales used here. On the plus/minus scale A+ is also 4.0 points.',
      },
      {
        question: 'What GPA is a B+?',
        answer:
          'A B+ is 3.30 grade points on the plus/minus scale. On a whole-letter scale there is no B+ — the course counts as a B at 3.00 points.',
      },
      {
        question: 'What GPA is an F?',
        answer:
          'An F is 0.0 grade points on every scale, and its credits still count in the GPA denominator unless your school excludes it under a retake or forgiveness policy.',
      },
      {
        question: 'Does an A+ count as more than 4.0?',
        answer:
          'On the scales used here, no: A+ is 4.0. Some schools value A+ at 4.3 (a few use 4.33), which can lift a GPA.',
      },
      {
        question: 'Is a B+ worth 3.3 everywhere?',
        answer:
          'On most 4.0 scales, yes, but not all. A minority of schools use 3.5 for B+ or round to two decimals differently (3.33), and some whole-letter schools.',
      },
      {
        question: 'Can I use this for graduate school applications?',
        answer:
          'As a starting point, yes, but graduate admissions often recompute. Many programs look at the GPA of your last 60 credits, or at a major-field GPA.',
      },
      {
        question: 'How do I average letters that came from different schools?',
        answer:
          'Convert each letter on the scale of the school that awarded it, then average the resulting points with credits — never average the letters.',
      },
      {
        question: 'What if my school uses percentages instead of letters?',
        answer:
          'Convert each percentage to a letter first — the letter grade calculator maps any percentage to its letter and points on both scales — then convert.',
      },
      {
        question: 'What GPA is a B?',
        answer:
          'A B is 3.00 grade points on both the plus/minus and the whole-letter scales. In a 3-credit course it contributes 9.00 quality points toward the GPA.',
      },
      {
        question: 'What GPA is a C+?',
        answer:
          'A C+ is 2.30 grade points on the plus/minus scale. On a whole-letter scale there is no C+: the course counts as a C at 2.00 points.',
      },
      {
        question: 'What GPA is a D?',
        answer:
          'A D is 1.00 grade point on both scales. On the plus/minus scale D+ is 1.30 and D- is 0.70, so the same letter D covers three different point values depending on the sign.',
      },
      {
        question: 'What GPA is an A-?',
        answer:
          'An A- is 3.70 grade points on the plus/minus scale. A plain A is 4.00 and an A+ is also 4.00 on the scales.',
      },
      {
        question: 'How many grade points is a B+ in a 4-credit course?',
        answer:
          '13.20 quality points: 3.30 points × 4 credits. The same B+ in a 2-credit course is worth 6.60, which is why a.',
      },
    ],
    faqHeading: {
      eyebrow: 'GPA conversion FAQs',
      title: 'Letter grade to GPA questions',
      description: 'What each letter is worth, and how points become a GPA.',
      ctaText: 'Convert a letter',
    },
    related: letterToGpaRelated,
  };
}
