import type { ToolPageEntry } from './toolPages';

/**
 * Multi-class final exam planner page. The worked example is computed with the
 * same formula the planner tool uses: required = (target − current × (1 − w)) ÷ w.
 */

interface PlannerExample {
  name: string;
  current: number;
  weight: number;
  target: number;
}

const EXAMPLE_CLASSES: PlannerExample[] = [
  { name: 'Biology', current: 84, weight: 25, target: 85 },
  { name: 'English', current: 78, weight: 30, target: 85 },
  { name: 'Algebra', current: 96, weight: 10, target: 85 },
];

function requiredFinal(c: PlannerExample): number {
  const w = c.weight / 100;
  return (c.target - c.current * (1 - w)) / w;
}

function maxAchievable(c: PlannerExample): number {
  const w = c.weight / 100;
  return c.current * (1 - w) + 100 * w;
}

const exampleRows = EXAMPLE_CLASSES.map((c) => {
  const req = requiredFinal(c);
  return {
    label: `${c.name}: ${c.current}% now, final worth ${c.weight}%, target ${c.target}%`,
    value:
      req <= 0
        ? 'Already secured'
        : req <= 100
          ? `Needs ${req.toFixed(1)}% on the final`
          : `Not possible (max ${maxAchievable(c).toFixed(1)}%)`,
  };
});

export function buildFinalPlannerPage(): ToolPageEntry {
  return {
    slug: 'final-grade-planner',
    path: '/final-grade-planner/',
    navLabel: 'Final grade planner',
    h1: 'Final Grade Planner — Every Class, One Plan',
    title: 'Final Grade Planner — Plan Every Final at Once',
    metaDescription:
      'Free final grade planner: enter every class’s current grade, final weight and target grade to see exactly the final-exam score each class needs to hit it.',
    badge: 'Final exams',
    intro:
      'A final grade planner solves every class at once instead of one final at a time: enter each class’s current grade, final-exam weight and target.',
    keywords: [
      'final grade planner',
      'final grade calculator',
      'final exam planner',
      'what grade do i need on my finals',
      'finals week calculator',
      'multiple final exams calculator',
      'what do i need on my final exams',
    ],
    featureList: [
      'Up to 10 classes in one plan',
      'Required final score per class, solved live',
      'Flags targets already secured or impossible',
      'Current grade, final weight and target per class',
      'Free, no sign-up, nothing uploaded',
    ],
    sections: [
      {
        heading: 'How the planner solves each class',
        paragraphs: [
          'For one class the formula is: required final = (target − current grade × (1 − final weight)) ÷ final weight. Biology at 84% with a final worth 25%.',
          'Algebra shows the third case: at 96% with a final worth only 10%, the coursework already banks 96 × 0.90 = 86.4 points, above the 85% target, so the.',
        ],
      },
      {
        heading: 'Three answers, and what to do with each',
        paragraphs: [
          'A target is secured when the required final is zero or below — even a 0% on the final keeps the grade, so that class needs only maintenance. A target.',
        ],
        bullets: [
          'Secured: protect the grade, spend revision time elsewhere.',
          'Possible: the required score is the goal to revise toward.',
          'Impossible: re-target now, while there is still time to choose.',
        ],
      },
      {
        heading: 'One final vs the whole finals week',
        paragraphs: [
          'A single-final calculator answers one class, and a what-if calculator shows what a guessed score would do. This planner is for the week as a whole.',
        ],
      },
      {
        heading: 'Common planner mistakes',
        paragraphs: [
          'Enter the grade before the final, not a gradebook average that already includes a placeholder zero for the ungraded final. A placeholder zero drags.',
          'Check each weight against its own syllabus, and convert points to a weight when a class runs on points: a 150-point final in a 600-point course is a.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: three classes, three different answers',
      scenario: 'Three classes with different current grades, final weights and targets.',
      rows: exampleRows,
      takeaway:
        'Three classes, three verdicts: Biology needs 88% on the final, English cannot reach 85% even with a perfect.',
    },
    faqs: [
      {
        question: 'What grade do I need on my finals to keep an A?',
        answer:
          'It depends on each class: the planner needs your current grade, the final’s weight and the target. A class at 91% with a 20% final needs 86% on the.',
      },
      {
        question: 'Can a final exam grade be more than 100%?',
        answer:
          'No — and a required score above 100% means the target is impossible, not that you need extra credit. The.',
      },
      {
        question: 'What if my final is worth a different weight in each class?',
        answer:
          'That is exactly what the planner handles: each row carries its own final weight, so a 20% final and a 40%.',
      },
      {
        question: 'How is this different from a single final grade calculator?',
        answer:
          'The single calculator solves one class. The planner solves up to ten at once and compares them, so you can rank study time by where it changes.',
      },
      {
        question: 'What does “already secured” mean in the planner?',
        answer:
          'The banked coursework already meets the target, so the required final score is zero or below. Algebra at 96% with a 10% final banks 86.4 points, so.',
      },
      {
        question: 'One of my classes needs more than 100%. What should I do?',
        answer:
          'Lower that target to the highest grade the planner shows as reachable, and move the freed study hours to a class where the required score is still.',
      },
    ],
    faqHeading: {
      eyebrow: 'Final planner FAQs',
      title: 'Final grade planner questions',
      description: 'How multi-class finals planning works, and what impossible targets mean.',
      ctaText: 'Plan your finals',
    },
    related: [
      { path: '/final-exam-grade-calculator/', label: 'Final exam calculator', blurb: 'One class, one final: the score you need.' },
      { path: '/grade-calculator/', label: 'Grade calculator', blurb: 'Build each current grade from weighted categories.' },
      { path: '/category-grade-calculator/', label: 'Category grade calculator', blurb: 'Build the current course grade from weighted categories.' },
      { path: '/what-if-grade-calculator/', label: 'What-if grade calculator', blurb: 'Test guessed scores instead of solving for targets.' },
      { path: '/semester-grade-calculator/', label: 'Semester grade calculator', blurb: 'Combine quarter grades into the semester result.' },
      { path: '/semester-gpa-calculator/', label: 'Semester GPA calculator', blurb: 'Turn final grades into a semester GPA.' },
      { path: '/college-gpa-calculator/', label: 'College GPA calculator', blurb: 'Credit-weighted GPA for college courses.' },
    ],
  };
}
