import type { ToolPageEntry } from './toolPageTypes';
import {
  classAverageResult,
  convertProficiency,
  latePenaltyResult,
  rubricLevelResult,
  rubricResult,
  standardsResult,
  weightedSectionAverage,
} from '../utils/teacherMath';

/**
 * Teacher cluster (2026-12-12): rubric scoring, standards-based evidence,
 * late-penalty policies and whole-class statistics.
 *
 * Differentiation from existing pages: the average-grade page summarises
 * one student's scores, while class-average describes a whole roster; the
 * assignment page makes a one-off points adjustment, while late-penalty
 * models a written policy across days; the grading-systems guide explains
 * standards-based grading, while this page aggregates evidence. Every
 * number below is computed by src/utils/teacherMath.ts.
 */

const rubricExample = rubricResult(
  [
    { name: 'Thesis', earned: 16, maximum: 20, weight: 40, status: 'included' },
    { name: 'Evidence', earned: 27, maximum: 30, weight: 30, status: 'included' },
    { name: 'Organisation', earned: 12, maximum: 15, weight: 20, status: 'included' },
    { name: 'Mechanics', earned: 9, maximum: 10, weight: 10, status: 'included' },
  ],
  true,
);
const rubricLevels = rubricLevelResult(
  [
    { name: 'Ideas', earned: 4, maximum: 4, weight: 1, status: 'included' },
    { name: 'Evidence', earned: 3, maximum: 4, weight: 1, status: 'included' },
    { name: 'Organisation', earned: 3, maximum: 4, weight: 1, status: 'included' },
    { name: 'Conventions', earned: 2, maximum: 4, weight: 1, status: 'included' },
  ],
  1,
  4,
  50,
);
if (rubricExample?.weightedPercent !== 84 || rubricLevels?.straightPercent !== 75) {
  throw new Error('Teacher rubric worked examples no longer match teacherMath');
}

const rubricPage: ToolPageEntry = {
  slug: 'rubric-calculator',
  path: '/rubric-calculator/',
  navLabel: 'Rubric calculator',
  h1: 'Rubric Calculator',
  title: 'Rubric Calculator — Weighted Criteria, Levels & Totals',
  metaDescription:
    'Free rubric calculator for weighted criteria, total points and level rubrics, with excused criteria, contributions and three level conversions.',
  badge: 'For teachers',
  intro:
    'A rubric calculator turns criterion-by-criterion judgements into one defensible score without hiding how the total was built. Enter each criterion.',
  keywords: [
    'rubric calculator',
    'rubric score calculator',
    'weighted rubric calculator',
    'calculate rubric percentage',
    'rubric points to percentage',
    'rubric grade calculator',
  ],
  featureList: [
    'Weighted criteria with named rows and visible contributions',
    'Straight total-points result shown beside the weighted result',
    'Level mode with straight, scaled-floor and from-minimum conversions',
    'Excused and not-assessed criteria removed from the denominator',
    'Weights renormalised when they do not add to 100',
  ],
  sections: [
    {
      heading: 'How a weighted rubric score is calculated',
      paragraphs: [
        'Weighted mode first converts every criterion into its own percentage, then averages those percentages using the weights. The formula is 100 ×.',
        'The contribution table is the audit trail. It shows each criterion percentage, its normalised weight and the percentage points it contributes to the.',
      ],
    },
    {
      heading: 'Weighted criteria versus total points',
      paragraphs: [
        'Total-points mode adds every earned point and divides by every possible point. That is correct when the point allocations already express importance.',
        'In the worked example, weighted criteria produce 84.0%, while total points produce 85.3%. Neither number is an error. They answer different design.',
      ],
    },
    {
      heading: 'Converting rubric levels without pretending one answer is official',
      paragraphs: [
        'A level is a quality descriptor, not a share of the work. On a 1–4 rubric, straight division treats level 2 as 50%, even when the descriptor may mean.',
        'For levels 4, 3, 3 and 2, the average level is 3. Straight division gives 75.0%, a 50% floor gives 83.3%, and from-the-minimum gives 66.7%. The.',
      ],
    },
    {
      heading: 'Excused criteria, missing work and weights that do not total 100',
      paragraphs: [
        'Excused and not-assessed criteria are removed from both the numerator and the denominator. The remaining weights are renormalised proportionally..',
        'Weights also do not need to total 100. Relative weights of 3, 2 and 1 are interpreted as 50%, 33.3% and 16.7% after normalisation. The normalised.',
      ],
    },
    {
      heading: 'Caps, extra credit and checking a surprising result',
      paragraphs: [
        'The cap switch decides whether a criterion can exceed its maximum. With capping on, extension work cannot push a criterion beyond 100%. With capping.',
        'When a rubric total looks wrong, check five things in order: the maximum on each row, whether weights were entered as points, whether an excused.',
      ],
    },
  ],
  lookupTables: [
    {
      heading: 'Rubric level conversion chart for a 1–4 scale',
      intro: 'Equal-weight criteria, a 50% floor for the scaled method, and the standard A–F letter scale.',
      columns: ['Average level', 'Straight', 'Scaled from 50% floor', 'From the minimum'],
      rows: [4, 3.5, 3, 2.5, 2, 1.5, 1].map((level) => {
        const result = rubricLevelResult(
          [{ name: 'Average', earned: level, maximum: 4, weight: 1, status: 'included' }],
          1,
          4,
          50,
        );
        return [
          level.toFixed(1),
          `${result?.straightPercent.toFixed(1)}%`,
          `${result?.scaledFromFloorPercent.toFixed(1)}%`,
          `${result?.fromMinimumPercent.toFixed(1)}%`,
        ];
      }),
    },
  ],
  example: {
    heading: 'Worked example: a weighted history-essay rubric',
    scenario:
      'Thesis 16/20 at weight 40, Evidence 27/30 at weight 30, Organisation 12/15 at weight 20 and Mechanics 9/10 at weight 10.',
    rows: [
      { label: 'Thesis contribution', value: '80% × 40% = 32.0 points' },
      { label: 'Evidence contribution', value: '90% × 30% = 27.0 points' },
      { label: 'Organisation contribution', value: '80% × 20% = 16.0 points' },
      { label: 'Mechanics contribution', value: '90% × 10% = 9.0 points' },
      { label: 'Weighted rubric score', value: `${rubricExample.weightedPercent.toFixed(1)}%` },
      { label: 'Straight total-points score', value: `${rubricExample.totalPointsPercent.toFixed(1)}%` },
    ],
    takeaway:
      'The weighted score is 84.0%, while raw points give 85.3%. The difference is the rubric design: Thesis carries more importance than its 20 raw points suggest.',
  },
  faqs: [
    {
      question: 'Why is my weighted rubric percentage different from total earned divided by total possible?',
      answer:
        'Raw points create their own weighting: a criterion marked out of 30 automatically counts more than one marked out of 10. Explicit weights can.',
    },
    {
      question: 'Do rubric weights have to add up to 100?',
      answer:
        'No. The calculator divides by the total included weight, so relative weights such as 3, 2 and 1 become 50%.',
    },
    {
      question: 'What happens if a student is excused from one rubric criterion?',
      answer:
        'Mark that row Excused. Its weight leaves the denominator and the remaining criteria are renormalised. It is.',
    },
    {
      question: 'How do I convert rubric levels such as 4, 3, 3 and 2 to a percentage?',
      answer:
        'The average level is 3 on a 1–4 scale. Straight division gives 75%, scaling from a 50% floor gives 83.3%, and measuring from the minimum gives 66.7%..',
    },
    {
      question: 'Can earned points exceed the criterion maximum?',
      answer:
        'Only when the cap switch is off and the rubric policy allows above-maximum or extension points. With capping on, each criterion stops at 100%. The.',
    },
    {
      question: 'Is this a rubric generator or a rubric score calculator?',
      answer:
        'It scores work against a rubric that already exists. It does not write descriptors or choose criteria. Enter.',
    },
  ],
  related: [
    { path: '/standards-based-grading-calculator/', label: 'Standards-based grading calculator', blurb: 'Aggregate proficiency evidence across standards.' },
    { path: '/late-penalty-calculator/', label: 'Late penalty calculator', blurb: 'Apply a written late policy after rubric scoring.' },
    { path: '/class-average-calculator/', label: 'Class average calculator', blurb: 'Summarise the whole class once rubric scores are final.' },
    { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'Compare curve methods for a set of class scores.' },
    { path: '/assignment-grade-calculator/', label: 'Assignment grade calculator', blurb: 'One assignment from points earned and possible.' },
    { path: '/category-grade-calculator/', label: 'Category grade calculator', blurb: 'Combine homework, quiz and test category averages.' },
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Percentage and letter for one test score.' },
    { path: '/for-schools/', label: 'For schools', blurb: 'Embed free calculators on a school website.' },
  ],
  faqHeading: {
    eyebrow: 'Rubric scoring questions',
    title: 'Weighted Rubric FAQs',
    description: 'Weights, levels, excused criteria and the difference between weighted and total-points scoring.',
    ctaText: 'Score a rubric above',
  },
};

const standardsExample = standardsResult(
  [
    { name: 'Equivalent fractions', weight: 1, evidence: [2, 3, 4] },
    { name: 'Adding fractions', weight: 1, evidence: [3, 3] },
    { name: 'Fraction word problems', weight: 1, evidence: [2] },
    { name: 'Data handling', weight: 1, evidence: [] },
  ],
  'most-recent',
  0.65,
  1,
  1,
  4,
);
const standardsConverted = convertProficiency(3, [
  { level: 1, percent: 55 },
  { level: 2, percent: 70 },
  { level: 3, percent: 85 },
  { level: 4, percent: 95 },
]);
if (standardsExample?.combined !== 3 || standardsConverted !== 85) {
  throw new Error('Teacher standards worked examples no longer match teacherMath');
}

const standardsPage: ToolPageEntry = {
  slug: 'standards-based-grading-calculator',
  path: '/standards-based-grading-calculator/',
  navLabel: 'Standards-based grading',
  h1: 'Standards-Based Grading Calculator',
  title: 'Standards-Based Grading Calculator — Evidence to Grade',
  metaDescription:
    'Free standards-based grading calculator: summarise evidence by standard, show coverage, compare aggregation rules and apply your own conversion table.',
  badge: 'Proficiency profile first',
  intro:
    'A standards-based grading calculator summarises evidence for each learning standard before it produces any combined grade. Enter attempts in.',
  keywords: [
    'standards-based grading calculator',
    'standards based grade calculator',
    'proficiency scale calculator',
    'convert standards based grades to percentages',
    'decaying average calculator',
    'standards based report card calculator',
  ],
  featureList: [
    'Multiple named standards with chronological evidence lists',
    'Most-recent, decaying, mean, median, highest and mode rules',
    'Evidence coverage shown beside every combined summary',
    'Trend from first to latest evidence for each standard',
    'Editable conversion table, clearly labelled as local policy',
  ],
  sections: [
    {
      heading: 'Start with the proficiency profile, not a percentage',
      paragraphs: [
        'Standards-based grading records what a student can currently do against each standard. The profile might read 4, 3, 2 across three standards, with a.',
        'This calculator therefore treats the profile as the primary result. A combined proficiency summary is shown with its coverage, and a percentage.',
      ],
    },
    {
      heading: 'Why there is no universal standards-based conversion',
      paragraphs: [
        'Schools define proficiency descriptors, scale ranges, evidence rules and reporting translations locally. A level 3 in one system may describe meeting.',
        'The conversion table here is editable and labelled as an example until the teacher replaces it. If a district publishes its own mapping, enter those.',
      ],
    },
    {
      heading: 'Choosing an evidence rule: recent, highest, mean, median, mode or decaying',
      paragraphs: [
        'Each aggregation rule answers a different question. Most-recent evidence asks what the latest performance showed. Highest evidence asks what the.',
        'Evidence of 4, 2, 3 makes the distinction concrete: most-recent and median give 3, highest gives 4, and the mean is also 3.0. Those are not competing.',
      ],
    },
    {
      heading: 'How a decaying average weights newer evidence',
      paragraphs: [
        'A decaying average keeps older evidence in the calculation while allowing newer evidence to move the summary faster. With a newest-evidence weight of.',
        'The weight is a policy choice, not a mathematical constant. A higher weight reacts quickly to growth or decline; a lower weight is steadier but.',
      ],
    },
    {
      heading: 'Combining standards, weighting and evidence coverage',
      paragraphs: [
        'Standards can carry relative weights when some outcomes matter more in a reporting period. The combined summary divides by the weight of standards.',
        'That coverage figure must stay beside the combined value. A summary of 3.33 from two secure standards is not comparable with 3.33 across a complete.',
      ],
    },
    {
      heading: 'Missing work, insufficient evidence and professional judgement',
      paragraphs: [
        'Missing, excused, not yet assessed and low proficiency are different states. Missing work may have a consequence under school policy, but it is not.',
        'Arithmetic also cannot repair thin or inconsistent evidence. One attempt can produce a summary under every rule, but it cannot show consistency. A.',
      ],
    },
  ],
  lookupTables: [
    {
      heading: 'Which evidence rule answers which question?',
      intro: 'The same evidence sequence can legitimately produce different summaries under different reporting rules.',
      columns: ['Rule', 'Question it answers', 'Evidence 4, 2, 3 gives'],
      rows: [
        ['Most recent', 'What did the latest evidence show?', '3'],
        ['Highest', 'What is the best demonstrated performance?', '4'],
        ['Mean', 'What is the arithmetic centre of all attempts?', '3.0'],
        ['Median', 'What is the middle attempt when ordered?', '3'],
        ['Decaying average', 'What is the recency-weighted summary?', 'Depends on the chosen weight'],
      ],
    },
  ],
  example: {
    heading: 'Worked example: three evidenced standards and one not assessed',
    scenario:
      'Equivalent fractions evidence 2, 3, 4; Adding fractions 3, 3; Fraction word problems 2; Data handling has no evidence yet. The rule is most-recent evidence.',
    rows: [
      { label: 'Equivalent fractions summary', value: '4' },
      { label: 'Adding fractions summary', value: '3' },
      { label: 'Fraction word problems summary', value: '2' },
      { label: 'Combined summary', value: '(4 + 3 + 2) ÷ 3 = 3.00' },
      { label: 'Weighted coverage', value: '3 of 4 standards = 75%' },
      { label: 'Example local conversion for level 3', value: `${standardsConverted.toFixed(1)}%` },
    ],
    takeaway:
      'The profile is 4, 3, 2 with 75% coverage. The 85% figure exists only under the example local table; another school table would convert the same profile differently.',
  },
  faqs: [
    {
      question: 'Is there a standard percentage for each proficiency level?',
      answer:
        'No universal conversion is assumed. Proficiency descriptors and reporting tables are defined locally, so this calculator leaves the conversion table.',
    },
    {
      question: 'Should I use the most recent score or the highest score for a standard?',
      answer:
        'Most-recent evidence describes current performance; highest evidence describes the best performance demonstrated. A declining sequence makes the.',
    },
    {
      question: 'How does a decaying average calculator work?',
      answer:
        'It starts with the first score, then repeatedly blends in each newer score. With a 60% newest-evidence weight, evidence 2, 3, 4 becomes 2.6 and then.',
    },
    {
      question: 'How should a standard with no evidence be counted?',
      answer:
        'Report it as not yet assessed or insufficient evidence and show coverage. Do not substitute zero or the.',
    },
    {
      question: 'Why can converting before averaging differ from averaging before converting?',
      answer:
        'Conversion tables are not necessarily linear, so the order changes the result. This tool averages standard summaries first, then applies the editable.',
    },
    {
      question: 'Can a fractional summary such as 3.44 be reported as a proficiency level?',
      answer:
        'Only if local descriptors define fractional summaries. Otherwise 3.44 is a calculated index, useful for.',
    },
  ],
  related: [
    { path: '/rubric-calculator/', label: 'Rubric calculator', blurb: 'Score one assignment against weighted criteria.' },
    { path: '/class-average-calculator/', label: 'Class average calculator', blurb: 'Describe a whole class distribution of scores.' },
    { path: '/blog/grading-systems-explained/', label: 'Grading systems explained', blurb: 'How standards-based and traditional grading differ.' },
    { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: 'Convert a percentage to a letter grade.' },
    { path: '/weighted-gpa-calculator/', label: 'Weighted GPA calculator', blurb: 'Course GPA after grades are reported.' },
    { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'Why curving is a separate policy decision.' },
    { path: '/category-grade-calculator/', label: 'Category grade calculator', blurb: 'Weighted course categories in percentage form.' },
    { path: '/for-schools/', label: 'For schools', blurb: 'Embed free calculators on a school website.' },
  ],
  faqHeading: {
    eyebrow: 'Proficiency evidence questions',
    title: 'Standards-Based Grading FAQs',
    description: 'Aggregation rules, decaying averages, coverage and why conversion tables are local policy.',
    ctaText: 'Summarise evidence above',
  },
};

const lateExample = latePenaltyResult(45, 50, 3, {
  mode: 'percent-possible',
  rate: 10,
  graceDays: 0,
  partDayRule: 'round-up',
});
const lateFloorExample = latePenaltyResult(45, 50, 3, {
  mode: 'percent-possible',
  rate: 10,
  graceDays: 0,
  partDayRule: 'round-up',
  floorPercent: 70,
});
if (lateExample?.finalPoints !== 30 || lateFloorExample?.finalPoints !== 35) {
  throw new Error('Teacher late-penalty worked examples no longer match teacherMath');
}

const latePage: ToolPageEntry = {
  slug: 'late-penalty-calculator',
  path: '/late-penalty-calculator/',
  navLabel: 'Late penalty',
  h1: 'Late Penalty Calculator',
  title: 'Late Penalty Calculator — % Per Day, Grace, Cap & Floor',
  metaDescription:
    'Free late penalty calculator for percent-per-day, compound, flat-points, grace days, caps, floors and cutoffs, with a policy chart and class list.',
  badge: 'Apply the written policy',
  intro:
    'A late penalty calculator applies a stated submission policy exactly: percentage of points possible, percentage of the earned score, compound.',
  keywords: [
    'late penalty calculator',
    'late assignment penalty calculator',
    'calculate late grade penalty',
    'points deducted per day late',
    'percentage penalty per day late',
    'late work grade calculator',
  ],
  featureList: [
    'Four deduction bases: possible, earned, compound and flat points',
    'Grace days and part-day rounding rules',
    'Maximum deduction cap, lowest-grade floor and zero cutoff',
    'Policy chart generated from your own rate and limits',
    'Optional class list adjusted under one policy',
  ],
  sections: [
    {
      heading: 'Percentage of possible, percentage of earned and flat points are different policies',
      paragraphs: [
        'Ten percent per day can mean three different deductions. Percentage of points possible deducts 10% of the assignment total each day: on a 50-point.',
        'The basis must be named before the arithmetic means anything. This calculator keeps the four modes separate and prints the raw deduction, applied.',
      ],
    },
    {
      heading: 'Simple percentage versus compound percentage',
      paragraphs: [
        'Simple percentage deduction removes the same share of the original score each chargeable day. A score of 90 losing 10% simple for three days loses 27.',
        'The first day looks identical under both rules, which is why the distinction is often missed in policy documents. If a syllabus says only “10% per.',
      ],
    },
    {
      heading: 'Grace days and counting part of a day',
      paragraphs: [
        'Grace days are subtracted before charging begins. Work submitted four days late under a one-day grace period has three chargeable days. The result.',
        'Part-day rules also change the answer. Rounding up charges a whole day for any part-day after grace; completed-days counting charges only full days.',
      ],
    },
    {
      heading: 'Caps, floors and cutoffs, in that order',
      paragraphs: [
        'A cap limits the total deduction, a floor sets the lowest final percentage, and a cutoff turns work beyond a stated lateness into zero. The order.',
        'In the worked example, 45/50 three days late at 10% of points possible per day loses 15 points and becomes 30/50, or 60%. A 70% floor changes the.',
      ],
    },
    {
      heading: 'Excused, missing and zero-score work',
      paragraphs: [
        'Excused work receives no deduction and is labelled as excused rather than on time. Missing work is different again: there is no original score to.',
        'A genuine zero also behaves differently by mode. Percentage-of-earned and compound deductions remove nothing from zero, while percentage-of-possible.',
      ],
    },
    {
      heading: 'Writing a late policy students can reproduce',
      paragraphs: [
        'A reproducible policy states the rate, the basis, the time unit, grace, part-day counting, any cap or floor, the cutoff and the excused-work route..',
        'The one-more-day line answers the practical student question: what does waiting until tomorrow cost under this exact policy? The optional class list.',
      ],
    },
  ],
  lookupTables: [
    {
      heading: 'Late penalty chart: 45/50 at 10% of points possible per day',
      intro: 'No grace period, cap, floor or cutoff. Your own policy chart is generated in the calculator above.',
      columns: ['Days late', 'Deduction', 'Final score', 'Final grade'],
      rows: [0, 1, 2, 3, 4, 5, 7].map((day) => {
        const result = latePenaltyResult(45, 50, day, {
          mode: 'percent-possible',
          rate: 10,
          graceDays: 0,
          partDayRule: 'round-up',
        });
        return [
          String(day),
          `${result?.appliedDeduction.toFixed(1)} points`,
          `${result?.finalPoints.toFixed(1)} / 50`,
          `${result?.finalPercent.toFixed(1)}% (${result?.finalLetter})`,
        ];
      }),
    },
  ],
  example: {
    heading: 'Worked example: 45/50 submitted three days late',
    scenario:
      'The policy deducts 10% of the 50 points possible for each chargeable day, with no grace period.',
    rows: [
      { label: 'Original score', value: '45 / 50 = 90.0% (A)' },
      { label: 'Deduction per day', value: '10% × 50 = 5 points' },
      { label: 'Three-day deduction', value: '5 × 3 = 15 points' },
      { label: 'Adjusted score', value: `${lateExample.finalPoints.toFixed(1)} / 50 = ${lateExample.finalPercent.toFixed(1)}% (${lateExample.finalLetter})` },
      { label: 'With a 70% floor', value: `${lateFloorExample.finalPoints.toFixed(1)} / 50 = ${lateFloorExample.finalPercent.toFixed(1)}% (${lateFloorExample.finalLetter})` },
    ],
    takeaway:
      'Percentage of points possible is stricter here than percentage of the earned score would be, because each day removes 5 points rather than 4.5.',
  },
  faqs: [
    {
      question: 'What is the difference between 10% per day simple and 10% per day compound?',
      answer:
        'Simple deduction removes 10% of the original score every day. Compound deduction removes 10% of the remaining.',
    },
    {
      question: 'Does a grace period move the due date or reduce chargeable days?',
      answer:
        'In this calculator it subtracts grace days before charging. Four days late with one grace day means three.',
    },
    {
      question: 'Are weekends counted as late days?',
      answer:
        'They are counted when the policy uses calendar days. If the policy uses school days, count only the days your.',
    },
    {
      question: 'What happens when the late penalty is larger than the original score?',
      answer:
        'The final score stops at zero unless a floor applies. Raw deduction and applied deduction are shown separately, because a calculated deduction of 40.',
    },
    {
      question: 'Is five points per day the same as five percent per day?',
      answer:
        'No. Five points is fixed. Five percent depends on the basis: 5% of a 50-point assignment is 2.5 points, while.',
    },
    {
      question: 'Can the calculator penalise work that was never submitted?',
      answer:
        'There is no original score to adjust. Missing work and a no-credit cutoff are policy states, not deduction.',
    },
  ],
  related: [
    { path: '/zero-impact-calculator/', label: 'Zero impact calculator', blurb: 'What a zero does to a course grade.' },
    { path: '/rubric-calculator/', label: 'Rubric calculator', blurb: 'Calculate the original rubric score first.' },
    { path: '/assignment-grade-calculator/', label: 'Assignment grade calculator', blurb: 'Points earned, possible, bonus and adjustment.' },
    { path: '/class-average-calculator/', label: 'Class average calculator', blurb: 'Summarise adjusted scores for the whole class.' },
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Percentage and letter for one score.' },
    { path: '/points-grade-calculator/', label: 'Points grade calculator', blurb: 'Convert points earned to a percentage grade.' },
    { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'A separate adjustment decision from lateness.' },
    { path: '/for-schools/', label: 'For schools', blurb: 'Embed free calculators on a school website.' },
  ],
  faqHeading: {
    eyebrow: 'Late policy questions',
    title: 'Late Penalty FAQs',
    description: 'Simple versus compound deductions, grace days, weekend counting, caps, floors and cutoffs.',
    ctaText: 'Apply a late policy above',
  },
};

const classExample = classAverageResult([55, 62, 70, 72, 78, 85, 88, 90], 60, 0, 0);
const sectionExample = weightedSectionAverage([
  { average: 80, weight: 20 },
  { average: 90, weight: 10 },
  { average: 60, weight: 10 },
]);
if (classExample?.mean !== 75 || sectionExample !== 77.5) {
  throw new Error('Teacher class-average worked examples no longer match teacherMath');
}

const classAveragePage: ToolPageEntry = {
  slug: 'class-average-calculator',
  path: '/class-average-calculator/',
  navLabel: 'Class average',
  h1: 'Class Average Calculator',
  title: 'Class Average Calculator — Mean, Median, SD & Spread',
  metaDescription:
    'Free class average calculator for a whole roster: mean, median, mode, quartiles, standard deviation, distribution, pass rate and excluded scores.',
  badge: 'Whole-class statistics',
  intro:
    'A class average calculator summarises one score per student for the whole class: mean, median, mode, quartiles, standard deviation, letter.',
  keywords: [
    'class average calculator',
    'calculate class average',
    'average test score calculator',
    'class mean median calculator',
    'average grade for a class',
    'class score distribution calculator',
  ],
  featureList: [
    'Paste a class list with absent and excused exclusions',
    'Frequency entry such as 70x3 for repeated scores',
    'Mean, median, mode, quartiles and labelled standard deviation',
    'Distribution histogram, letter breakdown and pass rate',
    'Weighted section combining and trimmed-mean sensitivity check',
  ],
  sections: [
    {
      heading: 'What “class average” usually means',
      paragraphs: [
        'Class average normally means the arithmetic mean: add every included student score and divide by the number of included students. The denominator is.',
        'This page is for a roster, not one student. The average-grade calculator follows an individual across assignments; the class-average calculator.',
      ],
    },
    {
      heading: 'Mean versus median when scores are uneven',
      paragraphs: [
        'The mean uses every score, so one very low or very high result pulls it. The median is the middle score and changes less when an extreme value moves..',
        'Neither summary is automatically the honest one. The mean answers how the total points were shared across the class. The median answers what the.',
      ],
    },
    {
      heading: 'Entering scores by list, frequency or section',
      paragraphs: [
        'Paste scores separated by commas, spaces or new lines. Repeated values can be entered as frequencies, so 70x3 means three students scored 70. Use x.',
        'When scores are out of a maximum other than 100, each score is converted to a percentage before the statistics are calculated. That keeps a 45/50 and.',
      ],
    },
    {
      heading: 'Missing, excused, absent and zero scores',
      paragraphs: [
        'A real zero is evidence of performance and stays in the mean. An excused or absent student has no score for that assessment and leaves the.',
        'If a school policy counts missing work as zero, that choice should be visible rather than hidden in the parser. Enter the zero deliberately or.',
      ],
    },
    {
      heading: 'Spread: range, quartiles and standard deviation',
      paragraphs: [
        'Two classes can share a mean and need different teaching responses. Range shows the distance from lowest to highest. Quartiles show where the middle.',
        'Standard deviation summarises typical distance from the mean. Population SD divides by the number of students and describes the entered class as the.',
      ],
    },
    {
      heading: 'Distribution, pass thresholds, trimming and combining sections',
      paragraphs: [
        'The distribution bands and letter breakdown show whether scores cluster near the mean or split into groups. A pass rate is calculated only from the.',
        'Trimming is a sensitivity check, not a silent replacement for the class average: the untrimmed mean stays visible beside any trimmed result..',
      ],
    },
  ],
  lookupTables: [
    {
      heading: 'Class distribution example: eight included scores',
      intro: 'Scores 55, 62, 70, 72, 78, 85, 88 and 90, with one excused student excluded.',
      columns: ['Band', 'Students', 'Share of class'],
      rows: classExample.bands.map((band) => [
        band.label,
        String(band.count),
        `${band.percent.toFixed(1)}%`,
      ]),
    },
  ],
  example: {
    heading: 'Worked example: eight included scores and one excused student',
    scenario:
      'Scores are 55, 62, 70, 72, 78, 85, 88 and 90. One additional student is excused and excluded from the denominator.',
    rows: [
      { label: 'Total of included scores', value: String(classExample.total) },
      { label: 'Class mean', value: `${classExample.total} ÷ ${classExample.count} = ${classExample.mean.toFixed(1)}%` },
      { label: 'Median', value: `${classExample.median.toFixed(1)}%` },
      { label: 'Range', value: `${classExample.minimum}% to ${classExample.maximum}%` },
      { label: 'Population standard deviation', value: classExample.populationSd.toFixed(2) },
      { label: 'At or above 60%', value: `${classExample.passCount} of ${classExample.count} (${classExample.passRate?.toFixed(1)}%)` },
    ],
    takeaway:
      'The class mean and median are both 75.0%, but the 55–90 range and distribution show that the centre alone does not describe every student’s result.',
  },
  faqs: [
    {
      question: 'Should the class average be the mean or the median?',
      answer:
        'The mean is the usual arithmetic class average. The median is a companion summary showing the middle student. When they differ, extreme scores are.',
    },
    {
      question: 'How are absent or excused students counted in a class average?',
      answer:
        'Enter x, absent or excused. Those records are counted in the audit line but excluded from the denominator. A.',
    },
    {
      question: 'Why is averaging two class averages sometimes wrong?',
      answer:
        'Sections with different student counts must be weighted by size. Averages of 80 for 20 students, 90 for 10.',
    },
    {
      question: 'What is the difference between population and sample standard deviation for a class?',
      answer:
        'Population SD divides by the number of students and describes the entered class as the complete group. Sample SD divides by one less and treats the.',
    },
    {
      question: 'Does dropping the lowest score change the official class average?',
      answer:
        'It creates a trimmed sensitivity view. The untrimmed mean remains visible, with the number dropped and number.',
    },
    {
      question: 'Does a score exactly on the pass threshold count as passing?',
      answer:
        'Yes in this calculator: the pass rate counts scores at or above the threshold you enter. If local policy.',
    },
  ],
  related: [
    { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'Explore an adjustment after describing the class.' },
    { path: '/average-grade-calculator/', label: 'Average grade calculator', blurb: 'One student’s average across assignments.' },
    { path: '/rubric-calculator/', label: 'Rubric calculator', blurb: 'Score each student against rubric criteria.' },
    { path: '/late-penalty-calculator/', label: 'Late penalty calculator', blurb: 'Adjust late scores before summarising the class.' },
    { path: '/standards-based-grading-calculator/', label: 'Standards-based grading calculator', blurb: 'Proficiency profiles instead of one class mean.' },
    { path: '/drop-lowest-score-calculator/', label: 'Drop lowest score calculator', blurb: 'Effect of dropping low scores from a set.' },
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Individual test percentage and letter.' },
    { path: '/for-schools/', label: 'For schools', blurb: 'Embed free calculators on a school website.' },
  ],
  faqHeading: {
    eyebrow: 'Whole-class statistics questions',
    title: 'Class Average FAQs',
    description: 'Mean versus median, excluded students, section weighting, standard deviation and pass thresholds.',
    ctaText: 'Average a class above',
  },
};

export const TEACHER_PAGES: ToolPageEntry[] = [
  rubricPage,
  standardsPage,
  latePage,
  classAveragePage,
];
