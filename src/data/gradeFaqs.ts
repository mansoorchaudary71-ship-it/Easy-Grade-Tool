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
      'Each category percentage is multiplied by its syllabus weight and the products are added. With homework 90% at 30%, quizzes 80% at 20% and exams 70% at 50%, the weighted average is 27 + 16 + 35 = 78%.',
  },
  {
    id: 'weighted-weight-grades',
    category: 'weighted',
    question: 'How do I weight grades when categories count for different amounts?',
    answer:
      'Write each weight as a decimal, multiply it by the category percentage and add the results. The weights should total 1.00; if they total less because some work is still ungraded, divide by the weights used so far.',
  },
  {
    id: 'weighted-mark-calculator',
    category: 'weighted',
    question: 'Is there a weighted mark calculator for scores out of different totals?',
    answer:
      'Yes. Each assessment takes its own points earned and points possible, so a 45 out of 50 and a 18 out of 20 can sit in the same list. The page turns each into a percentage before applying the weight.',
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
      'Yes. Weightage is the share a component carries in the final mark, so a paper with 30% weightage and a score of 70% contributes 21 marks to the course total. Enter the weightage in the weight column and the contribution is calculated.',
  },
  {
    id: 'weighted-how-to-calculate',
    category: 'weighted',
    question: 'How do I calculate weighted grade totals when some scores are missing?',
    answer:
      'To calculate weighted grade results with missing scores, include only the categories that have a mark, add their weighted points and divide by the sum of those weights. The result is the current grade, and the final exam calculator shows what the rest of the course needs.',
  },
  {
    id: 'weighted-free-calculator',
    category: 'weighted',
    question: 'Is there a calculator for weighted grades that is free to use?',
    answer:
      'Yes. The tool is free, works on phones and computers, and needs no account. It also functions as a calculator with weighted grades and a letter result, so the same screen gives the percentage, the letter and the target score.',
  },
  {
    id: 'weighted-test-calculator',
    category: 'weighted',
    question: 'Can a weighted test calculator handle a midterm worth 30%?',
    answer:
      'Yes. Add the midterm with a weight of 30 and its score, then add the other categories so the weights total 100. A 78% midterm adds 23.4 points to the course grade, which is a weighted score calculation like any other.',
  },
  {
    id: 'weighted-online-grade-calculator',
    category: 'weighted',
    question: 'What is an online grade calculator for a whole course?',
    answer:
      'It is a tool that combines every graded item into one course percentage. This one is built for weighted syllabi and reports the letter as well. To calculate grade totals for classes graded by total points, switch to Points mode.',
  },
  {
    id: 'weighted-work-out-grade',
    category: 'weighted',
    question: 'How to work out grade percentages when weights differ between categories?',
    answer:
      'Convert each category to a percentage, multiply by its weight and add everything up. That is how to work out grade results for any weighted syllabus, and the calculator shows each category’s contribution next to the total.',
  },
  {
    id: 'weighted-syllabus-formula',
    category: 'weighted',
    question: 'What is the exact formula for a weighted course grade?',
    answer:
      'A weighted course grade is computed by multiplying each syllabus category score percentage by its assigned syllabus weight, summing those weighted products, and dividing by the sum of active weights: Weighted Grade (%) = Σ(Category Score % × Category Weight) ÷ Σ(Active Category Weights).',
  },
  {
    id: 'final-exam-target-equation',
    category: 'exams',
    question: 'How does the Final Exam Target Grade Calculator determine my required exam score?',
    answer:
      'The Final Exam Target Simulator uses the algebraic formula: Required Final Score = (Target Course Grade − (Current Average × (1 − Final Weight))) ÷ Final Weight. For example, with an 88% current average, a 90% target grade, and a 25% final exam weight, you need (90 − (88 × 0.75)) ÷ 0.25 = 96.0% on the final exam.',
  },
  {
    id: 'incomplete-syllabus-weights',
    category: 'weighted',
    question: 'What happens if my entered category weights add up to less than 100% mid-semester?',
    answer:
      'When your entered category weights sum to less than 100% (such as 75% before taking a 25% final exam), the calculator automatically normalizes your current standing by dividing your earned weighted points by 75% rather than 100%, giving you an accurate mid-semester course average.',
  },
  {
    id: 'dropped-lowest-quiz-score',
    category: 'general',
    question: 'How do I account for dropped lowest quiz or homework scores in a weighted class?',
    answer:
      'Remove or exclude the dropped assignment from that category before averaging the remaining scores for that syllabus bucket, or delete the lowest row directly inside the assessment table so only counted coursework is weighted.',
  },
  {
    id: 'extra-credit-weighted-impact',
    category: 'weighted',
    question: 'How does extra credit affect a weighted syllabus vs. a total-points syllabus?',
    answer:
      'In a weighted syllabus, extra credit points added to a low-weight category (such as 10% Homework) only boost that specific category, whereas extra credit applied to a high-weight exam category (such as 40% Midterms) produces four times the increase in your overall course percentage.',
  },
  {
    id: 'weighted-points-or-percent-mode',
    category: 'weighted',
    question: 'Should I use Weighted (%) mode or Points mode for my class?',
    answer:
      'Check the grading section of your syllabus. If it lists category percentages such as Homework 20% and Exams 50%, use Weighted (%) mode. If your instructor adds up raw points and divides by the total possible, use Points mode. When a syllabus mixes both, turn each category’s points into a percentage first, then enter those percentages with their weights.',
  },
  {
    id: 'weighted-average-to-letter',
    category: 'general',
    question: 'What letter grade does a weighted average of 88.4% earn?',
    answer:
      'On the common 10-point scale an 88.4% is a B, because the B range runs from 80% to 89.99%. On the plus/minus scale it is a B+, which starts at 87%. The calculator shows the letter for whichever scale you select, and your syllabus decides which scale your school applies.',
  },
  {
    id: 'weighted-calculation-in-browser',
    category: 'general',
    question: 'Do I need an account to use the weighted grade calculator?',
    answer:
      'No. You can enter your assessments and weights and see your results straight away without signing up. The arithmetic runs in your browser, so you can try as many what-if scores as you like.',
  },
  {
    id: 'weighted-how-system-works',
    category: 'weighted',
    question: 'How does a weighted grading system work?',
    answer:
      'A weighted grading system splits a course into categories such as homework, quizzes, exams and a final, and gives each category a percentage of the course grade. You average the scores inside each category, multiply each average by its weight and add the results. A category with a higher weight moves your grade more than one with a lower weight, even if it contains fewer assignments.',
  },
  {
    id: 'weighted-category-weight-grading',
    category: 'weighted',
    question: 'What is category weight grading?',
    answer:
      'Category weight grading groups assignments into categories and weights each category instead of each assignment. If homework is 20% of the course, all homework together counts for 20% whether there are five assignments or fifty. The calculator applies the weights you enter to each category’s percentage.',
  },
  {
    id: 'weighted-calc-for-a-class',
    category: 'weighted',
    question: 'How do I calculate my weighted grade for a class?',
    answer:
      'Turn each category score into a percentage, multiply it by the category weight written as a decimal, then add the results. If some categories are not graded yet, divide by the total weight used so far. For example, 92% at 20%, 85% at 20%, 78% at 25% and 88% at 15% add up to 68.1 from 80% of the course, which is an 85.1% weighted grade.',
  },
  {
    id: 'weighted-average-grade-meaning',
    category: 'weighted',
    question: 'What is a weighted average grade?',
    answer:
      'A weighted average grade is an average in which some scores count more than others. A 100% on a quiz worth 10% and a 70% on an exam worth 90% give a weighted average of 73%, compared with a simple average of 85%.',
  },
  {
    id: 'weighted-how-to-calculate-by-hand',
    category: 'weighted',
    question: 'How to calculate weighted grades without a calculator?',
    answer:
      'Multiply each category percentage by its weight as a decimal, write down each product, and add the products. Then divide by the total of the weights you used. Keep one extra decimal place until the last step so rounding does not push you over a letter cutoff.',
  },
  {
    id: 'weighted-by-points',
    category: 'weighted',
    question: 'Can I use a weighted grade calculator with points instead of percentages?',
    answer:
      'Yes. In Points mode the calculator adds every point you earned and divides by every point possible, so no weights are needed. Scores of 45 out of 50, 88 out of 100 and 27 out of 30 give 160 of 180 points, or 88.9%. Use Weighted (%) mode when your syllabus gives each category its own percentage.',
  },
  {
    id: 'weighted-80-20-60-40',
    category: 'weighted',
    question: 'How do I calculate a weighted grade with an 80/20 or 60/40 split?',
    answer:
      'Multiply each part by its weight and add. With 80% coursework and a 20% exam, an 88% coursework average and a 72% exam give 0.80 × 88 + 0.20 × 72 = 84.8%. With 60% exams and 40% homework, a 75% exam average and 95% homework give 83%. Type the weights as 80 and 20, or 60 and 40, to get the same result here.',
  },
  {
    id: 'weighted-extra-credit-calculator',
    category: 'weighted',
    question: 'Does the weighted grade calculator allow extra credit?',
    answer:
      'Yes. Enter a score above the Out Of value, such as 105 out of 100, or add a bonus row. The result is not capped at 100%, so you can see the uncapped grade and then apply your instructor’s rule if extra credit is limited.',
  },
  {
    id: 'weighted-vs-unweighted-difference',
    category: 'general',
    question: 'What is the difference between weighted and unweighted grades?',
    answer:
      'In an unweighted grade every point or assignment counts the same. In a weighted grade each category counts for a set share, so an exam worth 40% moves the course grade far more than homework worth 10%. A weighted GPA is a different idea: it adds bonus points for honors or AP classes, and the GPA calculator handles it.',
  },
  {
    id: 'weighted-high-school-ap-honors',
    category: 'general',
    question: 'Can I use it for high school, AP and honors classes?',
    answer:
      'Yes for the class grade. Enter your teacher’s categories and weights to get the course percentage. AP and honors weighting usually changes the GPA scale rather than the class percentage, so take the resulting letter to the GPA calculator for the weighted GPA.',
  },
  {
    id: 'weighted-college-university-credits',
    category: 'general',
    question: 'How do I calculate a weighted grade for college or university modules with credits?',
    answer:
      'Enter each module’s percentage and use its credit value as the weight, so a 40-credit module counts twice as much as a 20-credit module. The calculator divides by the weights you enter, so they do not need to add up to 100. Grading scales and degree classes differ by country, so check your institution’s table for the final label.',
  },
  {
    id: 'weighted-needed-on-final',
    category: 'exams',
    question: 'What do I need on the final exam to keep my weighted grade?',
    answer:
      'Use needed score = (target − current grade × (1 − final weight)) ÷ final weight. With an 82% current grade, a 30% final and an 80% target, that is (80 − 82 × 0.70) ÷ 0.30 = 75.3%. The target grade simulator under your results does this for you.',
  },
  {
    id: 'weighted-excel-google-sheets',
    category: 'general',
    question: 'How do I make a weighted grade calculator in Excel or Google Sheets?',
    answer:
      'List each category percentage in one column and its weight in the next, then use =SUMPRODUCT(B2:B6, C2:C6) / SUM(C2:C6). It works the same in Excel and Google Sheets. This page gives the same answer without building a sheet, and it adds a letter grade and a final exam target.',
  },
  {
    id: 'weighted-canvas-powerschool-blackboard',
    category: 'general',
    question: 'Can I use it with Canvas, Blackboard or PowerSchool grades?',
    answer:
      'Yes, by typing the numbers in. Copy each category’s percentage or points from your school portal and add the weights from your syllabus. The calculator does not connect to school accounts or import anything, which also lets you test what-if scores before real ones are posted.',
  },
  {
    id: 'weighted-semester-full-year',
    category: 'general',
    question: 'How do I calculate a full-year or semester weighted grade?',
    answer:
      'For one semester, enter your categories and weights. For a full year, enter each term’s grade as a row and give each term the weight your school uses, such as 50 and 50. A term that counts for less gets a smaller weight.',
  },
  {
    id: 'weighted-free-app-teachers',
    category: 'general',
    question: 'Is there a free weighted grade calculator app, and can teachers use it?',
    answer:
      'It is free, needs no account and runs in your browser on a phone or computer. You can add it to your home screen from the browser menu, and it keeps working offline after the first visit. Teachers can use it to check one student’s weighted grade; the average grade calculator is the page for a class mean.',
  },
];

/** Weighted-course FAQs for /grade-calculator/ (intent: course grade from weighted categories). */
export const GENERIC_GRADE_FAQS: FAQItem[] = [
  {
    id: 'weighted-how-calculated',
    category: 'general',
    question: 'How do I calculate my weighted course grade?',
    answer:
      'Multiply each category average by its syllabus weight, add the products and divide by the total weight. Homework 85% at weight 20, quizzes 90% at weight 30 and tests 78% at weight 50 give (85 × 20 + 90 × 30 + 78 × 50) ÷ 100 = 83.0%, a B on the standard scale.',
  },
  {
    id: 'weighted-vs-simple-average',
    category: 'general',
    question: 'Why is my weighted grade different from a simple average?',
    answer:
      'A simple average treats every category alike; a weighted grade lets heavy categories count more. Scores of 85, 90 and 78 average 84.3% equally, but at weights 20, 30 and 50 they give 83.0%, because the lowest score sits in the heaviest category.',
  },
  {
    id: 'weighted-ungraded-work',
    category: 'general',
    question: 'How do I calculate my grade if some work is not graded yet?',
    answer:
      'Enter only the categories that have scores. The result is your standing on graded work so far, with the entered weights rescaled. Do not enter 0% for work you have not done yet — that records it as failed.',
  },
  {
    id: 'weighted-weights-not-100',
    category: 'general',
    question: 'What if my weights do not add up to 100?',
    answer:
      'Nothing breaks: only the ratios matter, so weights of 20, 30 and 40 match 22.2, 33.3 and 44.4. If the total is far from your syllabus total, though, check that no category is missing.',
  },
  {
    id: 'weighted-points-mode',
    category: 'general',
    question: 'My class grades by total points, not weights. What do I enter?',
    answer:
      'Switch to Points mode and enter points earned and points possible for each item. Scores of 45 out of 50, 88 out of 100 and 27 out of 30 pool to 160 of 180 points, or 88.9%. Use Weighted (%) mode only when the syllabus assigns category percentages.',
  },
  {
    id: 'weighted-one-test',
    category: 'general',
    question: 'Can I grade a single test here?',
    answer:
      'You can, but the test grade calculator is built for one paper: points earned, points possible, bonus points and the points needed for the next letter. This page is for combining weighted categories into a course grade, and the EZ grader chart on the homepage grades a whole stack by wrong answers.',
  },
  {
    id: 'weighted-final-exam-target',
    category: 'general',
    question: 'What do I need on the final exam to keep my grade?',
    answer:
      'That depends on your current weighted grade, the final’s weight and your target. The final exam grade calculator solves it directly and says plainly when a target is out of reach.',
  },
  {
    id: 'weighted-free-to-use',
    category: 'general',
    question: 'Is this weighted grade calculator free to use?',
    answer:
      'Yes. It runs in your browser, needs no account and works on a phone or a computer. Nothing you type is uploaded.',
  },
];
