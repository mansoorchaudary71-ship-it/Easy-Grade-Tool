import { FAQItem } from '../components/FAQ';

/** Visible FAQ on the homepage. The same array feeds the FAQPage JSON-LD, so text always matches 1:1. */
export const HOME_FAQS: FAQItem[] = [
  {
    id: 'home-what-is-quick-grade',
    category: 'quick-grade',
    question: 'What is a Quick Grade (EZ Grader) chart?',
    answer:
      'It is the digital version of the cardboard EZ-grader wheel. You enter how many questions the test has, and the chart lists the percentage and letter grade for every possible number of wrong answers, so you can grade a stack of papers by looking up one row.',
  },
  {
    id: 'home-formula',
    category: 'quick-grade',
    question: 'How is the percentage calculated?',
    answer:
      'Percentage = (questions − wrong answers) ÷ questions × 100. On a 20-question test, 2 wrong answers gives 18 ÷ 20 × 100 = 90%.',
  },
  {
    id: 'home-change-scale',
    category: 'quick-grade',
    question: 'Can I change the grading scale?',
    answer:
      'Yes. Choose the standard A–F scale or the plus/minus scale, or set your own minimum percentage for each letter under Customize Scale Cutoffs. The chart updates immediately.',
  },
  {
    id: 'home-print',
    category: 'quick-grade',
    question: 'How do I print the chart?',
    answer:
      'Press Print chart for a clean printout, or Download PDF to save the chart as a file. Either way the page contains only the chart, without the site navigation, so you can keep it beside you while you grade.',
  },
  {
    id: 'home-privacy',
    category: 'quick-grade',
    question: 'Are my scores stored or sent anywhere?',
    answer:
      'No. The calculation runs in your browser and nothing you type into the calculator is uploaded.',
  },
  {
    id: 'home-what-is-ez-grader-chart',
    category: 'quick-grade',
    question: 'What is an EZ grader chart and who uses it?',
    answer:
      'An EZ grader chart is a table that lists the percentage and letter grade for every possible number of wrong answers on a test of a given size. Teachers use it to grade a stack of objective tests quickly, and students use it to check a score.',
  },
  {
    id: 'home-ezgrader-online',
    category: 'quick-grade',
    question: 'Is this the same as EZGrader or an EZ grader online?',
    answer:
      'Yes, it is a free online EZ grader. Whether you search for ezgrader, EZ grader online or an easy grader, you get the same thing: a chart of the percentage and letter grade for every number of wrong answers, built for any test size and grading scale.',
  },
  {
    id: 'home-easy-grader-for-teachers',
    category: 'teachers',
    question: 'Is this an easy grader for teachers?',
    answer:
      'Yes. Enter the number of questions, pick your grading scale and read each paper’s grade straight from the chart. You can print the chart, set your own letter cutoffs, and use the other tools on this site for weighted course grades, curves and final exams.',
  },
  {
    id: 'home-best-free-grading-tool',
    category: 'teachers',
    question: 'What is the best free grading tool for teachers?',
    answer:
      'The best free grading tool is the one that fits the job. A chart-based easy grader is fastest for objective tests, a weighted grade calculator suits whole courses, and a curve calculator helps after a hard exam. Look for tools that need no account, let you set your own scale and keep student scores on your device.',
  },
  {
    id: 'home-ez-grader-vs-calculator',
    category: 'teachers',
    question: 'What is the difference between an EZ grader and an online grade calculator?',
    answer:
      'An EZ grader chart lists every score for one test size, so it is built for speed across many papers. An online grade calculator computes one result from any points and weights, so it is built for flexibility. This site has both.',
  },
  {
    id: 'home-online-grader-faster',
    category: 'teachers',
    question: 'Is an online grader faster than grading by hand?',
    answer:
      'For tests with right and wrong answers, yes. Looking up a row in the chart takes seconds, while dividing and converting to a letter for every paper takes much longer and invites rounding mistakes. Grading by hand still fits essays and rubric-based work.',
  },
  {
    id: 'home-easiest-way-to-grade',
    category: 'teachers',
    question: 'What is the easiest way for a teacher to grade tests?',
    answer:
      'Build the chart first: choose the test size and grading scale, print it, then mark each paper by counting wrong answers and reading across the row. Use a calculator only for bonus points, weighted categories or penalties.',
  },
  {
    id: 'home-test-score-percent',
    category: 'quick-grade',
    question: 'How do I turn wrong answers into a percentage?',
    answer:
      'Subtract the wrong answers from the number of questions, divide by the number of questions and multiply by 100. Missing 3 questions on a 25-question test gives 22 ÷ 25 × 100 = 88%.',
  },
  {
    id: 'home-extra-credit-over-100',
    category: 'quick-grade',
    question: 'Can a grade go above 100% with extra credit?',
    answer:
      'Yes, if bonus points push the points earned past the points possible: 55 out of 50 is 110%. The chart itself stops at 100%, so use the test grade calculator for scores with bonus points, and check whether your school caps grades at 100%.',
  },
  {
    id: 'home-weighted-categories',
    category: 'quick-grade',
    question: 'How do weighted categories change a course grade?',
    answer:
      'Each category counts by its syllabus weight, not by how many assignments it has. If homework is 20% of the grade at 95% and tests are 80% at 80%, the course grade is 0.20 × 95 + 0.80 × 80 = 83%. The grade calculator on this site works this out category by category.',
  },
  {
    id: 'home-free-grader',
    category: 'quick-grade',
    question: 'Is there a free grader that works without sign-up?',
    answer:
      'Yes. This page runs in the browser, so scores can be checked straight away. For anyone who wants a free grading calculator or a grading calculator free of subscriptions, the main tools are the test-size chart, the weighted grade calculator and the GPA calculator.',
  },
  {
    id: 'home-curve-grades',
    category: 'teachers',
    question: 'When should a teacher curve grades?',
    answer:
      'A curve fits when a test turned out harder than intended and scores bunch well below the usual range. Adding a flat number of points keeps the gaps between students; a square-root curve helps low scores most. Decide the method before seeing names, and apply it to the whole class the same way.',
  },
  {
    id: 'home-drop-lowest',
    category: 'quick-grade',
    question: 'How much does dropping the lowest score help?',
    answer:
      'It depends how far the lowest score sits below the rest. Scores of 70, 85, 90 and 95 average 85; dropping the 70 lifts the average to 90. The drop lowest score calculator on this site shows the before-and-after average for your own scores.',
  },
  {
    id: 'home-needed-on-final',
    category: 'quick-grade',
    question: 'How do I work out what I need on the final exam?',
    answer:
      'Banked points are your current grade times the share already graded. Needed score = (target − banked) ÷ final weight. At 84% with a 25% final, an A (90%) needs (90 − 63) ÷ 0.25 = 108%, which is out of reach; the final exam grade calculator shows the highest grade still possible.',
  },
  {
    id: 'home-half-points',
    category: 'quick-grade',
    question: 'Does the easy grade calculator with half points option save time?',
    answer:
      'Yes. Turning on half points lets a half-credit answer count as half of a full question, so partial marks can be entered without changing the chart. The easy grade calculator with half points handles whole stacks of tests without a second spreadsheet.',
  },
  {
    id: 'home-how-many-wrong-20-a',
    category: 'quick-grade',
    question: 'How many questions can I get wrong on a 20-question test and still get an A?',
    answer:
      'Two. Each question on a 20-question test is worth 5%, so 2 wrong leaves 90%, the A cutoff on the standard 90/80/70/60 scale. Three wrong leaves 85%, a B. The chart above shows the same limit for every test size.',
  },
  {
    id: 'home-seven-point-scale',
    category: 'quick-grade',
    question: 'What is a 7-point grading scale?',
    answer:
      'A 7-point scale sets A at 93%, B at 86%, C at 79% and D at 72%, with F below 72%. It is stricter than the standard 10-point scale, where A starts at 90%. This chart offers it as the 7-point option, and its cutoffs are fixed, so they cannot be edited.',
  },
  {
    id: 'home-each-question-worth',
    category: 'quick-grade',
    question: 'How much is each question worth on a test?',
    answer:
      'Divide 100 by the number of questions. On a 10-question test each question is worth 10%, on a 20-question test 5%, on a 25-question test 4%, on a 50-question test 2% and on a 100-question test 1%. The percentage for any score is the number right divided by the total, times 100.',
  },
  {
    id: 'home-gpa-points-chart',
    category: 'quick-grade',
    question: 'What GPA points does each letter grade earn?',
    answer:
      'On the standard 4.0 scale an A earns 4.0 points, a B 3.0, a C 2.0, a D 1.0 and an F 0.0. With plus/minus grades, A- is 3.7, B+ is 3.3, B- is 2.7, C+ is 2.3, C- is 1.7, D+ is 1.3 and D- is 0.7. Those points, multiplied by credit hours, are the quality points behind a GPA.',
  },
  {
    id: 'home-how-many-wrong-25-a',
    category: 'quick-grade',
    question: 'How many questions can I get wrong on a 25-question test and still get an A?',
    answer:
      'Two. Each question on a 25-question test is worth 100 ÷ 25 = 4%, so 2 wrong leaves 23 ÷ 25 × 100 = 92%, an A on the standard 90/80/70/60 scale. Three wrong leaves 22 ÷ 25 × 100 = 88%, a B.',
  },
  {
    id: 'home-grade-12-out-of-15',
    category: 'quick-grade',
    question: 'What grade is 12 out of 15?',
    answer:
      '80%, a B. 12 ÷ 15 × 100 = 80%, which is the bottom of the B band (80–89%) on the standard 10-point scale. Each question is worth 100 ÷ 15 = 6.67%. One more wrong, 11 out of 15, is 11 ÷ 15 × 100 = 73.3%, a C.',
  },
];
