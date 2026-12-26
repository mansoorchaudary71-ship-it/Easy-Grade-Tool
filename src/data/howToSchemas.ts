import { SITE_LAUNCH_DATE, CONTACT_EMAIL } from './seoConfig.ts';
import { getPageDatePublishedIso, getPageLastModifiedIso, normalizePagePath } from './pageDates.ts';

/**
 * Per-page HowTo structured data (Phase 2/3 SEO, 2026-11-28).
 *
 * One HowTo block per page, written for what THAT page's tool does — never for a
 * feature the tool lacks. The generic weighted-grade HowTo in
 * `src/components/ManualGradeHowTo.tsx` (`getHowToSchema`) is NOT used here: it
 * describes weighted-grade maths, so it must not be emitted on the retitled
 * `/grade-calculator/` (EZ Grader intent) or on GPA/converter pages.
 *
 * `/cgpa-to-percentage-calculator/` is deliberately ABSENT: it already has its
 * own HowTo via `getCgpaHowToSchema` (wired as `hasCgpaHowTo` in the injector).
 * `resolvePageHowTo` returns `undefined` for it so the two never double-emit.
 *
 * Grading-scale N-question pages share one template: the page size `{n}` is
 * substituted at resolve time (`/grading-scale/16-questions/` etc.).
 */

export interface PageHowToStep {
  name: string;
  text: string;
  formula?: string;
}

export interface PageHowToData {
  name: string;
  description: string;
  totalTime?: string;
  steps: PageHowToStep[];
}

const HOWTO_BY_PATH: Record<string, PageHowToData> = {
  '/': {
    name: 'How to Use the EZ Grader Chart',
    description:
      'Use the EZ grader chart to grade a test: enter the number of questions, pick a scale, count the wrong answers and read the percentage and letter grade.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter the number of questions',
        text: 'Count the questions on the test and enter that number above. The chart builds one row for every possible number of wrong answers.',
      },
      {
        name: 'Pick your grading scale',
        text: 'Choose the standard A–F scale, the plus/minus scale, or the 7-point scale — or set your own cutoffs. The chart updates immediately.',
        formula: 'Standard scale: A 90%, B 80%, C 70%, D 60%. 7-point scale: A 93%, B 86%, C 79%, D 72%.',
      },
      {
        name: 'Count the wrong answers on a paper',
        text: 'Mark the paper and count how many answers are wrong. Each row of the chart is one wrong-answer count.',
      },
      {
        name: 'Read the percentage and letter across the row',
        text: 'Find the row for that wrong-answer count and read the percentage and letter grade straight off it — no division per paper.',
        formula: 'Percentage = (questions − wrong answers) ÷ questions × 100',
      },
      {
        name: 'Print the chart or save a PDF',
        text: 'Press Print chart for a clean printout, or Download PDF to keep the chart beside you while you grade the stack.',
      },
    ],
  },
  '/grade-calculator': {
    name: 'How to Calculate a Grade',
    description:
      'Calculate a grade from points earned and points possible, read the letter grade, and use the EZ grader chart for a whole test.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter the points earned and the points possible',
        text: 'Type the score as points earned out of points possible — for example 42 out of 50. For a test counted by questions, use the EZ grader chart on the homepage instead.',
      },
      {
        name: 'Work out the percentage',
        text: 'Divide the points earned by the points possible and multiply by 100.',
        formula: 'Percentage = points earned ÷ points possible × 100',
      },
      {
        name: 'Read the letter grade',
        text: 'Match the percentage to your grading scale. On the standard scale, 90% and above is an A, 80% a B, 70% a C and 60% a D.',
      },
      {
        name: 'Add more scores if the grade has parts',
        text: 'If the grade comes from several pieces of work, enter each one. For a course split into weighted categories, use the category grade calculator; for one final exam, use the final exam grade calculator.',
      },
      {
        name: 'Print or save the result',
        text: 'Print the result or export the grade report as a PDF for your records.',
      },
    ],
  },
  '/gpa-calculator': {
    name: 'How to Calculate Your Projected GPA',
    description:
      'Calculate your projected GPA: list courses with grades and credit hours, work out quality points, and divide by total credits.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'List every course with its grade and credit hours',
        text: 'Enter each course’s final letter grade and its credit hours. A 4-credit course counts more than a 2-credit course with the same grade.',
      },
      {
        name: 'Turn each letter into grade points',
        text: 'Use the 4.0 scale: A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0, with plus/minus steps (A- = 3.7, B+ = 3.3). If your school counts A+ as 4.3 (a few use 4.33), set that in the calculator.',
      },
      {
        name: 'Multiply grade points by credit hours',
        text: 'Each course’s grade points times its credit hours gives its quality points.',
        formula: 'Quality points = grade points × credit hours',
      },
      {
        name: 'Add the quality points and divide by total credits',
        text: 'Add all the quality points together and divide by the total credit hours. That is your semester GPA.',
        formula: 'GPA = total quality points ÷ total credits',
      },
      {
        name: 'Project the cumulative figure',
        text: 'Add your previous GPA and credits to see the cumulative result. Try different grades for the next term to project where your overall GPA lands — the calculator shows the combined figure live, before grades post.',
      },
    ],
  },
  '/weighted-gpa-calculator': {
    name: 'How to Calculate a Weighted GPA',
    description:
      'Calculate a weighted GPA: list courses with grades, credits and levels, add honors or AP/IB bonuses, and divide by total credits.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'List each course with its grade, credits and level',
        text: 'Enter every course, marking each one regular, honors or AP/IB.',
      },
      {
        name: 'Turn each letter into 4.0-scale points',
        text: 'A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0, with plus/minus steps (A- = 3.7, B+ = 3.3).',
      },
      {
        name: 'Add your school’s bonus for harder courses',
        text: 'Add the bonus your school publishes — commonly 0.5 for honors and 1.0 for AP or IB. A course graded F earns no bonus.',
        formula: 'Weighted points = grade points + bonus',
      },
      {
        name: 'Multiply by credits and add everything up',
        text: 'Multiply each course’s weighted points by its credits, then add all the products together.',
        formula: 'Weighted GPA = sum of (grade points + bonus) × credits ÷ total credits',
      },
      {
        name: 'Divide by total credits and compare with unweighted',
        text: 'Divide the total by the total credits. The calculator shows the weighted and unweighted GPA side by side, from the same courses.',
      },
    ],
  },
  '/semester-gpa-calculator': {
    name: 'How to Calculate Your Semester GPA',
    description: 'Calculate your semester GPA from this term’s courses, grades and credit hours.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'List this semester’s courses',
        text: 'Enter each course with its final letter grade and credit hours. Leave pass/fail courses out.',
      },
      {
        name: 'Convert letters to grade points',
        text: 'A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0, with plus/minus steps (A- = 3.7, B+ = 3.3).',
      },
      {
        name: 'Multiply by credits to get quality points',
        text: 'Grade points times credit hours, per course.',
        formula: 'Quality points = grade points × credit hours',
      },
      {
        name: 'Divide total quality points by total credits',
        text: 'The result is your semester GPA for this term only.',
        formula: 'Semester GPA = total quality points ÷ total credits',
      },
    ],
  },
  '/cumulative-gpa-calculator': {
    name: 'How to Calculate Your Cumulative GPA',
    description:
      'Calculate your cumulative GPA from your previous GPA and credits plus this semester’s GPA and credits.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Enter your previous GPA and credits',
        text: 'Use the cumulative GPA and total credits on your transcript so far.',
      },
      {
        name: 'Enter this semester’s GPA and credits',
        text: 'Use the semester GPA from your courses, with the credits that semester carried.',
      },
      {
        name: 'Weight each GPA by its credits and add them',
        text: 'Multiply each GPA by its credits, then add the two products.',
        formula: 'Cumulative GPA = (previous GPA × previous credits + semester GPA × semester credits) ÷ total credits',
      },
      {
        name: 'Test the semester GPA you need',
        text: 'Try a higher semester GPA to see what it does to the cumulative figure. If the semester GPA needed for a target is above 4.0, the target cannot be reached in one semester.',
      },
    ],
  },
  '/high-school-gpa-calculator': {
    name: 'How to Calculate Your High School GPA',
    description: 'Calculate your high school GPA from your courses, grades, levels and credits.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'List your courses with grades and levels',
        text: 'Enter each course, marking it regular, honors or AP/IB. Most high school courses count as one credit each.',
      },
      {
        name: 'Convert letters to grade points',
        text: 'A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0, with plus/minus steps where your school uses them.',
      },
      {
        name: 'Add your school’s bonus for weighted courses',
        text: 'Commonly 0.5 for honors and 1.0 for AP/IB — but use your school’s published table, not another school’s.',
      },
      {
        name: 'Average with credits and read both figures',
        text: 'Divide total quality points by total credits. The calculator shows the weighted and unweighted GPA side by side.',
        formula: 'GPA = total quality points ÷ total credits',
      },
    ],
  },
  '/college-gpa-calculator': {
    name: 'How to Calculate Your College GPA',
    description: 'Calculate your college GPA from your courses, letter grades and credit hours.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'List your courses with grades and credit hours',
        text: 'Enter each course’s letter grade and its credit hours. Credit hours decide the weight: a 4-credit A moves your GPA twice as much as a 2-credit A.',
      },
      {
        name: 'Convert letters to grade points',
        text: 'A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0, with plus/minus steps (A- = 3.7, B+ = 3.3). Leave pass/fail courses out.',
      },
      {
        name: 'Multiply grade points by credit hours',
        text: 'Each course’s grade points times its credit hours gives its quality points.',
        formula: 'Quality points = grade points × credit hours',
      },
      {
        name: 'Divide by total credit hours',
        text: 'Total quality points divided by total credit hours is the semester GPA. Add your previous GPA and credits for the cumulative figure.',
        formula: 'Semester GPA = total quality points ÷ total credit hours',
      },
    ],
  },
  '/weighted-vs-unweighted-gpa': {
    name: 'How to Compare Weighted and Unweighted GPA',
    description: 'Compare weighted and unweighted GPA from the same course list.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'List the same courses for both figures',
        text: 'Use one course list so the two GPAs describe the same grades.',
      },
      {
        name: 'Work out the unweighted GPA first',
        text: 'Convert every letter to 4.0-scale points, multiply by credits, add the quality points and divide by total credits. Every course counts the same.',
      },
      {
        name: 'Add the bonus points for the weighted GPA',
        text: 'Add your school’s bonus (commonly 0.5 for honors, 1.0 for AP/IB) to each weighted course’s points, then average again the same way.',
      },
      {
        name: 'Read the gap between the two',
        text: 'The difference is entirely the bonus points. A large gap means a schedule full of weighted courses; report the figure your school prints, on the scale it prints it on.',
      },
    ],
  },
  '/final-grade-planner': {
    name: 'How to Plan Every Final at Once',
    description:
      'Plan every final at once: enter each class’s current grade, final weight and target, and read the required score.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter every class',
        text: 'Add up to 10 classes, each with its current grade, the final exam’s weight and the target grade.',
      },
      {
        name: 'Solve each class separately',
        text: 'Each class gets its own required final score from its own numbers.',
        formula: 'Required final = (target − current grade × (1 − final weight)) ÷ final weight',
      },
      {
        name: 'Sort the three verdicts',
        text: 'Secured means the target holds even with 0% on the final. Possible means the required score is between 0% and 100%. Impossible means the required score is above 100% — no final score reaches that target.',
      },
      {
        name: 'Rank revision time by the gap',
        text: 'Put the most hours where the gap between the current grade and the required final is largest, and re-target the impossible ones now, while there is still time to choose.',
      },
    ],
  },
  '/what-if-grade-calculator': {
    name: 'How to Work Out What Happens to Your Grade If You Score a Certain Mark',
    description:
      'Simulate your final course grade for any score on the work that is still to come, from your current grade and the remaining weight.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter your current grade',
        text: 'Read the percentage you hold now from your gradebook, or work it out with the weighted grade calculator.',
      },
      {
        name: 'Enter the weight of the work still to come',
        text: 'Add up the syllabus weights of everything not yet graded. If the final is the only work left and it counts 25%, the remaining weight is 25.',
      },
      {
        name: 'Try a hypothetical score',
        text: 'Type any score, or read the scenario table for 60, 70, 80, 90 and 100.',
        formula: 'Final grade = current grade × (1 − remaining weight) + hypothetical score × remaining weight',
      },
      {
        name: 'Read the grade and letter for each scenario',
        text: 'Check the 100% row first: if even a perfect score does not reach your target, the target is out of reach on graded work alone and the honest goal is the highest grade the table shows.',
      },
    ],
  },
  '/extra-credit-calculator': {
    name: 'How to Calculate a Grade With Extra Credit',
    description:
      'Add bonus points to a test or assignment grade and see the new percentage, the gain, and the points still needed for the next letter.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Enter the points earned and the points possible',
        text: 'Type the score before extra credit, for example 42 earned out of 50 possible.',
      },
      {
        name: 'Enter the extra-credit points',
        text: 'Add the bonus points your teacher offered. They are added to the points earned; the points possible stay the same.',
        formula: 'New grade = (points earned + bonus points) ÷ points possible × 100',
      },
      {
        name: 'Check the cap',
        text: 'If your teacher caps the recorded grade at 100%, leave the cap switch on — the calculator shows the capped grade and the uncapped value beside it.',
      },
      {
        name: 'Read the points to the next letter',
        text: 'The calculator shows how many more bonus points the next letter needs, so you can tell whether the bonus on offer is enough.',
      },
    ],
  },
  '/drop-lowest-score-calculator': {
    name: 'How to Calculate an Average After Dropping the Lowest Score',
    description:
      'Average a set of equally-weighted scores with the lowest one or two removed, and see exactly how many points the drop is worth.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter the scores in one set',
        text: 'Type the scores from one equally-weighted set — quizzes, homework or labs — one row each.',
      },
      {
        name: 'Choose how many scores to drop',
        text: 'Drop one score, or two if your teacher’s policy allows it, and compare the gain either way.',
        formula: 'New average = sum of the remaining scores ÷ number of remaining scores',
      },
      {
        name: 'Compare the average before and after',
        text: 'The calculator shows the average of all scores, the dropped scores, and the average of what remains, with the gain in percentage points.',
      },
      {
        name: 'Check whether the drop matters',
        text: 'A gain near zero means the lowest score was close to the rest; a gain of several points means one score was far below the others.',
      },
    ],
  },
  '/zero-impact-calculator': {
    name: 'How to Work Out How Much a Zero Affects Your Grade',
    description:
      'Calculate the grade after a zero on missed work from your current average and the missed work’s weight, and the score needed to recover.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter your current average',
        text: 'Read the average you hold now from your gradebook.',
      },
      {
        name: 'Enter the weight of the missed work',
        text: 'Find the weight in your syllabus. A missed test worth 15% costs far more than missed homework worth 5%.',
        formula: 'Grade after the zero = current average × (1 − missed weight)',
      },
      {
        name: 'Read the points lost',
        text: 'The loss is your current average times the weight. At 88% with 15% missed, the loss is 13.2 points and the grade falls to 74.8%.',
      },
      {
        name: 'Find the recovery score',
        text: 'Enter the next assignment’s weight and the target average to see the score that gets the grade back — or the honest flag when one assignment alone cannot do it.',
      },
    ],
  },
  '/points-needed-for-an-a-calculator': {
    name: 'How to Work Out the Points You Need for an A',
    description:
      'Solve for the exact score the next assessment needs from the points you have banked, the points they were out of, and the next assessment’s points.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter the points you have banked',
        text: 'Type the points earned so far and the points they were out of, for example 355 earned out of 400 possible.',
      },
      {
        name: 'Enter the next assessment’s points',
        text: 'Type how many points the next test or assignment is worth.',
      },
      {
        name: 'Pick the target grade',
        text: 'Choose a target percentage — 90% for an A, or any other value.',
        formula: 'Required score = (target × total points − points banked) ÷ next assessment points',
      },
      {
        name: 'Read the verdict',
        text: 'Secured means the target holds even with 0 on the next assessment. Possible means the required score is between 0% and 100%. Impossible means it is above 100% — the calculator shows the highest grade a perfect score can reach instead.',
      },
    ],
  },
  '/semester-grade-calculator': {
    name: 'How to Calculate a Semester Grade From Quarter Grades',
    description:
      'Combine quarter or term grades with their weights into one semester grade, leaving future terms blank so they are never counted as zero.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter each term’s grade and weight',
        text: 'Add one row per quarter, semester or trimester, with its grade and its weight in the final grade.',
      },
      {
        name: 'Leave future terms blank',
        text: 'A term that has not happened yet stays blank. It is left out of the average instead of counting as a zero.',
        formula: 'Semester grade = sum of (term grade × term weight) ÷ sum of the weights of graded terms',
      },
      {
        name: 'Read the semester grade so far',
        text: 'The calculator shows the weighted grade across the graded terms and how much weight is still ungraded.',
      },
      {
        name: 'Check what the remaining terms need',
        text: 'The calculator shows the average the remaining terms need to finish at 90, 85 and 80%, so you can see which targets are realistic.',
      },
    ],
  },
  '/target-gpa-calculator': {
    name: 'How to Work Out the GPA Your Remaining Credits Must Average',
    description:
      'Solve for the average GPA your planned credits must earn to reach a target cumulative GPA, from your current GPA and completed credits.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter your current GPA and completed credits',
        text: 'Read both from your transcript. Completed credits anchor the average, so use the credit total behind the GPA you entered.',
      },
      {
        name: 'Enter the target GPA and planned credits',
        text: 'Use the cumulative GPA you want to finish with and the credits still to take, for example a 3.5 target with 15 credits left.',
        formula: 'Required GPA = (target GPA × total credits − current GPA × completed credits) ÷ planned credits',
      },
      {
        name: 'Read the required average',
        text: 'At 3.2 over 30 credits with a 3.5 target and 15 credits left, the required average is 4.10 — above the 4.0 ceiling, so the target is impossible with those credits.',
      },
      {
        name: 'Re-target or add credits if it is impossible',
        text: 'A required average above your scale ceiling cannot be met. Lower the target to the highest reachable GPA shown, or spread the plan over more planned credits and solve again.',
      },
    ],
  },
  '/rubric-calculator': {
    name: 'How to Calculate a Weighted Rubric Score',
    description: 'Score named rubric criteria by weight or total points, exclude excused criteria from the denominator, and compare level conversions.',
    totalTime: 'PT2M',
    steps: [
      { name: 'Enter each criterion', text: 'Add the criterion name, points earned, points possible and its weight. Mark excused or not-assessed criteria instead of entering zero.' },
      { name: 'Convert each criterion to a percentage', text: 'Divide earned points by the criterion maximum before applying its weight.', formula: 'Criterion percentage = earned ÷ maximum × 100' },
      { name: 'Apply the weights', text: 'Multiply each criterion percentage by its weight, add the contributions, and divide by the total included weight.', formula: 'Weighted rubric score = Σ(weight × criterion percentage) ÷ Σ(weight)' },
      { name: 'Compare total points or levels', text: 'Check the straight total-points result, or switch to levels and compare straight, scaled-floor and from-minimum conversions under your school policy.' },
    ],
  },
  '/standards-based-grading-calculator': {
    name: 'How to Summarise Standards-Based Evidence',
    description: 'Enter chronological proficiency evidence for each standard, choose an aggregation rule, check coverage, and apply only your school conversion table.',
    totalTime: 'PT3M',
    steps: [
      { name: 'Enter evidence in order', text: 'Add one row per standard and list scored attempts from oldest to newest. Leave a standard blank when it has not been assessed.' },
      { name: 'Choose the evidence rule', text: 'Select most-recent, highest, mean, median, mode or decaying average according to the reporting policy.' },
      { name: 'Check the profile and coverage', text: 'Read each standard summary beside the combined summary and weighted coverage so missing evidence is not hidden.' },
      { name: 'Convert only with a local table', text: 'If a percentage is required, replace the example values with your school table before using the converted result.', formula: 'Decaying summary Sᵢ = α × newest evidence + (1 − α) × previous summary' },
    ],
  },
  '/late-penalty-calculator': {
    name: 'How to Calculate a Late Penalty',
    description: 'Apply a written late policy by percentage of possible, percentage of earned score, compound percentage or flat points per chargeable day.',
    totalTime: 'PT2M',
    steps: [
      { name: 'Enter the original score', text: 'Add points earned, points possible and how late the work was submitted.' },
      { name: 'State the policy basis', text: 'Choose percentage of points possible, simple or compound percentage of the earned score, or flat points per day.' },
      { name: 'Apply grace and limits', text: 'Subtract grace days, apply the part-day rule, then any deduction cap, final-grade floor or zero cutoff.', formula: 'Chargeable days = days late − grace days, then apply the part-day rule' },
      { name: 'Read the adjusted score and chart', text: 'Check raw deduction, applied deduction, final points and percentage, plus what one more day would cost.' },
    ],
  },
  '/class-average-calculator': {
    name: 'How to Calculate a Class Average',
    description: 'Paste one score per student, exclude absent or excused records from the denominator, and read mean, median, spread and distribution.',
    totalTime: 'PT2M',
    steps: [
      { name: 'Paste the class scores', text: 'Enter one score per student. Use x, absent or excused for records that should not enter the denominator.' },
      { name: 'Set points possible and threshold', text: 'Convert raw scores to percentages when needed and enter the pass threshold used by your school.' },
      { name: 'Calculate the centre', text: 'Add included scores and divide by the number of included students; compare the mean with the median.', formula: 'Class mean = total of included scores ÷ number of included students' },
      { name: 'Read spread and distribution', text: 'Check range, quartiles, labelled standard deviation, letter distribution and pass rate before deciding what the average means.' },
    ],
  },
  '/how-many-questions-can-i-miss': {
    name: 'How to Work Out How Many Questions You Can Miss',
    description: 'Work out how many questions you can miss on a test and still hold your target grade.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Enter the number of questions',
        text: 'Type the test length. The calculator works for any size from 1 to 1000 questions.',
      },
      {
        name: 'Pick the grade you are aiming for',
        text: 'Choose a letter grade or a custom target percentage.',
      },
      {
        name: 'Read the largest miss count that still holds the grade',
        text: 'The calculator adds one miss at a time until the rounded score slips under the grade’s minimum, and reports the last count that still cleared it.',
        formula: 'Score = (questions − wrong) ÷ questions × 100, rounded to one decimal place',
      },
      {
        name: 'Check the next miss',
        text: 'One more wrong answer costs a full step and drops a letter, so the limit is a budget — spend it on the topics you could not have learned.',
      },
    ],
  },
  '/final-exam-grade-calculator': {
    name: 'How to Calculate the Score You Need on Your Final Exam',
    description:
      'Work out the minimum final exam score for your target course grade from your current grade and the exam weight.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Find your current course grade',
        text: 'Read your current percentage from your gradebook, or work it out with the weighted grade calculator. In the worked example it is 84%.',
      },
      {
        name: 'Find the final exam weight in your syllabus',
        text: 'Write the weight as a decimal: a 25% final is 0.25. If your class uses points, divide the exam points by the course total — a 100-point exam in a 600-point course is 0.167.',
      },
      {
        name: 'Choose your target course grade',
        text: 'Pick the course result you want, for example 80% for a B, or your syllabus pass mark (often 60% or 70%).',
      },
      {
        name: 'Apply the formula',
        text: 'Required score = (target − current × (1 − weight)) ÷ weight. With 84%, a 25% final and an 80% target: (80 − 84 × 0.75) ÷ 0.25 = 68%. If the answer is above 100% the target is out of reach; if it is zero or below, the target is already secured.',
      },
    ],
  },
  '/test-grade-calculator': {
    name: 'How to Calculate a Test Grade',
    description:
      'Turn points earned and points possible into a percentage and a letter grade, with bonus points and penalties.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Add any bonus points and subtract any penalty',
        text: 'Adjusted points = points earned + bonus points − penalty points. For 42 earned with 2 bonus points, that is 44 points.',
      },
      {
        name: 'Divide by the points possible',
        text: 'Percentage = adjusted points ÷ points possible × 100. For 44 out of 50: 44 ÷ 50 × 100 = 88%.',
      },
      {
        name: 'Read the letter from your scale',
        text: 'On the common 10-point scale 88% is a B; on the plus/minus scale it is a B+ (87–89.99%).',
      },
      {
        name: 'Check the points needed for the next grade',
        text: 'Multiply the next cutoff by the points possible and round up: 90% of 50 is 45 points, so one more point would have reached an A.',
      },
    ],
  },
  '/quiz-grade-calculator': {
    name: 'How to Grade a Quiz',
    description:
      'Grade a short quiz from the number of questions and how many were missed, including half-credit answers.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Count the correct answers',
        text: 'Subtract the missed questions from the total. On a 20-question quiz with 3 wrong, that is 17 correct. Count each half-credit answer as 0.5 missed.',
      },
      {
        name: 'Divide by the number of questions and multiply by 100',
        text: '17 ÷ 20 × 100 = 85%. Each question on a 20-question quiz is worth 5 percentage points.',
      },
      {
        name: 'Read the letter from your scale',
        text: '85% is a B on the standard A–F scale and a B on the plus/minus scale.',
      },
      {
        name: 'Check how many more you can miss',
        text: 'The most misses that still keep a grade is the largest whole number of misses at or above that grade’s cutoff. On a 20-question quiz you can miss at most 2 for an A and 4 for a B.',
      },
    ],
  },
  '/points-grade-calculator': {
    name: 'How to Convert Points to a Grade',
    description:
      'Turn points earned and points possible into a percentage and a letter grade, and find the points needed for the next grade.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Divide points earned by points possible',
        text: '137 out of 160 is 137 ÷ 160 = 0.85625.',
      },
      {
        name: 'Multiply by 100',
        text: '0.85625 × 100 = 85.6%. The letter then follows from your scale: 85.6% is a B on the standard scale.',
      },
      {
        name: 'Find the points for the next grade',
        text: 'Multiply the target by the points possible and round up: 90% of 160 is 144 points, so 7 more points would reach an A.',
      },
      {
        name: 'Add points across assignments the same way',
        text: 'Add all points earned and all points possible, then divide once: 45/50 + 38/40 + 90/100 is 173 out of 190, or 91.1%. Do not average the percentages.',
      },
    ],
  },
  '/gpa-to-letter-grade': {
    name: 'How to Convert a GPA to a Letter Grade',
    description:
      'Find the letter grade for any GPA on the 4.0 plus/minus or whole-letter scale, including GPAs between two letters.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Pick your scale',
        text: 'Use the plus/minus scale (A- 3.70, B+ 3.30) or the whole-letter A–F scale (A 4.00, B 3.00). Do not round the GPA first.',
      },
      {
        name: 'Find the point values around your GPA',
        text: 'A 3.70 GPA equals A- exactly. A 3.50 sits between B+ (3.30) and A- (3.70).',
      },
      {
        name: 'Read the letter — or the interval',
        text: 'An exact match is that letter: 3.70 is A-, 3.00 is B, 2.00 is C. Between two values, report the interval with the GPA instead of forcing a single letter.',
      },
      {
        name: 'Check your school’s scale for official use',
        text: 'Some schools value A+ at 4.3, so a straight-A record reads above 4.0. On the scales used here A+ is 4.0.',
      },
    ],
  },
  '/letter-grade-to-gpa': {
    name: 'How to Convert a Letter Grade to GPA',
    description:
      'Find the grade points for any letter grade and turn a set of letters into a GPA with credits.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Pick the letter and your scale',
        text: 'Use the plus/minus scale or the whole-letter A–F scale. B+ exists only on the plus/minus scale.',
      },
      {
        name: 'Read its grade points',
        text: 'On the plus/minus scale A is 4.00, A- is 3.70, B+ is 3.30, B is 3.00, down to F at 0.00.',
      },
      {
        name: 'Multiply by the course credits',
        text: 'Points × credits = quality points. A B+ in a 3-credit course is 3.30 × 3 = 9.90 quality points.',
      },
      {
        name: 'Add quality points and divide by total credits',
        text: 'Total quality points ÷ total credits = GPA. Never average the letters themselves — letters have no arithmetic, only their points do.',
      },
    ],
  },
  '/gpa-converter': {
    name: 'How to Convert Between GPA Scales',
    description:
      'Convert SGPA, CGPA, percentage and 4.0 or 5.0 GPA with the formula shown, and check where a university formula overrules the generic conversion.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Pick the scale you have and the scale you need',
        text: 'SGPA and CGPA usually sit on a 10-point scale, percentage on 100, and GPA on 4.0 (or 5.0 for weighted high school GPAs).',
      },
      {
        name: 'Apply the formula for that direction',
        text: 'SGPA to percentage multiplies by 10, percentage to 4.0 GPA divides by 25, and 4.0 GPA to percentage multiplies by 25. SGPA 8.2 is 82%, which is a 3.28 GPA.',
        formula: 'Percentage = SGPA × 10; 4.0 GPA = percentage ÷ 25',
      },
      {
        name: 'Check for an official university formula',
        text: 'Some universities use ×9.5 or a piecewise formula instead of ×10. For anything official, the university ordinance overrules the generic conversion.',
      },
      {
        name: 'Round once, at the end',
        text: 'Convert from the unrounded value and round the answer to two decimals. Report the number with its scale attached.',
      },
    ],
  },
  '/letter-grade-calculator': {
    name: 'How to Convert a Percentage to a Letter Grade and GPA Points',
    description:
      'Enter a percentage to get its letter grade and 4.0 GPA points on the standard or plus/minus scale.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Enter the percentage',
        text: 'Type any value from 0 to 100, for example 89.5%.',
      },
      {
        name: 'Choose the standard or plus/minus scale',
        text: 'On the standard scale 89.5% is a B; on the plus/minus scale it is a B+. The cutoffs differ — 90 starts an A on the standard scale but an A- on the plus/minus scale.',
      },
      {
        name: 'Read the letter and GPA points',
        text: '89.5% is a B worth 3.0 points on the standard scale, and a B+ worth 3.3 points on the plus/minus scale.',
      },
      {
        name: 'Use the letter for GPA or forms',
        text: 'Multiply the points by the course credits for GPA, or report the letter with the percentage. Check your syllabus first: some schools start an A at 93 instead of 90.',
      },
    ],
  },
  '/grading-scale': {
    name: 'How to use a grading scale chart',
    description:
      'Use a grading scale chart: pick your test size, count the wrong answers, and read the percentage and letter grade.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Pick your test size',
        text: 'Choose the number of questions on your test to open the chart for that size.',
      },
      {
        name: 'Count the wrong answers',
        text: 'Count how many answers are wrong on the paper.',
      },
      {
        name: 'Read the percentage and letter',
        text: 'Find the row for that wrong-answer count and read across to the percentage and the letter grade.',
      },
      {
        name: 'Print the chart',
        text: 'Use the print button to print the chart, or save the printout as a PDF for your class folder.',
      },
    ],
  },
  '/cgpa-to-percentage/hec-pakistan': {
    name: 'How to Convert CGPA to Percentage for Pakistan (HEC)',
    description:
      'Convert a CGPA to a percentage for Pakistan with the HEC band table: enter the CGPA, read the official band percentage and the linear estimate, and use the band number for official forms.',
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Enter your CGPA on the 4.0 scale',
        text: 'Type the CGPA exactly as your university prints it, from 0.00 to 4.00 — for example 3.00.',
      },
      {
        name: 'Read the HEC band percentage',
        text: 'The converter looks up the CGPA’s band in HEC’s §13.1 table and takes the band minimum: 3.00 is 71%.',
        formula: 'HEC percentage = minimum percentage of the CGPA’s band',
      },
      {
        name: 'Compare with the linear estimate',
        text: 'The same CGPA multiplied by 25 is the everyday estimate: 3.00 × 25 = 75%. It is not the HEC rule.',
      },
      {
        name: 'Use the band number for official forms',
        text: 'For HEC attestation, FPSC/CSS forms and official equivalence, use the band-table number. Your university’s own published rule, where one exists, overrules both.',
      },
    ],
  },
  '/ib-score-to-gpa-converter': {
    name: 'How to Convert IB Scores to GPA',
    description:
      'Convert IB subject scores to GPA: enter six subjects with their levels, read the GPA under the three published tables, and quote the table with the number.',
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Enter six subject scores from 1 to 7',
        text: 'Type each subject’s IB score and mark it higher or standard level — for example 7, 7, 6, 6, 6, 5.',
      },
      {
        name: 'Add TOK / EE core points',
        text: 'Add 0 to 3 core points from Theory of Knowledge and the Extended Essay to get the diploma total out of 45.',
      },
      {
        name: 'Read the GPA under all three tables',
        text: 'The same six subjects give 3.68, 3.73 and 3.88 unweighted depending on the table. No table is official — the IB publishes no conversion formula.',
      },
      {
        name: 'Check the weighted GPA',
        text: 'Higher-level subjects add +1.0: with HL on the two 7s and one 6, the example above is 4.18 on the Crimson base.',
      },
      {
        name: 'Quote the table with the GPA',
        text: 'Report the table alongside the number — a GPA without its table is incomplete — and check the university’s own recalculation for applications.',
      },
    ],
  },
  // Guides engine (2026-12-12): step schema mirrors each guide's visible method.
  '/blog/gpa-scale-explained': { name: 'How to Read a GPA Scale', description: 'Convert letters to grade points, weight by credits and divide by total credits.', steps: [
    { name: 'Identify the scale', text: 'Check the ceiling, plus/minus values and whether A+ exceeds 4.0.' },
    { name: 'Convert letters to points', text: 'Use your school table: commonly A 4.0, B 3.0, C 2.0, D 1.0, F 0.0.' },
    { name: 'Weight by credits', text: 'Multiply grade points by credit hours for quality points.', formula: 'Quality points = grade points × credits' },
    { name: 'Divide by total credits', text: 'Total quality points divided by total credits is the GPA.', formula: 'GPA = quality points ÷ credits' },
  ]},
  '/blog/what-is-a-good-gpa': { name: 'How to Judge Whether a GPA Is Good', description: 'Compare a GPA with its scale, level, trend and the actual threshold it must clear.', steps: [
    { name: 'State the scale', text: 'Record ceiling, weighting and credit basis beside the GPA.' },
    { name: 'Find the real threshold', text: 'Use the school, programme, scholarship or honours requirement that applies.' },
    { name: 'Read trend and rigor', text: 'Compare recent terms, major courses and course difficulty with the headline.' },
    { name: 'Check remaining credits', text: 'Calculate how much future terms can still move the cumulative average.' },
  ]},
  '/blog/how-to-raise-your-gpa': { name: 'How to Raise Your GPA', description: 'Calculate the required term GPA and build a credit-weighted recovery plan.', steps: [
    { name: 'Calculate required term GPA', text: 'Solve the weighted-average equation for the future term.', formula: 'Required = [target × total credits − current GPA × completed credits] ÷ future credits' },
    { name: 'Choose a sustainable load', text: 'Add leverage only where grades can be protected.' },
    { name: 'Track category grades weekly', text: 'Record weights, points and needed scores before final assessments.' },
    { name: 'Check repeat and withdrawal rules', text: 'Read local policy before using either mechanism.' },
  ]},
  '/blog/percentage-to-letter-grade-guide': { name: 'How to Convert a Percentage to a Letter Grade', description: 'Turn points into a percentage, then apply the published letter scale.', steps: [
    { name: 'Calculate the percentage', text: 'Divide points earned by points possible and multiply by 100.', formula: 'Percentage = earned ÷ possible × 100' },
    { name: 'Identify the scale', text: 'Confirm standard, plus/minus, 7-point or local bands from the syllabus.' },
    { name: 'Apply rounding policy', text: 'Round, truncate or band unrounded only as published policy states.' },
    { name: 'Read the letter', text: 'Match the final percentage to the selected scale.' },
  ]},
  '/blog/how-final-exams-affect-your-grade': { name: 'How to Calculate the Final Exam Score You Need', description: 'Use final weight and current grade to solve for the required exam score.', steps: [
    { name: 'Find the final weight', text: 'Read the syllabus weight as a decimal.' },
    { name: 'Renormalise current grade', text: 'Average completed non-final categories by their weights.' },
    { name: 'Solve for needed score', text: 'Subtract banked points from the target and divide by final weight.', formula: 'Needed = (target − current × coursework weight) ÷ final weight' },
    { name: 'Check feasibility', text: 'Above 100 is impossible without extra credit, replacement or curving.' },
  ]},
  '/blog/how-grade-curving-works': { name: 'How to Curve Grades by a Published Method', description: 'Choose a curve from the failure mode, apply one rule uniformly and publish it.', steps: [
    { name: 'Diagnose the failure mode', text: 'Separate a flawed item from a uniformly hard test or mandated distribution.' },
    { name: 'Choose the transformation', text: 'Select flat, top-score, square-root, target-average or bell method explicitly.' },
    { name: 'Check boundary effects', text: 'Inspect who crosses letters and whether anyone loses points.' },
    { name: 'Publish and retain raw scores', text: 'Announce the rule uniformly and keep the audit trail.' },
  ]},
  '/blog/how-to-calculate-grades-in-canvas': { name: 'How to Calculate Weighted Grades in Canvas', description: 'Weight Canvas assignment groups and reproduce the final grade.', steps: [
    { name: 'Open assignment group weights', text: 'Course Navigation → Assignments → Settings → Assignment Groups Weights.' },
    { name: 'Enable group weighting', text: 'Select Weight final grade based on assignment groups and enter weights.' },
    { name: 'Calculate group percentages', text: 'Within each group divide points earned by points possible.' },
    { name: 'Weight and add', text: 'Multiply group percentages by weights and add; empty groups renormalise out.' },
  ]},
  '/blog/how-to-calculate-grades-in-google-classroom': { name: 'How to Calculate Grades in Google Classroom', description: 'Choose total points or weighted categories and reproduce the overall grade.', steps: [
    { name: 'Open class Settings', text: 'On a computer, open the class and choose the overall grade calculation.' },
    { name: 'Choose the system', text: 'Select No overall grade, Total points or Weighted by category.' },
    { name: 'Add categories if weighted', text: 'Enter whole-number category percentages totalling 100%.' },
    { name: 'Save and verify', text: 'Check excused work is excluded and student visibility matches intent.' },
  ]},
  '/blog/how-to-calculate-grades-in-blackboard': { name: 'How to Calculate the Blackboard Overall Grade', description: 'Configure points, weighted or advanced Overall Grade calculation.', steps: [
    { name: 'Open Gradebook Settings', text: 'Choose Set it up or Manage overall grade settings.' },
    { name: 'Select calculation type', text: 'Choose Points, Weighted or Advanced.' },
    { name: 'Set category behaviour', text: 'For weighted categories choose Proportionally or Equally and any drop rules.' },
    { name: 'Set denominator and visibility', text: 'Decide graded-points denominator, display schema and Show to Students, then Save.' },
  ]},
  '/blog/how-to-calculate-grades-in-moodle': { name: 'How to Calculate Grades in Moodle', description: 'Identify the aggregation strategy and reproduce a Moodle category total.', steps: [
    { name: 'Identify aggregation type', text: 'Check whether the category uses Natural, weighted mean or another enabled strategy.' },
    { name: 'Normalise grades', text: 'Convert each grade to a percentage value between 0 and 1.' },
    { name: 'Apply the strategy', text: 'Use the Natural sum, weighted-mean formula or selected aggregation.' },
    { name: 'Check empty and extra-credit handling', text: 'Confirm missing entries and extra-credit maximum treatment before trusting the total.' },
  ]},
  '/blog/how-to-calculate-grades-in-schoology': { name: 'How to Calculate Grades in Schoology', description: 'Identify Total Points or Percent per category, apply category weights, and handle Missing vs Excused.', steps: [
    { name: 'Identify the category setting', text: 'Compare your visible scores with the category grade under Total Points and under Percent; the match is your class setting.' },
    { name: 'Calculate each category', text: 'Total Points divides earned points by possible points; Percent averages assignment percentages.' },
    { name: 'Apply category weights', text: 'Multiply each category percentage by its weight, add the products, and divide by the sum of weights.' },
    { name: 'Check statuses and rounding', text: 'Missing counts as zero, Excused and Incomplete are excluded, and rounding applies only if the teacher enabled it.' },
  ]},

};

/** N-question template HowTo (`/grading-scale/{n}-questions/`). */
function gradingScaleTemplateHowTo(n: number): PageHowToData {
  const sub = (s: string) => s.replaceAll('{n}', String(n));
  return {
    name: `How to read a grading scale chart for ${n} questions`,
    description: `Read a grading scale chart for ${n} questions: count the wrong answers, find the row, and read the percentage and letter grade.`,
    totalTime: 'PT1M',
    steps: [
      {
        name: 'Count the wrong answers',
        text: 'Count how many answers are wrong on the paper.',
        formula: `Correct = ${n} − wrong`,
      },
      {
        name: 'Find the row for that count',
        text: sub('Find the row for that number of wrong answers in the chart for {n} questions.'),
      },
      {
        name: 'Read the percentage and letter',
        text: 'Read across the row to the percentage first, then the letter grade.',
        formula: sub('Percentage = correct ÷ {n} × 100'),
      },
      {
        name: 'Switch to plus/minus if your teacher uses it',
        text: 'Switch the chart to Plus / minus to see the plus/minus letter. The percentage stays the same and only the letter changes.',
      },
    ],
  };
}

/**
 * Resolves the per-page HowTo for a route path (trailing slash and case
 * insensitive). Returns `undefined` for `/cgpa-to-percentage-calculator/`
 * (it keeps its own HowTo) and for any path with no block.
 */
export function resolvePageHowTo(rawPath: string): PageHowToData | undefined {
  const clean = (rawPath.split(/[?#]/)[0].replace(/\/+$/, '') || '/').toLowerCase();
  if (clean === '/cgpa-to-percentage-calculator') return undefined;
  if (HOWTO_BY_PATH[clean]) return HOWTO_BY_PATH[clean];
  const m = clean.match(/^\/grading-scale\/(\d+)-questions$/);
  if (m) return gradingScaleTemplateHowTo(Number(m[1]));
  return undefined;
}

/**
 * Builds the Schema.org HowTo JSON-LD object for a page, mirroring the shape
 * `getHowToSchema` in `src/components/ManualGradeHowTo.tsx` uses (same
 * `@id`/`author`/`publisher`/`estimatedCost` conventions).
 */
export function buildHowToSchema(
  canonicalOrigin: string,
  cleanPath: string,
  data: PageHowToData
) {
  const cleanOrigin = canonicalOrigin.replace(/\/+$/, '');
  const normalized = cleanPath === '/' ? '/' : `${cleanPath.replace(/\/+$/, '')}/`;
  const url = `${cleanOrigin}${normalized}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: data.name,
    description: data.description,
    inLanguage: 'en-US',
    // Honest per-page dates (pageDates.ts); homepage keeps the launch date.
    ...(() => {
      const published =
        normalizePagePath(cleanPath) === '/' ? SITE_LAUNCH_DATE : getPageDatePublishedIso(cleanPath);
      const modified = getPageLastModifiedIso(cleanPath);
      return {
        ...(published ? { datePublished: published } : {}),
        ...(modified ? { dateModified: modified } : {}),
      };
    })(),
    author: {
      '@type': 'Organization',
      name: 'Easy Grade Tool',
      url: `${cleanOrigin}/`,
      email: CONTACT_EMAIL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Easy Grade Tool',
      url: `${cleanOrigin}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${cleanOrigin}/pwa-512x512.png`,
      },
    },
    totalTime: data.totalTime ?? 'PT2M',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '0',
    },
    step: data.steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      url: `${url}#howto-step-${i + 1}`,
      name: step.name,
      text: step.text,
      itemListElement: [
        {
          '@type': 'HowToDirection',
          text: step.text,
        },
        ...(step.formula
          ? [
              {
                '@type': 'HowToTip',
                text: `Formula: ${step.formula}`,
              },
            ]
          : []),
      ],
    })),
  };
}
