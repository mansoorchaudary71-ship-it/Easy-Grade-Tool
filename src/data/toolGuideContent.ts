/**
 * Educational guide copy for the five grade tools (weighted grade, final exam, test grade, grade curve,
 * letter grade). Each guide keeps the same shape as before: a title (rendered as the card's H2) with the
 * tool photo directly under it, a lead paragraph, then H2/H3 sections. Wording lives here only; rendering
 * lives in components/ToolContentGuide.tsx.
 *
 * A run is [text] or [text, true] when the text is shown in bold.
 */

export type GuideRun = [string] | [string, true] | [string, 'link', string];

export type GuideBlock =
  | { t: 'title'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; runs: GuideRun[] }
  | { t: 'ol'; items: GuideRun[][] }
  | { t: 'ul'; items: GuideRun[][] };

export type ToolGuideKey = 'weighted' | 'final-exam' | 'test-grade' | 'grade-curve' | 'letter-grade';

export interface ToolGuideContent {
  /** key into RAW_GUIDE_IMAGES / GUIDE_PLACEHOLDERS (data/guideImages.ts) */
  imageKey: string;
  imageAlt: string;
  blocks: GuideBlock[];
}

/* ---- small authoring helpers: a run is a plain string, [text, true] for bold, or [text, 'link', href] for an internal link ---- */
type RunInput = string | [string, true] | [string, 'link', string];
const toRuns = (xs: RunInput[]): GuideRun[] => xs.map((x) => (typeof x === 'string' ? ([x] as GuideRun) : (x as GuideRun)));
const title = (text: string): GuideBlock => ({ t: 'title', text });
const h2 = (text: string): GuideBlock => ({ t: 'h2', text });
const h3 = (text: string): GuideBlock => ({ t: 'h3', text });
const p = (...runs: RunInput[]): GuideBlock => ({ t: 'p', runs: toRuns(runs) });
const ol = (...items: (RunInput | RunInput[])[]): GuideBlock => ({
  t: 'ol',
  items: items.map((i) => toRuns(Array.isArray(i) && typeof i[0] === 'string' && i[1] !== true ? (i as RunInput[]) : [i as RunInput])),
});
const ul = (...items: (RunInput | RunInput[])[]): GuideBlock => ({
  t: 'ul',
  items: items.map((i) => toRuns(Array.isArray(i) && typeof i[0] === 'string' && i[1] !== true ? (i as RunInput[]) : [i as RunInput])),
});

export const TOOL_GUIDE_CONTENT: Record<ToolGuideKey, ToolGuideContent> = {
  /* ------------------------------------------------------------------ /grade-calculator/ */
  weighted: {
    imageKey: 'weighted',
    imageAlt:
      'Hand pressing a pocket calculator beside a syllabus listing weighted grade percentages.',
    blocks: [
      title('Weighted grade calculator'),
      p(
        'A ',
        ['weighted grade calculator', true],
        ' builds one course grade from categories that count for different shares of the total. Enter each category average with its syllabus weight —.',
      ),

      h2('How a weighted course grade is calculated'),
      p(
        'Multiply each category average by its weight, add the products, then divide by the total weight you entered: course grade = (score × weight + score ×.',
      ),
      ol(
        'Copy the categories and weights from the syllabus grading section, exactly as printed.',
        'Average the work inside each category first, then enter that average as the category score.',
        'Read the weighted percentage and letter; each row shows how many course points that category contributes.',
      ),
      p(
        'Worked example: homework averages 85% at weight 20, quizzes 90% at weight 30 and tests 78% at weight 50. The course grade is (85 × 20 + 90 × 30 + 78 × 50) ÷ 100 = ',
        ['83.0%, a B', true],
        '. Tests contribute 39.0 of those points, quizzes 27.0 and homework 17.0 — which is why raising the test average helps most.',
      ),

      h2('Work still to come: omit it, do not zero it'),
      p(
        'Mid-term, some categories have no scores yet. Leave those rows out and the calculator divides by the weights entered so far, giving your standing on.',
      ),
      p(
        'Weights do not have to total 100. Weights of 20, 30 and 40 give the same result as 22.2, 33.3 and 44.4 because only the ratios matter. If your.',
      ),

      h2('Points grade calculator: weighted mode or points mode?'),
      p(
        'Check the syllabus wording. Percentages beside categories mean Weighted (%) mode. A course graded by adding every point earned and dividing by every.',
        ['points grade calculator', 'link', '/points-grade-calculator/'],
        ' shows the pooled-points method on its own.',
      ),

      h2('Common mistakes'),
      ul(
        'Averaging category percentages equally: 85, 90 and 78 average 84.3%, but weighted 20/30/50 they give 83.0%.',
        'Typing a weight as 0.20 in a formula that expects 20, or the reverse, shrinking one category to almost nothing.',
        'Rounding each category before weighting, which can push the total across a letter cutoff.',
        'Counting extra credit twice — once inside a category average and again as its own weighted row.',
        'Forgetting a dropped lowest score, which changes the category average before any weight is applied.',
      ),

      h2('Where to go next'),
      p(
        'To see how one category average is built from its assignments, use the ',
        ['category grade calculator', 'link', '/category-grade-calculator/'],
        '. For an equal-weight mean of scores, the ',
        ['average grade calculator', 'link', '/average-grade-calculator/'],
        ' is the right tool. To work backwards to the score a final must reach, open the ',
        ['final exam grade calculator', 'link', '/final-exam-grade-calculator/'],
        ', and to check the cutoffs behind the letter, see the ',
        ['letter grade calculator', 'link', '/letter-grade-calculator/'],
        '.',
      ),
    ],
  },

  /* ------------------------------------------------------------------ /final-exam-grade-calculator/ */
  'final-exam': {
    imageKey: 'final-exam',
    imageAlt:
      'Notebook, calculator and pen on a desk for working out the score needed on a final exam.',
    blocks: [
      title('What score do you need on the final?'),
      p(
        'A ',
        ['final exam grade calculator', true],
        ' (also called a final grade calculator) answers the question every student asks in finals week: what score do I need on the last exam to finish the.',
      ),

      h2('How Do I Calculate What I Need on My Final?'),
      p(
        'The calculation reverses the weighted-average formula. Your coursework has already banked a number of points, and the final has to supply the rest.',
      ),
      ol(
        'Find your current percentage in your gradebook or with the weighted grade calculator.',
        'Find the final exam weight in the syllabus and write it as a decimal (25% is 0.25).',
        'Choose the course result you are aiming for, for example 80%.',
        'Apply the formula: required score = (target − current percentage × (1 − weight)) ÷ weight.',
      ),
      p(
        'Say you hold 84%, the exam counts for 25% and you want 80%. Your coursework banks 84 × 0.75 = 63 points, so (80 − 63) ÷ 0.25 = ',
        ['68%', true],
        ', and a 68% on the exam secures an 80% course total.',
      ),

      h2('What Grade Do I Need on My Final Exam to Pass?'),
      p(
        'Passing is just another target. Enter the lowest passing mark in your syllabus (often 60% for a D, or 70% where a C is required) as your goal and read the result.',
      ),
      h3('What score do I need to pass?'),
      p(
        'Take a student with a 72% average and an exam worth 30%. To finish at 60%, the coursework banks 72 × 0.70 = 50.4 points, and (60 − 50.4) ÷ 0.30 =.',
      ),
      h3('Grade needed on final for an A, B or C'),
      p(
        'Using the same 84% standing and 25% weighting as the example above, a B (80%) needs 68% on the exam and a B+ (86%) needs 92%. An A (90%) would need.',
      ),

      h2('Final Exam Grade Calculator by Points'),
      h3('How do I find the final exam grade I need when my class uses points?'),
      p(
        'You can skip percentages and work in points. Multiply your target percentage by the total points in the course, then subtract the points you have.',
        ['68 out of 100', true],
        '. To use the calculator instead, enter the current percentage (82.4%) and the exam’s share of the total points (100 ÷ 600, or 16.7%).',
      ),

      h2('Final Exam Grade Calculator for College and High School'),
      h3('How do I include a midterm and other graded work?'),
      p(
        'Everything marked before the exam belongs in your current percentage. Homework worth 20% at 90% and a midterm worth 30% at 70% bank 18 + 21 = 39.',
      ),
      h3('What if the year has quarters, or the final has two parts?'),
      p(
        'For two quarters worth 40% each and an exam worth 20%, quarter results of 85% and 78% give a running total of 81.5%. Reaching 80% then takes (80 −.',
      ),
      h3('What is the lowest final exam score that still earns a C?'),
      p(
        'Choose the lowest C on your scale as the target. With a 76% standing and a 20% exam, the work so far banks 60.8 points, and (70 − 60.8) ÷ 0.20 = 46%..',
      ),

      h2('Dropped, Replaced or Missing Final Exams'),
      h3('How does a final exam that replaces my lowest test work?'),
      p(
        'The exam score takes the place of your lowest test, so your course total rises by the gap between the two scores multiplied by that test’s weight. If.',
      ),
      h3('How do I calculate a semester grade without a final exam?'),
      p(
        'Without an exam, your semester result is simply the weighted average of everything marked, so there is nothing to solve for; the weighted grade.',
      ),
      h3('What if my instructor curves the final?'),
      p(
        'Compare the required score with your expected score after the curve. A raw 70% with a 5-point curve counts as 75%, so aim for the raw score that.',
      ),

      h2('How Much Does the Final Exam Affect My Grade?'),
      p(
        'Every point on the exam moves your course total by the exam’s weight. On a 25% weighting, ten extra points add 2.5 to the course percentage, and on a.',
      ),
      h3('Final exam grade formula for Excel or Google Sheets'),
      p(
        'Put your current percentage in A1, the target in B1 and the exam weight as a decimal in C1, then use =(B1-A1*(1-C1))/C1. The inputs 84, 80 and 0.25.',
      ),

      h2('How to Read the Final Exam Score Needed'),
      ul(
        'Below 0%: you have already locked in that result. Even a zero on the exam would not pull you under it.',
        'Between 0% and 100%: this is your target. Study toward it with a margin of a few points.',
        'Above 100%: the target is out of reach with regular exam points. Pick the next realistic target or ask your instructor about extra credit.',
      ),

      h2('Final Grade Calculator vs. Weighted Grade Calculator'),
      p(
        'A weighted grade calculator tells you where you stand now by combining every graded category. A final exam grade calculator tells you what the last.',
      ),

      h2('Turn the Number into a Study Plan'),
      ul(
        'Convert the required percentage into points on the exam (65% on a 120-point exam is 78 points).',
        'Spend the most time on the topics that carry the most points, not the ones you enjoy most.',
        'Recalculate after every graded assignment, or when your instructor drops a score.',
        'If the result is above 100%, talk to your instructor early rather than after the exam.',
      ),

      h2('Common Mistakes When Solving for a Final Score'),
      p(
        'Enter the grade before the final, not a gradebook average that already counts the ungraded final as a zero. That placeholder zero pulls the current.',
        ['weighted grade calculator', 'link', '/grade-calculator/'],
        ' first.',
      ),
      p(
        'Use the exam weight from your own syllabus, and convert points before entering them: a 100-point final in a 600-point course is a 16.7% weight, not.',
      ),
      h2('Which Planning Tool Fits Your Question?'),
      ul(
        'One class, one target, one exam left: this final exam grade calculator.',
        'Several classes in the same finals week: the final grade planner ranks every required score together.',
        'A guessed score instead of a target: the what-if grade calculator shows the course grade each score produces.',
        'Points banked instead of percentages: the points needed for an A calculator solves from your point total.',
      ),
      p(
        'Open the ',
        ['final grade planner', 'link', '/final-grade-planner/'],
        ' for all your classes, the ',
        ['what-if grade calculator', 'link', '/what-if-grade-calculator/'],
        ' for scenarios, or the ',
        ['points needed for an A calculator', 'link', '/points-needed-for-an-a-calculator/'],
        ' when your gradebook counts points. Each tool uses the same weighted-average math; they differ only in which unknown you ask for.',
      ),
    ],
  },

  /* ------------------------------------------------------------------ /test-grade-calculator/ */
  'test-grade': {
    imageKey: 'test-grade',
    imageAlt:
      'Printed test score reports and a desk calculator used to work out a test grade percentage.',
    blocks: [
      title('Score, percentage and letter grade'),
      p(
        'A ',
        ['test grade calculator', true],
        ' turns a raw score into a percentage and a letter grade in one step. Enter what you earned and what the test was worth, add any extra credit, bonus.',
      ),

      h2('How to Calculate Test Percentage'),
      p(
        'Every test percentage uses one formula: points earned ÷ points possible × 100. The sections below show how it.',
      ),
      h3('How to calculate grade percentage'),
      p(
        'A grade percentage is the share of the available marks you earned. If a test is worth 50 points and you scored 42, divide 42 by 50 to get 0.84 and multiply by 100 for ',
        ['84%', true],
        '.',
      ),
      h3('How do I calculate a test score percentage?'),
      ol(
        'Write down the points you earned.',
        'Write down the points possible. Use the number of questions only if every question is worth one point.',
        'Divide what you earned by what the test was worth.',
        'Multiply by 100 and round the way your teacher does.',
      ),
      h3('Points possible to percentage for common test sizes'),
      ul(
        '17 out of 20 is 85%.',
        '22 out of 25 is 88%.',
        '26 out of 30 is 86.7%.',
        '33 out of 40 is 82.5%.',
      ),
      h3('What percentage is X out of Y questions?'),
      p(
        'Replace X with the questions you got right and Y with the total number of questions: percentage = X ÷ Y ×.',
      ),
      h3('Wrong answers to percentage'),
      p(
        'If you only know how many questions you missed, subtract them first: (total − wrong) ÷ total × 100. Missing 4 questions on a 25-question test gives.',
      ),

      h2('Test Grade Calculator Based on Points or Number of Questions'),
      h3('How does a test grade calculator based on points work?'),
      p(
        'Many tests give questions different values, such as 2-mark multiple choice, 5-mark short answers and a 10-mark essay. Add up everything you earned.',
      ),
      h3('Multiple choice test grade calculator: how much is each question worth?'),
      p(
        'When every question is worth one point, divide 100 by the number of questions to find what each one is worth:',
      ),
      ul(
        '20 questions: each is worth 5%, so 18 correct is 90%.',
        '40 questions: each is worth 2.5%, so 34 correct is 85%.',
        '50 questions: each is worth 2%, so 45 correct is 90%.',
      ),
      h3('Test grade calculator with partial credit and half points'),
      p(
        'Add partial credit to your total as a decimal before you divide. A paper with 38.5 out of 50 is 77%. The.',
      ),

      h2('Using the Test Score Percentage Calculator'),
      ol(
        'Type the points earned and the points possible.',
        'Add bonus marks if your teacher gave extra credit; they count toward the earned side only.',
        'Enter a late penalty if your teacher deducts points for it.',
        'Choose the standard or plus/minus grading scale, then read the percentage, the letter grade and the gap to the next letter.',
      ),

      h2('What Test Grade Do I Need? Points to Pass and Points for Each Letter'),
      h3('What test grade do I need to pass?'),
      p(
        'Multiply the total available by the pass mark. A 60% pass mark on a 50-point test is 30, a 70% pass mark on a.',
      ),
      h3('How many points do I need for an A, B, C or D?'),
      p('On a 50-point test with the common 10-point scale, the cutoffs are:'),
      ul(
        'A (90%): 45 of 50',
        'B (80%): 40 of 50',
        'C (70%): 35 of 50',
        'D (60%): 30 of 50',
      ),
      p(
        'The “points needed” table under the calculator builds this list for any test size and for the plus/minus scale.',
      ),
      h3('How many questions can I miss and still get a B?'),
      p(
        'Take 20% of the test total and round down. On a 25-question test you can miss 5 questions and keep 80%, and on a 50-question test you can miss 10.',
      ),

      h2('From Test Percentage to Letter Grade'),
      p(
        'The percentage is math; the letter is policy. On the common 10-point scale 90% and up is an A, 80–89% a B, 70–79% a C, 60–69% a D and anything below.',
      ),

      h2('Test Grade Calculator with Extra Credit, Bonus Points and Penalties'),
      ul(
        'Extra credit raises the points earned only, so a score can pass 100%. Some teachers cap it at 100%.',
        'A penalty in points is subtracted before dividing. A percentage penalty is taken off the finished result.',
        'Round only at the end. Rounding early can push a score across a grade cutoff by mistake.',
      ),
      p(
        'Example: 42 on a 50-point test plus 2 bonus marks is 44 ÷ 50 = ',
        ['88%', true],
        ', and a 5-point late penalty on the original 42 would give 37 ÷ 50 = 74%.',
      ),

      h2('What If? How a Test Score Affects Your Overall Grade'),
      h3('What if I get a certain score on my next test?'),
      p(
        'Type the score you hope for into the earned box and read the percentage and letter, or compare it with the needed-score table to see the lowest.',
      ),
      h3('How much will one test affect my overall grade?'),
      p(
        'A test moves your course grade by its weight times the change in your score. If a test counts for 20% of the course, a 90% instead of a 70% adds 0.20.',
      ),
      h3('Dropping the lowest test or replacing it with the final exam'),
      p(
        'Work out each test percentage first. To drop the lowest, remove it and average the others: 72%, 85%, 90% and 88% average 83.75%, but without the 72%.',
      ),
      h3('Weighted test grades: tests versus quizzes'),
      p(
        'When tests count more than quizzes, average each group, multiply by its weight and add the results. A test.',
      ),

      h2('Test Grade Calculator for Teachers, Students, High School and College'),
      p(
        'Students use a test grade calculator to check a score before the grade is posted and to see what a retake or extra-credit question would change..',
      ),
      h3('Is this the right calculator for AP, SAT or IELTS scores?'),
      p(
        'No. Those exams are scored with official conversion tables, not with a simple earned-over-possible percentage. This page is for classroom tests.',
      ),

      h2('Partial Credit, Dropped Questions and Changing Denominators'),
      p(
        'A test denominator is not sacred. If a question is dropped after marking because it was ambiguous, the fair calculation removes both its points from.',
      ),
      p(
        'Partial credit works the opposite way: the denominator stays fixed while rubric points accumulate inside it. A constructed-response item worth 6.',
      ),
      h2('Why Two Tests With the Same Percentage Are Not Equal Evidence'),
      p(
        'Eighteen out of 20 and 90 out of 100 both equal 90%, but they do not carry the same information. On the shorter test, one question is worth five.',
      ),
      p(
        'That distinction matters when a teacher drops a lowest quiz or averages several assessments. A short quiz can swing wildly from week to week without.',
      ),
      h2('Common test-grading mistakes'),
      p(
        'Dividing by the questions attempted instead of the questions set inflates the score: 40 correct out of 45 attempted on a 50-question test is 80%, not.',
      ),
      p(
        'For a short quiz graded by misses, use the ',
        ['quiz grade calculator', 'link', '/quiz-grade-calculator/'],
        '. For rubric totals with unequal item values, the ',
        ['points grade calculator', 'link', '/points-grade-calculator/'],
        ' keeps the denominator honest. Once you have the percent, the ',
        ['letter grade calculator', 'link', '/letter-grade-calculator/'],
        ' shows the letter on both common scales, and the ',
        ['weighted grade calculator', 'link', '/grade-calculator/'],
        ' shows what the test does to the course grade.',
      ),
    ],
  },

  /* ------------------------------------------------------------------ /grade-curve-calculator/ */
  'grade-curve': {
    imageKey: 'grade-curve',
    imageAlt: 'Score charts and a desk calculator on a wooden desk, used to curve grades with a bell curve.',
    blocks: [
      title('Grade Curve Calculator: How to Curve Grades and Test Scores'),
      p(
        'A ',
        ['grade curve calculator', true],
        ' adjusts raw test scores with a rule applied to every student, then shows the before-and-after scores, the class mean and median, and the letter.',
      ),

      h2('What Is a Grade Curve?'),
      p(
        'Curving means changing raw scores with one consistent rule, usually because a test turned out harder than.',
      ),
      h3('Curve vs. bell curve'),
      p(
        'Four of the methods below move every score by a fixed rule, so the order of students and the gaps between them stay recognizable, and none of them.',
      ),

      h2('How to Curve Grades: The Five Methods'),
      h3('How do you grade on a curve with flat points?'),
      p('Add the same number of points to everyone: curved score = raw score + k. A +5 curve turns a 70 into a 75 and.'),
      h3('How do you curve a test so the top score is 100?'),
      p('Add the difference between the maximum score and the highest raw score: curved score = raw score + (maximum −.'),
      h3('What is a square root grade curve?'),
      p('For a 100-point test, curved score = 10 × √raw score. A 64 becomes 80 and a 36 becomes 60, so low scores gain the most and the spread of the class.'),
      h3('What is a cube-root grade curve?'),
      p('The cube-root curve is the square-root curve with a stronger lift: curved score = 100 × the cube root of (raw score ÷ 100). On a 100-point test a raw.'),
      h3('How does a bell curve work?'),
      p('Turn each score into a z-score, (score − class mean) ÷ standard deviation, then rebuild it on the distribution you want: new score = target average +.'),
      h3('How do you curve grades using the class average?'),
      p('Shift every score by the gap between your target mean and the actual mean: curved score = raw score + (target.'),

      h2('Grade Curve Calculator with Mean, Median and Standard Deviation'),
      h3('How do I find the class mean and median?'),
      p('The mean is the sum of all scores divided by the number of scores, and the median is the middle score once they are sorted. For 55, 62, 70, 78 and 85.'),
      h3('How do I curve grades using the mean and standard deviation?'),
      p('Convert each score to a z-score, (score − mean) ÷ standard deviation, then rebuild it with the mean and spread you want: new score = target mean +.'),

      h2('How to Use the Grade Curve Calculator'),
      ol(
        'Paste the raw scores, one per line or separated by commas.',
        'Set the maximum score if the test was not out of 100 points.',
        'Choose a curving method and enter its setting (points to add, or the target average).',
        'Decide whether scores should be capped at the maximum.',
        'Compare the before-and-after table, the mean, the median and the letter grades, then print the result.',
      ),

      h2('Grade Curve Calculator from Points, for Exams and Final Grades'),
      h3('How do I curve a test that is not out of 100?'),
      p('Enter the points the test was worth as the maximum score. The square-root curve then becomes maximum × √(raw.'),
      h3('Can I curve a final exam or a final grade?'),
      p('Yes. Paste the final exam scores and apply the curve, then enter the curved scores in the weighted grade calculator to see course grades. Many.'),
      h3('What is my letter grade after the curve?'),
      p('Every curved score in the results table carries a letter on the A–F or plus/minus scale. A raw 74 with a +8.'),

      h2('Choosing a Fair Curve'),
      ul(
        'Use flat points when one question was ambiguous or a topic was not taught.',
        'Use top score to 100 when the test was harder than intended and nobody reached full marks.',
        'Use the square-root curve when many scores are low and you want to lift the bottom most.',
        'Use the target average when your department expects a particular class mean.',
        'Use the bell curve when your policy grades on a normal distribution: set the average and spread your.',
      ),
      p(
        'Capping at the maximum hides what happens at the top: scores of 97 and 99 can both become 100 after a +5.',
      ),
      p(
        'Deciding whether to curve at all is a separate question from which method to use — see ',
        ['when to curve grades', 'link', '/blog/when-to-curve-grades/'],
        ' for the signs a test needs a curve and the fairness checks to run first.',
      ),

      h2('Explaining a Curve to a Class Without Losing Trust'),
      p(
        'A curve announced with the grades feels like a favour; a curve announced before the test feels like policy. State the method in the syllabus or on.',
      ),
      p(
        'Show the before-and-after table, not just the final letters. When students can see that every score moved by the same rule, and that no one’s rank.',
      ),
      p(
        'Never curve down silently. If the method would lower anyone’s score, say so in advance and explain why, or cap the curve at each student’s raw score..',
      ),

      h2('How to Grade on a Curve in Excel or Google Sheets'),
      p(
        'Put the raw scores in column A. A flat +5 curve capped at 100 is =MIN(100, A2+5), a target average of 78 is =MIN(100, A2+(78-AVERAGE($A$2:$A$30))).',
      ),

      h2('Curved Grades and the Gradebook'),
      p(
        'After curving, enter the curved scores in the weighted grade calculator to see course grades, and check the cutoffs behind each letter with the.',
      ),
      h2('Edge cases: small classes, ties at the cap, curving twice'),
      p(
        'A bell curve on a class of five is mostly noise: one outlier stretches the standard deviation and moves everyone else. Flat points or a target.',
      ),
      p(
        'Before curving, check the class spread with the ',
        ['average grade calculator', 'link', '/average-grade-calculator/'],
        ' or the class average tools, grade a single paper with the ',
        ['test grade calculator', 'link', '/test-grade-calculator/'],
        ', then carry curved scores into the ',
        ['weighted grade calculator', 'link', '/grade-calculator/'],
        ' and confirm letters on the ',
        ['letter grade calculator', 'link', '/letter-grade-calculator/'],
        '.',
      ),
    ],
  },

  /* ------------------------------------------------------------------ /letter-grade-calculator/ */
  'letter-grade': {
    imageKey: 'letter-grade',
    imageAlt: 'Graduation cap beside a transcript and calculator, showing percent-to-letter-grade conversion.',
    blocks: [
      title('Letter Grade Calculator: Percent to Letter Grade, GPA and A–F Scale'),
      p(
        'A ',
        ['letter grade calculator', true],
        ' converts any percentage into a letter and 4.0 GPA points, or shows the percentage range behind a letter. It works as a ',
        ['percent to letter grade calculator', true],
        ' for high school and college classes, on the A–F grading scale most US schools use and on the common plus/minus version.',
      ),

      h2('Understanding the A–F Grading Scale'),
      h3('How does the A to F grading scale work?'),
      p(
        'The A to F grading scale sorts percentages into five bands. On the common 10-point scale an A is 90–100%, a B is 80–89%, a C is 70–79%, a D is 60–69%.',
      ),
      h3('Letter grade percentage chart'),
      ul(
        'A: 90–100% (4.0 GPA points)',
        'B: 80–89% (3.0)',
        'C: 70–79% (2.0)',
        'D: 60–69% (1.0)',
        'F: below 60% (0.0)',
      ),
      p(
        'The plus/minus version splits each band into thirds: A+ starts at 97, A at 93, A- at 90, B+ at 87, B at 83, B- at 80, and so on down to D- at 60.',
      ),
      h3('What percentage is an A grade?'),
      p(
        'On the standard scale an A is 90% or higher. On the plus/minus scale a plain A runs from 93% to 96.99%, with A- starting at 90% and A+ at 97%.',
      ),
      h3('What percentage do you need to get an A?'),
      p(
        'Most classes need 90%, and some schools require 93%. Check your syllabus: under a 93 cutoff a 91.5% is an A-.',
      ),
      h3('What percentage is a B grade?'),
      p(
        'A B is 80–89% on the standard scale. On the plus/minus scale a B- is 80–82.99%, a B is 83–86.99% and a B+ is 87–89.99%.',
      ),

      h2('Percent to Letter Grade: How the Calculator Works'),
      ol(
        'Enter the percentage. Use your unrounded course average if you have it.',
        'Pick the standard or the plus/minus scale.',
        'Read the letter, the GPA points and how far you are from the next cutoff.',
        'To go the other way, choose a letter to see its percentage range and midpoint.',
      ),
      h3('How do I calculate my letter grade?'),
      p(
        'First turn your score into a percentage: points earned ÷ points possible × 100. Then match the percentage to.',
      ),
      h3('How do I convert points or a score to a letter grade?'),
      p(
        'Points, scores and numbers all work the same way: divide by the total possible, multiply by 100, and enter the percentage. If you have several.',
      ),

      h2('What Letter Grade Is My Score? Common Percentages'),
      ul(
        '96% (48 out of 50): A on the standard scale (4.0), A on plus/minus (4.0)',
        '93%: A (4.0) on both scales',
        '88%: B (3.0) on the standard scale, B+ (3.3) on plus/minus',
        '85%: B (3.0) on both scales',
        '80%: B (3.0) on the standard scale, B- (2.7) on plus/minus',
        '73%: C (2.0) on both scales',
        '70% (35 out of 50): C (2.0) on the standard scale, C- (1.7) on plus/minus',
        '66%: D (1.0) on both scales',
        '60% (30 out of 50): D (1.0) on the standard scale, D- (0.7) on plus/minus',
      ),
      h3('Is 80% what letter grade?'),
      p(
        'An 80% is a B on the standard scale and a B- on the plus/minus scale, because 80 is the lowest B- there. It is the bottom of the B range on both.',
      ),
      h3('Is a 93% an A or a B?'),
      p(
        'A 93% is an A on both common scales. It is a B only if your school uses a very high A cutoff such as 94 or 95.',
      ),
      h3('Standard versus plus/minus: the same percent, different letters'),
      p(
        'The same percent can carry two different letters, and the difference is purely the scale. On the standard scale the bands are wide — A from 90, B.',
      ),
      h3('What letter grade is 70%, and is a 30 out of 50 a bad grade?'),
      p(
        'A 70% (35 out of 50) is a C on the standard scale and a C- on the plus/minus scale. A 30 out of 50 is 60%, a.',
      ),
      h3('What letter grade is an 85 in college?'),
      p(
        'An 85% is a B (3.0) at most colleges, on both the standard and the plus/minus scale. Some colleges publish their own table, so the course syllabus decides.',
      ),

      h2('Letter Grade to GPA Calculator: Points on the 4.0 Scale'),
      h3('How do I convert a percentage to a 4.0 GPA?'),
      p(
        'Convert the percentage to a letter, then read the points for that letter. The calculator shows both at once..',
      ),
      h3('How many GPA points does each letter grade earn?'),
      ul(
        'A+ and A: 4.0, A-: 3.7',
        'B+: 3.3, B: 3.0, B-: 2.7',
        'C+: 2.3, C: 2.0, C-: 1.7',
        'D+: 1.3, D: 1.0, D-: 0.7',
        'F: 0.0',
      ),
      h3('Is GPA determined by letter grade?'),
      p(
        'Yes. Each course’s letter becomes grade points, the points are multiplied by the course’s credit hours, and.',
      ),
      h3('Is a 3.9 GPA an A, and are all B’s a 3.5 GPA?'),
      p(
        'A 3.9 is an A average. With equal-credit courses, one B among ten A grades gives exactly 3.9. All B grades.',
      ),
      h3('Is a 2.7 GPA a B-?'),
      p(
        'On the common plus/minus scale a 2.7 is worth a B-. A 2.75 sits slightly above a B- and below a B (3.0).',
      ),
      h3('Will one C ruin a 4.0 GPA?'),
      p(
        'No. One C among ten equal-credit A courses gives a 3.8, and among forty courses it gives a 3.95. The more credits you have, the less a single grade moves your GPA.',
      ),

      h2('Letter Grades for College, High School and Teachers'),
      p(
        'Colleges and universities often use the plus/minus scale and weight each course by its credit hours. Many high schools use the plain A–F scale, and.',
      ),
      p(
        'Outside the US the rules differ. Canadian schools often use a 4.0 or 4.3 letter scale that varies by province and university, and many Australian.',
      ),

      h2('Why Your School’s Scale May Differ'),
      p(
        'Seven-point scales that start an A at 93, cutoffs at 94 or 95, and an A+ worth 4.3 all exist, and so do.',
      ),
      h3('How to check your school’s scale'),
      p(
        'The syllabus is the first place to look: most teachers print their scale on the first page. If it is not there, the student handbook or the.',
      ),

      h2('From Letter Grade to GPA and Final Grade'),
      p(
        'A letter turns into grade points, and grade points are weighted by credit hours. Take the letters you find here to the GPA calculator to get your.',
      ),

      h2('What is a B+ letter grade?'),
      p(
        'A B+ is a letter grade on the plus/minus scale. It sits one step above a plain B and one step below an A−.',
      ),
      ul(
        'Percent range on the plus/minus scale: 87–89.99%',
        'GPA points: 3.3 on the 4.0 scale',
        'Standard A–F scale equivalent: B (3.0) — there is no B+ on the standard scale',
        'Points above a plain B: B starts at 83%, so 87% is 4 points into B+ territory',
        'Points below an A−: A− starts at 90%, so 87% is 3 points short of an A−',
      ),
      p(
        'An 87% is the lowest percent that earns a B+ — 86% is still a B on both scales. On the standard A–F scale the same 87% is simply a B (3.0 GPA.',
      ),

      h2('Conduct Marks, Effort Codes and Incomplete Letters'),
      p(
        'Not every letter printed near a subject grade is an academic letter grade. Report cards may add conduct, effort, attendance or citizenship codes.',
      ),
      p(
        'An incomplete is also not a low letter grade waiting for conversion. It records unfinished work and normally carries no GPA points until the missing.',
      ),
      h2('Reading a Percentage Beside a Letter on a Transcript'),
      p(
        'Some transcripts print both a percentage and a letter, and the pair can look inconsistent when the percentage was rounded for display. A printed 90.',
      ),
      p(
        'Do not repair such a pair by choosing whichever value looks better. Ask which figure the institution treats as official. Admissions offices and.',
      ),
      p(
        'Transfer records add another layer because the receiving school may preserve the sending school’s letter while discarding its percentage. That is not.',
      ),
      h2('Common letter-grade mistakes'),
      p(
        'Treating a midpoint as a real score is the most frequent error: a B recorded as 85% for a transfer form may have been anywhere from 80% to 89.99%..',
      ),
      p(
        'Start from points with the ',
        ['test grade calculator', 'link', '/test-grade-calculator/'],
        ' or the ',
        ['points grade calculator', 'link', '/points-grade-calculator/'],
        ', build the course percent in the ',
        ['weighted grade calculator', 'link', '/grade-calculator/'],
        ', then combine letters and credits in the ',
        ['GPA calculator', 'link', '/gpa-calculator/'],
        '.',
      ),
    ],
  },
};
