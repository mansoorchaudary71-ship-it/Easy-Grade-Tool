import { ToolKey } from '../types.ts';
import { AssessmentItem, CalculationMode, GradingScaleType } from '../types.ts';
import { FAQItem } from '../components/FAQ.tsx';
import { BASE_CANONICAL_ORIGIN } from './constants.ts';

export interface WorkedCalculationStep {
  step: string;
  formula?: string;
  math: string;
  explanation: string;
}

export interface WorkedExampleData {
  title: string;
  scenario: string;
  inputs: { label: string; value: string }[];
  steps: WorkedCalculationStep[];
  outcomes: { label: string; result: string; commentary: string }[];
}

/**
 * A lookup table rendered under the tool (same shape as ToolPageTable in toolPages.ts).
 * FLAGGED: ProgrammaticCalculatorView does not render this yet — see DIFF-REPORT.
 */
export interface ProgrammaticLookupTable {
  heading: string;
  intro?: string;
  columns: string[];
  rows: string[][];
}

export interface ProgrammaticSeoEntry {
  slug: string;
  path: string;
  toolKey: ToolKey;
  h1: string;
  title: string;
  metaDescription: string;
  /** Per-page share card; falls back to the toolKey card when unset. */
  ogImage?: string;
  targetAudience: 'college' | 'high-school' | 'teachers' | 'general';
  badge: string;
  summary: string;
  intentContext: string;
  mode: CalculationMode;
  scale: GradingScaleType;
  courseName: string;
  initialAssessments?: AssessmentItem[];
  workedExample: WorkedExampleData;
  /**
   * Optional second worked example (points-based case) and lookup tables.
   * FLAGGED: ProgrammaticCalculatorView renders neither `workedExample` nor these
   * fields today — rendering support is still needed (see DIFF-REPORT).
   */
  secondWorkedExample?: WorkedExampleData;
  lookupTables?: ProgrammaticLookupTable[];
  /** Plain-language rounding policy shown with the tables. */
  roundingPolicy?: string;
  audienceComparison: {
    heading: string;
    whoItIsFor: string;
    howItDiffers: string;
    parentLinkText: string;
    parentLinkPath: string;
  };
  customFaqs: FAQItem[];
  searchVolumeTier: 'high' | 'medium';
  relatedSlugs: string[];
}

export const PROGRAMMATIC_SEO_REGISTRY: Record<string, ProgrammaticSeoEntry> = {
  'final-exam-grade-calculator': {
    slug: 'final-exam-grade-calculator',
    path: '/final-exam-grade-calculator/',
    toolKey: 'quick',
    h1: 'Final Exam Grade Calculator - What Score Do You Need?',
    title: 'Final Exam Grade Calculator - What Score Do You Need?',
    metaDescription:
      'Enter current grade, final weight and target grade to see the exact final-exam score you need - with impossible-target warnings. Free.',
    ogImage: `${BASE_CANONICAL_ORIGIN}/og-cards/final-exam-grade-calculator-1200x630.png`,
    targetAudience: 'college',
    badge: 'Final Exam Target Solver',
    summary:
      'Enter your current grade, the final exam weight and your target course grade to get the minimum exam score that reaches it — or a plain verdict when the target is already secured or out of reach.',
    intentContext:
      'This page solves one class backwards: from a target course grade to the one exam score that reaches it. Required score = (target − current grade × (1 − exam weight)) ÷ exam weight. At 84% with a final worth 25%, an 80% course grade needs 68% on the exam, a 90% A would need 108% and is out of reach, and a 60% pass mark is already secured. For several classes at once use the [final grade planner](/final-grade-planner/); to test guessed scores instead of solving for a target, use the [what-if grade calculator](/what-if-grade-calculator/). See also [how final exams affect your grade](/blog/how-final-exams-affect-your-grade/) for weight and possible swing, and [when to curve grades](/blog/when-to-curve-grades/) for the fairness checks.',
    mode: 'weighted',
    scale: 'standard',
    courseName: 'Final Exam Preparation',
    initialAssessments: [
      { id: 501, name: 'Current Coursework (Before Final)', score: '84', max: '100', weight: '75' },
    ],
    workedExample: {
      title: 'Step-by-Step Worked Final Exam Calculation Example',
      scenario:
        'A student currently holds an 84.0% (B) in Organic Chemistry based on 75% of completed semester coursework. The upcoming cumulative final exam counts for the remaining 25% of the total course grade. The student evaluates three targets: aiming for an A (90.0%), reaching an achievable B+ (86.0%), and securing a minimum B (80.0%).',
      inputs: [
        { label: 'Current Grade', value: '84.0%' },
        { label: 'Completed Coursework Weight', value: '75% (0.75)' },
        { label: 'Final Exam Weight', value: '25% (0.25)' },
        { label: 'Target Final Grade (Scenario 1 - Goal A)', value: '90.0%' },
        { label: 'Target Final Grade (Scenario 2 - Achievable B+)', value: '86.0%' },
        { label: 'Target Final Grade (Scenario 3 - Minimum B)', value: '80.0%' },
      ],
      steps: [
        {
          step: 'Step 1: Calculate points already banked from completed coursework',
          formula: 'Banked Points = Current Grade × (1 - Final Exam Weight)',
          math: '84.0 × 0.75 = 63.0 points earned out of 100 total course points',
          explanation:
            'The coursework completed so far contributes exactly 63.0 percentage points toward the final course grade of 100 possible points.',
        },
        {
          step: 'Step 2: Determine maximum possible semester grade',
          formula: 'Max Possible Grade = Banked Points + (100% on Final × Final Exam Weight)',
          math: '63.0 + (100 × 0.25) = 63.0 + 25.0 = 88.0%',
          explanation:
            'Even with a flawless 100% score on the final exam, the highest grade mathematically achievable is 88.0% (B+). An overall A (90.0%) is not mathematically possible without instructor curves or extra credit.',
        },
        {
          step: 'Step 3: Solve for the required exam percentage across targets',
          formula: 'Required Score = (Target Grade - Banked Points) ÷ Final Exam Weight',
          math: 'For A (90%): (90.0 - 63.0) ÷ 0.25 = 108.0% | For B+ (86%): (86.0 - 63.0) ÷ 0.25 = 92.0% | For B (80%): (80.0 - 63.0) ÷ 0.25 = 68.0%',
          explanation:
            'For an A (90.0%), you would need 108.0%, which is impossible; the highest grade you can reach is 88.0%. However, an 86.0% (B+) is realistic and requires 92.0% on the final exam, while locking in an 80.0% (B) requires only 68.0%.',
        },
      ],
      outcomes: [
        {
          label: 'Target A (90.0%)',
          result: 'Mathematically Impossible (108.0% Required)',
          commentary:
            'You would need 108.0%, which is impossible; the highest grade you can reach is 88.0% even with a perfect 100% on the final.',
        },
        {
          label: 'Target B+ (86.0% - Achievable)',
          result: '92.0% Required',
          commentary:
            'Achievable high-performance goal: scoring 92.0% on the final lifts your semester standing to an 86.0% (B+).',
        },
        {
          label: 'Target B (80.0% - Safe)',
          result: '68.0% Required',
          commentary:
            'Scoring 68.0% or higher preserves your B grade. You can miss up to 32% of final exam points and still meet your minimum threshold.',
        },
      ],
    },
    secondWorkedExample: {
      title: 'Worked example: points instead of percentages',
      scenario:
        'A student has 412 of 500 points before a 100-point final in a 600-point course and wants an 80% course total.',
      inputs: [
        { label: 'Points earned so far', value: '412 of 500' },
        { label: 'Final exam points', value: '100' },
        { label: 'Course total', value: '600 points' },
        { label: 'Target course grade', value: '80.0%' },
      ],
      steps: [
        {
          step: 'Step 1: Turn the target into points',
          formula: 'Target Points = Target Grade × Course Total',
          math: '0.80 × 600 = 480 points needed in total',
          explanation: 'An 80% course total means 480 of the 600 course points.',
        },
        {
          step: 'Step 2: Subtract the points already earned',
          formula: 'Points Needed = Target Points − Points Earned',
          math: '480 − 412 = 68 points',
          explanation: 'The final must supply the 68 points not yet earned.',
        },
        {
          step: 'Step 3: Read the result as an exam score',
          formula: 'Required Exam Score = Points Needed ÷ Exam Points',
          math: '68 ÷ 100 = 68.0%',
          explanation:
            '68 points on a 100-point exam is 68%. The same answer comes from the percentage formula: the current grade is 412 ÷ 500 = 82.4%, the exam weight is 100 ÷ 600 = 16.7%, and (80 − 82.4 × 0.833) ÷ 0.167 = 68.0%.',
        },
      ],
      outcomes: [
        {
          label: 'Points needed on the final',
          result: '68 of 100 points',
          commentary: 'Score at least 68 points on the final to finish the course at 80%.',
        },
        {
          label: 'As a percentage',
          result: '68.0% Required',
          commentary: 'The points method and the percentage formula agree: 68 points out of 100 is 68.0%.',
        },
      ],
    },
    lookupTables: [
      {
        heading: 'What you need on the final for each letter grade',
        intro: 'For the worked example above: 84% banked on 75% of the course, final exam worth 25%.',
        columns: ['Target letter', 'Course grade', 'Score needed on the final'],
        rows: [
          ['A', '90%', '108.0% — not possible'],
          ['B+', '86%', '92.0%'],
          ['B', '80%', '68.0%'],
          ['C', '70%', '28.0%'],
          ['D', '60%', 'Already secured (needs −12.0%)'],
        ],
      },
      {
        heading: 'If you score… — what the final does to your course grade',
        intro: 'Same 84% standing and 25% final: try an exam score and read the course result.',
        columns: ['Exam score', 'Course result', 'Letter (standard scale)'],
        rows: [
          ['50%', '75.5%', 'C'],
          ['60%', '78.0%', 'C'],
          ['70%', '80.5%', 'B'],
          ['80%', '83.0%', 'B'],
          ['90%', '85.5%', 'B'],
          ['100%', '88.0%', 'B+'],
        ],
      },
    ],
    roundingPolicy:
      'The solver works from your exact numbers and shows the required score to one decimal place, using ordinary rounding (67.94% shows as 67.9%). It does not round the answer up, so treat the shown figure as a minimum: a required 67.9% means 67.9% or higher, and aiming one point above it covers the rounding. A required score above 100% is flagged as out of reach, and a required score at or below 0% is flagged as already secured — the tool never hides either case behind a rounded number.',
    audienceComparison: {
      heading: 'Who This Calculator Is For vs. General Grade Calculator',
      whoItIsFor:
        'Students entering finals week who know their current course grade and need a realistic study target for one upcoming exam.',
      howItDiffers:
        'A general grade calculator averages homework, quizzes and midterm grades forward to give your present score. This calculator works backwards from a target to answer one question: "What minimum score do I need on the final?" For every class at once, use the final grade planner; for guessed scores, use the what-if grade calculator.',
      parentLinkText: 'Weighted Course Grade Calculator',
      parentLinkPath: '/grade-calculator/',
    },
    customFaqs: [
      {
        id: 'faq-final-what-need-get',
        category: 'final-exam',
        question: 'What do I need to get on my final if I have 84% and the exam is worth 25%?',
        answer:
          'With 84% on the 75% already graded, the course so far contributes 63.0 points. A final of 68% reaches an 80% B, a final of 100% tops out at 88%, and a 90% A is out of reach because it would need 108%. A final of 0% would leave 63.0%.',
      },
      {
        id: 'faq-final-fail',
        category: 'final-exam',
        question: 'If I have a 95 in a class and fail the final, what happens to my grade?',
        answer:
          'It depends on the exam weight. With a final worth 20% and a failing 50 on it, a 95 becomes 0.80 × 95 + 0.20 × 50 = 86%. With a final worth 30% the same 50 gives 81.5%. Even a zero on a 20% final leaves 76%.',
      },
      {
        id: 'faq-final-what-did-i-get',
        category: 'final-exam',
        question: 'What did I get on my final if only the course grade was posted?',
        answer:
          'Reverse the formula: exam score = (course grade − current grade × (1 − weight)) ÷ weight. A posted 82% with an 80% grade before a 25% final gives (82 − 60) ÷ 0.25 = 88% on the exam.',
      },
      {
        id: 'faq-final-how-much-worth',
        category: 'final-exam',
        question: 'How much are final exams worth in a typical course?',
        answer:
          'Many syllabi give the final between 10% and 30% of the course, though some courses use 40% or more and others skip an exam entirely. The syllabus lists the exact figure, and the calculator takes it as the weight.',
      },
      {
        id: 'faq-final-min-grade-pass',
        category: 'final-exam',
        question: 'What is the minimum grade to pass a course?',
        answer:
          'Many schools pass at 60% (a D), many programs require 70% (a C) for major courses, and graduate programs often set 80%. Use that number as the target and the calculator shows the exam score needed.',
      },
      {
        id: 'faq-final-over-100',
        category: 'final-exam',
        question: 'What does it mean if my required final exam score is over 100%?',
        answer:
          'A required score above 100% means your target cannot be reached with ordinary exam points. You would need extra credit, a curve from your instructor, or a more realistic target such as the next letter down.',
      },
      {
        id: 'faq-final-negative-score',
        category: 'final-exam',
        question: 'What does it mean if the calculator says I need a negative score?',
        answer:
          'A negative result means your earlier homework, labs and midterms have already banked enough to lock in the target. Even a zero on the exam would not drop you below it.',
      },
      {
        id: 'faq-final-drop-lowest',
        category: 'final-exam',
        question: 'How do dropped quiz or exam scores affect my final exam calculation?',
        answer:
          'Recalculate your current percentage after removing the dropped score, then enter that figure here. Dropping a low score raises your standing, which lowers the mark you need on exam day.',
      },
      {
        id: 'faq-final-find-weight',
        category: 'final-exam',
        question: 'How do I find how much my final exam is worth?',
        answer:
          'Check the grading breakdown in your syllabus. If it lists percentages, use the number beside the exam. If your class adds up raw points, divide the exam’s points by the course total: a 200-point exam in a 1,000-point course is worth 20%.',
      },
      {
        id: 'faq-final-keep-b',
        category: 'final-exam',
        question: 'What do I need on the final to keep a B if I have an 82% and the final is worth 25%?',
        answer:
          'Your coursework banks 82 × 0.75 = 61.5 points. To finish with 80% you need (80 − 61.5) ÷ 0.25 = 74% on the exam, and every point above that puts you over the 80% line.',
      },
      {
        id: 'faq-final-worth-20',
        category: 'final-exam',
        question: 'If my final is worth 20 percent, what score do I need for an A?',
        answer:
          'With the exam worth 20%, the rest of the course counts for 80%, so the score you need is (90 − current × 0.8) ÷ 0.2 for a 90% A. Holding 95% needs 70% on the exam, holding 90% needs 90%, holding 85% needs 110% (not possible without extra credit) and holding 80% needs 130%.',
      },
      {
        id: 'faq-final-heavier-weight',
        category: 'final-exam',
        question: 'How does a heavier final exam weight change the score I need?',
        answer:
          'A heavier exam means less is banked, so it matters more. With a 78% average on the 60% of the course already marked, a 40% weighting and an 80% target, you bank 46.8 points and need (80 − 46.8) ÷ 0.40 = 83%.',
      },
      {
        id: 'faq-final-how-much-change',
        category: 'final-exam',
        question: 'How much can the final change my grade?',
        answer:
          'By at most the exam weight, in percentage points. Every point on the final moves the course grade by the exam weight as a decimal, so on a 25% final a 20-point swing on the exam moves the course grade by 5 points. With 84% banked on 75% of the course, the final can move the result across a 25-point range, from 63.0% with a zero to 88.0% with a perfect paper.',
      },
      {
        id: 'faq-final-worth-40',
        category: 'final-exam',
        question: 'What do I need on my final if it is worth 40% of my grade?',
        answer:
          'Bank 60% of your current grade first, then divide what is left by 0.40. With 84% and a 40% final you bank 50.4 points: an A (90%) needs (90 − 50.4) ÷ 0.40 = 99%, a B (80%) needs 74%, and a C (70%) needs 49%.',
      },
    ],
    searchVolumeTier: 'high',
    relatedSlugs: [
      'final-grade-planner',
      'what-if-grade-calculator',
      'grade-calculator',
      'points-needed-for-an-a-calculator',
      'how-many-questions-can-i-miss',
      'semester-grade-calculator',
    ],
  },
};

/**
 * Resolves a programmatic SEO entry by slug.
 */
export function resolveProgrammaticSeo(rawSlug: string | undefined): ProgrammaticSeoEntry {
  const slug = (rawSlug || '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');

  if (PROGRAMMATIC_SEO_REGISTRY[slug]) {
    return PROGRAMMATIC_SEO_REGISTRY[slug];
  }

  // Fallback defaults to final-exam-grade-calculator
  return PROGRAMMATIC_SEO_REGISTRY['final-exam-grade-calculator'];
}

/**
 * List of all active canonical programmatic slugs for sitemap and SSG pre-rendering.
 */
export const ALL_PROGRAMMATIC_SLUGS = Object.keys(PROGRAMMATIC_SEO_REGISTRY);
