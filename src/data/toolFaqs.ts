/**
 * Per-tool FAQ content for the core calculators, split out of
 * components/FAQ.tsx for route-splitting. Only the FAQ wrapper (calculator
 * pages) imports this; programmatic tool pages pass their own items to
 * FaqAccordion and never download it.
 */
import type { ToolKey } from '../types';
import type { ToolFaqConfig } from '../components/FaqAccordion';

export const TOOL_FAQS: Record<ToolKey, ToolFaqConfig> = {
  quick: {
    eyebrow: 'Grading & Weighting FAQs',
    title: 'Grade Calculator & Scoring FAQs',
    description:
      'Clear, mathematically verified answers to common questions about weighted grade averages, grading scales, and final exam target scores.',
    ctaText: 'Test a hypothetical score with our Target Grade Simulator above!',
    items: [
      {
        id: 'how-are-grades-calculated',
        category: 'general',
        question: 'How are grades calculated?',
        answer:
          'Grades are calculated by dividing the total points or weighted percentage earned by the total points or weight possible, then multiplying by 100 to.',
      },
      {
        id: 'what-is-weighted-grade',
        category: 'weighted',
        question: 'What is a weighted grade?',
        answer:
          'A weighted grade is a course grading calculation where different assignment categories (such as Homework, Quizzes, Midterms, and Finals) carry.',
      },
      {
        id: 'how-to-calculate-weighted',
        category: 'weighted',
        question: 'How do I calculate my weighted grade average?',
        answer:
          'To calculate a weighted grade average: 1) Convert each assessment score into a percentage (points earned ÷ points possible × 100); 2) Multiply each.',
      },
      {
        id: 'final-exam-target-grade',
        category: 'exams',
        question: 'What grade do I need on my final exam to reach my target grade?',
        answer:
          'You can calculate this with the formula: Required Score = [Target Grade - (Current Grade × Current Weight)] ÷ Final Exam Weight. For example, if you.',
      },
      {
        id: 'points-vs-weighted',
        category: 'general',
        question: 'What is the difference between points-based and weighted grading?',
        answer:
          'In a points-based grading system, every earned point contributes equally to your overall total: your grade is simply total points earned divided by.',
      },
      {
        id: 'weights-not-100',
        category: 'weighted',
        question: 'Can I calculate my grade if weights do not add up to 100%?',
        answer:
          'Yes! Our Easy Grade Tool automatically normalizes relative weights. The algorithm divides your accumulated weighted score by the sum of currently.',
      },
      {
        id: 'rounding-percentages',
        category: 'general',
        question: 'Does this grade calculator round the final percentage?',
        answer:
          'Yes — the displayed percentage is rounded (one decimal place by default, e.g. 89.6%), and the letter grade is read from that rounded value: halves.',
      },
      {
        id: 'points-to-pass',
        category: 'exams',
        question: 'How many points do I need to pass my class?',
        answer:
          'First check your course syllabus for the minimum passing threshold (typically 60% for a D or 70% for a C). Enter all completed scores into the.',
      },
    ],
  },
  gpa: {
    eyebrow: 'GPA FAQs',
    title: 'GPA Calculator Questions: 4.0 Scale and Quality Points',
    description:
      'How GPA is calculated from courses, grades and credit hours — quality points, projected GPA, pass/fail and repeats, and where weighted GPA belongs.',
    ctaText: 'Add your courses above to see your GPA and quality points update as you type.',
    items: [
      {
        id: 'gpa-how-4-scale',
        category: 'gpa',
        question: 'How do I calculate my GPA on a 4.0 scale?',
        answer:
          'Turn each letter into grade points (A = 4.0, A- = 3.7, B+ = 3.3, B = 3.0, C = 2.0, D = 1.0, F = 0.0), multiply by the course credits, add the results.',
      },
      {
        id: 'projected-gpa',
        category: 'gpa',
        question: 'How do I calculate a projected GPA?',
        answer:
          'A projected GPA estimates where your GPA will land after the courses you are taking now. Enter your current cumulative GPA and credits earned, add.',
      },
      {
        id: 'gpa-from-percentages',
        category: 'gpa',
        question: 'How do I calculate GPA if I only know percentages?',
        answer:
          'Convert each percentage to a letter first, using your school’s scale, then follow the usual steps. The letter grade calculator maps a percentage to.',
      },
      {
        id: 'gpa-quality-points-chart',
        category: 'gpa',
        question: 'What is the quality points chart for a 3-credit course?',
        answer:
          'Quality points are grade points multiplied by credits. For a 3-credit course on the 4.0 scale: A (4.0) = 12, A- (3.7) = 11.1, B+ (3.3) = 9.9, B (3.0).',
      },
      {
        id: 'gpa-for-73-percent',
        category: 'gpa',
        question: 'What GPA is a 73?',
        answer:
          'A 73% is a C on the standard scale, worth 2.0 points. On the plus/minus scale 73 is the lowest C (2.0): 70 to.',
      },
      {
        id: 'gpa-pass-fail-repeats',
        category: 'gpa',
        question: 'How do pass/fail and repeated courses affect GPA?',
        answer:
          'Pass/fail courses normally earn credits without grade points, so they stay out of both the quality points and the credit total. Repeated courses.',
      },
      {
        id: 'gpa-a-plus',
        category: 'gpa',
        question: 'Does an A+ count as more than 4.0?',
        answer:
          'On the standard scale used here, A+ is 4.0, the same as an A. Some schools value A+ at 4.3 (a few use 4.33).',
      },
      {
        id: 'semester-vs-cumulative-gpa',
        category: 'gpa',
        question: 'What is the difference between semester GPA and cumulative GPA?',
        answer:
          'A semester GPA covers one term only. A cumulative GPA combines every term by adding all quality points and dividing by all credits. This calculator’s.',
      },
      {
        id: 'gpa-weighted-pointer',
        category: 'gpa',
        question: 'Where do I calculate a weighted or high school GPA?',
        answer:
          'This calculator works on the unweighted 4.0 scale. For honors and AP/IB bonus points, use the weighted GPA calculator, which adds your school’s bonus.',
      },
      {
        id: 'good-gpa-guidelines',
        category: 'gpa',
        question: 'What is considered a good GPA?',
        answer:
          'It depends on the goal. Many colleges set good academic standing around 2.0, many scholarships and graduate programs ask for 3.0 or higher, and.',
      },
      {
        id: 'gpa-average-calculator',
        category: 'gpa',
        question: 'Is GPA a simple average of my grades?',
        answer:
          'No — it is a credit-weighted average. Grade points are multiplied by credit hours first, so a 4-credit course counts twice as much as a 2-credit.',
      },
      {
        id: 'gpa-needed-target',
        category: 'gpa',
        question: 'How do I work out the GPA I need next term?',
        answer:
          'Work backwards: needed term GPA = (target cumulative GPA × total credits after the term − current GPA × current credits) ÷ next term’s credits. If.',
      },
    ],
  },
  cgpa: {
    eyebrow: 'CGPA Conversion & University FAQs',
    title: 'CGPA to Percentage Conversion FAQs',
    description:
      'Verified answers on converting CGPA to percentage across 10.0, 5.0, and 4.0 grading scales, official university circulars, and SGPA to CGPA formulas.',
    ctaText: 'Select your grading scale and university above to compute your exact percentage and download an official PDF report.',
    items: [
      {
        id: 'cgpa-75',
        category: 'cgpa',
        question: 'What is 7.5 CGPA in percentage?',
        answer:
          'Using the common CGPA × 9.5 conversion, 7.5 CGPA in percentage is 7.5 × 9.5 = 71.25%. The university’s own.',
      },
      {
        id: 'cgpa-52',
        category: 'cgpa',
        question: 'What is 5.2 CGPA in percentage, and how does CGPA 5.2 to percentage differ from 5.4?',
        answer:
          'Applying the × 9.5 rule, 5.2 CGPA in percentage is 49.4%. For comparison, CGPA 5.4 to percentage is 51.3%, so.',
      },
      {
        id: 'cgpa-575',
        category: 'cgpa',
        question: 'How to convert 5.75 CGPA to percentage?',
        answer:
          'Multiply by 9.5: 5.75 × 9.5 = 54.625, which rounds to 54.63%. Most boards and universities round to one or.',
      },
      {
        id: 'cgpa-reverse',
        category: 'cgpa',
        question: 'How can 64.8 percentage in CGPA be worked out?',
        answer:
          'Reverse the multiplier: 64.8 ÷ 9.5 = 6.82 CGPA on the 10-point scale. The reverse direction has the same.',
      },
      {
        id: 'cgpa-10-point',
        category: 'cgpa',
        question: 'How to convert CGPA to percentage on a 10 point scale?',
        answer:
          'Convert CGPA to percentage on a 10 point scale with the formula the institution publishes. The most widespread one is percentage = CGPA × 9.5, and a.',
      },
      {
        id: 'cgpa-out-of-4',
        category: 'cgpa',
        question: 'How to convert CGPA into percentage out of 4?',
        answer:
          'A 4-point CGPA is not converted with the 9.5 multiplier, which belongs to the 10-point system. Many 4-point institutions publish no percentage rule.',
      },
      {
        id: 'cgpa-srm',
        category: 'cgpa',
        question: 'Is there an SRM CGPA calculator?',
        answer:
          'Yes. SRM Institute of Science and Technology states that percentage equals CGPA × 10, so an 8.2 CGPA is 82%..',
      },
      {
        id: 'cgpa-qpa',
        category: 'cgpa',
        question: 'Is there a QPA to GPA calculator?',
        answer:
          'QPA stands for quality point average, the name some universities use for what others call GPA. Where the QPA uses the same 4.0 grade points, the.',
      },
      {
        id: 'how-to-convert-cgpa-to-percentage',
        category: 'cgpa',
        question: 'How do I convert my 10-point CGPA to a percentage?',
        answer:
          'Under the standard UGC and CBSE 10-point grading system, multiply your Cumulative Grade Point Average (CGPA) by 9.5: Percentage = CGPA × 9.5. For.',
      },
      {
        id: 'vtu-makaut-sppu-formula',
        category: 'cgpa',
        question: 'Why do VTU, MAKAUT, AKTU, and SPPU subtract 0.75 from CGPA before multiplying by 10?',
        answer:
          'Technical universities under AICTE/CBCS frameworks—such as VTU, MAKAUT (WBUT), AKTU, BAMU, and SPPU (2019 CBCS rulebook)—use grade point bands where.',
      },
      {
        id: 'mumbai-university-cgpa-formula',
        category: 'cgpa',
        question: 'What is the official Mumbai University CGPA to percentage formula?',
        answer:
          'For general undergraduate and postgraduate programmes under CBSGS/CBCS, the University of Mumbai prescribes Percentage = (7.1 × CGPA) + 11. For Faculty of Technology (Engineering) programmes from 2015–16 onward, the circular specifies Percentage = (7.4 × CGPA) + 12 for CGPA ≥ 7.0 and Percentage = (7.1 × CGPA) + 12 for CGPA < 7.0.',
      },
      {
        id: 'convert-4-and-5-scale-cgpa',
        category: 'cgpa',
        question: 'How do I convert a 4.0 or 5.0 scale CGPA into a percentage?',
        answer:
          'On a 4.0 grading scale (used in the US, Canada, and Pakistani universities under HEC such as NUST, LUMS, COMSATS, and FAST), the linear conversion.',
      },
      {
        id: 'difference-between-sgpa-and-cgpa',
        category: 'cgpa',
        question: 'What is the difference between SGPA and CGPA, and how do I convert SGPA to CGPA?',
        answer:
          'SGPA (Semester Grade Point Average) measures your academic performance in a single semester, whereas CGPA (Cumulative Grade Point Average) is the.',
      },
      {
        id: 'which-formula-for-job-applications',
        category: 'cgpa',
        question: 'Which conversion formula should I enter on government job, GATE, CAT, or PSU forms?',
        answer:
          'Always check the reverse side of your university marksheet or official transcript first. Recruitment portals (such as UPSC, GATE, IBPS, and CAT).',
      },
    ],
  },
  tip: {
    eyebrow: 'Gratuity & Etiquette FAQs',
    title: 'Tipping & Bill Splitting FAQs',
    description:
      'Answers to common tipping dilemmas, pre-tax versus post-tax gratuities, mental calculation tricks, and group bill splits.',
    ctaText: 'Use the tip percentage selector and split fields above for instant, fair per-person amounts.',
    items: [
      {
        id: 'tip-gratuity-calculator',
        category: 'tip',
        question: 'What is a gratuity calculator?',
        answer:
          'It is another name for a tip calculator: it multiplies the bill by the tip percentage and, when needed.',
      },
      {
        id: 'tip-gratuity-math',
        category: 'tip',
        question: 'What is gratuity in math?',
        answer:
          'Gratuity math is percentage math. The gratuity equals the bill times the rate, so 18% of $60.00 is 0.18 × 60 = $10.80, and the total to pay is $70.80.',
      },
      {
        id: 'tip-tax-gratuity',
        category: 'tip',
        question: 'Is there a tax gratuity calculator that tips on the pre-tax amount?',
        answer:
          'Many diners tip on the pre-tax subtotal, which is a matter of habit rather than a rule. To do that here.',
      },
      {
        id: 'tip-america',
        category: 'tip',
        question: 'What is a normal rate on a tip calculator America would use?',
        answer:
          'For table service in the United States, 15% to 20% of the pre-tax bill is the common range, with 18% a.',
      },
      {
        id: 'standard-tip-percentage',
        category: 'tip',
        question: 'What is the standard tip percentage in restaurants?',
        answer:
          'In North America, standard gratuity for sit-down restaurant dining is 15% to 20% of the bill subtotal. Exceptional service is commonly rewarded with.',
      },
      {
        id: 'tip-before-or-after-tax',
        category: 'tip',
        question: 'Should I calculate the tip before or after sales tax?',
        answer:
          'Etiquette experts recommend calculating your tip on the pre-tax bill amount. Sales tax is a government levy.',
      },
      {
        id: 'mental-math-20-tip',
        category: 'tip',
        question: 'What is the quickest mental math trick to calculate a 20% tip?',
        answer:
          'Move the decimal point of your bill one space to the left to find 10%, then double that number. For example.',
      },
      {
        id: 'how-to-split-bill-fairly',
        category: 'tip',
        question: 'How do I split a restaurant bill evenly among friends?',
        answer:
          'Add the bill subtotal, taxes, and tip together to get the grand total, then divide equally by the number of.',
      },
      {
        id: 'international-tipping-customs',
        category: 'tip',
        question: 'What are international tipping customs in places like Japan or Europe?',
        answer:
          'Tipping norms vary globally. In Japan, tipping is not expected and can even be considered rude or confusing because exceptional service is built into.',
      },
      {
        id: 'tipping-takeout-counter',
        category: 'tip',
        question: 'Should I tip on takeout or counter-service orders?',
        answer:
          'Tipping on takeout is optional. Leaving 10% or rounding up with change is considered courteous for packing.',
      },
      {
        id: 'tip-split-bill-calculator',
        category: 'tip',
        question: 'How does the split bill calculator work?',
        answer:
          'Enter the bill, choose a tip percentage and set the number of people. The tip is added to the bill and the total is divided evenly, so you see the.',
      },
    ],
  },
  percentage: {
    eyebrow: 'Math & Formulas FAQs',
    title: 'Percentage Calculation FAQs',
    description:
      'Step-by-step answers on how to calculate a percentage, percentage increase and decrease, percentage difference, reverse percentage, marks and grades.',
    ctaText: 'Use the percentage calculators above to compute increases, decreases, and fractions instantly.',
    items: [
      {
        id: 'pct-grading',
        category: 'percentage',
        question: 'Can it work as a grading percentage calculator?',
        answer:
          'Yes. Enter the points earned and the points possible and the percentage appears. For a graded test with a letter, the test grade calculator adds the scale.',
      },
      {
        id: 'percentage-change-formula',
        category: 'math',
        question: 'How do I calculate percentage change (increase or decrease)?',
        answer:
          'To calculate percentage change: subtract the original value from the new value, divide by the absolute value of the original number, and multiply by.',
      },
      {
        id: 'what-percent-x-of-y',
        category: 'math',
        question: 'What is the formula to find what percent X is of Y?',
        answer:
          'Divide X by Y, then multiply the result by 100: (X ÷ Y) × 100. For example, to find what percentage 25 is of 80: (25 ÷ 80) × 100 = 31.25%.',
      },
      {
        id: 'calculate-discount-savings',
        category: 'math',
        question: 'How do you calculate a sale discount and savings amount?',
        answer:
          'Multiply the original price by the discount percentage divided by 100 to get your savings. Then subtract that savings amount from the original price.',
      },
      {
        id: 'percentages-greater-than-100',
        category: 'math',
        question: 'Can percentages be greater than 100%?',
        answer:
          'Yes! A percentage greater than 100% simply means the quantity is larger than the original base reference. For.',
      },
      {
        id: 'percentage-vs-percentile',
        category: 'math',
        question: 'What is the difference between a percentage and a percentile?',
        answer:
          'A percentage expresses a fraction or proportion out of 100 (e.g., scoring 85% on an exam means 85 out of 100 questions correct). A percentile.',
      },
      {
        id: 'percentage-percent-change-calculator',
        category: 'percentage',
        question: 'How do I use the percent change calculator?',
        answer:
          'Enter the starting value and the new value. The percent change is (new − old) ÷ old × 100: going from 80 to 100 is a 25% increase, and going from 100.',
      },
      {
        id: 'how-to-use-a-percentage-calculator',
        category: 'percentage',
        question: 'How do I use a percentage calculator?',
        answer:
          'Pick the question that matches your problem and fill in the two blanks. Use the first box for X% of a number, the second for X is what percent of Y.',
      },
      {
        id: 'what-is-a-percentage-calculator',
        category: 'percentage',
        question: 'What is a percentage calculator?',
        answer:
          'A percentage calculator is an online tool that does percent math for you: finding a percentage of a number, working out what percent one number is of.',
      },
      {
        id: 'how-to-calculate-percentage-increase',
        category: 'percentage',
        question: 'How do I calculate a percentage increase?',
        answer:
          'Subtract the old value from the new value, divide by the old value, and multiply by 100. A price that rises from 40 to 50 is (50 − 40) ÷ 40 × 100 =.',
      },
      {
        id: 'how-to-calculate-percentage-decrease',
        category: 'percentage',
        question: 'How do I calculate a percentage decrease, reduction or drop?',
        answer:
          'Use the same formula as an increase: (new − old) ÷ old × 100. If the answer is negative, it is a decrease. A value that falls from 200 to 150 is (150.',
      },
      {
        id: 'increase-or-decrease-number-by-percentage',
        category: 'percentage',
        question: 'How do I increase or decrease a number by a percentage?',
        answer:
          'To increase a number by a percentage, multiply it by (1 + percent ÷ 100). To decrease it, multiply by (1 − percent ÷ 100). So 120 increased by 15% is.',
      },
      {
        id: 'percentage-difference-between-two-numbers',
        category: 'percentage',
        question: 'How do I find the percentage difference between two numbers?',
        answer:
          'Percentage difference compares two values without treating either as the starting point. Divide the absolute difference by the average of the two.',
      },
      {
        id: 'percentage-change-vs-percentage-difference',
        category: 'percentage',
        question: 'What is the difference between percentage change and percentage difference?',
        answer:
          'Percentage change has a clear starting value and divides by it, so the direction matters: 50 to 75 is +50%, while 75 to 50 is −33.33%. Percentage.',
      },
      {
        id: 'reverse-percentage-original-value',
        category: 'percentage',
        question: 'How do I find the original number after a percentage increase or discount (reverse percentage)?',
        answer:
          'Divide the final value by the multiplier. After a 20% discount the multiplier is 0.80, so a sale price of 60 came from 60 ÷ 0.80 = 75. After a 20%.',
      },
      {
        id: 'how-to-calculate-percentage-of-marks-or-grades',
        category: 'percentage',
        question: 'How do I calculate a percentage for marks, test scores or grades?',
        answer:
          'Divide the marks you scored by the total marks and multiply by 100. A score of 45 out of 50 is (45 ÷ 50) × 100 = 90%, and 425 out of 500 is 85%. In.',
      },
      {
        id: 'how-to-calculate-average-percentage',
        category: 'percentage',
        question: 'How do I calculate an average percentage?',
        answer:
          'If every item has the same total, add the percentages and divide by how many there are. If the totals differ, add all the points you earned and.',
      },
      {
        id: 'percentage-without-calculator',
        category: 'percentage',
        question: 'How can I calculate a percentage without a calculator?',
        answer:
          'Start from 10% and 1%. To find 10%, move the decimal one place left, and for 1%, move it two places. Then combine them: 15% of 80 is 10% (8) plus.',
      },
      {
        id: 'convert-percentage-decimal-fraction',
        category: 'percentage',
        question: 'How do I convert a percentage to a decimal or fraction, and back?',
        answer:
          'Divide the percentage by 100 to get a decimal: 15% becomes 0.15, and 75% becomes 0.75. To go from a decimal to a percentage, multiply by 100, so.',
      },
      {
        id: 'percentage-calculator-weight-loss',
        category: 'percentage',
        question: 'How do I calculate weight loss as a percentage?',
        answer:
          'Subtract your current weight from your starting weight, divide by the starting weight, and multiply by 100. Going from 200 lb to 180 lb is (200 −.',
      },
      {
        id: 'percentage-formulas-excel-google-sheets',
        category: 'percentage',
        question: 'What are the percentage formulas for Excel and Google Sheets?',
        answer:
          'To get what percent A1 is of B1, use =A1/B1 and format the cell as Percentage. For percentage change from A1 to B1, use =(B1-A1)/A1. To increase A1.',
      },
      {
        id: 'percentage-points-vs-percent',
        category: 'percentage',
        question: 'What is the difference between percentage points and percent?',
        answer:
          'Percentage points are the plain subtraction of two percentages, while percent change compares them proportionally. If a rate rises from 10% to 12%.',
      },
      {
        id: 'markup-vs-margin-percentage',
        category: 'percentage',
        question: 'How do I calculate profit, markup and margin percentages?',
        answer:
          'Markup is profit divided by cost, and margin is profit divided by selling price, both times 100. If an item costs 80 and sells for 100, the profit is.',
      },
    ],
  },
  loan: {
    eyebrow: 'Loan Calculator FAQs',
    title: 'Loan Calculator FAQs: Payments, Interest & Payoff',
    description:
      'Answers on how a loan calculator works, car and personal loan payments, total interest, amortization, APR, extra payments and paying a loan off early.',
    ctaText: 'Adjust your loan amount, APR or term above to see your monthly payment and interest breakdown.',
    items: [
      {
        id: 'loan-provisional-quote',
        category: 'loan',
        question: 'Is the result a provisional loan quote?',
        answer:
          'No. The result is an estimate of the monthly payment and total interest from the amount, rate and term.',
      },
      {
        id: 'monthly-loan-formula',
        category: 'loan',
        question: 'How is a monthly loan payment calculated?',
        answer:
          'Monthly payments use the standard amortization formula: M = P [i(1 + i)^n] ÷ [(1 + i)^n − 1], where M is the monthly payment, P is the loan amount, i.',
      },
      {
        id: 'how-loan-calculator-works',
        category: 'loan',
        question: 'How does a loan calculator work?',
        answer:
          'Enter the amount you want to borrow, the annual interest rate (APR) and the term in years. The calculator applies the fixed-rate amortization formula.',
      },
      {
        id: 'car-loan-payment',
        category: 'loan',
        question: 'How do I calculate a car loan payment?',
        answer:
          'Subtract your down payment and any trade-in value from the vehicle price, then enter that balance as the loan amount along with the lender\'s APR and.',
      },
      {
        id: 'total-interest-on-loan',
        category: 'loan',
        question: 'How much interest will I pay on a loan?',
        answer:
          'Total interest is the sum of all your monthly payments minus the amount you borrowed. A $25,000 loan at 7.5% APR over 5 years has a payment of about.',
      },
      {
        id: 'principal-vs-interest',
        category: 'loan',
        question: 'What is the difference between principal and interest?',
        answer:
          'Principal is the amount you borrowed and owe back to the lender. Interest is the fee the lender charges for.',
      },
      {
        id: 'loan-amortization-schedule',
        category: 'loan',
        question: 'What is loan amortization?',
        answer:
          'Amortization is paying off a debt through equal, scheduled installments. In the early months most of each payment goes toward interest. As the.',
      },
      {
        id: 'extra-payments-impact',
        category: 'loan',
        question: 'How do extra payments help pay off a loan early?',
        answer:
          'Any amount paid above the scheduled payment goes to principal, which lowers the interest charged in every later month. On a $25,000 loan at 7.5% over.',
      },
      {
        id: 'loan-term-in-months',
        category: 'loan',
        question: 'How do I enter a loan term in months, such as 60 or 72 months?',
        answer:
          'The calculator takes the term in years, so divide the months by 12: 36 months is 3 years, 48 is 4, 60 is 5.',
      },
      {
        id: 'apr-vs-interest-rate',
        category: 'loan',
        question: 'What is the difference between APR and interest rate?',
        answer:
          'The interest rate is the yearly cost of borrowing the principal. The Annual Percentage Rate (APR) also includes lender fees and origination charges.',
      },
      {
        id: 'simple-vs-amortized-interest',
        category: 'loan',
        question: 'What is the difference between simple interest and an amortized loan?',
        answer:
          'Simple interest multiplies the original principal by the rate and the number of years, which overstates the cost of a loan you repay in installments..',
      },
      {
        id: 'biweekly-loan-payments',
        category: 'loan',
        question: 'Do biweekly payments save money on a loan?',
        answer:
          'They can. Paying half the monthly amount every two weeks adds up to 13 full payments a year instead of 12. If your lender applies each payment.',
      },
      {
        id: 'which-loan-pay-first',
        category: 'loan',
        question: 'Which loan should I pay off first?',
        answer:
          'Pay at least the minimum on every loan, then put extra money toward the loan with the highest interest rate to minimize total interest. Another.',
      },
      {
        id: 'loan-affordability',
        category: 'loan',
        question: 'How much loan can I afford?',
        answer:
          'Start with the monthly payment that fits your budget, then try different loan amounts in the calculator until the payment matches it. Change the term.',
      },
      {
        id: 'supported-loan-types',
        category: 'loan',
        question: 'Can I use this calculator for personal, auto, boat, RV, home equity or business loans?',
        answer:
          'Yes, for any fixed-rate loan with equal payments, including car, personal, boat, motorcycle, RV, equipment, land, business and fixed-rate home equity.',
      },
    ],
  },
  mortgage: {
    eyebrow: 'Real Estate & Financing FAQs',
    title: 'Mortgage Calculator FAQs: Payments, Affordability & Terms',
    description:
      'Answers on how to calculate a monthly mortgage payment, how much mortgage you can afford, 15 vs 30-year terms, PITI, PMI, extra payments and refinancing.',
    ctaText: 'Calculate your estimated monthly mortgage payment, taxes, and insurance using our tool above.',
    items: [
      {
        id: 'mortgage-payment-formula',
        category: 'mortgage',
        question: 'How do I calculate a monthly mortgage payment?',
        answer:
          'Use M = P × [r(1 + r)^n] ÷ [(1 + r)^n − 1], where P is the loan amount, r is the monthly rate (annual rate ÷ 12) and n is the number of payments.',
      },
      {
        id: 'how-mortgage-calculator-works',
        category: 'mortgage',
        question: 'How does a mortgage calculator work?',
        answer:
          'A mortgage calculator takes the loan amount, interest rate and term, applies the fixed-rate amortization formula, and returns your monthly payment.',
      },
      {
        id: 'how-much-mortgage-afford',
        category: 'mortgage',
        question: 'How much mortgage can I afford?',
        answer:
          'A common guide is the 28/36 rule. On $8,000 of gross monthly income, housing costs should stay near $2,240 (28%) and total debt payments near $2,880.',
      },
      {
        id: 'what-is-piti',
        category: 'mortgage',
        question: 'What does PITI stand for in a mortgage payment?',
        answer:
          'PITI stands for Principal, Interest, Taxes, and Insurance. These four elements make up your total monthly housing obligation: Principal repays.',
      },
      {
        id: 'pmi-requirements',
        category: 'mortgage',
        question: 'What is Private Mortgage Insurance (PMI) and when is it required?',
        answer:
          'PMI is insurance that protects the lender if a borrower defaults on a conventional mortgage. It is generally required when a buyer makes a down.',
      },
      {
        id: '15-vs-30-year-mortgage',
        category: 'mortgage',
        question: 'What is the difference between a 15-year and 30-year mortgage?',
        answer:
          'A 30-year mortgage has lower monthly payments because loan payoff is spread across 360 months, but results in far higher total interest over the life.',
      },
      {
        id: 'mortgage-calculator-taxes-insurance',
        category: 'mortgage',
        question: 'Does this mortgage calculator include taxes and insurance?',
        answer:
          'No. It calculates principal and interest only. To estimate your full monthly cost, divide your annual property tax and homeowners insurance by 12 and.',
      },
      {
        id: 'mortgage-down-payment',
        category: 'mortgage',
        question: 'How does a down payment affect my mortgage payment?',
        answer:
          'A larger down payment lowers the amount you borrow, which reduces your monthly payment and total interest. Subtract the down payment from the home.',
      },
      {
        id: 'mortgage-extra-payments',
        category: 'mortgage',
        question: 'How do extra payments help pay off a mortgage early?',
        answer:
          'Extra payments go straight to principal, so interest is charged on a smaller balance for the rest of the loan. That shortens the payoff date and cuts.',
      },
      {
        id: 'closing-costs-budget',
        category: 'mortgage',
        question: 'How much should I budget for mortgage closing costs?',
        answer:
          'Closing costs usually range between 2% and 5% of the total loan amount. These include appraisal fees, title.',
      },
      {
        id: 'debt-to-income-rule',
        category: 'mortgage',
        question: 'What is the 28/36 rule in mortgage qualification?',
        answer:
          'The 28/36 rule is a standard lending guideline: your monthly housing costs (PITI) should not exceed 28% of your gross monthly income, and total debt.',
      },
      {
        id: 'when-to-refinance-mortgage',
        category: 'mortgage',
        question: 'When should I refinance a mortgage?',
        answer:
          'Refinancing can make sense when a new rate is meaningfully lower and you will stay long enough to recover the closing costs. Divide the closing costs.',
      },
      {
        id: 'mortgage-calculator-accuracy',
        category: 'mortgage',
        question: 'Are mortgage calculators accurate?',
        answer:
          'The principal and interest figure is exact for a fixed-rate loan when you enter the correct rate and term. Your real payment can differ because of.',
      },
      {
        id: 'mortgage-loan-types-supported',
        category: 'mortgage',
        question: 'Can I use this calculator for FHA, VA, manufactured home, land or second home loans?',
        answer:
          'Yes, for the principal and interest portion of any fixed-rate loan. Program costs such as the FHA mortgage insurance premium or the VA funding fee.',
      },
      {
        id: 'mortgage-amortization-schedule',
        category: 'mortgage',
        question: 'What is a mortgage amortization schedule?',
        answer:
          'An amortization schedule shows how each payment is split between interest and principal and how the balance falls over time. Early payments are.',
      },
    ],
  },
  password: {
    eyebrow: 'Cybersecurity & Privacy FAQs',
    title: 'Password Security & Privacy FAQs',
    description:
      'Best practices for generating high-entropy passwords, password manager security, and protecting digital accounts against credential stuffing.',
    ctaText: 'Use the password generator above to create cryptographically strong passwords with custom length and symbols.',
    items: [
      {
        id: 'pw-random-maker',
        category: 'password',
        question: 'Is this a random password maker?',
        answer:
          'Yes. It builds each password from random characters chosen in the browser, using the length and character types selected. Nothing typed or generated is sent to a server.',
      },
      {
        id: 'pw-easy-generator',
        category: 'password',
        question: 'Is there an easy random password generator that needs no account?',
        answer:
          'Yes. Pick a length, tick the character types and press generate. There is nothing to install and no sign-up step, and the password can be copied in one tap.',
      },
      {
        id: 'pw-generate-online',
        category: 'password',
        question: 'Is it safe to generate a password online?',
        answer:
          'It is safe when the page creates the password locally and does not transmit it. This generator uses the.',
      },
      {
        id: 'pw-create-random',
        category: 'password',
        question: 'How long should a random password be?',
        answer:
          'To create random password strings that are hard to guess, length matters most: 12 characters is a sensible.',
      },
      {
        id: 'cryptographic-security',
        category: 'security',
        question: 'What makes a password cryptographically secure?',
        answer:
          'A secure one has high entropy: at least 16 characters, a mix of uppercase and lowercase letters, numbers and.',
      },
      {
        id: 'length-vs-complexity',
        category: 'security',
        question: 'Why is password length more important than complexity alone?',
        answer:
          'Every extra character multiplies the number of guesses an attacker needs. An 8-character password with mixed characters can fall in hours or days to.',
      },
      {
        id: 'password-managers-safety',
        category: 'security',
        question: 'Are password managers safe to store generated passwords?',
        answer:
          'Yes, if you choose a reputable one. Good managers encrypt your vault on your device with strong ciphers such as AES-256, so even if the service\'s.',
      },
      {
        id: 'password-reuse-danger',
        category: 'security',
        question: 'Why should I never reuse passwords across multiple accounts?',
        answer:
          'When one website suffers a data breach, attackers test the leaked email and password pair against thousands of other services in automated.',
      },
      {
        id: 'how-often-change-passwords',
        category: 'security',
        question: 'How often should I change my passwords?',
        answer:
          'Current guidance, including NIST’s, advises against routine forced changes because they push people toward predictable variations. Create long.',
      },
    ],
  },
};
