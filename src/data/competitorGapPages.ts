import type { ToolPageEntry } from './toolPages';
import { calculateTestGrade, percentToLetter, roundTo, SCALE_STANDARD } from '../utils/academicMath';

/**
 * Six pages from the 2026-10-28 competitor-gap research. Every number below
 * is computed from the shared math, and every paragraph is original copy:
 * no competitor text is reproduced anywhere in this file.
 */

/* ---------------- (a) Target GPA / GPA planner (one page, both phrases) ---------------- */

const tgtCurrent = 3.2;
const tgtDone = 30;
const tgtTarget = 3.5;
const tgtPlanned = 15;
const tgtTotal = tgtDone + tgtPlanned;
const tgtRequired = (tgtTarget * tgtTotal - tgtCurrent * tgtDone) / tgtPlanned;
const tgtMax = (tgtCurrent * tgtDone + 4.0 * tgtPlanned) / tgtTotal;
// Same target with twice the planned credits, for the retarget contrast.
const tgtRequiredMore = (tgtTarget * (tgtDone + 30) - tgtCurrent * tgtDone) / 30;
// Late in a degree the same effort moves the average less: 90 credits done.
const tgtMaxLate = (tgtCurrent * 90 + 4.0 * 15) / 105;

const targetGpaPage: ToolPageEntry = {
  slug: 'target-gpa-calculator',
  path: '/target-gpa-calculator/',
  navLabel: 'Target GPA calculator',
  h1: 'Target GPA Calculator',
  title: 'Target GPA Calculator — Plan the Grades You Need',
  metaDescription:
    'Free target GPA calculator: enter your current GPA, completed credits and target GPA to see exactly the average your remaining credits must earn to reach it.',
  badge: 'GPA planning',
  intro:
    'A target GPA calculator answers a backward question: not "what GPA will I get?" but "what GPA must I average from here to finish where I want?" Enter.',
  keywords: [
    'target gpa calculator',
    'gpa planner',
    'raise my gpa calculator',
    'how to raise my gpa',
    'what gpa do i need',
    'gpa goal calculator',
    'target gpa',
    'gpa calculator with target',
  ],
  featureList: [
    'Required GPA across your remaining credits, solved live',
    'Honest impossible-target flag with the highest reachable GPA',
    'Already-secured verdict when the target is met early',
    'Works on the 4.0 scale with any credit counts',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'The formula behind a target GPA',
      paragraphs: [
        'A cumulative GPA is a credit-weighted average: every credit you have taken contributes its grade points, and every credit still to take will.',
        `With a current GPA of ${tgtCurrent.toFixed(1)} over ${tgtDone} credits, a target of ${tgtTarget.toFixed(1)} and ${tgtPlanned} credits still to take, the arithmetic is (${tgtTarget.toFixed(1)} × ${tgtTotal} − ${tgtCurrent.toFixed(1)} × ${tgtDone}) ÷ ${tgtPlanned} = ${tgtRequired.toFixed(2)}. That is the average the remaining credits must hit — every one of them, on average.`,
      ],
    },
    {
      heading: 'When the target is impossible — and what to do',
      paragraphs: [
        'A required average above 4.0 is not a challenge, it is arithmetic saying no: even straight As cannot lift the.' +
          `${tgtMax.toFixed(2)}, because the completed credits anchor the average. Pretending otherwise wastes a term chasing a number that cannot arrive.`,
        `Two honest moves remain. Retarget to the reachable number — ${tgtMax.toFixed(2)} in the example — and plan toward that instead. Or add planned credits: with 30 credits still to take instead of ${tgtPlanned}, the same target needs only ${tgtRequiredMore.toFixed(2)}, which is demanding but possible. More runway is the only thing that makes an impossible target possible.`,
      ],
    },
    {
      heading: 'Raising a GPA: where effort pays most',
      paragraphs: [
        'Completed credits dilute every new grade. Early in a degree a strong term moves the average a long way, because the new credits are a large share of.' +
          `${tgtMaxLate.toFixed(2)}. That is not a reason to give up — it is the reason to plan early, when each credit still carries weight.`,
        'Within a term, the same logic applies per course: a four-credit course moves the term average twice as far as.',
      ],
    },
    {
      heading: 'Possible and already-secured targets',
      paragraphs: [
        'Not every answer is impossible. A student at 3.6 over 60 credits aiming for 3.5 with 15 credits left needs (3.5 × 75 − 3.6 × 60) ÷ 15 = (262.5 − 216).',
        'A target is already secured when the required average is zero or below. At 3.9 over 90 credits with 15 credits left and a 3.3 target, the formula.',
      ],
    },
    {
      heading: 'Common target-GPA mistakes',
      paragraphs: [
        'Do not average term GPAs without their credits. A 3.0 term over 30 credits followed by a 4.0 term over 15 credits gives (90 + 60) ÷ 45 = 3.33, not.',
        'Check the scale your school actually uses before planning around 4.0. Some schools award 4.3 for an A+, some cap every A at 4.0, and weighted honors.',
      ],
    },
    {
      heading: 'Target GPA, GPA planner, semester GPA: three different questions',
      paragraphs: [
        'A target GPA calculator and a GPA planner answer the same forward-looking question — what must I average from here? — so this page serves both.',
        'Use them in order: the cumulative calculator for where you stand, this planner for what the remaining credits.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: 3.2 now, aiming for 3.5',
    scenario: `A student holds a ${tgtCurrent.toFixed(1)} GPA over ${tgtDone} credits and wants to finish at ${tgtTarget.toFixed(1)} with ${tgtPlanned} credits still to take.`,
    rows: [
      { label: 'Required average over remaining credits', value: `${tgtRequired.toFixed(2)} (above the 4.0 ceiling)` },
      { label: 'Highest reachable GPA with straight As', value: tgtMax.toFixed(2) },
      { label: 'Credits counted in the plan', value: `${tgtTotal}` },
    ],
    takeaway: `The 3.5 target cannot be met with ${tgtPlanned} credits left, even with straight As. Retarget to ${tgtMax.toFixed(2)}, or extend the plan to 30 remaining credits, where the required average drops to ${tgtRequiredMore.toFixed(2)} and the target becomes possible.`,
  },
  faqs: [
    {
      question: 'What GPA do I need next semester to reach 3.5?',
      answer:
        'It depends on your current GPA and how many credits you have already completed, because completed credits anchor the average. Enter your current GPA.',
    },
    {
      question: 'Can I raise my GPA from 3.0 to 3.8 in one semester?',
      answer:
        'Usually not, and the formula shows why. With 30 credits done at 3.0 and 15 credits planned, reaching 3.8 needs (3.8 × 45 − 3.0 × 30) ÷ 15 = 5.40, far.',
    },
    {
      question: 'Is it better to take more credits or earn higher grades?',
      answer:
        'Both move the number, but through different levers. Higher grades raise the numerator directly, while more planned credits give those grades more.',
    },
    {
      question: 'What if my required GPA is above 4.0?',
      answer:
        'Then the target cannot be met with the credits available, no matter the grades. Retarget to the highest reachable GPA the planner shows, or add.',
    },
    {
      question: 'Do retaken courses change the calculation?',
      answer:
        'It depends on your school’s policy, and policies differ. Some schools replace the old grade, some average the attempts, and some count both. This.',
    },
    {
      question: 'What is the difference between a target GPA calculator and a GPA planner?',
      answer:
        'In practice, none that matters: both solve the average your remaining credits must hit to reach a chosen cumulative GPA. Planners sometimes stretch.',
    },
  ],
  faqHeading: {
    eyebrow: 'Target GPA FAQs',
    title: 'Target GPA questions',
    description: 'How required averages are solved, when targets are impossible, and what retakes do to the math.',
    ctaText: 'Plan your target GPA',
  },
  related: [
      { path: '/blog/how-to-raise-your-gpa/', label: 'How to raise your GPA', blurb: 'Required term GPA and a realistic recovery timeline.' },
    { path: '/semester-gpa-calculator/', label: 'Semester GPA calculator', blurb: 'One term of courses, grades and credits.' },
    { path: '/cumulative-gpa-calculator/', label: 'Cumulative GPA calculator', blurb: 'Where your GPA stands across every term.' },
    { path: '/weighted-gpa-calculator/', label: 'Weighted GPA calculator', blurb: 'Honors, AP and IB bonus points included.' },
    { path: '/college-gpa-calculator/', label: 'College GPA calculator', blurb: 'Credit-weighted GPA for college courses.' },
    { path: '/gpa-converter/', label: 'GPA converter', blurb: 'SGPA, CGPA, percentage and 4.0 GPA in one place.' },
    { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Combine weighted categories into a course grade.' },
    { path: '/gpa-calculator/', label: 'GPA calculator', blurb: 'Current GPA from your course list and credits.' },
  ],
};

/* ---------------- (b) Quiz grade calculator ---------------- */

const quizQuestions = 20;
const quizWrong = 3;
const quizEx = calculateTestGrade({ earned: quizQuestions - quizWrong, possible: quizQuestions });
const quizLetter = percentToLetter(quizEx.percent, SCALE_STANDARD).letter;
const quizWorthRows: string[][] = [5, 10, 15, 20].map((n) => [
  `${n}`,
  `${roundTo(100 / n, 1)}%`,
  `${Math.floor((n * 10) / 100)}`,
  `${Math.floor((n * 20) / 100)}`,
]);

const quizPage: ToolPageEntry = {
  slug: 'quiz-grade-calculator',
  path: '/quiz-grade-calculator/',
  navLabel: 'Quiz grade calculator',
  h1: 'Quiz Grade Calculator',
  title: 'Quiz Grade Calculator — Quick Quiz Scores & Percent',
  metaDescription:
    'Free quiz grade calculator for quizzes of 5–20 questions: enter the questions and misses to get the percent, letter grade and how many more you can miss.',
  badge: 'Quizzes',
  intro:
    'A quiz is a small test, and small tests punish every miss: one wrong answer on a 10-question quiz costs 10 points, while the same miss on a.',
  keywords: [
    'quiz grade calculator',
    'quiz score calculator',
    'quiz percentage calculator',
    'how to grade a quiz',
    'quiz grade percentage',
    'grade a quiz',
  ],
  featureList: [
    'Percent and letter grade from questions and misses',
    'Miss allowance for every grade boundary',
    'Per-question value shown for any quiz size',
    'Standard and plus/minus scales',
    'Half-credit misses as 0.5 wrong',
  ],
  lookupTables: [
    {
      heading: 'What each question is worth on a 5–20 question quiz',
      intro: 'Short quizzes punish every miss: one wrong answer costs more when there are fewer questions.',
      columns: ['Questions', 'Each question worth', 'Most misses for an A', 'Most misses for a B'],
      rows: quizWorthRows,
    },
  ],
  sections: [
    {
      heading: 'How a quiz grade is worked out',
      paragraphs: [
        'Count the correct answers, divide by the number of questions, and multiply by 100. On a 20-question quiz with 3 wrong, that is 17 ÷ 20 × 100 = 85%..',
        'The same division gives the value of one question: 100 ÷ number of questions. On a 20-question quiz each.',
      ],
    },
    {
      heading: 'How many can I miss for each grade?',
      paragraphs: [
        'The allowance table under the calculator answers this for every boundary at once. The rule behind it is simple: the most questions you can miss for a.',
        `On a ${quizQuestions}-question quiz the allowances are: A, at most ${Math.floor((quizQuestions * 10) / 100)} wrong; B, at most ${Math.floor((quizQuestions * 20) / 100)}; C, at most ${Math.floor((quizQuestions * 30) / 100)}; D, at most ${Math.floor((quizQuestions * 40) / 100)}. Change the quiz size above and the whole table recomputes.`,
      ],
    },
    {
      heading: 'Why small quizzes swing grades',
      paragraphs: [
        'A quiz grade is a coarse measurement: with only 10 questions there are just 11 possible scores, and each miss moves the result a full letter step in.',
        'Teachers handle this by weighting quizzes lightly, dropping the lowest quiz, or averaging several quizzes before the score counts. If your syllabus.',
      ],
    },
    {
      heading: 'Partial credit on quizzes',
      paragraphs: [
        'A half-credit answer is half a miss: enter 0.5 in the missed field for each question that earned half marks..',
        'If your teacher awards partial credit per question rather than per quiz, add the partial points together.',
      ],
    },
    {
      heading: 'Exit tickets, pop quizzes and retake planning',
      paragraphs: [
        'An exit ticket with four prompts is really a confidence check, not a measurement: each prompt carries 25 points, so one shaky answer drops the result.',
        'After a pop quiz, the useful number is the recovery path. If quizzes together carry 10% of the course and one 60% result sits among four 90% results.',
      ],
    },
    {
      heading: 'Common quiz-grading mistakes',
      paragraphs: [
        'Entering correct answers where misses belong is the classic slip: 3 correct on a 20-question quiz is 15%, not the 85% that 3 wrong gives. Check which.',
        'Blank answers count as wrong unless your teacher excuses them, and a dropped question leaves the denominator.',
      ],
    },
  ],
  example: {
    heading: `Worked example: ${quizWrong} wrong on a ${quizQuestions}-question quiz`,
    scenario: `A ${quizQuestions}-question quiz with ${quizWrong} wrong answers, graded on the standard scale.`,
    rows: [
      { label: 'Correct answers', value: `${quizQuestions - quizWrong} of ${quizQuestions}` },
      { label: 'Percentage', value: `${roundTo(quizEx.percent, 1)}%` },
      { label: 'Letter grade', value: quizLetter },
      { label: 'Each question worth', value: `${roundTo(100 / quizQuestions, 1)}%` },
      { label: 'Most misses still an A', value: `${Math.floor((quizQuestions * 10) / 100)} wrong (90%)` },
    ],
    takeaway: `Three misses on a ${quizQuestions}-question quiz cost ${quizWrong * (100 / quizQuestions)} points, landing at ${roundTo(quizEx.percent, 1)}% — a ${quizLetter}. One fewer miss would have reached 90% and an A.`,
  },
  faqs: [
    {
      question: 'How do I grade a quiz fast?',
      answer:
        'Count the wrong answers, subtract from the number of questions, divide by the number of questions and multiply by 100. On a 20-question quiz, 3 wrong.',
    },
    {
      question: 'What is 17 out of 20 as a grade?',
      answer:
        '17 out of 20 is 85%, which is a B on the standard A–F scale and a B on the plus/minus scale. Each question on.',
    },
    {
      question: 'How many questions can I miss on a 10-question quiz and still get an A?',
      answer:
        'One. Each question is worth 10%, so 9 out of 10 is 90%, exactly the A cutoff on the standard scale, and 8 out.',
    },
    {
      question: 'Do quizzes count as much as tests?',
      answer:
        'Almost never. A syllabus usually weights quizzes far below tests — for example, all quizzes together might be worth 20% of the course grade while.',
    },
    {
      question: 'How do I handle half credit on a quiz?',
      answer:
        'Enter each half-credit answer as 0.5 missed. Two half-credit answers equal one full miss. Add the partial.',
    },
    {
      question: 'What is a good quiz score?',
      answer:
        'There is no universal number: it depends on your scale and on how the quiz is weighted. As a rough guide, 90% and above is an A, 80–89% a B, and.',
    },
  ],
  faqHeading: {
    eyebrow: 'Quiz grade FAQs',
    title: 'Quiz grade questions',
    description: 'How quiz scores are computed, what each miss costs, and how partial credit works.',
    ctaText: 'Grade a quiz',
  },
  related: [
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Points-based grading for tests of any size.' },
    { path: '/grading-scale/', label: 'Grading scale charts', blurb: 'Score charts for tests of 5 to 100 questions.' },
    { path: '/how-many-questions-can-i-miss/', label: 'How many can I miss', blurb: 'Miss allowances for every test size.' },
    { path: '/category-grade-calculator/', label: 'Category grade calculator', blurb: 'Turn quiz, homework and test scores into a course grade.' },
    { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Combine weighted categories into a course grade.' },
    { path: '/drop-lowest-score-calculator/', label: 'Drop lowest score calculator', blurb: 'Quiz average after the lowest score is dropped.' },
  ],
};

/* ---------------- (c) Assignment grade calculator (late penalty + extra credit) ---------------- */

const asgEx = calculateTestGrade({ earned: 45, possible: 50, bonus: 3, penalty: 5 });
const asgPlain = calculateTestGrade({ earned: 45, possible: 50 });
const asgLetter = percentToLetter(asgEx.percent, SCALE_STANDARD).letter;
const asgPlainLetter = percentToLetter(asgPlain.percent, SCALE_STANDARD).letter;

const assignmentPage: ToolPageEntry = {
  slug: 'assignment-grade-calculator',
  path: '/assignment-grade-calculator/',
  navLabel: 'Assignment grade calculator',
  h1: 'Assignment Grade Calculator',
  title: 'Assignment Grade Calculator — Late & Extra Credit',
  metaDescription:
    'Free assignment grade calculator: grade points-based assignments with late penalties and extra credit, and see the percent and letter grade instantly.',
  badge: 'Assignments',
  intro:
    'Assignments are rarely graded on raw points alone: a late penalty comes off, extra credit goes on, and the order of those two adjustments confuses.',
  keywords: [
    'assignment grade calculator',
    'assignment score calculator',
    'grade an assignment',
    'assignment percentage calculator',
    'assignment late deduction',
    'extra credit assignment',
  ],
  featureList: [
    'Points earned and points possible, any assignment size',
    'Late penalties subtracted before dividing',
    'Extra credit added, with or without a 100% cap',
    'Percent and letter grade on standard and plus/minus scales',
    'Score with and without adjustments, side by side',
  ],
  sections: [
    {
      heading: 'Points, penalties and bonus: the three inputs',
      paragraphs: [
        'The whole calculation is one line: adjusted points = points earned − late penalty + extra credit, and the percent is adjusted points ÷ points.',
        'The order of the penalty and the bonus does not change the answer, because both are additions and subtractions on the same total. Teachers who apply.',
      ],
    },
    {
      heading: 'Late policies teachers actually use',
      paragraphs: [
        'The most common policies are a fixed points deduction per day late, a percentage taken off the earned score, and a zero after a final deadline. A.',
        'Whichever policy applies, convert it to points before dividing. A "10% off" penalty on a 45 out of 50 means 4.5 points off, giving 40.5 out of 50, or.',
      ],
    },
    {
      heading: 'Extra credit without confusion',
      paragraphs: [
        'Extra credit usually adds to the points earned while the points possible stay fixed, which is how a score can pass 100%. Whether the gradebook keeps.',
        'Extra credit also changes averages unevenly. Three bonus points on a 20-point assignment are worth 15 percentage points; the same three points on a.',
      ],
    },
    {
      heading: 'From assignment grade to course grade',
      paragraphs: [
        'One assignment grade is only an input to the course grade. Assignments usually sit inside a category — homework, for example — and the category has a.',
        'The category grade calculator does exactly that step: enter each category’s average and its syllabus weight, and it returns the course grade. The.',
      ],
    },
    {
      heading: 'Common assignment-grading mistakes',
      paragraphs: [
        'Subtracting a percent penalty from the percent instead of from the points: 10% off a 90% assignment is 81% (0.90 × 90), not 80%. Teachers who say “10.',
        'A zero for missing work is not the same as an excused absence. The zero enters the category average with its full points possible; the excused item.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: 45 out of 50, late penalty, extra credit',
    scenario: 'An assignment worth 50 points: the student earns 45, loses 5 points for lateness, and gains 3 bonus points.',
    rows: [
      { label: 'Points without adjustments', value: `45 of 50 (${roundTo(asgPlain.percent, 1)}%, ${asgPlainLetter})` },
      { label: 'Points after penalty and bonus', value: `${asgEx.adjustedEarned} of 50` },
      { label: 'Percentage with adjustments', value: `${roundTo(asgEx.percent, 1)}%` },
      { label: 'Letter grade (standard scale)', value: asgLetter },
    ],
    takeaway: `The penalty and bonus together move the score from ${roundTo(asgPlain.percent, 1)}% (${asgPlainLetter}) to ${roundTo(asgEx.percent, 1)}% (${asgLetter}). The net change is −2 points, which is why the letter drops even though bonus points were earned.`,
  },
  faqs: [
    {
      question: 'How do I apply a late penalty to an assignment grade?',
      answer:
        'Convert the penalty to points, subtract it from the points earned, and then divide by the points possible. A 5-point penalty on 45 out of 50 gives 40.',
    },
    {
      question: 'Is extra credit added before or after the late penalty?',
      answer:
        'It makes no difference to the result. Adjusted points equal points earned minus the penalty plus the bonus, and addition and subtraction in any order.',
    },
    {
      question: 'Can an assignment grade exceed 100%?',
      answer:
        'Yes, when extra credit is added without raising the points possible. A 50 out of 50 plus 5 bonus points is 110% before any cap. Many gradebooks cap.',
    },
    {
      question: 'What if the assignment is graded with a rubric, not questions?',
      answer:
        'Use the rubric points as the points: points earned is the rubric total awarded, points possible is the rubric maximum. A rubric worth 24 points with.',
    },
    {
      question: 'How do I convert an assignment score to a letter grade?',
      answer:
        'Divide points earned by points possible and multiply by 100, apply any penalty and bonus first, then compare with your scale. On the standard scale.',
    },
    {
      question: 'What happens if I hand work in during a grace period?',
      answer:
        'A grace period means the work counts as on time, so no penalty applies at all. If the work arrives after the grace period ends, the late policy.',
    },
  ],
  faqHeading: {
    eyebrow: 'Assignment grade FAQs',
    title: 'Assignment grade questions',
    description: 'Late penalties, extra credit, rubric points, and what grace periods actually mean.',
    ctaText: 'Grade an assignment',
  },
  related: [
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Percentage and letter for one test, with bonus points.' },
    { path: '/points-grade-calculator/', label: 'Points grade calculator', blurb: 'Any points score as a percent and letter.' },
    { path: '/category-grade-calculator/', label: 'Category grade calculator', blurb: 'Combine assignments into a course grade by category.' },
    { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Combine weighted categories into a course grade.' },
    { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: 'Percent, letter and GPA points on common scales.' },
    { path: '/late-penalty-calculator/', label: 'Late penalty calculator', blurb: 'Model a per-day late policy with grace, cap and floor.' },
    { path: '/rubric-calculator/', label: 'Rubric calculator', blurb: 'Weighted criteria and level conversions for rubric work.' },
  ],
};

/* ---------------- (d) Points grade calculator ---------------- */

const ptsEx = calculateTestGrade({ earned: 137, possible: 160 });
const ptsLetter = percentToLetter(ptsEx.percent, SCALE_STANDARD).letter;
const ptsForA = Math.ceil(0.9 * 160);

const pointsPage: ToolPageEntry = {
  slug: 'points-grade-calculator',
  path: '/points-grade-calculator/',
  navLabel: 'Points grade calculator',
  h1: 'Points Grade Calculator',
  title: 'Points Grade Calculator — Points Earned vs Possible',
  metaDescription:
    'Free points grade calculator: enter points earned and points possible to get the percentage, letter grade and the points needed for the next grade up.',
  badge: 'Points based',
  intro:
    'Most gradebooks think in points, not percents: an assignment is 137 out of 160, a project is 88 out of 100, and the percent is something you work out.',
  keywords: [
    'points grade calculator',
    'grade calculator by points',
    'points to grade calculator',
    'points to percentage calculator',
    'score to grade calculator',
    'points earned calculator',
  ],
  featureList: [
    'Percent and letter grade from any points values',
    'Points needed for A, B, C and D on any total',
    'Standard and plus/minus letter scales',
    'Bonus points and penalties included',
    'Works for tests, assignments and projects alike',
  ],
  sections: [
    {
      heading: 'Points to percent: the one formula',
      paragraphs: [
        'Percent = points earned ÷ points possible × 100. That is the entire conversion, and it works for any total.',
        'The formula also runs backwards. To find the points needed for a target percent, multiply the target by the.',
      ],
    },
    {
      heading: 'Points needed for the next grade',
      paragraphs: [
        'A points total makes the next grade concrete in a way a percent does not. "You need 7 more points" is a plan; "you need 4.4% more" is not. The table.',
        `On a 160-point total, an A starts at ${ptsForA} points. A student at 137 points is ${ptsForA - 137} points short — one strong answer, or a few partial-credit points, depending on how the work is marked.`,
      ],
    },
    {
      heading: 'Why points beat percentages for grading',
      paragraphs: [
        'Percentages hide size. A 90% on a 10-point quiz and a 90% on a 200-point exam look identical, but the exam result rests on twenty times as much.',
        'Points also make combining work honest. Adding two percents and averaging them treats a quiz and an exam as.',
      ],
    },
    {
      heading: 'Points versus percent in gradebooks',
      paragraphs: [
        'If your gradebook shows a percent but asks for points, enter the points: the percent is computed from them, and rounding the percent first can shift.',
        'When a gradebook shows only a letter, work backwards through the scale’s cutoff. A B on the standard scale means the percent was somewhere from 80%.',
      ],
    },
    {
      heading: 'Common points-grading mistakes',
      paragraphs: [
        'Averaging percents from unequal totals: 9 out of 10 (90%) and 30 out of 50 (60%) average 75% as percents but pool to 39 out of 60, or 65%. If every.',
        'Rounding the percent before reading the letter is the other frequent slip. 143 out of 160 is 89.375%, a B on the standard scale, even though it.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: 137 out of 160 points',
    scenario: 'A project worth 160 points, graded on the standard scale.',
    rows: [
      { label: 'Percentage', value: `${roundTo(ptsEx.percent, 1)}%` },
      { label: 'Letter grade', value: ptsLetter },
      { label: 'Points needed for an A (90%)', value: `${ptsForA} points` },
      { label: 'Points short of an A', value: `${ptsForA - 137} points` },
    ],
    takeaway: `137 out of 160 is ${roundTo(ptsEx.percent, 1)}%, a ${ptsLetter}. Seven more points would have reached ${ptsForA}, the 90% cutoff for an A — a concrete target for revision or partial credit.`,
  },
  faqs: [
    {
      question: 'How do I convert points to a grade?',
      answer:
        'Divide the points earned by the points possible and multiply by 100, then match the percent to your scale..',
    },
    {
      question: 'What is 137 out of 160 as a percentage?',
      answer:
        '137 ÷ 160 × 100 = 85.6% (85.625% before rounding). On the standard scale that is a B, and on the plus/minus.',
    },
    {
      question: 'How many points do I need for an A?',
      answer:
        'Multiply the A cutoff by the points possible and round up to a whole point. For 90% on a 160-point total that is 0.90 × 160 = 144 points. On a.',
    },
    {
      question: 'Are points or percentages better for grading?',
      answer:
        'Points, for combining work: they preserve the size of each piece, so a 200-point exam correctly outweighs a 10-point quiz. Percentages are better for.',
    },
    {
      question: 'How do I add points across assignments?',
      answer:
        'Add all the points earned together and all the points possible together, then divide. Three assignments of 45/50, 38/40 and 90/100 total 173 earned.',
    },
    {
      question: 'What if my points total is not a round number?',
      answer:
        'The formula does not care: divide earned by possible and multiply by 100 whatever the total is. 73 out of 87 is 83.9%, and 29 out of 34 is 85.3%..',
    },
  ],
  faqHeading: {
    eyebrow: 'Points grade FAQs',
    title: 'Points grade questions',
    description: 'Converting points to percent and letter, points needed per grade, and combining assignments.',
    ctaText: 'Convert points to a grade',
  },
  related: [
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'The general version: any test, any size, with bonus points.' },
    { path: '/quiz-grade-calculator/', label: 'Quiz grade calculator', blurb: 'Question-count grading for quizzes.' },
    { path: '/assignment-grade-calculator/', label: 'Assignment grade calculator', blurb: 'Late penalties and extra credit included.' },
    { path: '/letter-grade-calculator/', label: 'Letter grade calculator', blurb: 'Percent, letter and GPA points on common scales.' },
    { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'Curve a set of points-based scores five ways.' },
    { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Combine category percents into a course grade.' },
  ],
};

/* ---------------- (e) Category grade calculator ---------------- */

const catRows = [
  { name: 'Homework', score: 85, weight: 20 },
  { name: 'Quizzes', score: 90, weight: 30 },
  { name: 'Tests', score: 78, weight: 50 },
];
const catTotal = catRows.reduce((a, r) => a + (r.score * r.weight) / 100, 0);
const catLetter = percentToLetter(catTotal, SCALE_STANDARD).letter;

const categoryPage: ToolPageEntry = {
  slug: 'category-grade-calculator',
  path: '/category-grade-calculator/',
  navLabel: 'Category grade calculator',
  h1: 'Category Grade Calculator',
  title: 'Category Grade Calculator — Grade Inside a Category',
  metaDescription:
    'Free category grade calculator: average the work inside homework, quiz or test categories, apply each syllabus weight, and see every contribution in points.',
  badge: 'Weighted categories',
  intro:
    'A category grade is the average inside one syllabus bucket — all homework, all quizzes, all tests — before that bucket’s weight is applied. Build.',
  keywords: [
    'category grade calculator',
    'weighted grade calculator',
    'grade calculator with weights',
    'weighted categories calculator',
    'course grade by category',
  ],
  featureList: [
    'Course grade from weighted categories',
    'Each category’s point contribution shown',
    'Weights are relative — they need not total 100',
    'Add, remove and rename categories freely',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'How category weights work',
      paragraphs: [
        'A category grade is a weighted average: multiply each category’s average score by its weight, add the results, and divide by the total weight. With.',
        'The contribution column is what makes this useful: homework contributes 17.0 points of the 83, quizzes 27.0.',
      ],
    },
    {
      heading: 'Choosing weights that match your syllabus',
      paragraphs: [
        'Copy the weights from your syllabus exactly — do not guess them. Syllabuses differ widely: one course weights tests at 60% and homework at 10%.',
        'If your syllabus lists weights as fractions or decimals instead of percents, convert them first: a weight of.',
      ],
    },
    {
      heading: 'Several items inside one category',
      paragraphs: [
        'A category usually holds several pieces of work: five quizzes, say, or eight homework sets. Average those pieces first — total points earned over.',
        'Averaging by points, not by percents, is what keeps the category honest. Five quizzes worth 10 points each and one worth 50 should not count equally.',
      ],
    },
    {
      heading: 'Weights that do not add to 100',
      paragraphs: [
        'Weights are relative, so a set that totals 90 or 110 works exactly like one that totals 100: the calculator divides by the total weight you entered..',
        'That also means a missing category does not break the calculation — it rescales the rest. If a category has no scores yet, leave it out rather than.',
      ],
    },
    {
      heading: 'Inside one category: pooled points or equal percents?',
      paragraphs: [
        'Two quizzes, 9 out of 10 (90%) and 30 out of 50 (60%), give different category averages under the two common rules. Pooling points gives 39 ÷ 60 =.',
        'This is the step students most often skip: entering a category average guessed from memory instead of built from its items. Build the average first.',
      ],
    },
    {
      heading: 'Dropped, excused and zero scores inside a category',
      paragraphs: [
        'Apply category rules before averaging. A dropped lowest score is removed from both the points earned and the points possible. An excused absence is.',
        'Extra credit inside a category raises that category average, sometimes past 100%, and the weight then decides how much of that bonus reaches the.',
      ],
    },
    {
      heading: 'Common Weighted Grade Mistakes',
      paragraphs: [],
      bullets: [
        'Adding raw points from different categories as if every point counted the same.',
        'Typing a weight as a whole number in the formula (20 instead of 0.20).',
        'Rounding each category before adding, which can move the final result across a letter cutoff.',
        'Forgetting that extra credit and dropped scores change a category average before it is weighted.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: homework, quizzes and tests',
    scenario: 'A course with three categories: homework averaging 85% at weight 20, quizzes at 90% at weight 30, tests at 78% at weight 50.',
    rows: [
      ...catRows.map((r) => ({
        label: `${r.name}: ${r.score}% × weight ${r.weight}`,
        value: `${roundTo((r.score * r.weight) / 100, 1)} points`,
      })),
      { label: 'Course grade', value: `${roundTo(catTotal, 1)}% (${catLetter})` },
    ],
    takeaway: `Tests dominate this course: at weight 50 they contribute ${roundTo((78 * 50) / 100, 1)} of the ${roundTo(catTotal, 1)} points. Raising the test average by 5 points would lift the course grade by 2.5 points; the same improvement in homework would lift it by only 1.0.`,
  },
  faqs: [
    {
      question: 'How do I calculate a grade with categories?',
      answer:
        'Average the work inside each category, multiply each category average by its syllabus weight, add those products, and divide by the total weight..',
    },
    {
      question: 'What if my weights add to 90, not 100?',
      answer:
        'Nothing breaks: weights are relative, so the calculator divides by the total weight you entered. Weights of 20, 30 and 40 give the same course grade.',
    },
    {
      question: 'Should homework count as much as tests?',
      answer:
        'Your syllabus decides, not this calculator. Most syllabuses weight tests and exams above homework, because exams measure the material under.',
    },
    {
      question: 'How do I average several quizzes into one category?',
      answer:
        'Add the points earned across all the quizzes and divide by the total points possible across them. Five 10-point quizzes and one 50-point quiz total.',
    },
    {
      question: 'What is the difference between category grades and weighted GPA?',
      answer:
        'A category grade is a course percent built from weighted categories of work. A weighted GPA is a grade-point average across courses, where harder.',
    },
    {
      question: 'What if a category has no grades yet?',
      answer:
        'Leave it out. An empty category entered as zero drags the average down as if the work were failed, which it is not. Omitting it rescales the.',
    },
    {
      question: 'Should I pool points or average percents inside a category?',
      answer:
        'Follow your syllabus or gradebook setting. Pooling points (39 of 60 = 65.0% for quizzes of 9/10 and 30/50) weights longer items more; averaging.',
    },
    {
      question: 'How does a dropped lowest score change a category average?',
      answer:
        'Remove the dropped item from both points earned and points possible, then average what remains. Quizzes of.',
    },
    {
      question: 'What is the difference between this page and the weighted grade calculator?',
      answer:
        'This page focuses on building each category average correctly — pooled points, drops, excused work — and shows each category’s contribution. The.',
    },
    {
      question: 'Can a category average go above 100%?',
      answer:
        'Yes, when extra credit is added inside the category without raising its points possible. Whether the.',
    },
  ],
  faqHeading: {
    eyebrow: 'Category grade FAQs',
    title: 'Category grade questions',
    description: 'How category weights work, what to do with missing categories, and how categories differ from GPA.',
    ctaText: 'Build a category grade',
  },
  related: [
      { path: '/blog/how-to-calculate-grades-in-canvas/', label: 'Grades in Canvas', blurb: 'Assignment-group weighting in a real LMS.' },
    { path: '/grade-calculator/', label: 'Weighted grade calculator', blurb: 'Combine weighted categories into a course grade.' },
    { path: '/weighted-gpa-calculator/', label: 'Weighted GPA calculator', blurb: 'Honors, AP and IB bonus points included.' },
    { path: '/assignment-grade-calculator/', label: 'Assignment grade calculator', blurb: 'Late penalties and extra credit included.' },
    { path: '/average-grade-calculator/', label: 'Average grade calculator', blurb: 'Equal-weight mean and median of a score list.' },
    { path: '/drop-lowest-score-calculator/', label: 'Drop lowest score calculator', blurb: 'Category average after the lowest score is removed.' },
    { path: '/final-grade-planner/', label: 'Final grade planner', blurb: 'What each final exam needs across all classes.' },
    { path: '/target-gpa-calculator/', label: 'Target GPA calculator', blurb: 'Plan the GPA your remaining credits must average.' },
    { path: '/blog/easy-grade-calculator-guide/', label: 'Easy grade calculator guide', blurb: 'The full guide to grade formulas, half points and what-if planning.' },
  ],
};

/* ---------------- (f) GPA converter hub: SGPA, CGPA, percentage, 4.0 GPA ---------------- */

const convSgpa = 8.2;
const convPct = roundTo(convSgpa * 10, 2);
const convGpa = roundTo(convPct / 25, 2);

const converterPage: ToolPageEntry = {
  slug: 'gpa-converter',
  path: '/gpa-converter/',
  navLabel: 'GPA converter',
  h1: 'GPA Converter — SGPA, CGPA, Percentage & 4.0 GPA',
  title: 'GPA Converter — SGPA to Percentage, CGPA & 4.0 GPA',
  metaDescription:
    'GPA converter with every formula shown: SGPA 8.2 is 82%, which is a 3.28 GPA. Convert SGPA, CGPA, percentage and 4.0 or 5.0 GPA in both directions, free.',
  badge: 'All conversions',
  intro:
    'This GPA converter moves one result between SGPA, CGPA, percentage and 4.0 GPA with the formula shown each time: SGPA 8.2 is 82%, and 82% is a 3.28.',
  keywords: [
    'gpa converter',
    'sgpa to percentage converter',
    'percentage to gpa converter',
    'gpa to percentage converter',
    'convert gpa scales',
    '5.0 gpa to 4.0 gpa converter',
  ],
  featureList: [
    'SGPA to percentage (×10)',
    'Percentage to 4.0 GPA (÷25)',
    '4.0 GPA to percentage (×25)',
    'CGPA to percentage (×10 or ×9.5)',
    'Every formula shown next to its result',
  ],
  sections: [
    {
      heading: 'The four conversions on this page',
      paragraphs: [
        'SGPA to percentage multiplies by 10: an SGPA of 8.2 is 82%. Percentage to 4.0 GPA divides by 25: 82% is 3.28. GPA to percentage multiplies by 25: a.',
        'These are straight-line conversions: they assume each GPA point is worth the same number of percentage points.',
      ],
    },
    {
      heading: 'Why universities disagree',
      paragraphs: [
        'A university’s ordinance is the only conversion that counts for its own students. One university multiplies CGPA by 10, another by 9.5, a third uses.',
        'That is why this site carries one verified page per university with that university’s own formula, and why this hub links to them. Use the generic.',
      ],
    },
    {
      heading: 'Which direction do application forms want?',
      paragraphs: [
        'Read the form, not the habit. Job portals in India usually ask for percentage; universities abroad usually ask for GPA on a 4.0 scale; Indian.',
        'When a form gives no scale at all, write the number with its scale attached: "82% (SGPA 8.2, 10-point.',
      ],
    },
    {
      heading: 'Common mistakes: weighted GPA, pass/fail and repeats',
      paragraphs: [
        'A weighted high-school GPA above 4.0 does not convert to an unweighted GPA by proportion: a 4.50 weighted figure scaled to 3.60 says nothing about.',
        'Scale labels prevent most of the rest. A 3.28 on a 4.0 scale, an 8.2 SGPA and 82% can describe the same record, but a bare 8.2 on a form that.',
      ],
    },
    {
      heading: 'Rounding: how many decimals?',
      paragraphs: [
        'Convert from the unrounded value, then round the answer to two decimals. Rounding the SGPA first — 8.24 down to 8.2 — and then converting throws away.',
        'Two decimals are the usual standard for converted results: 82.00%, 3.28 GPA. More decimals look precise but.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: SGPA 8.2, three directions',
    scenario: `One value carried through three conversions: SGPA ${convSgpa.toFixed(1)} on a 10-point scale.`,
    rows: [
      { label: 'SGPA to percentage (×10)', value: `${convPct.toFixed(2)}%` },
      { label: 'Percentage to 4.0 GPA (÷25)', value: convGpa.toFixed(2) },
      { label: 'GPA back to percentage (×25)', value: `${roundTo(convGpa * 25, 2).toFixed(2)}%` },
    ],
    takeaway: `The round trip returns exactly to ${convPct.toFixed(2)}% here, because 82 ÷ 25 = 3.28 exactly. That is not guaranteed: convert from unrounded values, or rounding at each step compounds — 82.4% becomes 3.30 GPA, and back again 82.50%. Round once, at the end.`,
  },
  sectionsAfterExample: [
    {
      heading: 'The 5.0 scale: convert it to percentage and 4.0 GPA',
      paragraphs: [
        'The four conversions above cover the 10.0 and 4.0 scales. The 5.0 scale — the scale US high schools use for weighted GPAs, where an A in an honors or.',
      ],
      table: {
        columns: ['5.0-scale GPA', 'Percentage (×20)', '4.0-scale GPA (÷5 × 4)'],
        rows: [
          ['4.15', '83.00%', '3.32'],
          ['4.50', '90.00%', '3.60'],
        ],
      },
      paragraphsAfterTable: [
        'A 4.15 on a 5.0 scale is 83.00% (4.15 × 20) and 3.32 on a 4.0 scale (4.15 ÷ 5 × 4). A 4.50 is 90.00% and 3.60. These are straight-line estimates.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How do I convert SGPA to percentage?',
      answer:
        'Multiply the SGPA by 10 on the standard pattern: SGPA 8.2 is 82%. That is the generic conversion. If your university publishes its own formula, use.',
    },
    {
      question: 'How do I convert percentage to GPA on a 4.0 scale?',
      answer:
        'Divide the percentage by 25: 82% is 3.28 on a 4.0 scale, and 90% is 3.60. This is a linear conversion, so it treats every percentage point as worth.',
    },
    {
      question: 'Is SGPA to percentage always ×10?',
      answer:
        'No. ×10 is the standard pattern, but the CBSE pattern uses ×9.5, and several universities use piecewise formulas with different multipliers in.',
    },
    {
      question: 'What is the difference between SGPA and CGPA?',
      answer:
        'SGPA is the grade point average for one semester; CGPA is the cumulative average across all semesters so far, credit-weighted. One semester’s SGPA.',
    },
    {
      question: 'How do I convert CGPA to GPA?',
      answer:
        'On a linear estimate, divide the 10-point CGPA by 10 and multiply by 4: CGPA 8.2 is roughly 3.28 on a 4.0 scale. This is the same arithmetic as.',
    },
    {
      question: 'Should I round my SGPA before converting?',
      answer:
        'No — convert from the unrounded value and round only the answer, to two decimals. Rounding 8.24 down to 8.2 first loses 0.4 percentage points before.',
    },
    {
      question: 'What percentage is a 2.0 GPA?',
      answer:
        '50.00%. On a 4.0 scale each grade point is worth 25 percentage points, so 2.00 × 25 = 50.00%. A 2.0 GPA is a.',
    },
    {
      question: 'How do I convert a 5.0 GPA to a 4.0 GPA?',
      answer:
        'Divide by 5 and multiply by 4. A 4.15 on a 5.0 scale is 3.32 on a 4.0 scale (4.15 ÷ 5 × 4), and a 4.50 is 3.60. The same step gives the percentage.',
    },
  ],
  faqHeading: {
    eyebrow: 'GPA converter FAQs',
    title: 'GPA converter questions',
    description: 'SGPA, CGPA, percentage and 4.0 GPA conversions, and when a university formula overrules them.',
    ctaText: 'Convert a GPA',
  },
  related: [
    { path: '/cgpa-to-percentage-calculator/', label: 'CGPA to percentage calculator', blurb: 'Every university and scale in one converter.' },
    { path: '/cgpa-to-percentage/vtu/', label: 'VTU CGPA to %', blurb: 'Visvesvaraya Technological University formula.' },
    { path: '/cgpa-to-percentage/mumbai-university/', label: 'Mumbai University CGPA to %', blurb: 'University of Mumbai formula.' },
    { path: '/cgpa-to-percentage/makaut/', label: 'MAKAUT CGPA to %', blurb: 'Maulana Abul Kalam Azad University formula.' },
    { path: '/cgpa-to-percentage/gtu/', label: 'GTU CGPA to %', blurb: 'Gujarat Technological University formula.' },
    { path: '/cgpa-to-percentage/sppu/', label: 'SPPU CGPA to %', blurb: 'Savitribai Phule Pune University formula.' },
    { path: '/gpa-to-letter-grade/', label: 'GPA to letter grade', blurb: 'Convert a GPA back to its letter grade.' },
    { path: '/college-gpa-calculator/', label: 'College GPA calculator', blurb: 'Credit-weighted GPA for college courses.' },
    { path: '/target-gpa-calculator/', label: 'Target GPA calculator', blurb: 'Plan the GPA your remaining credits must average.' },
  ],
};

export const COMPETITOR_GAP_PAGES: ToolPageEntry[] = [targetGpaPage, quizPage, assignmentPage, pointsPage, categoryPage, converterPage];
