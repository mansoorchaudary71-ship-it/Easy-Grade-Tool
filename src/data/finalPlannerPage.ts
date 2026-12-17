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
      'A final grade planner solves every class at once instead of one final at a time: enter each class’s current grade, final-exam weight and target grade, and it shows the score each final needs, which targets are already secured, and which are out of reach even with a perfect final. One final is a simple calculation; a whole finals week, with a different weight and target in every class, is where the plan matters.',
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
          'For one class the formula is: required final = (target − current grade × (1 − final weight)) ÷ final weight. Biology at 84% with a final worth 25% and an 85% target needs (85 − 84 × 0.75) ÷ 0.25 = 88% on the final. English at 78% with a 30% final and the same 85% target needs (85 − 78 × 0.70) ÷ 0.30 = 101.3% — impossible, which the planner says plainly instead of printing a number above 100 as if it were a plan; the highest English grade a perfect final can reach is 84.6%.',
          'Algebra shows the third case: at 96% with a final worth only 10%, the coursework already banks 96 × 0.90 = 86.4 points, above the 85% target, so the target is secured even with a zero on the final. The planner repeats that calculation for every class, so you can see where study time pays: the class that needs 88% deserves more hours than the one already secured, and the impossible one needs a new target, not more hours.',
        ],
      },
      {
        heading: 'Three answers, and what to do with each',
        paragraphs: [
          'A target is secured when the required final is zero or below — even a 0% on the final keeps the grade, so that class needs only maintenance. A target is possible when the required final is between 0% and 100% — that number is the revision goal. A target is impossible when the required final exceeds 100% — no final score reaches it, so either lower the target or accept the highest achievable grade the planner shows.',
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
          'A single-final calculator answers one class, and a what-if calculator shows what a guessed score would do. This planner is for the week as a whole: several finals, each with its own weight, competing for the same study hours. Plan all classes together, rank them by required final score, and put the most hours where the gap between your likely score and the required score is closable — that is where effort changes outcomes. Hours spent pushing a secured class higher, or chasing an impossible target, change no letter grade.',
        ],
      },
      {
        heading: 'Common planner mistakes',
        paragraphs: [
          'Enter the grade before the final, not a gradebook average that already includes a placeholder zero for the ungraded final. A placeholder zero drags the current grade down and inflates every required score. If the gradebook shows one, remove the final from the average first, or rebuild the current grade from the graded categories.',
          'Check each weight against its own syllabus, and convert points to a weight when a class runs on points: a 150-point final in a 600-point course is a 25% weight. Use the exact target cutoff, too — if your school rounds 89.5% up to an A, a target of 89.5 needs less than a target of 90, and the planner will show the difference class by class.',
        ],
      },
    ],
    example: {
      heading: 'Worked example: three classes, three different answers',
      scenario: 'Three classes with different current grades, final weights and targets.',
      rows: exampleRows,
      takeaway:
        'Three classes, three verdicts: Biology needs 88% on the final, English cannot reach 85% even with a perfect final (84.6% is the ceiling), and Algebra has already secured 85%. Study time belongs to Biology first.',
    },
    faqs: [
      {
        question: 'What grade do I need on my finals to keep an A?',
        answer:
          'It depends on each class: the planner needs your current grade, the final’s weight and the target. A class at 91% with a 20% final needs 86% on the final to finish at 90%; a class at 84% with a 25% final cannot reach 90% at all. Enter all your classes to see each answer.',
      },
      {
        question: 'Can a final exam grade be more than 100%?',
        answer:
          'No — and a required score above 100% means the target is impossible, not that you need extra credit. The planner flags this and shows the highest grade a perfect final can actually reach.',
      },
      {
        question: 'What if my final is worth a different weight in each class?',
        answer:
          'That is exactly what the planner handles: each row carries its own final weight, so a 20% final and a 40% final are solved with their own math instead of one shared assumption.',
      },
      {
        question: 'How is this different from a single final grade calculator?',
        answer:
          'The single calculator solves one class. The planner solves up to ten at once and compares them, so you can rank study time by where it changes outcomes instead of guessing class by class. Use the final exam calculator for one class and one target, the what-if calculator to test guessed scores, and this planner when several finals compete for the same week.',
      },
      {
        question: 'What does “already secured” mean in the planner?',
        answer:
          'The banked coursework already meets the target, so the required final score is zero or below. Algebra at 96% with a 10% final banks 86.4 points, so an 85% target holds even with a zero on the final. A minimum final score, attendance rule or required-final policy in the syllabus can still apply — secured describes the grade arithmetic only.',
      },
      {
        question: 'One of my classes needs more than 100%. What should I do?',
        answer:
          'Lower that target to the highest grade the planner shows as reachable, and move the freed study hours to a class where the required score is still possible. English in the worked example tops out at 84.6%, so an 80% target needs (80 − 54.6) ÷ 0.30 = 84.7% on the final — a real goal instead of an impossible one. Extra credit or a curve can change the inputs, but only if your instructor offers them.',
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
