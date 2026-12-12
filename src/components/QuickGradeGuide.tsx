import React from 'react';
import { Link } from './SlashLink';
import { HOME_FAQS } from '../data/homeContent';
import { SemanticGuideImage } from './SemanticGuideImage';
import { ContentSection } from './GuideShell';
import { FaqAccordion, FaqHeading } from './FaqAccordion';

const MORE = [
  { to: '/grade-calculator/', title: 'Grade calculator', text: 'Grade one test or paper: points, percent and letter.' },
  { to: '/final-exam-grade-calculator/', title: 'Final exam calculator', text: 'Find the score you need on the final for your target grade.' },
  { to: '/test-grade-calculator/', title: 'Test grade calculator', text: 'Percentage and letter for one test, with bonus points.' },
  { to: '/grade-curve-calculator/', title: 'Grade curve calculator', text: 'Four curving methods with before and after scores.' },
  { to: '/letter-grade-calculator/', title: 'Letter grade calculator', text: 'Percent to letter and GPA points on common scales.' },
  { to: '/gpa-calculator/', title: 'GPA calculator', text: 'Semester and cumulative GPA with credit hours.' },
  { to: '/cgpa-to-percentage-calculator/', title: 'CGPA to percentage', text: '10, 5 and 4-point conversions by university.' },
];

const H2_MAIN = 'text-3xl font-bold mb-6 text-slate-800 tracking-tight';
const H2 = 'text-2xl font-semibold mt-8 mb-4 text-slate-900 tracking-tight';
const H3 = 'text-xl font-medium mt-6 mb-3 text-slate-900 ';
const P = 'text-slate-600 leading-relaxed mb-4';
const UL = 'list-disc pl-5 space-y-2 text-slate-600 leading-relaxed mb-4';
const OL = 'list-decimal pl-6 space-y-2 text-slate-600 leading-relaxed mb-4';
const A = 'text-teal-700 font-semibold underline hover:text-teal-600';

const HOME_FAQ_HEADING: FaqHeading = {
  eyebrow: 'Quick Grade FAQs',
  title: 'Quick Grade FAQ',
  description: 'Short answers on the Quick Grade (EZ Grader) chart, the percentage formula, grading scales and printing.',
  ctaText: 'Enter your number of questions above to see the full percentage and letter grade chart.',
};

/** Homepage guide: what an EZ grader chart is, easy grader vs manual grading, free tools for teachers, then the FAQ. */
export const QuickGradeGuide: React.FC = () => (
  <>
    <ContentSection labelledBy="home-guide-title">
      <div>
        <h2 id="home-guide-title" className={H2_MAIN}>
          Easy Grade Calculator: Free Easy Grader Tool and EZ Grader Chart
        </h2>

        <div className="my-6">
          <SemanticGuideImage
            toolKey="quick"
            alt="Study desk with a notebook of grades, a scientific calculator and a laptop for scoring tests"
          />
        </div>

        <p className={P}>
          This <strong>easy grade calculator</strong> is a free <strong>easy grader tool</strong> built for the
          moment a stack of tests lands on your desk: an <strong>easy grader for teachers</strong> that turns the number
          of questions into an EZ grader chart, with the percentage and letter grade for every possible number of wrong
          answers, ready to look up or print. Students can use the same chart to check a score, and the tools below
          cover weighted grades, final exams and GPA.
        </p>
      </div>

      <div>
        <h2 className={H2}>EZ Grader Chart Explained</h2>

        <h3 className={H3}>What is an EZ grader chart?</h3>
        <p className={P}>
          An EZ grader chart is a score table for one test size. Each row shows a number of wrong answers with the
          matching percentage and letter grade, so nobody has to divide on every paper. The classic version is a
          cardboard wheel; this one is a digital chart that adjusts to any number of questions and any grading scale.
        </p>

        <h3 className={H3}>How do teachers use an EZ grader?</h3>
        <ol className={OL}>
          <li>Count the questions on the test and enter that number above.</li>
          <li>Pick the standard A–F scale or the plus/minus scale, or set your own cutoffs.</li>
          <li>Count the wrong answers on each paper and find that row in the chart.</li>
          <li>Write the percentage and letter grade on the paper, or print the chart and keep it beside you.</li>
        </ol>

        <h3 className={H3}>Printable grader chart</h3>
        <p className={P}>
          Press Print chart (or Download PDF) for a clean one-page <strong>printable grader chart</strong> without the site navigation. For
          a ready-made chart at a fixed size, open the{' '}
          <Link to="/grading-scale/" className={A}>grading scale charts by number of questions</Link>.
        </p>

        <h3 className={H3}>From wrong answers to percentage</h3>
        <p className={P}>
          The chart uses one formula: (questions − wrong answers) ÷ questions × 100. On a 20-question test, 2 wrong
          answers gives 18 ÷ 20 × 100 = 90%. To grade a test where questions have different point values, use the{' '}
          <Link to="/test-grade-calculator/" className={A}>test grade calculator</Link> instead.
        </p>

        <h3 className={H3}>How rounding works on this EZ grader</h3>
        <p className={P}>
          The percentage you see is rounded — whole numbers by default, or one decimal place if you turn on
          &ldquo;Show decimals&rdquo; — and halves round up. The letter grade is read from the percentage as shown,
          so the number and the letter always agree.
        </p>
        <p className={P}>
          For example, on a 200-question test, 21 wrong gives 179 ÷ 200 × 100 = 89.5% exactly. With whole numbers
          shown, that displays as 90% and an A. Turn on decimals and the same paper displays as 89.5% and a B. On
          the plus/minus scale, 89.96% displays as 90.0% and is therefore an A−, never &ldquo;90.0%&rdquo; next to a B.
        </p>
        <p className={P}>
          Your school&rsquo;s rule still wins: if your teacher rounds differently, use the custom cutoffs to set your
          own minimum percentage for each letter, and the chart updates immediately.
        </p>

        <h3 className={H3}>How many wrong for each grade?</h3>
        <p className={P}>
          The chart answers one question for every test size: how many wrong answers can you still have and keep each
          letter? On the standard 90/80/70/60 scale, the limit is the largest whole number of wrong answers whose
          rounded percentage still reaches the letter&apos;s minimum. One more wrong answer always costs a full step,
          so the limit is exact — there is no rounding your way out of it. The table below gives the limits for the
          five most common test sizes; the chart above gives the same answer for any size. Once you have the
          percentage, the{' '}
          <Link to="/letter-grade-calculator/" className={A}>letter grade calculator</Link> turns it into a letter
          and GPA points.
        </p>

        <h3 className={H3}>Quick reference: how many wrong for an A, B, C or D</h3>
        <p className={P}>
          Each question is worth 100 divided by the number of questions. The table shows the most wrong answers that
          still hold each grade on the standard scale.
        </p>
        <div className="quick-ref-wrap overflow-x-auto rounded-2xl border border-slate-200 mb-4">
          <table className="quick-ref-table w-full text-left text-sm border-collapse bg-white">
            <thead>
              <tr className="bg-slate-50 text-slate-800">
                <th scope="col" className="px-4 py-2.5 font-bold">Test size</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Each question worth</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Most wrong for A (90%)</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Most wrong for B (80%)</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Most wrong for C (70%)</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Most wrong for D (60%)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">10 questions</th>
                <td data-label="Each question worth" className="px-4 py-2 font-mono tabular-nums">10%</td>
                <td data-label="Most wrong for A (90%)" className="px-4 py-2 font-mono tabular-nums">1</td>
                <td data-label="Most wrong for B (80%)" className="px-4 py-2 font-mono tabular-nums">2</td>
                <td data-label="Most wrong for C (70%)" className="px-4 py-2 font-mono tabular-nums">3</td>
                <td data-label="Most wrong for D (60%)" className="px-4 py-2 font-mono tabular-nums">4</td>
              </tr>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">20 questions</th>
                <td data-label="Each question worth" className="px-4 py-2 font-mono tabular-nums">5%</td>
                <td data-label="Most wrong for A (90%)" className="px-4 py-2 font-mono tabular-nums">2</td>
                <td data-label="Most wrong for B (80%)" className="px-4 py-2 font-mono tabular-nums">4</td>
                <td data-label="Most wrong for C (70%)" className="px-4 py-2 font-mono tabular-nums">6</td>
                <td data-label="Most wrong for D (60%)" className="px-4 py-2 font-mono tabular-nums">8</td>
              </tr>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">25 questions</th>
                <td data-label="Each question worth" className="px-4 py-2 font-mono tabular-nums">4%</td>
                <td data-label="Most wrong for A (90%)" className="px-4 py-2 font-mono tabular-nums">2</td>
                <td data-label="Most wrong for B (80%)" className="px-4 py-2 font-mono tabular-nums">5</td>
                <td data-label="Most wrong for C (70%)" className="px-4 py-2 font-mono tabular-nums">7</td>
                <td data-label="Most wrong for D (60%)" className="px-4 py-2 font-mono tabular-nums">10</td>
              </tr>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">50 questions</th>
                <td data-label="Each question worth" className="px-4 py-2 font-mono tabular-nums">2%</td>
                <td data-label="Most wrong for A (90%)" className="px-4 py-2 font-mono tabular-nums">5</td>
                <td data-label="Most wrong for B (80%)" className="px-4 py-2 font-mono tabular-nums">10</td>
                <td data-label="Most wrong for C (70%)" className="px-4 py-2 font-mono tabular-nums">15</td>
                <td data-label="Most wrong for D (60%)" className="px-4 py-2 font-mono tabular-nums">20</td>
              </tr>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">100 questions</th>
                <td data-label="Each question worth" className="px-4 py-2 font-mono tabular-nums">1%</td>
                <td data-label="Most wrong for A (90%)" className="px-4 py-2 font-mono tabular-nums">10</td>
                <td data-label="Most wrong for B (80%)" className="px-4 py-2 font-mono tabular-nums">20</td>
                <td data-label="Most wrong for C (70%)" className="px-4 py-2 font-mono tabular-nums">30</td>
                <td data-label="Most wrong for D (60%)" className="px-4 py-2 font-mono tabular-nums">40</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          On a 25-question test the limits look uneven — 2 wrong still leaves 92% for an A, while 5 wrong leaves
          exactly 80% for a B — because one question is worth a whole 4%. The chart above shows the exact percentage
          at each limit.
        </p>

        <h3 className={H3}>The 7-point scale, and what each letter is worth in GPA points</h3>
        <p className={P}>
          Some schools use a 7-point scale instead of the standard 10-point one. On it, A starts at 93%, B at 86%, C
          at 79% and D at 72%, with F below 72%. The limits are tighter: on a 20-question test you can miss only 1
          question and still hold an A, and on a 100-question test only 7. Choose the 7-point option above if your
          school uses it — its cutoffs are fixed.
        </p>
        <p className={P}>
          Each letter also carries GPA points, and those points are what a GPA is built from. On the standard 4.0
          scale, A is 4.0, B is 3.0, C is 2.0, D is 1.0 and F is 0.0. With plus/minus grades, A- is 3.7, B+ is 3.3, B-
          is 2.7, C+ is 2.3, C- is 1.7, D+ is 1.3 and D- is 0.7. Multiply the points by the course&apos;s credit hours
          to get quality points, add them up and divide by total credits — that is the GPA. The{' '}
          <Link to="/gpa-calculator/" className={A}>projected GPA calculator</Link> does the same maths from your
          course list.
        </p>
        <div className="quick-ref-wrap overflow-x-auto rounded-2xl border border-slate-200 mb-4">
          <table className="quick-ref-table w-full text-left text-sm border-collapse bg-white">
            <thead>
              <tr className="bg-slate-50 text-slate-800">
                <th scope="col" className="px-4 py-2.5 font-bold">Test size</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Most wrong for A (93%)</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Most wrong for B (86%)</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Most wrong for C (79%)</th>
                <th scope="col" className="px-4 py-2.5 font-bold">Most wrong for D (72%)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">10 questions</th>
                <td data-label="Most wrong for A (93%)" className="px-4 py-2 font-mono tabular-nums">0</td>
                <td data-label="Most wrong for B (86%)" className="px-4 py-2 font-mono tabular-nums">1</td>
                <td data-label="Most wrong for C (79%)" className="px-4 py-2 font-mono tabular-nums">2</td>
                <td data-label="Most wrong for D (72%)" className="px-4 py-2 font-mono tabular-nums">2</td>
              </tr>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">20 questions</th>
                <td data-label="Most wrong for A (93%)" className="px-4 py-2 font-mono tabular-nums">1</td>
                <td data-label="Most wrong for B (86%)" className="px-4 py-2 font-mono tabular-nums">2</td>
                <td data-label="Most wrong for C (79%)" className="px-4 py-2 font-mono tabular-nums">4</td>
                <td data-label="Most wrong for D (72%)" className="px-4 py-2 font-mono tabular-nums">5</td>
              </tr>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">25 questions</th>
                <td data-label="Most wrong for A (93%)" className="px-4 py-2 font-mono tabular-nums">1</td>
                <td data-label="Most wrong for B (86%)" className="px-4 py-2 font-mono tabular-nums">3</td>
                <td data-label="Most wrong for C (79%)" className="px-4 py-2 font-mono tabular-nums">5</td>
                <td data-label="Most wrong for D (72%)" className="px-4 py-2 font-mono tabular-nums">7</td>
              </tr>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">50 questions</th>
                <td data-label="Most wrong for A (93%)" className="px-4 py-2 font-mono tabular-nums">3</td>
                <td data-label="Most wrong for B (86%)" className="px-4 py-2 font-mono tabular-nums">7</td>
                <td data-label="Most wrong for C (79%)" className="px-4 py-2 font-mono tabular-nums">10</td>
                <td data-label="Most wrong for D (72%)" className="px-4 py-2 font-mono tabular-nums">14</td>
              </tr>
              <tr className="border-t border-slate-200 text-slate-900">
                <th scope="row" className="px-4 py-2 font-bold">100 questions</th>
                <td data-label="Most wrong for A (93%)" className="px-4 py-2 font-mono tabular-nums">7</td>
                <td data-label="Most wrong for B (86%)" className="px-4 py-2 font-mono tabular-nums">14</td>
                <td data-label="Most wrong for C (79%)" className="px-4 py-2 font-mono tabular-nums">21</td>
                <td data-label="Most wrong for D (72%)" className="px-4 py-2 font-mono tabular-nums">28</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className={H2}>Easy Grader vs. Manual Grading</h2>

        <h3 className={H3}>Manual test grading</h3>
        <p className={P}>
          Manual test grading means working out each score by hand: subtract the wrong answers, divide by the number of
          questions, multiply by 100, then look up the letter. It is simple for one paper and slow and error-prone for a
          class of thirty, especially when the test size changes from quiz to quiz.
        </p>

        <h3 className={H3}>Printable grading chart vs grading by hand</h3>
        <p className={P}>
          A printable grading chart does the arithmetic once, in advance. You look up the number of wrong answers instead
          of recalculating, so every student with the same score gets exactly the same percentage and letter. Grading
          by hand still makes sense for essays and rubric work, where the score comes from your judgment rather than a
          count.
        </p>

        <h3 className={H3}>Is an online grader faster than grading by hand?</h3>
        <p className={P}>
          For objective tests, yes. Looking up a row takes a few seconds, while repeating the division and the letter
          conversion for every paper takes much longer and invites rounding slips. An online grader also keeps the
          grading scale consistent across all your classes.
        </p>

        <h3 className={H3}>What is the easiest way for a teacher to grade tests?</h3>
        <p className={P}>
          The easiest way is to build the chart before you start: choose the test size and scale, print the chart, then
          mark each paper by counting wrong answers and reading across. Use a calculator only for the cases a chart
          cannot cover, such as bonus points, weighted categories or a late penalty.
        </p>

        <div className="my-6">
          <SemanticGuideImage
            toolKey="test-grade"
            alt="Multiple-choice test score card with marked answers beside a result showing 42 out of 50, equal to 84 percent and grade B"
          />
        </div>
      </div>

      <div>
        <h2 className={H2}>Best Free Grading Tools for Teachers</h2>
        <p className={P}>
          The best free grading tools for teachers share a few traits: they need no account, they run in the browser,
          they let you set your own grading scale, and they do not upload student scores anywhere. Easy Grade Tool works
          that way: calculations stay on your device and nothing you enter is stored on a server.
        </p>

        <h3 className={H3}>What is the best free grading tool for teachers?</h3>
        <p className={P}>
          It depends on the job. For grading a stack of multiple-choice tests, a chart-based easy grader is the fastest.
          For a semester grade, a weighted grade calculator is the right fit, and for curving a hard exam you want a
          curve calculator. Here is how the free tools on this site match the common jobs:
        </p>
        <ul className={UL}>
          <li>Grading one test at a time: the EZ grader chart above or the{' '}
            <Link to="/test-grade-calculator/" className={A}>test grade calculator</Link>.
          </li>
          <li>Course grades with categories: the{' '}
            <Link to="/category-grade-calculator/" className={A}>weighted grade calculator</Link>.
          </li>
          <li>Hard exam, low scores: the grade curve calculator.</li>
          <li>Printing a reference sheet for the class: the grading scale charts.</li>
        </ul>

        <h3 className={H3}>Best grade calculator for teachers</h3>
        <p className={P}>
          A good calculator for teachers handles both single tests and whole courses, and shows its formula so you
          can check the math. Use the weighted version for category weights, then the average tool when you need a
          class mean, median and letter for a set of scores.
        </p>

        <h3 className={H3}>Online grader for classroom tests</h3>
        <p className={P}>
          An online grader for classroom tests should work on any device, including the phone you carry between rooms.
          This site installs as an app and keeps working offline once loaded, so you can grade in a room with no
          Wi-Fi.
        </p>

        <h3 className={H3}>EZ grader vs online grade calculator</h3>
        <p className={P}>
          An EZ grader chart lists every possible score for one test size, so it is built for speed across many papers.
          An online grade calculator takes any set of points and weights and computes one result at a time, so it is
          built for flexibility. Teachers usually want both, which is why they live side by side here.
        </p>

        <div className="my-6">
          <SemanticGuideImage
            toolKey="gpa"
            alt="Graduation cap and diploma beside an official university transcript, calculator and pen on a desk"
          />
        </div>
      </div>

      <div>
        <h2 className={H2}>How Grades Connect Across Tools</h2>
        <p className={P}>
          A test percentage becomes one assessment in a weighted course total, and the course letter feeds your GPA.
          Start with the chart or the test calculator, move on to the{' '}
          <Link to="/category-grade-calculator/" className={A}>weighted grade calculator</Link> for the whole course,
          use the final exam page to plan the last assessment, and take the letters to the GPA calculator for a
          semester or cumulative figure.
        </p>

        <div className="my-6">
          <SemanticGuideImage
            toolKey="final-exam"
            alt="Final exam checklist beside a gauge showing the score needed to get an A"
          />
        </div>
      </div>
    </ContentSection>

    <div className="guide-shell print:hidden space-y-3" style={{ marginTop: '3rem' }}>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 m-0">More grade calculators</h2>
      <ul className="grid sm:grid-cols-2 gap-3 list-none p-0 m-0">
        {MORE.map((m) => (
          <li key={m.to}>
            <Link to={m.to} className="glow-surface block h-full rounded-2xl border border-slate-200 bg-white p-4 hover:border-teal-600 transition-colors no-underline">
              <span className="block font-bold text-slate-900 ">{m.title}</span>
              <span className="block text-sm text-slate-600 ">{m.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>

    <FaqAccordion items={HOME_FAQS} heading={HOME_FAQ_HEADING} />
  </>
);

export default QuickGradeGuide;
