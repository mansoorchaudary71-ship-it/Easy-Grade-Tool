/**
 * Grade-calculator FAQ content, split out of components/FAQ.tsx for
 * route-splitting so the homepage chunk does not carry every tool's FAQs.
 */
import type { FAQItem } from '../components/FaqAccordion';

export const WEIGHTED_COURSE_FAQS: FAQItem[] = [
  {
    id: 'weighted-calc-weighted-average',
    category: 'weighted',
    question: 'How does a grade calculator weighted average work?',
    answer:
      'Each category percentage is multiplied by its syllabus weight and the products are added. With homework 90%.',
  },
  {
    id: 'weighted-weight-grades',
    category: 'weighted',
    question: 'How do I weight grades when categories count for different amounts?',
    answer:
      'Write each weight as a decimal, multiply it by the category percentage and add the results. The weights.',
  },
  {
    id: 'weighted-mark-calculator',
    category: 'weighted',
    question: 'Is there a weighted mark calculator for scores out of different totals?',
    answer:
      'Yes. Each assessment takes its own points earned and points possible, so a 45 out of 50 and a 18 out of 20.',
  },
  {
    id: 'weighted-average-for-grades',
    category: 'weighted',
    question: 'What is the formula for a weighted average for grades?',
    answer:
      'Weighted average = (score₁ × weight₁ + score₂ × weight₂ + …) ÷ total of the weights used. A 92 at 40% and an 80 at 60% give (36.8 + 48) ÷ 1.00 = 84.8%.',
  },
  {
    id: 'weighted-weightage-marks',
    category: 'weighted',
    question: 'Can this work as a weightage marks calculator?',
    answer:
      'Yes. Weightage is the share a component carries in the final mark, so a paper with 30% weightage and a score.',
  },
  {
    id: 'weighted-how-to-calculate',
    category: 'weighted',
    question: 'How do I calculate weighted grade totals when some scores are missing?',
    answer:
      'To calculate weighted grade results with missing scores, include only the categories that have a mark, add their weighted points and divide by the.',
  },
  {
    id: 'weighted-free-calculator',
    category: 'weighted',
    question: 'Is there a calculator for weighted grades that is free to use?',
    answer:
      'Yes. The tool is free, works on phones and computers, and needs no account. It also functions as a calculator.',
  },
  {
    id: 'weighted-test-calculator',
    category: 'weighted',
    question: 'Can a weighted test calculator handle a midterm worth 30%?',
    answer:
      'Yes. Add the midterm with a weight of 30 and its score, then add the other categories so the weights total.',
  },
  {
    id: 'weighted-online-grade-calculator',
    category: 'weighted',
    question: 'What is an online grade calculator for a whole course?',
    answer:
      'It is a tool that combines every graded item into one course percentage. This one is built for weighted.',
  },
  {
    id: 'weighted-work-out-grade',
    category: 'weighted',
    question: 'How to work out grade percentages when weights differ between categories?',
    answer:
      'Convert each category to a percentage, multiply by its weight and add everything up. That is how to work out.',
  },
  {
    id: 'weighted-syllabus-formula',
    category: 'weighted',
    question: 'What is the exact formula for a weighted course grade?',
    answer:
      'A weighted course grade is computed by multiplying each syllabus category score percentage by its assigned syllabus weight, summing those weighted.',
  },
  {
    id: 'final-exam-target-equation',
    category: 'exams',
    question: 'How does the Final Exam Target Grade Calculator determine my required exam score?',
    answer:
      'The Final Exam Target Simulator uses the algebraic formula: Required Final Score = (Target Course Grade − (Current Average × (1 − Final Weight))) ÷.',
  },
  {
    id: 'incomplete-syllabus-weights',
    category: 'weighted',
    question: 'What happens if my entered category weights add up to less than 100% mid-semester?',
    answer:
      'When your entered category weights sum to less than 100% (such as 75% before taking a 25% final exam), the calculator automatically normalizes your.',
  },
  {
    id: 'dropped-lowest-quiz-score',
    category: 'general',
    question: 'How do I account for dropped lowest quiz or homework scores in a weighted class?',
    answer:
      'Remove or exclude the dropped assignment from that category before averaging the remaining scores for that.',
  },
  {
    id: 'extra-credit-weighted-impact',
    category: 'weighted',
    question: 'How does extra credit affect a weighted syllabus vs. a total-points syllabus?',
    answer:
      'In a weighted syllabus, extra credit points added to a low-weight category (such as 10% Homework) only boost that specific category, whereas extra.',
  },
  {
    id: 'weighted-points-or-percent-mode',
    category: 'weighted',
    question: 'Should I use Weighted (%) mode or Points mode for my class?',
    answer:
      'Check the grading section of your syllabus. If it lists category percentages such as Homework 20% and Exams 50%, use Weighted (%) mode. If your.',
  },
  {
    id: 'weighted-average-to-letter',
    category: 'general',
    question: 'What letter grade does a weighted average of 88.4% earn?',
    answer:
      'On the common 10-point scale an 88.4% is a B, because the B range runs from 80% to 89.99%. On the plus/minus scale it is a B+, which starts at 87%..',
  },
  {
    id: 'weighted-calculation-in-browser',
    category: 'general',
    question: 'Do I need an account to use the weighted grade calculator?',
    answer:
      'No. You can enter your assessments and weights and see your results straight away without signing up. The.',
  },
  {
    id: 'weighted-how-system-works',
    category: 'weighted',
    question: 'How does a weighted grading system work?',
    answer:
      'A weighted grading system splits a course into categories such as homework, quizzes, exams and a final, and gives each category a percentage of the.',
  },
  {
    id: 'weighted-category-weight-grading',
    category: 'weighted',
    question: 'What is category weight grading?',
    answer:
      'Category weight grading groups assignments into categories and weights each category instead of each assignment. If homework is 20% of the course.',
  },
  {
    id: 'weighted-calc-for-a-class',
    category: 'weighted',
    question: 'How do I calculate my weighted grade for a class?',
    answer:
      'Turn each category score into a percentage, multiply it by the category weight written as a decimal, then add the results. If some categories are not.',
  },
  {
    id: 'weighted-average-grade-meaning',
    category: 'weighted',
    question: 'What is a weighted average grade?',
    answer:
      'A weighted average grade is an average in which some scores count more than others. A 100% on a quiz worth.',
  },
  {
    id: 'weighted-how-to-calculate-by-hand',
    category: 'weighted',
    question: 'How to calculate weighted grades without a calculator?',
    answer:
      'Multiply each category percentage by its weight as a decimal, write down each product, and add the products. Then divide by the total of the weights.',
  },
  {
    id: 'weighted-by-points',
    category: 'weighted',
    question: 'Can I use a weighted grade calculator with points instead of percentages?',
    answer:
      'Yes. In Points mode the calculator adds every point you earned and divides by every point possible, so no weights are needed. Scores of 45 out of 50.',
  },
  {
    id: 'weighted-80-20-60-40',
    category: 'weighted',
    question: 'How do I calculate a weighted grade with an 80/20 or 60/40 split?',
    answer:
      'Multiply each part by its weight and add. With 80% coursework and a 20% exam, an 88% coursework average and a 72% exam give 0.80 × 88 + 0.20 × 72 =.',
  },
  {
    id: 'weighted-extra-credit-calculator',
    category: 'weighted',
    question: 'Does the weighted grade calculator allow extra credit?',
    answer:
      'Yes. Enter a score above the Out Of value, such as 105 out of 100, or add a bonus row. The result is not.',
  },
  {
    id: 'weighted-vs-unweighted-difference',
    category: 'general',
    question: 'What is the difference between weighted and unweighted grades?',
    answer:
      'In an unweighted grade every point or assignment counts the same. In a weighted grade each category counts for a set share, so an exam worth 40%.',
  },
  {
    id: 'weighted-high-school-ap-honors',
    category: 'general',
    question: 'Can I use it for high school, AP and honors classes?',
    answer:
      'Yes for the class grade. Enter your teacher’s categories and weights to get the course percentage. AP and honors weighting usually changes the GPA.',
  },
  {
    id: 'weighted-college-university-credits',
    category: 'general',
    question: 'How do I calculate a weighted grade for college or university modules with credits?',
    answer:
      'Enter each module’s percentage and use its credit value as the weight, so a 40-credit module counts twice as much as a 20-credit module. The.',
  },
  {
    id: 'weighted-needed-on-final',
    category: 'exams',
    question: 'What do I need on the final exam to keep my weighted grade?',
    answer:
      'Use needed score = (target − current grade × (1 − final weight)) ÷ final weight. With an 82% current grade, a 30% final and an 80% target, that is.',
  },
  {
    id: 'weighted-excel-google-sheets',
    category: 'general',
    question: 'How do I make a weighted grade calculator in Excel or Google Sheets?',
    answer:
      'List each category percentage in one column and its weight in the next, then use =SUMPRODUCT(B2:B6, C2:C6) / SUM(C2:C6). It works the same in Excel.',
  },
  {
    id: 'weighted-canvas-powerschool-blackboard',
    category: 'general',
    question: 'Can I use it with Canvas, Blackboard or PowerSchool grades?',
    answer:
      'Yes, by typing the numbers in. Copy each category’s percentage or points from your school portal and add the weights from your syllabus. The.',
  },
  {
    id: 'weighted-semester-full-year',
    category: 'general',
    question: 'How do I calculate a full-year or semester weighted grade?',
    answer:
      'For one semester, enter your categories and weights. For a full year, enter each term’s grade as a row and.',
  },
  {
    id: 'weighted-free-app-teachers',
    category: 'general',
    question: 'Is there a free weighted grade calculator app, and can teachers use it?',
    answer:
      'It is free, needs no account and runs in your browser on a phone or computer. You can add it to your home screen from the browser menu, and it keeps.',
  },
];

/** Weighted-course FAQs for /grade-calculator/ (intent: course grade from weighted categories). */
export const GENERIC_GRADE_FAQS: FAQItem[] = [
  {
    id: 'weighted-how-calculated',
    category: 'general',
    question: 'How do I calculate my weighted course grade?',
    answer:
      'Multiply each category average by its syllabus weight, add the products and divide by the total weight. Homework 85% at weight 20, quizzes 90% at.',
  },
  {
    id: 'weighted-vs-simple-average',
    category: 'general',
    question: 'Why is my weighted grade different from a simple average?',
    answer:
      'A simple average treats every category alike; a weighted grade lets heavy categories count more. Scores of 85, 90 and 78 average 84.3% equally, but.',
  },
  {
    id: 'weighted-ungraded-work',
    category: 'general',
    question: 'How do I calculate my grade if some work is not graded yet?',
    answer:
      'Enter only the categories that have scores. The result is your standing on graded work so far, with the.',
  },
  {
    id: 'weighted-weights-not-100',
    category: 'general',
    question: 'What if my weights do not add up to 100?',
    answer:
      'Nothing breaks: only the ratios matter, so weights of 20, 30 and 40 match 22.2, 33.3 and 44.4. If the total.',
  },
  {
    id: 'weighted-points-mode',
    category: 'general',
    question: 'My class grades by total points, not weights. What do I enter?',
    answer:
      'Switch to Points mode and enter points earned and points possible for each item. Scores of 45 out of 50, 88 out of 100 and 27 out of 30 pool to 160.',
  },
  {
    id: 'weighted-one-test',
    category: 'general',
    question: 'Can I grade a single test here?',
    answer:
      'You can, but the test grade calculator is built for one paper: points earned, points possible, bonus points and the points needed for the next.',
  },
  {
    id: 'weighted-final-exam-target',
    category: 'general',
    question: 'What do I need on the final exam to keep my grade?',
    answer:
      'That depends on your current weighted grade, the final’s weight and your target. The final exam grade.',
  },
  {
    id: 'weighted-free-to-use',
    category: 'general',
    question: 'Is this weighted grade calculator free to use?',
    answer:
      'Yes. It runs in your browser, needs no account and works on a phone or a computer. Nothing you type is uploaded.',
  },
];
