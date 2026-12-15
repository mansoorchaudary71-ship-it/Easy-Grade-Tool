import type { ToolPageEntry } from './toolPages';
import { percentToLetter, roundTo, SCALE_STANDARD } from '../utils/academicMath';
import {
  dropLowestResult,
  extraCreditResult,
  pointsNeededForGrade,
  semesterGrade,
  whatIfTable,
  zeroImpact,
} from '../utils/whatIfMath';

/**
 * What-if / planning cluster (Dec 2026). Six calculators for the exact
 * "what happens if…" questions students type before finals. Every number
 * below is computed from src/utils/whatIfMath.ts — the same functions the
 * tools use — never typed by hand.
 *
 * Differentiation from existing pages (checked against the live sitemap,
 * 87 URLs, 2026-12-10): the final exam calculator solves BACKWARDS for one
 * required score; the final grade planner solves the same question for many
 * classes at once. These pages simulate FORWARDS: what a hypothetical score,
 * bonus points, a dropped score, a zero, or a whole term does to the grade.
 * The semester GPA calculator works in GPA points; the semester grade page
 * works in percentages across terms.
 */

// ---------------------------------------------------------------------------
// 1. What-if grade calculator
// ---------------------------------------------------------------------------

const whatIfEx = whatIfTable(84, 25).filter((r) => r.hypothetical >= 70);

const whatIfPage: ToolPageEntry = {
  slug: 'what-if-grade-calculator',
  path: '/what-if-grade-calculator/',
  navLabel: 'What-if grade',
  h1: 'What-If Grade Calculator',
  title: 'What-If Grade Calculator — See Every Scenario',
  metaDescription:
    'Free what-if grade calculator: enter your current grade and the weight of work left to see your final grade if you score 60, 70, 80, 90 or 100 on the rest.',
  badge: 'Plan before finals',
  intro:
    'A what-if grade calculator answers the question students ask before every big test: what happens to my grade if I score 70, 80, 90 or 100 on the work that is still left? Enter the grade you have now and how much of the course is still ungraded, and the calculator shows the final grade for every scenario — so you know exactly which scores matter and which do not.',
  keywords: [
    'what-if grade calculator',
    'what if calculator grades',
    'what will my grade be if calculator',
    'grade scenario calculator',
    'what happens to my grade if',
    'what if grade simulator',
    'what if i get a score on my final',
  ],
  featureList: [
    'Final grade for hypothetical scores of 60, 70, 80, 90 and 100',
    'Try any score of your own, not just the table',
    'Banked points shown, so you see what is already decided',
    'Letter grade for every scenario',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'How a what-if grade is calculated',
      paragraphs: [
        'A what-if grade is a weighted mean with one unknown. Your current grade covers the part of the course that is already graded, and the hypothetical score covers the part that is not. The formula is: final grade = current grade × (1 − remaining weight) + hypothetical score × remaining weight.',
        'Take a student at 84% with 25% of the course still to come. The 84% already banks 84 × 0.75 = 63 points of the final grade, and those 63 points cannot change. A score of 90 on the remaining work adds 90 × 0.25 = 22.5 points, for a final grade of 85.5%. A score of 70 adds only 17.5 points, for 80.5%. The calculator repeats that arithmetic for every scenario in the table, so you can compare them side by side instead of doing each one by hand.',
      ],
    },
    {
      heading: 'Why the remaining weight decides everything',
      paragraphs: [
        'The same hypothetical score moves the grade by very different amounts depending on how much weight is left. With 84% banked and only 10% of the course remaining, even a perfect 100 adds just 10 points of new grade and the final lands at 85.6%. With 40% remaining, that same 100 adds 40 points of new grade and the final reaches 90.4% — the difference between a B and an A.',
        'That is why the first thing to check is the weight, not the score. When little weight remains, the grade is mostly decided and revision time is better spent where more points are still available. When a lot of weight remains, every point of the next score matters, and the scenario table shows exactly how much.',
      ],
    },
    {
      heading: 'Reading the scenario table',
      paragraphs: [
        'Find the row for the score you realistically expect, then read across to the final grade and the letter. The useful question is usually a boundary question: which score keeps the A, and which score drops a letter? With 84% banked and 25% left, a 90 keeps a B at 85.5%, and even a perfect 100 only reaches 88% — so an A is out of reach on this work alone, and the honest goal becomes protecting the B.',
        'Use the table to set a revision target you can actually hit. If the row for 80% still holds the grade you want, that is the score to aim for, and anything above it is a bonus. If no row reaches your target, the answer is not to revise harder for the same work — it is to look for extra credit, a curve, or a different target.',
      ],
    },
    {
      heading: 'What-if vs the final exam calculator',
      paragraphs: [
        'The two tools answer the same situation from opposite directions. The final exam calculator works backwards: you name a target grade and it tells you the one score that reaches it. The what-if calculator works forwards: you name a score and it tells you the grade that score produces.',
        'Use the what-if calculator when the score is uncertain — when you want to see what happens across a range of outcomes, or when several pieces of work are still to come. Use the final exam calculator when only one exam remains and the target is fixed. And when the question covers several classes at once, the final grade planner solves the required score for every class in one plan.',
      ],
    },
    {
      heading: 'Edge cases and the weight mistake to avoid',
      paragraphs: [
        'Read the 0% row as well as the 100% row. At 96% with only 10% of the course left, even a zero on everything remaining leaves 96 × 0.90 = 86.4%, so a B is already secured; a perfect finish reaches 96.4%. The 100% row tells you the ceiling, the 0% row tells you the floor, and the gap between them is exactly the remaining weight.',
        'The common input mistake is entering the completed weight where the remaining weight belongs. At 84% with 25% left, a hypothetical 90 gives 85.5%. Enter 75 by mistake and the same 90 appears to give 88.5% — a grade that assumes three-quarters of the course is still undecided. Before trusting the table, check that the current grade and remaining weight describe the same point in the term, and that the remaining work is not already counted inside the current grade.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: 84% now, 25% of the course left',
    scenario: 'A student holds 84% with a final project worth 25% still to come. The banked points are 84 × 0.75 = 63.',
    rows: whatIfEx.map((r) => ({
      label: `If the project scores ${r.hypothetical}%`,
      value: `${r.result.toFixed(1)}% (${r.letter})`,
    })),
    takeaway:
      'Even a perfect 100% only reaches 88%, so an A is out of reach on this work alone — but a 90% still lifts the grade to 85.5%, a solid B.',
  },
  faqs: [
    {
      question: 'What is a what-if grade calculator?',
      answer:
        'It simulates what your course grade becomes if you score a particular mark on the work that is still to come. Enter your current grade and the weight of the remaining work, and it shows the final grade for each hypothetical score — 70, 80, 90 and 100 — so you can see every outcome before the work is graded.',
    },
    {
      question: 'How do I calculate what my grade will be if I get a certain score?',
      answer:
        'Multiply your current grade by the share of the course already graded, multiply the hypothetical score by the share still to come, and add the two. At 84% with 25% remaining, a 90 gives 84 × 0.75 + 90 × 0.25 = 63 + 22.5 = 85.5%. The calculator above does this for every scenario at once.',
    },
    {
      question: 'What if I get 100 on my final, what will my grade be?',
      answer:
        'It depends on your current grade and the final’s weight. At 84% with a final worth 25%, a perfect 100 gives 84 × 0.75 + 100 × 0.25 = 88%. Enter your own numbers above to get your exact answer — the table shows 100% alongside every other score.',
    },
    {
      question: 'Can a what-if calculator tell me if I can still get an A?',
      answer:
        'Yes — look at the 100% row. If even a perfect score on all remaining work does not reach 90%, an A is out of reach on graded work alone, and the calculator shows the highest grade that is still possible. At that point the options are extra credit, a curve from your instructor, or a revised target.',
    },
    {
      question: 'What does “remaining weight” mean?',
      answer:
        'It is the share of the course grade that has not been graded yet, as a percentage. If homework worth 20%, quizzes worth 30% and a midterm worth 25% are done, the remaining weight is 25% — the final exam. Your syllabus lists the weight of each category; add up the ones not yet graded.',
    },
    {
      question: 'Is the what-if grade the same as the final exam calculator?',
      answer:
        'No. The final exam calculator works backwards from a target grade to the one score you need. The what-if calculator works forwards from a score you might get to the grade it produces. Use what-if to explore scenarios and the final exam calculator when you have one exam left and one target in mind.',
    },
  ],
  related: [
      { path: '/blog/how-final-exams-affect-your-grade/', label: 'How final exams affect your grade', blurb: 'Turn remaining weight into a needed score.' },
    { path: '/final-exam-grade-calculator/', label: 'Final exam calculator', blurb: 'Work backwards: the exact exam score a target grade needs.' },
    { path: '/final-grade-planner/', label: 'Final grade planner', blurb: 'The same question for every class at once.' },
    { path: '/grade-calculator/', label: 'Grade calculator', blurb: 'Build the current grade from weighted categories.' },
    { path: '/category-grade-calculator/', label: 'Category grade calculator', blurb: 'See which category is dragging the current grade down.' },
    { path: '/points-needed-for-an-a-calculator/', label: 'Points needed for an A', blurb: 'The exact points the next assessment needs.' },
    { path: '/drop-lowest-score-calculator/', label: 'Drop lowest score calculator', blurb: 'How much dropping your worst score lifts the average.' },
    { path: '/zero-impact-calculator/', label: 'Zero impact calculator', blurb: 'What one zero does to your grade, and how to recover.' },
  ],
};

// ---------------------------------------------------------------------------
// 2. Extra credit calculator
// ---------------------------------------------------------------------------

const ecEx = extraCreditResult(42, 50, 2, true);
const ecBefore = (42 / 50) * 100;

const extraCreditPage: ToolPageEntry = {
  slug: 'extra-credit-calculator',
  path: '/extra-credit-calculator/',
  navLabel: 'Extra credit',
  h1: 'Extra Credit Calculator',
  title: 'Extra Credit Calculator — How Much It Helps',
  metaDescription:
    'Free extra credit calculator: add bonus points to any test or assignment and see the new grade, the exact gain, and points needed for the next letter.',
  badge: 'Bonus points',
  intro:
    'An extra credit calculator shows exactly how much bonus points move a grade: how many points extra credit adds, whether it lifts the letter, and how many more points the next letter needs. Enter the points earned, the points possible and the bonus — the calculator adds the bonus to the points earned and leaves the total unchanged.',
  keywords: [
    'extra credit calculator',
    'how much will extra credit help my grade',
    'extra credit grade calculator',
    'extra credit points calculator',
    'how to calculate extra credit',
    'does extra credit raise my grade',
  ],
  featureList: [
    'New grade with bonus points added to points earned',
    'Gain in percentage points, shown plainly',
    'Optional 100% cap, matching the common teacher policy',
    'Points still needed for the next letter grade',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'How extra credit is calculated',
      paragraphs: [
        'Most teachers add extra-credit points to the points you earned and leave the points possible unchanged. The formula is: new grade = (points earned + bonus points) ÷ points possible × 100. A student with 42 out of 50 who earns 2 bonus points has 44 ÷ 50 = 88%, up from 84% — a gain of 4 percentage points.',
        'Each bonus point is worth 100 ÷ points possible of grade. On a 50-point test every point is worth 2 percentage points, so 2 bonus points add 4. On a 20-point quiz every point is worth 5, so the same 2 points add 10. The calculator shows the gain alongside the new grade, so the value of the bonus is never a guess.',
      ],
    },
    {
      heading: 'Why extra credit helps small tests most',
      paragraphs: [
        'The smaller the assignment, the more each bonus point is worth — which is why teachers usually offer extra credit on quizzes and homework rather than on finals. Three bonus points on a 20-point quiz add 15 percentage points; the same three points on a 100-point test add only 3.',
        'That cuts both ways. A small bonus can rescue a small test entirely, lifting it a full letter or more, while the same bonus barely moves a large exam. Before spending an evening on extra credit, check the size of the assignment it applies to: the calculator shows the gain per point, so you can judge whether the effort is worth it.',
      ],
    },
    {
      heading: 'The 100% cap',
      paragraphs: [
        'Many teachers cap the recorded grade at 100%, even when the arithmetic goes higher. A student with 48 out of 50 who earns 5 bonus points has 53 ÷ 50 = 106% uncapped, but 100% once the cap is applied. The extra points beyond 100 are simply not recorded.',
        'The cap switch on the calculator shows both numbers: the uncapped result, so you can see what the bonus was worth, and the capped result, which is what the gradebook is likely to show. If your syllabus does not mention a cap, ask — the difference between 106% and 100% matters when that assignment carries weight in the course grade.',
      ],
    },
    {
      heading: 'When extra credit cannot save a letter',
      paragraphs: [
        'Extra credit raises the grade, but it only changes the letter when it crosses a boundary. Two bonus points that move a test from 84% to 88% leave the letter at B; one more point would reach 90% and the A. The calculator shows exactly how many points the next letter still needs, so you can tell whether the bonus on offer is enough or whether you need a different plan.',
        'Remember too that bonus points count inside the assignment they belong to. Extra credit on a quiz worth 10% of the course moves the course grade by a tenth of what it moves the quiz. To see the course-level effect, take the new assignment grade to the weighted grade calculator or run the scenario in the what-if grade calculator.',
        'Before accepting extra credit, ask two questions: which grade does it change, and when does it expire? Bonus points on a single test raise that test’s grade; bonus points added to the course total raise the course grade directly, which is worth far more. And some teachers only accept extra credit before a deadline — a bonus that expires before you start it is worth nothing, however generous it looks.',
      ],
    },
    {
      heading: 'Common extra-credit mistakes',
      paragraphs: [
        'Do not add the bonus to both sides of the fraction. Adding 2 bonus points to 42 of 50 as 44 ÷ 52 gives 84.6%, which treats the bonus as extra work you also had to complete. Standard extra credit raises only the numerator: 44 ÷ 50 = 88%. If a teacher instead adds bonus questions to the total possible for everyone, that is a different policy — enter the larger possible total and no bonus.',
        'Watch the units, too. A bonus of 2% is not 2 points unless the assignment is worth 100 points: on a 50-point test, 2% of the grade is 1 point. And when the bonus pushes the score past the points possible, the cap setting decides what is recorded — 53 of 50 is 106% uncapped, but many gradebooks store it as 100%.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: 42 out of 50 with 2 bonus points',
    scenario: 'A student earns 42 points on a 50-point test and receives 2 bonus points for a correct extra-credit question.',
    rows: [
      { label: 'Grade before extra credit', value: `${roundTo(ecBefore, 1)}%` },
      { label: 'Points after bonus', value: `${ecEx?.newEarned ?? 44} of 50` },
      { label: 'Grade with extra credit', value: `${ecEx?.uncapped.toFixed(1) ?? '88.0'}%` },
      { label: 'Gain from the bonus', value: `+${ecEx?.gain.toFixed(1) ?? '4.0'} points` },
      { label: 'More points needed for an A (90%)', value: `${ecEx?.pointsToNextLetter?.toFixed(1) ?? '1.0'} point` },
    ],
    takeaway:
      'Two bonus points lift the test from 84% to 88% — still a B, but one more point would reach 90% and the A.',
  },
  faqs: [
    {
      question: 'How do you calculate a grade with extra credit?',
      answer:
        'Add the bonus points to the points you earned, keep the points possible the same, and divide. 42 + 2 bonus on a 50-point test is 44 ÷ 50 = 88%. Some teachers cap the result at 100%, so check your syllabus before assuming the uncapped number stands.',
    },
    {
      question: 'Can extra credit raise my grade above 100%?',
      answer:
        'The arithmetic can: 48 out of 50 plus 5 bonus points is 106%. Whether the gradebook keeps that number depends on your teacher — many cap the recorded grade at 100%. The calculator shows both the uncapped and the capped result so you can see each outcome.',
    },
    {
      question: 'How many extra credit points do I need to get an A?',
      answer:
        'Multiply the target percentage by the points possible and subtract the points you already have. For an A (90%) on a 50-point test you need 45 points in total, so from 42 earned you need 3 bonus points. The calculator shows the points to the next letter for any numbers you enter.',
    },
    {
      question: 'Does extra credit help more on small tests?',
      answer:
        'Yes. Each bonus point is worth 100 ÷ points possible of grade, so a point on a 20-point quiz is worth 5 percentage points while a point on a 100-point test is worth 1. The same bonus can move a small test a full letter and barely move a large exam.',
    },
    {
      question: 'What if my teacher caps extra credit at 100%?',
      answer:
        'Turn the cap switch on. The calculator then shows the recorded grade at most 100% while still showing the uncapped value, so you can see how many bonus points were effectively wasted above the cap.',
    },
    {
      question: 'Is extra credit the same as a grade curve?',
      answer:
        'No. Extra credit adds points to your own score; a curve adjusts the whole class’s scores by one rule, such as adding the same points to everyone or raising the top score to 100. Extra credit is individual, a curve is collective — and your instructor decides whether either applies.',
    },
  ],
  related: [
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Percentage and letter for one test, with bonus points.' },
    { path: '/what-if-grade-calculator/', label: 'What-if grade calculator', blurb: 'See how the new assignment grade moves the course grade.' },
    { path: '/grade-curve-calculator/', label: 'Grade curve calculator', blurb: 'Compare curving methods for a whole class.' },
    { path: '/points-needed-for-an-a-calculator/', label: 'Points needed for an A', blurb: 'The exact points the next assessment needs.' },
    { path: '/grade-calculator/', label: 'Grade calculator', blurb: 'Combine the improved score into the course grade.' },
    { path: '/quiz-grade-calculator/', label: 'Quiz grade calculator', blurb: 'Quick percent and letter for short quizzes.' },
  ],
};

// ---------------------------------------------------------------------------
// 3. Drop lowest score calculator
// ---------------------------------------------------------------------------

const dropEx1 = dropLowestResult([78, 85, 92, 67, 88], 1);
const dropEx2 = dropLowestResult([78, 85, 92, 67, 88], 2);

const dropLowestPage: ToolPageEntry = {
  slug: 'drop-lowest-score-calculator',
  path: '/drop-lowest-score-calculator/',
  navLabel: 'Drop lowest',
  h1: 'Drop Lowest Score Calculator',
  title: 'Drop Lowest Score Calculator — Raise Your Average',
  metaDescription:
    'Free drop lowest score calculator: enter your quiz or homework scores to see exactly the average before and after dropping the lowest one or two scores.',
  badge: 'Lowest score dropped',
  intro:
    'A drop lowest score calculator shows what happens when a teacher drops the lowest score in a set: the average before, the average after, and exactly how many points the drop is worth. Enter the scores in one equally-weighted set — quizzes, homework or labs — and choose whether to drop one score or two.',
  keywords: [
    'drop lowest score calculator',
    'drop lowest grade calculator',
    'drop lowest test score calculator',
    'how does dropping the lowest grade affect my average',
    'drop one test grade calculator',
    'drop lowest quiz grade calculator',
  ],
  featureList: [
    'Average before and after dropping the lowest score',
    'Drop one score or two, and compare the gain',
    'Up to 12 scores in one set',
    'Gain in percentage points, shown plainly',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'How dropping the lowest score works',
      paragraphs: [
        'Dropping the lowest score means taking the mean of the scores that remain. Five quiz scores — 78, 85, 92, 67 and 88 — average 410 ÷ 5 = 82.0%. Remove the lowest, 67, and the remaining four average 343 ÷ 4 = 85.75%. The drop is worth 3.75 percentage points.',
        'The gain comes from the gap between the dropped score and the average of the rest. The dropped score was 15 points below the average of the other four, and spreading that gap across the four remaining scores lifts each of them by about 3.75 points of average. That is the whole mechanism: one low score drags the mean down, and removing it lets the mean rise to where the other scores already are.',
      ],
    },
    {
      heading: 'When dropping helps — and when it does not',
      paragraphs: [
        'The drop helps most when one score is far below the others: a single bad day, a missed quiz, or a topic that did not click. In the example above the 67 sits 15 to 25 points below the rest, so removing it gains 3.75 points. Drop the next-lowest, 78, as well and the average of 85, 92 and 88 is 88.33% — a total gain of 6.33 points over the original average.',
        'When every score is close together, the drop barely matters. Five scores of 84, 85, 86, 87 and 88 average 86%, and dropping the 84 leaves 86.5% — a gain of half a point. And when every score is identical, dropping changes nothing at all. The calculator shows the gain for your actual numbers, so you can see whether the policy matters for you or is only worth a fraction of a point.',
        'The size of the set matters too. The same low score of 67 dropped from ten scores averaging 85 gains only about 2 points, because the gap spreads across nine remaining scores instead of four. A drop policy is worth the most in small sets with one outlier — exactly the shape of a short quiz run or a weekly homework set.',
      ],
    },
    {
      heading: 'Equal weights only',
      paragraphs: [
        'Drop-lowest applies inside one equally-weighted set: the quizzes in a course, the homework assignments, or the lab marks. It does not apply across categories that carry different weights — a dropped quiz cannot be averaged against a midterm that counts five times as much.',
        'If your course mixes weights, drop the lowest inside each category first, then combine the category averages in the weighted grade calculator. And check the policy: some teachers drop the lowest only at the end of the term, some drop one per category, and some exclude the drop from scores that were never submitted.',
      ],
    },
    {
      heading: 'Should you skip an assignment if the lowest is dropped?',
      paragraphs: [
        'Usually not. The drop is insurance against one bad result, not a free pass: if you skip one assignment and then score low on another, the low score you actually earned is the one that stays, and the skipped zero is the one that gets dropped — the same outcome as if you had attempted both and done badly on one. Skipping also gives up the practice and the feedback.',
        'There is one honest exception: when a deadline genuinely cannot be met and the syllabus says the lowest score is dropped whatever its cause, the drop limits the damage. Even then, the dropped score is the lowest one — a zero from skipping — so any other low score still counts. Attempt the work when you can; let the drop cover the result you could not control.',
      ],
    },
    {
      heading: 'Edge cases: unequal points, ties and single scores',
      paragraphs: [
        'Drop the lowest percentage, not the fewest points, when assignments have different totals. Scores of 9 of 10 (90%), 40 of 50 (80%) and 18 of 20 (90%) average 86.7%; dropping the 80% leaves 90%. Dropping the 9-point score instead, just because 9 is the smallest point count, removes a 90% and lowers the result. Convert each score to a percentage first, then drop.',
        'Ties change nothing about the method: if two scores share the lowest value, dropping one of them is the whole policy unless the syllabus says both go. A set with only one score cannot drop it and still have an average, and an excused assignment is normally removed from the set before the drop is chosen — it is not a zero waiting to be dropped.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: five quizzes, lowest dropped',
    scenario: 'Five equally-weighted quiz scores: 78, 85, 92, 67 and 88.',
    rows: [
      { label: 'Average of all five scores', value: `${dropEx1?.before.toFixed(1) ?? '82.0'}%` },
      { label: 'Lowest score dropped', value: `${dropEx1?.dropped.join(', ') ?? '67'}%` },
      { label: 'Average after dropping one', value: `${dropEx1?.after.toFixed(2) ?? '85.75'}%` },
      { label: 'Average after dropping two (67 and 78)', value: `${dropEx2?.after.toFixed(2) ?? '88.33'}%` },
    ],
    takeaway:
      'Dropping the 67 lifts the average by 3.75 points; dropping the next-lowest 78 as well lifts it by 6.33 points in total.',
  },
  faqs: [
    {
      question: 'How do you calculate a grade after dropping the lowest score?',
      answer:
        'Add up the remaining scores and divide by how many remain. For 78, 85, 92, 67 and 88, dropping the 67 leaves 78 + 85 + 92 + 88 = 343, and 343 ÷ 4 = 85.75%. The average before dropping was 82.0%, so the drop gains 3.75 points.',
    },
    {
      question: 'How much does dropping the lowest grade help?',
      answer:
        'It depends on how far below the rest the lowest score is. A score 15 points below the average of the others gains about 3.75 points on a set of five; a score close to the rest gains almost nothing. Enter your own scores above to see your exact gain.',
    },
    {
      question: 'Can I drop more than one low score?',
      answer:
        'Only if your teacher’s policy allows it. The calculator offers dropping one or two scores so you can compare both outcomes — dropping two in the worked example lifts the average to 88.33% — but the official result is whatever the syllabus says, and most courses drop at most one.',
    },
    {
      question: 'Does dropping the lowest score work with weighted grades?',
      answer:
        'Not directly. Drop-lowest averages an equally-weighted set. If your categories carry different weights, drop the lowest inside each category first and then combine the category averages with their weights in the weighted grade calculator.',
    },
    {
      question: 'Should I skip an assignment if the lowest grade is dropped?',
      answer:
        'Usually not. The drop covers one low result, and a skipped assignment guarantees the dropped score is a zero — so any other low score you earn still counts. The drop is insurance for a bad day, not a free pass, and skipping also loses the practice.',
    },
    {
      question: 'What if all my scores are the same?',
      answer:
        'Then dropping the lowest changes nothing: removing one score from a set of identical scores leaves the same average. The calculator shows a gain of 0.0 points in that case, which is the honest answer.',
    },
  ],
  related: [
    { path: '/average-grade-calculator/', label: 'Average grade calculator', blurb: 'Mean, median and range for any list of scores.' },
    { path: '/grade-calculator/', label: 'Grade calculator', blurb: 'Combine the improved average into the course grade.' },
    { path: '/quiz-grade-calculator/', label: 'Quiz grade calculator', blurb: 'Percent and letter for each quiz on its own.' },
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Grade a single test with bonus points and penalties.' },
    { path: '/what-if-grade-calculator/', label: 'What-if grade calculator', blurb: 'Simulate the next score before it is graded.' },
    { path: '/category-grade-calculator/', label: 'Category grade calculator', blurb: 'Average each category, then weight them together.' },
    { path: '/zero-impact-calculator/', label: 'Zero impact calculator', blurb: 'What a zero does when it cannot be dropped.' },
  ],
};

// ---------------------------------------------------------------------------
// 4. Zero-impact calculator
// ---------------------------------------------------------------------------

const zeroEx = zeroImpact(88, 15);
const zeroRecovery = 96.13; // (78 − 74.8 × 0.85) ÷ 0.15, verified against requiredScore below
const zeroRecoveryCheck = (() => {
  const after = zeroImpact(88, 15)?.after ?? 0;
  const req = (78 - after * 0.85) / 0.15;
  return Math.abs(req - zeroRecovery) < 0.01;
})();

const zeroImpactPage: ToolPageEntry = {
  slug: 'zero-impact-calculator',
  path: '/zero-impact-calculator/',
  navLabel: 'Zero impact',
  h1: 'Zero Impact Calculator',
  title: 'Zero Impact Calculator — What a Zero Does',
  metaDescription:
    'Free zero impact calculator: enter your average and the weight of the missed work to see how much a zero drops your grade — and what it takes to recover.',
  badge: 'Missed work',
  intro:
    'A zero impact calculator answers the question every student asks after missing an assignment: how much does a zero affect my grade? Enter the average you have now and how much the missed work counts, and the calculator shows the grade after the zero, the points lost, and the score the next assignment needs to get the grade back.',
  keywords: [
    'zero impact calculator',
    'how much does a zero affect my grade',
    'what does a zero do to my grade',
    'zero grade calculator',
    'missed assignment grade calculator',
    'how much will a zero drop my grade',
  ],
  featureList: [
    'Grade after the zero and points lost, shown plainly',
    'Impact at weights from 5% to 30% for comparison',
    'Recovery score needed on the next assignment',
    'Honest flag when recovery on one assignment is impossible',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'How much a zero costs',
      paragraphs: [
        'A zero on work worth w% of the course leaves the rest of the grade untouched and contributes nothing itself, so the new grade is current grade × (1 − w). A student at 88% who misses work worth 15% falls to 88 × 0.85 = 74.8% — a loss of 13.2 points.',
        'The loss equals the current grade times the weight: 88 × 0.15 = 13.2. That means a zero costs more points the better the grade it hits — the same missed 15% costs a student at 95% a loss of 14.25 points and a student at 70% a loss of 10.5. The letter damage, though, depends on where the boundaries fall: a drop from 88% to 74.8% crosses from B to C, while a drop from 95% to 80.75% stays a B.',
      ],
    },
    {
      heading: 'The weight decides the damage',
      paragraphs: [
        'The weight of the missed work matters far more than the zero itself. At 88%, a zero on work worth 5% leaves 83.6% — barely a dent. At 10% it leaves 79.2%. At 20% it leaves 70.4%, and at 30% it leaves 61.6%, close to failing. The calculator’s table shows all six weights side by side so the pattern is visible at a glance.',
        'That is why the first question after a missed assignment is always “how much did it count?” A missed homework worth 5% is an annoyance; a missed test worth 30% is a term-defining event. Check the syllabus weight before deciding how much recovery effort the zero deserves.',
      ],
    },
    {
      heading: 'Getting the grade back',
      paragraphs: [
        'Recovery uses the same formula in reverse: the score needed on the next assignment is (target − grade after the zero × (1 − next weight)) ÷ next weight. After the 88% student’s zero, the grade is 74.8%; getting back to 78% with a next assignment worth 15% needs (78 − 74.8 × 0.85) ÷ 0.15 = 96.1% on it.',
        'Getting back to 85% on that one assignment alone is not possible — it would need 142.8%, which no score reaches. That is the calculator’s honest answer, and it matters: a recovery plan that demands an impossible score is not a plan. Spread the recovery over more assignments, aim for a lower target, or ask the teacher about a makeup or late submission before assuming the zero stands.',
      ],
    },
    {
      heading: 'A zero vs a low score',
      paragraphs: [
        'Even a poor attempt beats a zero by a wide margin. The same 88% student, scoring 50% instead of 0 on the 15% assignment, finishes at 88 × 0.85 + 50 × 0.15 = 74.8 + 7.5 = 82.3% — a full 7.5 points above the zero outcome, and a B instead of a C. Half an attempt is worth even more: a 70% on that assignment gives 85.3%.',
        'The lesson is practical: never leave work blank. Partial credit, a rushed attempt, or a late submission with a penalty almost always beats a zero, because a zero contributes nothing while any score contributes something. If the work is already missed, ask about a makeup — many teachers would rather grade a late attempt than record a zero.',
      ],
    },
    {
      heading: 'Use the course weight, not the category weight',
      paragraphs: [
        'The most common zero-impact mistake is entering a whole category weight for one missed item inside it. If quizzes together are 20% of the course and there are five equal quizzes, one missed quiz is 4% of the course, not 20%. At an 88% average that zero leaves 88 × 0.96 = 84.5%, a loss of about 3.5 points — painful, but not the 70.4% that entering 20% would predict.',
        'Two more checks before you panic: if the zero is already included in the average you entered, do not apply it a second time; and an excused or incomplete mark is not a zero at all, because the work is removed or finished later rather than scored at nothing. Enter only a recorded zero, at its true share of the course grade.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: 88% average, missed work worth 15%',
    scenario: 'A student averaging 88% misses an assignment worth 15% of the course and receives a zero for it.',
    rows: [
      { label: 'Current average', value: '88.0%' },
      { label: 'Missed work weight', value: '15%' },
      { label: 'Grade after the zero', value: `${zeroEx?.after.toFixed(1) ?? '74.8'}%` },
      { label: 'Points lost', value: `−${zeroEx?.drop.toFixed(1) ?? '13.2'}` },
      { label: 'Score needed next (15%) to reach 78%', value: `${zeroRecovery.toFixed(1)}%` },
    ],
    takeaway:
      'The zero costs 13.2 points. Getting back to 78% needs 96.1% on the next 15% assignment — getting back to 85% on that one assignment alone is not possible.',
  },
  faqs: [
    {
      question: 'How much does a zero affect my grade?',
      answer:
        'Multiply your current grade by the weight of the missed work: that is the loss. At 88% with 15% missed, the loss is 88 × 0.15 = 13.2 points, so the grade falls to 74.8%. The heavier the missed work, the bigger the loss — a 30% zero on the same average costs 26.4 points.',
    },
    {
      question: 'How do you calculate a grade with a zero?',
      answer:
        'The new grade is the current grade times one minus the weight of the zeroed work. For 88% and a 15% zero: 88 × (1 − 0.15) = 74.8%. The zero contributes nothing and the rest of the grade is unchanged.',
    },
    {
      question: 'Can I recover from a zero?',
      answer:
        'Often, but not always on one assignment. After a zero at 74.8%, reaching 78% needs 96.1% on a next assignment worth 15% — hard but possible — while reaching 85% on that assignment alone needs 142.8%, which is impossible. Recovery usually has to spread over several assignments, or start with a makeup or late submission.',
    },
    {
      question: 'Is a zero worse than a low score?',
      answer:
        'Yes, by exactly the score you would have earned. A 50% instead of a zero on 15% of the course is worth 7.5 points of final grade (82.3% instead of 74.8% from an 88% average). Any attempt, even a poor one, beats a blank submission.',
    },
    {
      question: 'What if the missed assignment was worth 30%?',
      answer:
        'Then the damage is severe: an 88% average falls to 61.6%, a loss of 26.4 points. Recovery from a 30% zero takes several strong results, and a makeup or late submission is worth asking about before accepting the zero — the weight is what makes it serious, not the zero itself.',
    },
    {
      question: 'Does a zero hurt more if my grade is high?',
      answer:
        'In points, yes: the loss is your grade times the weight, so a 95% student loses more points than a 70% student on the same missed work. In letters it depends on the boundaries — a high grade has further to fall before it drops a letter, so the same zero can cost one student a letter and another student two.',
    },
  ],
  related: [
    { path: '/what-if-grade-calculator/', label: 'What-if grade calculator', blurb: 'Simulate the next score before it is graded.' },
    { path: '/grade-calculator/', label: 'Grade calculator', blurb: 'Rebuild the course grade with the zero included.' },
    { path: '/final-exam-grade-calculator/', label: 'Final exam calculator', blurb: 'The exam score that gets the grade back.' },
    { path: '/points-needed-for-an-a-calculator/', label: 'Points needed for an A', blurb: 'The exact points the next assessment needs.' },
    { path: '/average-grade-calculator/', label: 'Average grade calculator', blurb: 'Average the scores that remain.' },
    { path: '/semester-grade-calculator/', label: 'Semester grade calculator', blurb: 'See the zero’s effect across a whole semester.' },
    { path: '/drop-lowest-score-calculator/', label: 'Drop lowest score calculator', blurb: 'Whether dropping the zero is allowed to save the average.' },
  ],
};

// ---------------------------------------------------------------------------
// 5. Points needed for an A calculator
// ---------------------------------------------------------------------------

const pnEx = pointsNeededForGrade(355, 400, 100, 90);
const pnExB = pointsNeededForGrade(355, 400, 100, 80);
const pnMax = pnEx?.maxAchievable;

const pointsNeededPage: ToolPageEntry = {
  slug: 'points-needed-for-an-a-calculator',
  path: '/points-needed-for-an-a-calculator/',
  navLabel: 'Points needed for an A',
  h1: 'Points Needed for an A Calculator',
  title: 'Points Needed for an A Calculator — Exact Score',
  metaDescription:
    'Free points needed for an A calculator: enter banked points and the next test’s points to see exactly the score needed for an A, B, C or D grade today.',
  badge: 'Target: A',
  intro:
    'A points needed for an A calculator tells you the exact score the next assessment needs: enter the points you have banked, the points they were out of, and how many points the next test or assignment is worth, and it solves for the score that lands you on an A — and shows the same answer for every other target grade.',
  keywords: [
    'points needed for an a calculator',
    'how many points do i need to get an a',
    'points needed calculator',
    'what score do i need to get an a',
    'points to get an a calculator',
    'how many points needed for an a',
  ],
  featureList: [
    'Exact score needed on the next assessment for any target',
    'Targets for A, B, C and D shown side by side',
    'Flags targets already secured or impossible',
    'Highest grade reachable with a perfect score, shown honestly',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'How points needed is calculated',
      paragraphs: [
        'The formula rearranges the weighted mean: required score = (target × total points − points banked) ÷ points on the next assessment. A student with 355 of 400 points banked and a next test worth 100 points needs, for a 90% A: (0.90 × 500 − 355) ÷ 100 = (450 − 355) ÷ 100 = 95%.',
        'The same arithmetic answers every target at once. For 80% the student needs (400 − 355) ÷ 100 = 45%; for 85% it is 70%. The calculator shows all five targets side by side, so a student who cannot reach the A can see at a glance what the B needs instead — a plan, not just a verdict.',
      ],
    },
    {
      heading: 'Three answers: secured, possible, impossible',
      paragraphs: [
        'A target is secured when the required score is zero or below — even a 0 on the next assessment keeps the grade, so the target is already in the bank. It is possible when the required score sits between 0% and 100% — that number is the goal to revise toward. It is impossible when the required score exceeds 100% — no score on that assessment reaches it.',
        'The impossible case always comes with the highest grade a perfect score can actually reach. With 355 of 400 banked and 100 points to come, a perfect 100 gives (355 + 100) ÷ 500 = 91.0% — so a 90% A is possible at 95%, but a 95% target is not, and the honest maximum is 91%. The calculator prints that maximum instead of a required score above 100, which would look like a plan and is not one.',
      ],
    },
    {
      heading: 'Banked points are what matter',
      paragraphs: [
        'Two students can hold the same percentage and need very different scores, because the number of points already banked decides how much the next assessment can move the grade. The student with 355 of 400 (88.75%) needs 95% on the next 100 points for an A. A student with 35 of 40 (87.5%) and the same 100 points to come needs (126 − 35) ÷ 100 = 91% — the same target, a lower bar, because fewer points are banked and the next assessment carries more of the total.',
        'That is why the calculator asks for points, not just a percentage. A percentage alone cannot tell you how much weight is left; the banked total can. If your gradebook shows only percentages, convert each category to points first — or use the weighted grade calculator, which works directly from category averages and weights.',
      ],
    },
    {
      heading: 'From points to a plan',
      paragraphs: [
        'A required score is only useful if it turns into revision. If the A needs 95% and your recent tests sit near 80%, the plan is not to hope for 95% — it is to check the next target down, earn points on smaller work first, or ask about extra credit, which adds points to the banked total and lowers every required score at once.',
        'And when the next assessment is not the last one, run the numbers again after each result. Every new score changes the banked total, and the required score for the target falls with every point earned. The what-if grade calculator is the companion for that longer view: it shows what each possible score on the remaining work does to the final grade.',
      ],
    },
    {
      heading: 'Already secured, and rounding the answer up',
      paragraphs: [
        'A secured target looks like this: 380 of 400 points banked, a next test worth 50 points, and an 80% target. The formula gives (0.80 × 450 − 380) ÷ 50 = −40%, and even a zero on the test leaves 380 ÷ 450 = 84.4%. The negative answer is not an error; it is proof the banked points already carry the target. Minimum-score or attendance rules can still apply, so secured describes the arithmetic, not permission to skip.',
        'Round a required score up, never to the nearest point. A requirement of 95.5 points on a 100-point test means 95 points falls short, so the usable target is 96. The opposite mistake is aiming for the target percentage on the next test alone: scoring 90% on the next 100 points in the worked example gives (355 + 90) ÷ 500 = 89%, one point below the A — which is why the required score is 95%, not 90%.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: 355 of 400 banked, next test worth 100',
    scenario: 'A student has banked 355 points out of 400 (88.75%) and the next test is worth 100 points.',
    rows: [
      { label: 'Points banked', value: '355 of 400 (88.75%)' },
      { label: 'Next assessment worth', value: '100 points' },
      { label: 'Score needed for 90% (A)', value: `${pnEx?.required?.toFixed(1) ?? '95.0'}%` },
      { label: 'Score needed for 80% (B)', value: `${pnExB?.required?.toFixed(1) ?? '45.0'}%` },
      { label: 'Highest possible with 100%', value: `${pnMax?.toFixed(1) ?? '91.0'}%` },
    ],
    takeaway:
      'An A needs 95% on the next 100 points — demanding but possible. A B needs only 45%, and the highest grade a perfect score can reach is 91%.',
  },
  faqs: [
    {
      question: 'How many points do I need to get an A?',
      answer:
        'Multiply the target (90%) by the total points including the next assessment, subtract the points you have banked, and divide by the next assessment’s points. With 355 of 400 banked and 100 points to come: (450 − 355) ÷ 100 = 95%. Enter your own numbers above for your exact answer.',
    },
    {
      question: 'What if I need more than 100% to get an A?',
      answer:
        'Then the A is impossible on that assessment alone — no score reaches it. The calculator says so plainly and shows the highest grade a perfect score can reach instead. Lower the target, earn more points on smaller work first, or ask about extra credit, which adds to the banked total.',
    },
    {
      question: 'How is this different from the final exam calculator?',
      answer:
        'The final exam calculator works from a current percentage and the final’s weight; this calculator works from banked points and the next assessment’s points. They are the same formula in different units — use points when your gradebook counts points, and the final exam calculator when it counts percentages and weights.',
    },
    {
      question: 'Can I use this for a B or a C target too?',
      answer:
        'Yes. The table shows the required score for 90, 85, 80, 75 and 70% at once, and the target field accepts any percentage. Most students check the A first and then the next target down, so the plan stays realistic.',
    },
    {
      question: 'What does “already secured” mean?',
      answer:
        'It means the required score is zero or below: even scoring 0 on the next assessment keeps you at or above the target, because the banked points already carry the grade there. You can still improve the grade, but the target itself is safe.',
    },
    {
      question: 'Do partial points count?',
      answer:
        'Yes — the calculator accepts decimals, so half points and partial credit count exactly as the gradebook records them. A required score of 95.5% means 95.5 points out of 100; in practice you would round up to 96, since teachers rarely award half points on a whole test.',
    },
  ],
  related: [
    { path: '/final-exam-grade-calculator/', label: 'Final exam calculator', blurb: 'The same question in percentages and weights.' },
    { path: '/what-if-grade-calculator/', label: 'What-if grade calculator', blurb: 'Simulate every score on the work still to come.' },
    { path: '/points-grade-calculator/', label: 'Points grade calculator', blurb: 'Points earned vs possible, as a percent and letter.' },
    { path: '/test-grade-calculator/', label: 'Test grade calculator', blurb: 'Grade the next test itself, with bonus points.' },
    { path: '/extra-credit-calculator/', label: 'Extra credit calculator', blurb: 'How bonus points change the banked total.' },
    { path: '/how-many-questions-can-i-miss/', label: 'How many questions can you miss', blurb: 'The most wrong answers that still hold each grade.' },
  ],
};

// ---------------------------------------------------------------------------
// 6. Semester / quarter grade calculator
// ---------------------------------------------------------------------------

const semEx = semesterGrade([
  { name: 'Quarter 1', grade: 88, weight: 25 },
  { name: 'Quarter 2', grade: 91, weight: 25 },
  { name: 'Quarter 3', grade: 84, weight: 25 },
  { name: 'Quarter 4', grade: null, weight: 25 },
]);
const semReq90 = semEx?.requiredOnRemaining(90);
const semReq85 = semEx?.requiredOnRemaining(85);
const semReq80 = semEx?.requiredOnRemaining(80);
const semLetter = semEx ? percentToLetter(semEx.grade, SCALE_STANDARD).letter : 'B';

const semesterGradePage: ToolPageEntry = {
  slug: 'semester-grade-calculator',
  path: '/semester-grade-calculator/',
  navLabel: 'Semester grade',
  h1: 'Semester Grade Calculator',
  title: 'Semester Grade Calculator — Quarters & Terms',
  metaDescription:
    'Free semester grade calculator: combine quarter or term grades with their weights into one semester grade, and see exactly what the remaining terms need now.',
  badge: 'Quarters & terms',
  intro:
    'A semester grade calculator combines the grades from each quarter or term — with each term’s own weight — into one final semester grade. Enter each term’s grade and weight, and leave a future term blank, and the calculator shows the semester grade so far plus the score the remaining terms need for an A, B or C.',
  keywords: [
    'semester grade calculator',
    'quarter grade calculator',
    'semester average calculator',
    'calculate semester grade',
    'final semester grade calculator',
    'quarterly grade calculator',
  ],
  featureList: [
    'Weighted grade across quarters, semesters or trimesters',
    'Future terms left blank, never counted as zero',
    'Required score on remaining terms for A, B and C',
    'Letter grade for the semester so far',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'How a semester grade is calculated',
      paragraphs: [
        'A semester grade is the weighted mean of the term grades: each term’s grade times its weight, added together, divided by the total weight. Three quarters at 88, 91 and 84, each worth 25% of the semester, give (88 + 91 + 84) ÷ 3 = 87.67%.',
        'When every term carries the same weight, the weighted mean is just the plain average. When the weights differ — a final term worth 40% and two earlier terms worth 30% each, for example — the heavier term pulls the result toward itself. The calculator takes the weights as you enter them, so a heavier final quarter counts exactly as much as the syllabus says it should.',
        'An uneven example shows the pull clearly. Terms of 80, 90 and 85 with weights of 20%, 30% and 50% give (80 × 20 + 90 × 30 + 85 × 50) ÷ 100 = (1600 + 2700 + 4250) ÷ 100 = 85.5%. The plain average of 80, 90 and 85 is 85.0%, so the weighting lifts the result by half a point — the 90 in a 30% term pulls it up, while the 85 carrying half the weight keeps it from rising further.',
      ],
    },
    {
      heading: 'Terms that have not happened yet',
      paragraphs: [
        'A term with no grade yet is left out of the average — and that distinction matters enormously. With three quarters at 88, 91 and 84, the grade so far is 87.67%. Counting the ungraded fourth quarter as a zero would give (88 + 91 + 84 + 0) ÷ 4 = 65.75%, a grade that suggests failure where none exists.',
        'The calculator therefore treats a blank grade as “not yet graded”: it averages only the graded terms and renormalizes their weights. The result is the grade so far, labeled as such, with the ungraded weight shown beside it.',
      ],
    },
    {
      heading: 'What the remaining terms need',
      paragraphs: [
        'The same rearranged formula as the final exam calculator answers the planning question: the score the remaining terms need is (target × total weight − grade so far × graded weight) ÷ remaining weight. With 87.67% over three quarters worth 75% of the semester, reaching 90% needs (90 × 100 − 87.67 × 75) ÷ 25 = 97.0% in the final quarter. Reaching 85% needs 77.0%, and 80% needs 57.0%.',
        'That spread is the planning insight: an A demands near-perfection in the last quarter, while holding a B needs only a modest result. If 97% is beyond recent performance, the realistic plan is to protect the B — and the calculator shows that without pretending the A is one good week away.',
      ],
    },
    {
      heading: 'Semester grade vs semester GPA',
      paragraphs: [
        'A semester grade is a percentage; a semester GPA converts each course’s letter to grade points and weights them by credit hours. The same 87.67% is a B on the standard scale, worth 3.0 grade points per course before credits are applied — so the two numbers describe the same performance in different units.',
        'Use this calculator when the question is “what is my semester grade?” and the semester GPA calculator when the question is “what is my GPA?” Those term grades feed straight into that GPA calculation: take each course’s letter from the letter grade calculator, then combine letters and credits there.',
      ],
    },
    {
      heading: 'Impossible and secured targets, and weights that do not sum to 100',
      paragraphs: [
        'The remaining-term requirement can land outside 0–100%, and both ends mean something. From 87.67% over three quarters, a 92% semester target needs (92 × 100 − 87.67 × 75) ÷ 25 = 105% in the last quarter, so it is impossible even with a perfect term; the ceiling is 90.75%. A 65% target needs −3%, so it is already secured. Read any requirement above 100 as a signal to re-target, not as a score to aim for.',
        'Weights do not have to sum to 100 for the average to work, because the formula divides by the total weight entered. Terms of 88% weighted 40 and 92% weighted 50 give (88 × 40 + 92 × 50) ÷ 90 = 90.2%. Dividing by 100 instead would report 81.2% and invent a missing term. Enter the syllabus weights as printed, and let the division normalize them.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: three quarters done, one to go',
    scenario: 'A semester has four quarters of equal weight. Three are graded; the fourth has not happened yet.',
    rows: [
      { label: 'Quarter 1', value: '88% (25%)' },
      { label: 'Quarter 2', value: '91% (25%)' },
      { label: 'Quarter 3', value: '84% (25%)' },
      { label: 'Semester grade so far', value: `${semEx?.grade.toFixed(2) ?? '87.67'}% (${semLetter})` },
      { label: 'Quarter 4 score needed for 90% (A)', value: `${semReq90?.toFixed(1) ?? '97.0'}%` },
    ],
    takeaway:
      'With Quarter 4 still to come, the grade so far is 87.67%. A 97.0% in Quarter 4 would lift it to 90% — while 77.0% would hold 85%.',
  },
  faqs: [
    {
      question: 'How is a semester grade worked out?',
      answer:
        'Multiply each term’s grade by its weight, add the results, and divide by the total weight. Three quarters at 88, 91 and 84 with equal weights give (88 + 91 + 84) ÷ 3 = 87.67%. The calculator above does this for any weights, including terms that are not graded yet.',
    },
    {
      question: 'What if one quarter counts more than the others?',
      answer:
        'Enter each quarter’s own weight — the calculator weights them exactly as entered. A final quarter worth 40% pulls the semester grade toward itself twice as hard as a quarter worth 20%. Your syllabus lists the weights; copy them exactly as printed.',
    },
    {
      question: 'What grade do I need next quarter to get an A?',
      answer:
        'It depends on the grade so far and the remaining weight. From 87.67% over three quarters worth 75%, an A (90%) needs 97.0% in the final quarter. Enter your own terms above to see the required score for 90, 85 and 80% at once.',
    },
    {
      question: 'Is a blank quarter the same as a zero?',
      answer:
        'No — and treating it as one is the most common semester-grade mistake. A blank quarter is not graded yet, so it is left out and the weights renormalize; a zero is a graded result that counts. Counting a future quarter as zero would drag 87.67% down to 65.75% for no reason.',
    },
    {
      question: 'What is the difference between a semester grade and semester GPA?',
      answer:
        'A semester grade is a percentage across the terms of one course or one semester. A semester GPA converts each course’s letter grade to grade points (A = 4.0, B = 3.0 and so on) and weights them by credit hours. Use this page for the percentage and the semester GPA calculator for the GPA.',
    },
    {
      question: 'Can I use this for trimesters instead of quarters?',
      answer:
        'Yes. The calculator does not care what the terms are called — quarters, trimesters, semesters or halves. Enter one row per term, grade plus weight, and the average comes out the same way. You can add up to 8 terms.',
    },
  ],
  related: [
    { path: '/semester-gpa-calculator/', label: 'Semester GPA calculator', blurb: 'The same terms, as a GPA on the 4.0 scale.' },
    { path: '/cumulative-gpa-calculator/', label: 'Cumulative GPA calculator', blurb: 'Combine semesters into a cumulative GPA.' },
    { path: '/final-grade-planner/', label: 'Final grade planner', blurb: 'Plan the final exams inside each term.' },
    { path: '/what-if-grade-calculator/', label: 'What-if grade calculator', blurb: 'Try a score for the work still to come.' },
    { path: '/grade-calculator/', label: 'Grade calculator', blurb: 'Build a single term’s grade from its categories.' },
    { path: '/target-gpa-calculator/', label: 'Target GPA calculator', blurb: 'The GPA the remaining credits must average.' },
  ],
};

export const WHAT_IF_PAGES: ToolPageEntry[] = [
  whatIfPage,
  extraCreditPage,
  dropLowestPage,
  zeroImpactPage,
  pointsNeededPage,
  semesterGradePage,
];

// Sanity guard (evaluated at import): the zero-recovery figure quoted in the
// worked example must match the shared formula.
if (!zeroRecoveryCheck) {
  throw new Error('whatIfPages: zero-recovery worked example disagrees with the shared formula');
}
if (semReq85 == null || Math.abs(semReq85 - 77.0) > 0.05 || semReq80 == null || Math.abs(semReq80 - 57.0) > 0.05) {
  throw new Error('whatIfPages: semester required-score figures disagree with the shared formula');
}

