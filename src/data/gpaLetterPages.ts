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
          'A GPA converts to a letter by matching it against the grade-point table for your scale. A 3.70 GPA is an A- on the plus/minus scale, and a 4.00 is an A. A GPA between two point values, such as 3.50 between B+ (3.30) and A- (3.70), has no single letter: the honest answer is the interval, not a letter.',
        ],
      },
      {
        heading: 'Why a GPA rarely equals one letter exactly',
        paragraphs: [
          'A transcript GPA is an average of many course grades, so it almost never lands precisely on a table value like 3.70 or 3.00. A student with A, A-, B+ and B across four courses holds a GPA somewhere inside the B+ to A- interval, and forcing that average into a single letter throws away information the average was carrying. Applications that ask for a letter usually accept the GPA itself, or the nearest letter with the GPA beside it — both are more truthful than a rounded letter standing alone.',
          'The interval also tells you how much room you have. A 3.68 sits two hundredths below A- territory, so one strong course can pull the average across the boundary; a 3.45 sits mid-interval, where the same course changes the number without changing the neighborhood. Read the distance to the next point value, not just the letters on either side, before deciding what a coming semester needs to deliver.',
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
          'Each letter grade carries grade points: on the plus/minus scale A and A+ are 4.0, A- is 3.7, B+ is 3.3, B is 3.0 and so on down to F at 0.0. A GPA that equals one of those point values converts exactly to that letter. A GPA between two point values does not belong to either letter outright — it sits between them, which is the honest answer for an average.',
          'Whole-letter schools are simpler: A is 4.0, B is 3.0, C is 2.0, D is 1.0 and F is 0.0, so a 3.0 GPA is a B and a 3.5 sits between B and A. Use the A–F tab in the converter for those schools. The reverse lookup — what one letter is worth in points — is the [letter grade to GPA converter](/letter-grade-to-gpa/), and a percentage becomes a letter in the [letter grade calculator](/letter-grade-calculator/).',
        ],
      },
      {
        heading: 'Common mistakes when converting a GPA to a letter',
        paragraphs: [
          'Most wrong conversions come from treating an average like a course grade. Rounding 3.68 to 3.70 invents an A-; reading a weighted 4.17 on the 4.0 table invents a letter above A; and converting a 10-point CGPA as if it were a 4.0 GPA understates the record badly. Pass/fail courses and repeated attempts add a fourth trap: they were already decided by policy before the GPA existed, so no letter conversion can undo them. The letter on a transcript describes one course, while the GPA describes all of them — keep that separation and the interval answer stays honest.',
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
          'Give both: the nearest letter and the GPA itself. A form that forces one letter loses information — a 3.85 and a 3.70 are both "between A- and A" on the plus/minus scale, but they are not the same record. Where the form allows a decimal, the GPA alone is the better answer; where it allows only a letter, pick the nearest one and attach the GPA in a note or transcript if you can.',
        ],
      },
      {
        heading: 'GPA scales beyond 4.0',
        paragraphs: [
          'Not every GPA lives on the 4.0 scale. Some schools value A+ at 4.3 (a few use 4.33), so a straight-A record reads above 4.0. Weighted high school GPAs run on a 5.0 scale, where an A in an AP course can count as 5.0. And CGPA systems in India and elsewhere run on a 10.0 scale with their own conversion formulas per university. Never convert across scales by proportion alone — a 4.0-scale GPA, a 5.0-scale weighted GPA and a 10.0-scale CGPA are different measurements, and each needs its own converter: the [GPA converter](/gpa-converter/) for SGPA, CGPA and percentage, and the [weighted GPA calculator](/weighted-gpa-calculator/) for a 5.0-scale weighted figure.',
        ],
      },
      {
        heading: 'Reading a 3.85, a 2.85 and a 1.85 side by side',
        paragraphs: [
          'Three GPAs that share the same decimal tail sit in three different neighborhoods. A 3.85 is fifteen hundredths below a perfect 4.00 and fifteen hundredths above A- at 3.70, so it reads as a strong A-range average with one or two lower courses inside it. A 2.85 sits fifteen hundredths below B at 3.00 and fifteen above C+ at 2.70: a B-minus neighborhood average, usually a mix of B and C work. A 1.85 sits below C at 2.00 and above C- at 1.70, which at many colleges falls under a 2.0 good-standing line, so the letter question matters less than the standing rule your catalog sets.',
          'That is why the interval answer protects you on applications and scholarship forms. Writing "between A- and A (3.85)" preserves the record; writing only "A" claims a perfect average you do not hold, and writing only "A-" understates it. For a 2.85, "between C+ and B" is accurate where "B" alone is not. Whenever a reader will compare you with other applicants, the decimal does the comparing and the letter only orients them, so lead with the number and let the interval follow it.',
        ],
      },
      {
        heading: 'The transcript legend decides what your letters meant',
        paragraphs: [
          'Every official transcript carries a legend, usually printed on the reverse or appended as a separate page, and that legend is the authoritative dictionary for the letters on it. It states whether plus and minus marks were awarded, what point value each mark carried, how repeated courses were treated, and which symbols denote withdrawal, audit or incomplete work. Two graduates can present identical averages built from visibly different letters purely because one institution recorded plus/minus marks while the other recorded whole letters only, so an admissions office reads the legend before it interprets either record.',
          'Before quoting a letter equivalent anywhere formal, pull that legend and check three entries: the point value assigned to your highest and lowest marks, the treatment of an A+ if your school awards one, and the symbol used for courses excluded from the average. If the legend values A+ above 4.0, a perfect-looking average may sit below the ceiling your school actually used, and the honest letter answer changes with it. Keeping a copy of the legend beside the transcript prevents that misreading later, when the issuing office is harder to reach.',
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
          'On the plus/minus scale a 3.5 GPA sits between B+ (3.30) and A- (3.70). On the whole-letter A–F scale it sits exactly halfway between B (3.00) and A (4.00). Neither scale gives it a single letter.',
      },
      {
        question: 'What letter grade is a 4.0 GPA?',
        answer:
          'A 4.0 GPA is an A — and on the plus/minus scale it is also A+, since both carry 4.0 points on the scales used here. Some schools value A+ at 4.3, in which case a 4.0 GPA is still an A.',
      },
      {
        question: 'What letter grade is a 2.0 GPA?',
        answer:
          'A 2.0 GPA is a C on both the plus/minus and the A–F scales. It is the usual threshold for good academic standing at many schools, though the exact rule is set by each institution.',
      },
      {
        question: 'Can I convert a GPA to a letter grade exactly?',
        answer:
          'Only when the GPA equals a letter’s point value (for example 3.70 = A-, 3.00 = B). Most GPAs fall between two point values, and then the honest conversion is the interval, not a forced single letter.',
      },
      {
        question: 'What letter grade is a 3.85 GPA?',
        answer:
          'Between A- (3.70) and A (4.00) on the plus/minus scale — closer to A, but not an A. On the whole-letter scale the same GPA is also between B and A. Report the interval alongside the GPA rather than rounding it to a letter it does not equal.',
      },
      {
        question: 'Do employers convert a GPA to a letter grade?',
        answer:
          'Rarely. Employers and hiring systems normally screen on the GPA number itself — a cutoff such as 3.0 or 3.5 — rather than converting it to a letter. The letter conversion matters mainly on forms that only accept a letter, on transcripts from schools that report letters, and when a job application asks for a grade equivalent alongside the GPA.',
      },
      {
        question: 'What letter grade is a 3.0 GPA?',
        answer:
          'A 3.0 GPA is a B on both the plus/minus and the whole-letter scales. It is the most common good-standing cutoff: many programs require a 3.0 to stay in good standing, and many employers screen at 3.0.',
      },
      {
        question: 'What letter grade is a 3.7 GPA?',
        answer:
          'A 3.7 GPA is an A- on the plus/minus scale, exactly. On a whole-letter scale the same GPA sits between B (3.00) and A (4.00), closer to A — there is no A- without plus/minus grades.',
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
          'Not exactly. A 3.9 GPA sits between A- (3.70) and A (4.00) on the plus/minus scale — closer to A, but not an A. On a whole-letter scale it is also between B and A. Report it as 3.90 with the interval rather than rounding it up to a letter it does not equal.',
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
          'One letter grade is worth a fixed number of grade points: B+ is 3.30, A is 4.00 and F is 0.00 on the plus/minus scale. A GPA is those points multiplied by course credits, added up and divided by total credits. Pick a letter below to see its points on both scales.',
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
          'A GPA is built from grade points: each course’s letter is worth points (A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0 on whole-letter scales), those points are multiplied by the course credits to give quality points, and quality points divided by total credits give the GPA. The converter answers the first step — what one letter is worth.',
          'Plus/minus scales split each letter: A- is 3.7, B+ is 3.3, B- is 2.7 and so on. That is why two students with the same whole letters can have different GPAs when one school uses plus/minus and the other does not.',
        ],
      },
      {
        heading: 'From one letter to a whole GPA',
        paragraphs: [
          'One letter alone does not make a GPA — credits decide how much it counts. An A in a 4-credit course contributes 16.0 quality points, while an A in a 1-credit course contributes 4.0. To turn a set of letters into a GPA, use the [semester GPA calculator](/semester-gpa-calculator/) with each course’s letter and credits, or the [college GPA calculator](/college-gpa-calculator/) for a credit-hour record.',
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
          'On a whole-letter scale, a 91% and a 99% are both an A at 4.0 points. On a plus/minus scale, the 91% is an A- at 3.7 and the 99% is an A+ at 4.0. Over a semester, that split adds up: two students with the same whole letters can hold different GPAs purely because one school splits letters and the other does not. When comparing GPAs across schools, ask which scale produced each one.',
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
          'Grade-point tables are institutional, not universal. The converter uses the common 4.0 table — A 4.0, A- 3.7, B+ 3.3, B 3.0, down to F 0.0 — but real tables diverge in three places: the A+ value (4.0 here, 4.3 at some schools and 4.33 at a few), the plus/minus steps (a few schools use 3.5 for B+ or 3.67 for A-), and whether plus/minus letters exist at all. Two transcripts can therefore show identical letters with different GPAs, and neither is wrong. For anything official — a scholarship, an application, a transfer evaluation — recompute from your own school’s published table, and treat this converter as the common-case answer.',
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
          'The base conversion from a letter to GPA points does not include an honors or Advanced Placement bonus. An A remains 4.0 points in the unweighted conversion even when a school later adds 0.5 or 1.0 for weighted GPA. Adding the bonus during conversion and again in the [weighted GPA calculator](/weighted-gpa-calculator/) double-counts course difficulty.',
          'Repeated courses create a similar separation. Convert each attempt’s letter to its base points first, then apply the institution’s replacement or averaging policy to decide which attempt enters the GPA. The conversion table answers what a letter is worth; transcript policy answers whether that attempt counts. Keeping those questions apart prevents a correct table from producing an incorrect cumulative record.',
        ],
      },
      {
        heading: 'When a plus or minus disappears in transfer',
        paragraphs: [
          'A receiving institution may collapse plus and minus grades into whole letters when it imports transfer credit. Under that policy, B+ and B- can both arrive as B, even though they carried different point values at the sending school. The student has not gained or lost a grade; the receiving transcript is using a coarser alphabet.',
          'For applications, quote the GPA from the institution whose record is requested and be ready to supply the original transcript if every institution must be reported. Rebuilding a transfer GPA with plus/minus points after the receiving school collapsed them creates a hybrid figure that neither registrar recognizes.',
        ],
      },
      {
        heading: 'Reading a transcript line by line',
        paragraphs: [
          'A transcript row such as "HIST 210, 3 credits, B+" contains everything the conversion needs and nothing it does not. The letter supplies 3.3 points, the credits supply the multiplier, and the product — 9.9 quality points — is what enters the term total. The course title and number identify the record for a human reader; they play no part in the arithmetic, however senior the course sounds.',
          'That separation explains a common surprise: a B+ in a first-year seminar and a B+ in a final-year capstone contribute identically per credit. Difficulty enters a GPA only where a school weights it explicitly, through honors or Advanced Placement bonuses in high school, or not at all in most college records. Anyone comparing two transcripts should therefore ask about credits and weighting before drawing conclusions from the letters alone.',
          'Incomplete and withdrawn rows deserve the same literal reading. An incomplete carries no points until a final letter replaces it, and a withdrawal normally leaves both the points and the credits out of the average. Entering either as an F invents a failure the transcript does not record, and the error is large: a single 3-credit F among four B courses pulls a 3.0 record down to 2.4.',
        ],
      },
      {
        heading: 'Common mistakes: pass/fail, F and equal-weight averaging',
        paragraphs: [
          'Three letters need care. A pass in a pass/fail course has no grade points at all — it is not a C, and entering it as one drags the average down. An F is 0.0 points, but its credits usually stay in the denominator, so an F in a 3-credit course costs far more than a missing course would. And averaging letters without credits treats a 1-credit A and a 4-credit B as equals, which no transcript does.',
          'The safe order is always letter to points, points times credits, then divide. If you only have percentages, convert them first in the [letter grade calculator](/letter-grade-calculator/); if you have a GPA and need the letter back, use the [GPA to letter grade converter](/gpa-to-letter-grade/) and report the interval when the GPA falls between two letters.',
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
          'On the scales used here, no: A+ is 4.0. Some schools value A+ at 4.3 (a few use 4.33), which can lift a GPA above 4.0 — check your school’s scale before using a 4.3 value officially.',
      },
      {
        question: 'Is a B+ worth 3.3 everywhere?',
        answer:
          'On most 4.0 scales, yes, but not all. A minority of schools use 3.5 for B+ or round to two decimals differently (3.33), and some whole-letter schools have no B+ at all. The converter uses 3.30, the common value — for an official transcript figure, use your own school’s table.',
      },
      {
        question: 'Can I use this for graduate school applications?',
        answer:
          'As a starting point, yes, but graduate admissions often recompute. Many programs look at the GPA of your last 60 credits, or at a major-field GPA, rather than the overall figure. Convert your letters here to understand your standing, then check whether the program asks for an overall, major or last-60-credits GPA before submitting.',
      },
      {
        question: 'How do I average letters that came from different schools?',
        answer:
          'Convert each letter on the scale of the school that awarded it, then average the resulting points with credits — never average the letters themselves, and never convert every letter on one school’s table. A B+ worth 3.3 at one school and 3.5 at another must enter the average at its own value, or the combined GPA is wrong before the division starts.',
      },
      {
        question: 'What if my school uses percentages instead of letters?',
        answer:
          'Convert each percentage to a letter first — the letter grade calculator maps any percentage to its letter and points on both scales — then convert those letters to points here. If your school publishes a percentage-to-points table of its own, use that table directly instead of passing through letters.',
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
          'An A- is 3.70 grade points on the plus/minus scale. A plain A is 4.00 and an A+ is also 4.00 on the scales used here, so the minus is the only thing that costs points at the top.',
      },
      {
        question: 'How many grade points is a B+ in a 4-credit course?',
        answer:
          '13.20 quality points: 3.30 points × 4 credits. The same B+ in a 2-credit course is worth 6.60, which is why a grade in a high-credit course moves a GPA further than the same grade in a low-credit course.',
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
