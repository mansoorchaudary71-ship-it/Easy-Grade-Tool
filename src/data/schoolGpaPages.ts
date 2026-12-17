import { DEFAULT_BONUS, calculateWeightedGpa, pointsForLetter } from '../utils/gpaMath';
import type { ToolPageEntry } from './toolPages';

/**
 * High-school and college GPA pages. Worked examples are computed with
 * calculateWeightedGpa — the same math the weighted GPA tool uses — so the
 * numbers on the page can never disagree with the calculator.
 */

const HS_COURSES = [
  { name: 'AP Calculus', letter: 'A', credits: 1, level: 'ap' as const },
  { name: 'Honors English', letter: 'B+', credits: 1, level: 'honors' as const },
  { name: 'US History', letter: 'A', credits: 1, level: 'regular' as const },
  { name: 'AP Biology', letter: 'B', credits: 1, level: 'ap' as const },
  { name: 'Spanish II', letter: 'A', credits: 1, level: 'regular' as const },
];

// Deliberately different courses/credits from the semester GPA example
// (15 credits, 3.60) so the two pages do not repeat the same worked set.
const COLLEGE_COURSES = [
  { name: 'Chemistry', letter: 'B+', credits: 4, level: 'regular' as const },
  { name: 'Economics', letter: 'A-', credits: 3, level: 'regular' as const },
  { name: 'Statistics', letter: 'B', credits: 3, level: 'regular' as const },
  { name: 'Literature', letter: 'A', credits: 3, level: 'regular' as const },
  { name: 'Chemistry Lab', letter: 'A', credits: 1, level: 'regular' as const },
];

const hsResult = calculateWeightedGpa(HS_COURSES, DEFAULT_BONUS)!;
const collegeResult = calculateWeightedGpa(COLLEGE_COURSES, DEFAULT_BONUS)!;
const collegeYear1Points = collegeResult.unweighted * collegeResult.totalCredits;
const collegeYear2Points = 4.0 * 15;
const collegeCombinedGpa = (collegeYear1Points + collegeYear2Points) / (collegeResult.totalCredits + 15);

const hsRelated: ToolPageEntry['related'] = [
  { path: '/weighted-gpa-calculator/', label: 'Weighted GPA calculator', blurb: 'The same honors and AP bonuses on your own courses.' },
  { path: '/college-gpa-calculator/', label: 'College GPA calculator', blurb: 'What changes when credits replace equal-weighted courses.' },
  { path: '/cumulative-gpa-calculator/', label: 'Cumulative GPA calculator', blurb: 'How semesters combine across a whole degree.' },
  { path: '/gpa-calculator/', label: 'GPA calculator', blurb: 'Project your semester and overall GPA on the 4.0 scale.' },
  { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Turn a test score into the letter behind your GPA.' },
  { path: '/blog/high-school-vs-college-gpa/', label: 'High school vs college GPA', blurb: 'The same grades computed three ways.' },
];

const collegeRelated: ToolPageEntry['related'] = [
  { path: '/semester-gpa-calculator/', label: 'Semester GPA calculator', blurb: 'One term of courses, grades and credit hours.' },
  { path: '/cumulative-gpa-calculator/', label: 'Cumulative GPA calculator', blurb: 'Add this semester to everything before it.' },
  { path: '/high-school-gpa-calculator/', label: 'High school GPA calculator', blurb: 'Where the GPA you arrived with came from.' },
  { path: '/gpa-calculator/', label: 'GPA calculator', blurb: 'Project your semester and overall GPA on the 4.0 scale.' },
  { path: '/final-grade-planner/', label: 'Final grade planner', blurb: 'What every class needs on its final exam.' },
  { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Turn a test score into the letter behind your GPA.' },
  { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'See how a curve changes the letters behind a college GPA.' },
  { path: '/target-gpa-calculator/', label: 'Target GPA calculator', blurb: 'Plan the grades you need to reach a target GPA.' },
];

export function buildHighSchoolGpaPage(): ToolPageEntry {
  return {
    slug: 'high-school-gpa-calculator',
    path: '/high-school-gpa-calculator/',
    navLabel: 'High school GPA calculator',
    h1: 'High School GPA Calculator',
    title: 'High School GPA Calculator — Weighted & Unweighted',
    metaDescription:
      'Free high school GPA calculator: enter courses at regular, honors and AP levels to see your weighted and unweighted GPA side by side on the 4.0 scale.',
    badge: 'High school GPA',
    intro: `This high school GPA calculator shows both versions of a school GPA: unweighted (every A is 4.0, whatever the course) and weighted (honors and AP courses earn bonus points). The example below gives ${hsResult.unweighted.toFixed(2)} unweighted and ${hsResult.weighted.toFixed(2)} weighted — enter your own courses and the calculator shows both, with the bonus values your school uses.`,
    keywords: [
      'high school gpa calculator',
      'weighted high school gpa calculator',
      'unweighted high school gpa',
      'high school weighted gpa',
      'calculate high school gpa',
    ],
    featureList: [
      'Regular, honors and AP course levels',
      'Weighted and unweighted GPA side by side',
      'Adjustable honors and AP bonuses',
      'Courses saved on this device only',
      'Free, no sign-up, nothing uploaded',
    ],
    sections: [
      {
        heading: 'How high school GPA works',
        paragraphs: [
          'Unweighted GPA treats every course the same: A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0, averaged over courses. Weighted GPA adds a bonus for harder.',
          'The catch: bonus values differ by district. Some schools add 0.5 for AP instead of 1.0, some weight only AP and not honors, and some report weighted.',
        ],
      },
      {
        heading: 'Weighted vs unweighted: which do colleges see?',
        paragraphs: [
          'Usually both. Your transcript normally shows the school’s own GPA, and many colleges recompute an unweighted GPA from your letter grades so.',
        ],
        bullets: [
          'Unweighted GPA: pure grades, capped at 4.0.',
          'Weighted GPA: grades plus difficulty bonuses, can exceed 4.0.',
          'Class rank, where a school reports it, usually uses the weighted figure.',
        ],
      },
      {
        heading: 'High school GPA without credit hours',
        paragraphs: [
          'Most high school courses carry equal weight — one credit each — so the calculator treats every course as one credit by default. If your school.',
        ],
      },
      {
        heading: 'AP, IB and dual enrollment',
        paragraphs: [
          'AP and IB courses are the usual source of weighting bonuses, and the calculator treats them the same way: pick the AP level for AP and IB courses and.',
        ],
      },
      {
        heading: 'Class rank and the weighted GPA',
        paragraphs: [
          'Where a school reports class rank, it usually ranks on the weighted GPA, because that is the figure that rewards harder courses. That also means rank.',
        ],
      },
      {
        heading: 'Common mistakes and edge cases',
        paragraphs: [
          'The frequent errors are using another district’s bonus table, entering quarter or progress grades as final courses, and quoting a weighted GPA.',
          'When the calculator and the transcript disagree, compare course levels and credits row by row before changing bonuses. Then check the unweighted.',
        ],
      },
      {
        heading: 'Year-long courses, semester courses and transcript timing',
        paragraphs: [
          'High-school transcripts do not always add GPA at the moment a report card appears. A year-long course may post one final grade in June, two semester.',
          'Match the calculator rows to transcript rows. If Algebra II appears once with one credit, enter it once. If it appears as two half-credit semester.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: five courses, weighted and unweighted',
      scenario: 'Five one-credit courses, two of them weighted (AP Calculus and AP Biology) and one honors.',
      rows: [
        ...HS_COURSES.map((c) => ({
          label: `${c.name}: ${c.letter} (${c.level})`,
          value: c.level === 'ap' ? 'AP bonus +1.0' : c.level === 'honors' ? 'Honors bonus +0.5' : 'No bonus',
        })),
        { label: 'Unweighted GPA', value: hsResult.unweighted.toFixed(2) },
        { label: 'Weighted GPA', value: hsResult.weighted.toFixed(2) },
      ],
      takeaway:
        'The same grades give two different GPAs: weighting lifts the result because two of the five courses are AP..',
    },
    faqs: [
      {
        question: 'What is a good high school GPA?',
        answer:
          'On the unweighted 4.0 scale, 3.0 is a B average and 3.5 or above is strong at most schools; on a weighted scale the same record reads higher because.',
      },
      {
        question: 'How is weighted high school GPA calculated?',
        answer:
          'Add the bonus to each weighted course’s grade points (commonly +0.5 for honors, +1.0 for AP/IB), multiply by credits, add the quality points and.',
      },
      {
        question: 'Can weighted GPA go above 4.0?',
        answer:
          'Yes. Because AP courses can count as 5.0, a student with mostly AP As can hold a weighted GPA above 4.0, up.',
      },
      {
        question: 'Do colleges use weighted or unweighted GPA?',
        answer:
          'Both, in different ways. Many colleges recompute an unweighted GPA from your grades for fair comparison, while also noting course rigor from the.',
      },
      {
        question: 'Does dual enrollment boost weighted GPA?',
        answer:
          'It depends on the high school: some weight dual enrollment like AP, some like honors, and some not at all. The calculator lets you pick the level per.',
      },
      {
        question: 'Do colleges recalculate my high school GPA?',
        answer:
          'Many do, usually to an unweighted 4.0 figure from your letter grades, so that applicants from different weighting systems compare fairly. That is why.',
      },
    ],
    faqHeading: {
      eyebrow: 'High school GPA FAQs',
      title: 'High school GPA questions',
      description: 'Weighted vs unweighted, AP bonuses, and what colleges actually use.',
      ctaText: 'Calculate a high school GPA',
    },
    related: hsRelated,
  };
}

export function buildCollegeGpaPage(): ToolPageEntry {
  return {
    slug: 'college-gpa-calculator',
    path: '/college-gpa-calculator/',
    navLabel: 'College GPA calculator',
    h1: 'College GPA Calculator',
    title: 'College GPA Calculator — Credit Hours & Semester GPA',
    metaDescription:
      'Free college GPA calculator: enter courses, letter grades and credit hours to get your semester GPA on the 4.0 scale, then combine it into a cumulative GPA.',
    badge: 'College GPA',
    intro: `This college GPA calculator is credit-weighted: a 4-credit course moves your GPA more than a 1-credit lab with the same grade. The example below totals ${collegeResult.totalCredits} credits for a GPA of ${collegeResult.unweighted.toFixed(2)}. Enter your own courses and credits, then add your previous GPA and credits for the cumulative figure.`,
    keywords: [
      'college gpa calculator',
      'university gpa calculator',
      'calculate college gpa',
      'semester gpa college',
      'college grade point average',
    ],
    featureList: [
      'Credit-hour weighting, the way colleges compute it',
      'Letter grades on the full plus/minus scale',
      'Semester result plus cumulative with prior GPA',
      'Courses saved on this device only',
      'Free, no sign-up, nothing uploaded',
    ],
    sections: [
      {
        heading: 'How college GPA is calculated',
        paragraphs: [
          'Convert each letter grade to grade points (A = 4.0, A- = 3.7, B+ = 3.3, B = 3.0 and so on), multiply by the course’s credit hours to get quality.',
          'If a grade arrives on another scale — a percentage, an SGPA or a 5.0 GPA — the [GPA converter](/gpa-converter/) moves it between scales with the formula shown, so you can compare it with the 4.0-scale grades this calculator uses.',
        ],
        bullets: [
          'Credits decide weight: 4 credits of A beat 2 credits of A, twice over.',
          'Pass/fail courses are normally excluded from GPA — leave them out.',
          'Withdrawals usually do not count either, unless your catalog says otherwise.',
          'Repeated courses follow your catalog: replacement or averaging, never both.',
        ],
      },
      {
        heading: 'Semester GPA vs cumulative GPA',
        paragraphs: [
          'The semester GPA describes one term. The cumulative GPA describes your whole record, and it moves slowly once you have many credits banked: a single.',
        ],
      },
      {
        heading: 'What college GPA do you need?',
        paragraphs: [
          'It depends on the goal, and the honest answer is that thresholds differ: many schools set good standing around 2.0, many scholarships and programs.',
        ],
      },
      {
        heading: 'College GPA by year: why early semesters weigh more',
        paragraphs: [
          `Cumulative GPA is a running average, so each new semester joins everything before it. Take the example above: ${collegeResult.totalCredits} credits at ${collegeResult.unweighted.toFixed(2)} give ${collegeYear1Points.toFixed(1)} quality points. Add a perfect 15-credit semester (60.0 quality points) and the cumulative becomes ${collegeCombinedGpa.toFixed(2)} — strong, but not 4.00, because the first ${collegeResult.totalCredits} credits are still in the average. The same perfect semester in the final year, with 90 credits already banked, would move the cumulative far less. Early semesters deserve disproportionate attention for exactly this reason.`,
        ],
      },
      {
        heading: 'Incompletes, repeats and grade forgiveness',
        paragraphs: [
          'An incomplete grade is a placeholder, not a result: most catalogs give a deadline — often the end of the following term — after which the incomplete.',
          'Repeating a course is the other lever students reach for, and its value depends entirely on the forgiveness rule. Under grade replacement, only the.',
        ],
      },
      {
        heading: 'Common mistakes: credits, A+ and rounding',
        paragraphs: [
          'Averaging letters without credits is the most common college error, followed by leaving pass/fail credits in the denominator and counting a repeated.',
          'For one term in isolation, the [semester GPA calculator](/semester-gpa-calculator/) shows the same credit weighting without the cumulative step. For.',
        ],
      },
      {
        heading: 'Transfer GPA: what moves with you',
        paragraphs: [
          'Transfer credits usually move as credits earned toward the degree, but the GPA at the new school is usually computed from courses taken there, not.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: a five-course college semester',
      scenario: `Five courses, ${collegeResult.totalCredits} credit hours in total. Quality points are grade points × credits.`,
      rows: [
        ...COLLEGE_COURSES.map((c) => ({
          label: `${c.name}: ${c.letter}, ${c.credits} credits`,
          value: `${((pointsForLetter(c.letter) ?? 0) * c.credits).toFixed(1)} quality points`,
        })),
        { label: 'Total quality points', value: (collegeResult.unweighted * collegeResult.totalCredits).toFixed(1) },
        { label: 'Semester GPA', value: collegeResult.unweighted.toFixed(2) },
      ],
      takeaway:
        'Credit hours decide the result: the 4-credit B+ in Chemistry contributes 13.2 quality points, more than the.',
    },
    faqs: [
      {
        question: 'How do I calculate my college GPA?',
        answer:
          'Multiply each course’s grade points by its credit hours, add the quality points, and divide by total credit hours. The calculator above does exactly.',
      },
      {
        question: 'What is a good college GPA?',
        answer:
          'Around 3.0 is a B average and the usual floor for many scholarships and programs; 3.5 and above is strong for.',
      },
      {
        question: 'Do pass/fail courses affect GPA?',
        answer:
          'Normally no: pass/fail courses are excluded from both quality points and total credits in GPA math. If your school counts them differently, its catalog governs.',
      },
      {
        question: 'Can I raise my cumulative GPA quickly?',
        answer:
          'Only slowly once many credits are banked, because each new semester is averaged with everything before it. The fastest honest levers are strong.',
      },
      {
        question: 'Do transfer credits affect my GPA?',
        answer:
          'Usually not at the new school: transfer credits normally count toward the degree while the new GPA is computed from courses taken there. Some.',
      },
      {
        question: 'Can I retake a course to raise my GPA?',
        answer:
          'Where your school allows it, yes — but the mechanism matters. Under replacement, the new grade replaces the old one in the GPA; under averaging, both.',
      },
      {
        question: 'Does a minor affect my GPA?',
        answer:
          'Minor courses count in your overall GPA exactly like any other courses, because the overall GPA averages everything. A program or major GPA is a.',
      },
    ],
    faqHeading: {
      eyebrow: 'College GPA FAQs',
      title: 'College GPA questions',
      description: 'Credit hours, semester vs cumulative, and the goals that actually matter.',
      ctaText: 'Calculate a college GPA',
    },
    related: collegeRelated,
  };
}
