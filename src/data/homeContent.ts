import { FAQItem } from '../components/FAQ';

/** Visible FAQ on the homepage. The same array feeds the FAQPage JSON-LD, so text always matches 1:1. */
export const HOME_FAQS: FAQItem[] = [
  {
    id: 'home-what-is-quick-grade',
    category: 'quick-grade',
    question: 'What is an EZ grader chart?',
    answer:
      'It is the digital version of the cardboard EZ-grader wheel. Enter how many questions the test has, and the chart lists the percentage and letter grade for every possible number of wrong answers, so a stack of papers can be graded by looking up one row per paper.',
  },
  {
    id: 'home-formula',
    category: 'quick-grade',
    question: 'How is the percentage calculated from wrong answers?',
    answer:
      'Percentage = (questions − wrong answers) ÷ questions × 100. On a 20-question test, 2 wrong answers gives 18 ÷ 20 × 100 = 90%. The chart does this division for every row so you never repeat it by hand.',
  },
  {
    id: 'home-each-question-worth',
    category: 'quick-grade',
    question: 'How much is each question worth on a test?',
    answer:
      'Divide 100 by the number of questions. Each question is worth 10% on a 10-question test, 5% on a 20-question test, 4% on a 25-question test, 2% on a 50-question test and 1% on a 100-question test. That is why one miss costs far more on a short quiz than on a long exam.',
  },
  {
    id: 'home-how-many-wrong-20-a',
    category: 'quick-grade',
    question: 'How many questions can I get wrong on a 20-question test and still get an A?',
    answer:
      'Two. Each question is worth 5%, so 2 wrong leaves 90%, the A cutoff on the standard 90/80/70/60 scale. Three wrong leaves 85%, a B. The chart shows the same limit for every test size and scale.',
  },
  {
    id: 'home-change-scale',
    category: 'quick-grade',
    question: 'Can I change the grading scale?',
    answer:
      'Yes. Choose the standard A–F scale, the plus/minus scale or the stricter 7-point scale (A at 93%, B at 86%, C at 79%, D at 72%), or set your own minimum percentage for each letter under Customize Scale Cutoffs. The chart updates immediately.',
  },
  {
    id: 'home-half-points',
    category: 'quick-grade',
    question: 'How do half points work on the chart?',
    answer:
      'Turn on half points when an answer can earn half credit. A half-credit answer counts as half a question wrong, so a paper with 3 full misses and 1 half-credit answer reads as 3.5 wrong. On a 20-question test that is 16.5 ÷ 20 × 100 = 82.5%, a B.',
  },
  {
    id: 'home-extra-credit-over-100',
    category: 'quick-grade',
    question: 'Can a grade go above 100% with extra credit?',
    answer:
      'Yes, if bonus points push the points earned past the points possible: 55 out of 50 is 110%. The chart itself stops at 100%, so use the test grade calculator for a score with bonus points, and check whether your school caps grades at 100%.',
  },
  {
    id: 'home-print',
    category: 'quick-grade',
    question: 'How do I print the chart?',
    answer:
      'Press Print chart for a clean printout, or Download PDF to save the chart as a file. Either way the page contains only the chart, without the site navigation, so you can keep it beside you while you grade.',
  },
  {
    id: 'home-ez-grader-vs-calculator',
    category: 'teachers',
    question: 'What is the difference between an EZ grader chart and a grade calculator?',
    answer:
      'The chart lists every score for one test size, which is fastest when many papers share the same test and every question counts the same. A calculator works out one result from any points and weights, which suits a single paper, unequal question values, or a whole course grade.',
  },
  {
    id: 'home-free-grader',
    category: 'quick-grade',
    question: 'Is the EZ grader free, and are my scores stored?',
    answer:
      'Yes, it is free with no account and no subscription. The calculation runs in your browser and nothing you type into the calculator is uploaded or stored, so student scores stay on your device.',
  },
];
