import type { ToolPageFaq, ToolPageRelated, ToolPageSection } from './toolPageTypes';

/**
 * Hand-written copy for content program run 2, group 1 (2026-12-15):
 * /grading-scale/5,10,12,15,16,18,20,25,30-questions/.
 *
 * Each size has its own angle, section order and FAQs, written around the
 * numbers that only that size produces (points per question, miss limits on
 * the standard, plus/minus and 7-point scales, and its rounding edges).
 * The miss-limit table and worked-example rows are still computed in
 * gradingScalePages.ts from the same math modules the calculators use, and
 * every number in this prose was checked by independent calculation.
 *
 * Scale labels used throughout: standard = A 90, B 80, C 70, D 60;
 * plus/minus = A+ 97, A 93, A- 90, B+ 87, B 83, B- 80, C+ 77, C 73, C- 70,
 * D+ 67, D 63, D- 60; 7-point = this site's version, A 93, B 86, C 79,
 * D 72, F below 72. Schools differ, so pages say so instead of presenting
 * any of these as an official rule.
 */

export interface Run2SizeContent {
  title: string;
  metaDescription: string;
  intro: string;
  badge: string;
  featureList: string[];
  keywords: string[];
  sections: ToolPageSection[];
  faqs: ToolPageFaq[];
  related: ToolPageRelated[];
  /** Wrong-answer count used in the computed worked example. */
  exampleWrong: number;
  exampleHeading: string;
  exampleScenario: string;
  exampleTakeaway: string;
}

const rel = (path: string, label: string, blurb: string): ToolPageRelated => ({ path, label, blurb });

export const RUN2_SIZE_CONTENT: Record<number, Run2SizeContent> = {
  /* ================= 5 questions ================= */
  5: {
    title: 'Grading Scale for 5 Questions — 20% Each, A Needs Perfect',
    metaDescription:
      'Grading scale for 5 questions: each answer is 20%, so only a perfect paper earns an A and 1 wrong is 80% (B). Percent and letter for every score, printable.',
    intro:
      'This grading scale for 5 questions has only six possible scores, because each question is worth 20%. A perfect paper is 100% and an A; one wrong answer drops straight to 80% and a B. The chart above lists every score a 5-question quiz can produce, and the notes below explain the missing C, the 7-point reading, and how half credit rescues a borderline paper.',
    badge: '5-question quiz',
    featureList: [
      'All six possible scores, 100% down to 0%',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 5 questions',
      '5 question grading scale',
      '5 question quiz score chart',
      'what is 4 out of 5 as a grade',
    ],
    sections: [
      {
        heading: 'Five questions, six possible scores',
        paragraphs: [
          'Exit tickets, bell-ringers and quick spelling checks often stop at five questions, and at that size the arithmetic is blunt: 100 ÷ 5 = 20% per question. The only whole-question scores are 100, 80, 60, 40, 20 and 0. There is no 90% and no 70% unless a teacher awards half credit, which is why a [quiz grade calculator](/quiz-grade-calculator/) that accepts half misses is handy for this size.',
          'That coarseness cuts both ways. Grading is instant — count the wrong answers and multiply the correct ones by 20 — but one careless slip costs a full letter, and two slips take a student from an A to a D. Many teachers therefore record a 5-question check as completion or as one small part of a larger category rather than as a stand-alone grade.',
        ],
      },
      {
        heading: 'Why there is no C on a 5-question quiz',
        paragraphs: [
          'On the standard 90/80/70/60 scale the miss limits are: A, 0 wrong; B, 1 wrong (80%); D, 2 wrong (60%). No whole-question score lands in the C band at all, because the scores jump from 80% to 60% and skip the seventies. The table above the sections shows this as “No score lands here” rather than pretending a C exists.',
          'Plus/minus grading reads the same papers as A+ for a perfect paper, B- for 1 wrong and D- for 2 wrong, so the whole C family is skipped there too. On this site’s 7-point scale (A 93, B 86, C 79, D 72 — schools run their own variants) 1 wrong is 80% and a C, while 2 wrong is 60% and an F, so a B and a D are the unreachable letters instead. If five questions feel too coarse, the [10-question grading scale](/grading-scale/10-questions/) halves the step to 10% per question.',
        ],
      },
      {
        heading: 'Half credit changes everything at this size',
        paragraphs: [
          'Half a question is worth 10 percentage points here, so partial credit fills in the missing scores. A paper with 4.5 of 5 correct is 90%, an A on the standard scale and an A- on plus/minus. A paper with 3.5 of 5 is 70%, which supplies the C that whole questions cannot reach. Two half-credit answers equal one full miss: 80%, a B.',
          'If the five questions carry different marks — say a 4-point problem beside four 1-point items — counting questions gives the wrong answer entirely. Add the points instead and use the [points grade calculator](/points-grade-calculator/), which divides points earned by points possible for any mix of values.',
        ],
      },
      {
        heading: 'Printing a chart this small',
        paragraphs: [
          'The printable chart for 5 questions fits on a sticky note, and the print button above produces a clean copy without the site navigation. Teachers who grade several short checks a week often print the [grading scale charts](/grading-scale/) for 5, 10 and 20 questions together and keep them inside the grade book cover.',
          'One dropped question changes the size, not just the score: a 5-question quiz with a faulty item removed is graded out of 4, where each question is worth 25% and 1 wrong is 75%, a C. Before a test, students can check their margin with the [how many questions can I miss](/how-many-questions-can-i-miss/) tool, although at this size the honest answer for an A is “none.”',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on a 5-question quiz?',
        answer:
          'Each question is worth 100 ÷ 5 = 20% when all five count equally. One wrong answer leaves 80%, two leave 60%, and each further miss removes another 20 points.',
      },
      {
        question: 'What grade is 4 out of 5?',
        answer:
          '4 out of 5 is 80%. That is a B on the standard scale, a B- on the plus/minus scale, and a C on this site’s 7-point scale, where a B starts at 86%.',
      },
      {
        question: 'Can I miss 1 question on a 5-question quiz and still get an A?',
        answer:
          'Not with whole questions: 4 of 5 correct is 80%, a B. Half credit is the only route back — 4.5 of 5 is 90%, which is an A on the standard scale.',
      },
      {
        question: 'What is 3 out of 5 as a grade?',
        answer:
          '3 out of 5 is 60%, a D on the standard scale and a D- on plus/minus. On the 7-point scale used here, where passing starts at 72%, the same paper is an F.',
      },
      {
        question: 'How many do I need right to pass a 5-question quiz?',
        answer:
          'On the standard scale, 3 correct answers give 60%, the lowest D. If your school passes students at 70% or uses a 7-point scale, you need 4 correct, because 3 of 5 is only 60%.',
      },
      {
        question: 'Why is there no C grade on this chart?',
        answer:
          'The possible scores are 100, 80, 60, 40, 20 and 0, so none of them falls in the 70–79% C band. A half-credit answer creates the missing score: 3.5 of 5 is 70%, a C.',
      },
    ],
    related: [
      rel('/grading-scale/10-questions/', '10-question grading scale', 'The next size up, at 10% per question.'),
      rel('/grading-scale/', 'All grading scale charts', 'Pick any test size from 5 to 100 questions.'),
      rel('/quiz-grade-calculator/', 'Quiz grade calculator', 'Grade a short quiz with half-credit misses.'),
      rel('/how-many-questions-can-i-miss/', 'How many questions can you miss', 'Miss allowances for every grade and size.'),
      rel('/points-grade-calculator/', 'Points grade calculator', 'For five questions with unequal marks.'),
      rel('/', 'Quick Grade calculator', 'Custom cutoffs, half points and a printable chart.'),
    ],
    exampleWrong: 1,
    exampleHeading: 'Worked example: 1 wrong on a 5-question exit ticket',
    exampleScenario: 'A student answers four of the five exit-ticket questions correctly.',
    exampleTakeaway:
      '(5 − 1) ÷ 5 × 100 = 80%, so the grade is 80.0% — a B on the standard scale, a B- on plus/minus, and a C on the 7-point scale.',
  },

  /* ================= 10 questions ================= */
  10: {
    title: 'Grading Scale for 10 Questions — Miss 1, Keep the A',
    metaDescription:
      'Grading scale for 10 questions: each answer is 10%, so 1 wrong is 90% (A) and 2 wrong is 80% (B). Percent and letter for every score, plus a printable chart.',
    intro:
      'This grading scale for 10 questions is the classic quiz chart: each question is worth 10%, so the percentage is just the number correct with a zero after it. One wrong answer still earns an A at 90%, two wrong is 80% and a B. Below are the miss limits on the standard, plus/minus and 7-point scales, the half-score cases students ask about, and what changes when a question is dropped.',
    badge: '10-question quiz',
    featureList: [
      'Score chart for 0 to 10 wrong answers',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 10 questions',
      '10 question grading scale',
      '10 question quiz score chart',
      'what is 6 out of 10 as a grade',
    ],
    sections: [
      {
        heading: 'The ten-question quiz, graded in tens',
        paragraphs: [
          'Vocabulary quizzes, spelling tests and weekly math checks settle on ten questions more often than any other size, largely because the grading needs no calculator: 100 ÷ 10 = 10% per question, so 7 correct is 70% and 9 correct is 90%. The [quiz grade calculator](/quiz-grade-calculator/) covers the same ground when half-credit answers enter the picture.',
          'The flip side is swing. A single miss moves the letter at almost every boundary — 90% to 80% crosses from A to B, 70% to 60% from C to D — so two students one question apart can look a full grade apart on paper. Averaging several 10-question quizzes before the score counts, or dropping the lowest one, softens that effect; the [drop lowest score calculator](/drop-lowest-score-calculator/) shows the size of the change.',
        ],
      },
      {
        heading: 'One miss is the whole A margin',
        paragraphs: [
          'Standard-scale miss limits for 10 questions are tidy: A allows 1 wrong (90%), B allows 2 (80%), C allows 3 (70%) and D allows 4 (60%), with 5 wrong falling to 50% and an F. Every limit sits exactly on its cutoff, so there is no spare room inside any band.',
          'Plus/minus grading is less tidy at this size. A perfect paper is an A+, but 1 wrong is 90% and an A-, so a plain A (93–96%) and a B+ (87–89%) can never occur with whole questions. On this site’s 7-point scale (A 93, B 86, C 79, D 72; district variants exist) only a perfect paper earns an A, 1 wrong is a B at 90%, 2 wrong is a C at 80%, and no score lands in the D band — 3 wrong is 70% and already an F. For a gentler step, compare the [12-question grading scale](/grading-scale/12-questions/), where one miss costs 8.33%.',
        ],
      },
      {
        heading: 'Half scores: 7.5 out of 10 and friends',
        paragraphs: [
          'Half a question is worth 5 percentage points, and half scores are where 10-question quizzes get interesting. A paper marked 7.5 out of 10 is 75%, a C on the standard scale and a C on plus/minus. At 8.5 out of 10 the score is 85%, a B either way, and 9.5 out of 10 is 95%, an A that also clears the 7-point A cutoff of 93%.',
          'Enter half misses as 0.5 in the [Quick Grade calculator](/) and the chart redraws with the half rows included. If partial credit is awarded in points rather than halves of questions, the [test grade calculator](/test-grade-calculator/) is the safer route, since it starts from points earned and points possible.',
        ],
      },
      {
        heading: 'Dropped questions and unequal marks',
        paragraphs: [
          'Removing one faulty item turns the quiz into a 9-question test where each question is worth about 11.1%. A student with 2 wrong then has 7 of 9, which is 77.8% and a C — not the 80% B the 10-question chart shows. The [grading scale charts](/grading-scale/) index and the home-page calculator both build the 9-question version; printing the chart before the quiz and annotating it by hand invites exactly this kind of mismatch.',
          'Unequal marks break the tens pattern in the same way. A 10-question quiz where the last question is worth 5 points and the rest 1 point each is really a 14-point test, and missing the big question costs about 35.7%, not 10%. Grade that paper by points, and keep this chart for quizzes where every question counts the same.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on a 10-question quiz?',
        answer:
          'Each question is worth 100 ÷ 10 = 10% when all ten count equally. The percentage is the number correct times ten: 8 correct is 80%, 6 correct is 60%.',
      },
      {
        question: 'How many questions can I miss on a 10-question quiz and still get an A?',
        answer:
          'One. Missing 1 leaves 90%, exactly the standard A cutoff, while missing 2 leaves 80% and a B. On a 7-point scale even 1 miss drops the paper to a B, because an A starts at 93%.',
      },
      {
        question: 'What is 6 out of 10 as a grade?',
        answer:
          '6 out of 10 is 60%, a D on the standard scale and a D- on plus/minus. It is the lowest passing score on those scales, and an F on the 7-point scale used here.',
      },
      {
        question: 'What grade is 7.5 out of 10?',
        answer:
          '7.5 out of 10 is 75%, which is a C on the standard scale and a C on the plus/minus scale. Half a question more, 8 out of 10, would reach 80% and a B.',
      },
      {
        question: 'Is 9 out of 10 an A or an A-?',
        answer:
          'Both, depending on the scale. 9 out of 10 is 90%, a plain A on the standard scale and an A- on the plus/minus scale, where a plain A starts at 93%. On the 7-point scale here it is a B.',
      },
      {
        question: 'What score do I need to pass a 10-question quiz?',
        answer:
          'On the standard scale, 6 correct answers give 60%, the lowest D. Schools that pass students at 70% need 7 correct, and on a 7-point scale 8 correct is the first passing score, at 80%.',
      },
    ],
    related: [
      rel('/grading-scale/5-questions/', '5-question grading scale', 'The coarser chart, at 20% per question.'),
      rel('/grading-scale/12-questions/', '12-question grading scale', 'A gentler step, at 8.33% per question.'),
      rel('/quiz-grade-calculator/', 'Quiz grade calculator', 'Half-credit misses and miss allowances.'),
      rel('/how-many-questions-can-i-miss/', 'How many questions can you miss', 'Allowances for every grade boundary.'),
      rel('/letter-grade-calculator/', 'Letter grade calculator', 'Turn any percentage into a letter and GPA points.'),
      rel('/grading-scale/', 'All grading scale charts', 'Charts for 5 to 100 questions.'),
    ],
    exampleWrong: 2,
    exampleHeading: 'Worked example: 2 wrong on a 10-question vocabulary quiz',
    exampleScenario: 'A student misses two words on a ten-word vocabulary quiz.',
    exampleTakeaway:
      '(10 − 2) ÷ 10 × 100 = 80%, so the grade is 80.0% — a B on the standard scale, a B- on plus/minus, and a C on the 7-point scale.',
  },

  /* ================= 12 questions ================= */
  12: {
    title: 'Grading Scale for 12 Questions — Each Worth 8.33%',
    metaDescription:
      'Grading scale for 12 questions: each answer is 8.33%, so 1 wrong is 91.7% (A) and 2 wrong is 83.3% (B). Percent and letter for every score, printable chart.',
    intro:
      'This grading scale for 12 questions covers the dozen-item quiz: each question is worth 8.33%, so scores land on repeating decimals that the chart rounds to one decimal place. One wrong answer is 91.7% and still an A; two wrong is 83.3% and a B. The sections below give the miss limits on three scales, the rounding cases that decide borderline letters, and what a dropped question does to the percentages.',
    badge: '12-question test',
    featureList: [
      'Score chart for 0 to 12 wrong answers',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 12 questions',
      '12 question grading scale',
      '12 question test score chart',
      'what is 8 out of 12 as a grade',
    ],
    sections: [
      {
        heading: 'A dozen questions, repeating decimals',
        paragraphs: [
          'Twelve items suit a chapter check that mixes formats — eight multiple-choice questions, say, plus four short answers — and the size divides neatly into halves, thirds and quarters even though the percentage does not: 100 ÷ 12 = 8.333…% per question. Half the test right is exactly 50%, three quarters right is 75%, and everything else repeats.',
          'Because the steps are 8.33 points, a 12-question test separates students more finely than a 10-question quiz while staying quick to grade from a printed chart. When the sections carry different marks, though, the count-based chart stops applying and the [test grade calculator](/test-grade-calculator/) should take over from points earned and points possible.',
        ],
      },
      {
        heading: 'Miss limits: an A with one spare, a pass with four',
        paragraphs: [
          'On the standard scale, 1 wrong (91.7%) still earns an A, 2 wrong (83.3%) is the lowest B, 3 wrong (75%) is the lowest C, and 4 wrong (66.7%) is the lowest D. A fifth miss drops the paper to 58.3% and an F, so the passing margin is exactly four questions.',
          'Plus/minus grading shifts the labels: 91.7% is an A-, and only a perfect paper reaches a plain A, while 83.3% is a plain B and no whole-question score lands in the B+ band. On this site’s 7-point scale (A 93, B 86, C 79, D 72 — other districts set their own cutoffs) an A again needs a perfect paper, 1 wrong is a B, 2 wrong is a C, and 3 wrong at 75% is the lowest passing D. Students planning around a target can cross-check with the [how many questions can I miss](/how-many-questions-can-i-miss/) tool, and teachers choosing between sizes can compare the [15-question grading scale](/grading-scale/15-questions/), where the A margin is also one question but the B margin grows to three.',
        ],
      },
      {
        heading: 'Rounding edges on twelfths',
        paragraphs: [
          'Every score on this chart is a repeating decimal shown to one decimal place: 11 of 12 is 91.666…% and displays as 91.7%, 8 of 12 is 66.666…% and displays as 66.7%, and 5 of 12 is 41.666…% and displays as 41.7%. The letter is read from the displayed value, so the percentage and the letter always agree.',
          'The case that causes arguments is 8 of 12. Students sometimes round 66.7% down to “about 66” and assume a fail, but 66.7% sits comfortably inside the D band on the standard scale and reads as a plain D on plus/minus. It is an F only on the 7-point scale, where passing starts at 72%. A grade book that stores two decimals will show 66.67% for the same paper; the letter does not change.',
        ],
      },
      {
        heading: 'Half credit, dropped items and the printed chart',
        paragraphs: [
          'Half a question is worth about 4.17 percentage points, enough to move a borderline paper across a cutoff: 10.5 of 12 is 87.5%, a B on the standard scale and a B+ on plus/minus, where 10 of 12 is 83.3%. The [Quick Grade calculator](/) redraws this chart with half rows when half points are switched on.',
          'Dropping one item makes it an 11-question test at about 9.09% per question, and 2 wrong then scores 81.8% instead of 83.3% — still a B, but a different number on the report. Print the chart from the button above for the size you actually set, and if the class average comes out far below expectations, the [grade curve calculator](/grade-curve-calculator/) shows what a curve would do to every score. The neighbouring [10-question chart](/grading-scale/10-questions/) is the fallback when a quiz shrinks by two items.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on a 12-question test?',
        answer:
          'Each question is worth 100 ÷ 12 = 8.33% when all twelve count equally. Missing one question leaves 91.7%, and each further miss removes another 8.33 points.',
      },
      {
        question: 'What grade is 2 wrong out of 12?',
        answer:
          '2 wrong leaves 10 correct, which is 83.3%. That is a B on the standard scale, a plain B on plus/minus, and a C on this site’s 7-point scale.',
      },
      {
        question: 'What is 8 out of 12 as a grade?',
        answer:
          '8 out of 12 is 66.7%, a D on the standard scale and a plain D on plus/minus. It passes on those scales but is an F on the 7-point scale, where a D starts at 72%.',
      },
      {
        question: 'How many can I miss on a 12-question test and still get an A or a B?',
        answer:
          'For an A you can miss 1 question (91.7%); for a B you can miss 2 (83.3%). A third miss gives 75% and a C on the standard scale.',
      },
      {
        question: 'What score do I need to pass a 12-question test?',
        answer:
          'On the standard scale, 8 correct answers give 66.7%, the lowest D, so 4 misses is the limit. On a 7-point scale you need 9 correct, because 8 of 12 falls below the 72% D cutoff.',
      },
      {
        question: 'Is 10 out of 12 a B+?',
        answer:
          'No. 10 out of 12 is 83.3%, a plain B on the plus/minus scale. A B+ starts at 87%, which whole questions cannot reach here; 10.5 of 12, at 87.5%, would earn it.',
      },
    ],
    related: [
      rel('/grading-scale/10-questions/', '10-question grading scale', 'Clean tens, at 10% per question.'),
      rel('/grading-scale/15-questions/', '15-question grading scale', 'The next size up, at 6.67% per question.'),
      rel('/test-grade-calculator/', 'Test grade calculator', 'Points earned out of points possible.'),
      rel('/how-many-questions-can-i-miss/', 'How many questions can you miss', 'Miss allowances for every grade.'),
      rel('/grade-curve-calculator/', 'Grade curve calculator', 'See how a curve shifts every score.'),
      rel('/grading-scale/', 'All grading scale charts', 'Charts for 5 to 100 questions.'),
    ],
    exampleWrong: 3,
    exampleHeading: 'Worked example: 3 wrong on a 12-question chapter check',
    exampleScenario: 'A student misses three items on a twelve-question chapter check.',
    exampleTakeaway:
      '(12 − 3) ÷ 12 × 100 = 75%, so the grade is 75.0% — a C on the standard and plus/minus scales, and a D on the 7-point scale.',
  },
  /* ================= 15 questions ================= */
  15: {
    title: 'Grading Scale for 15 Questions — Miss 1 for an A',
    metaDescription:
      'Grading scale for 15 questions: each answer is 6.67%, so 1 wrong is 93.3% (A), 3 wrong is 80% (B) and 6 wrong is 60% (D). Every score listed, printable chart.',
    intro:
      'This grading scale for 15 questions fits the unit quiz that is too long for tens and too short for a full test: each question is worth 6.67%. One wrong answer is 93.3% and a clear A, while the B margin stretches to three misses. Below are the limits on the standard, plus/minus and 7-point scales, the exact-boundary scores at 80% and 60%, and how mixed-format papers should be graded instead.',
    badge: '15-question quiz',
    featureList: [
      'Score chart for 0 to 15 wrong answers',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 15 questions',
      '15 question grading scale',
      '15 question quiz score chart',
      'what is 12 out of 15 as a grade',
    ],
    sections: [
      {
        heading: 'Where fifteen questions show up',
        paragraphs: [
          'Fifteen items is a common size for a unit quiz, a reading check with a short passage, or a homework review that samples three topics with five questions each. At 100 ÷ 15 = 6.666…% per question, the steps are small enough that one slip rarely ruins a paper, yet large enough that two slips are visible in the letter.',
          'The size also splits cleanly for sectioned papers: three blocks of five, or ten multiple-choice questions followed by five short answers. That second layout is where counting questions can mislead, because the short answers usually carry more marks. Grade a mixed paper by points with the [test grade calculator](/test-grade-calculator/) and keep this chart for papers where every item counts once.',
        ],
      },
      {
        heading: 'A one-question A margin, a three-question B margin',
        paragraphs: [
          'Standard-scale limits for 15 questions are uneven in a way students notice: an A allows 1 wrong (93.3%), a B allows 3 wrong (80% exactly), a C allows 4 wrong (73.3%) and a D allows 6 wrong (60% exactly). The jump from one miss to three happens because 2 wrong is 86.7%, still a B, and 3 wrong lands precisely on the 80% B cutoff.',
          'Plus/minus labels at this size are unusually complete: 93.3% is a plain A, 86.7% is a plain B, 80% is a B-, 73.3% is a plain C and 60% is a D-. Only an A+ needs a perfect paper. On this site’s 7-point scale (A 93, B 86, C 79, D 72; schools differ) the limits tighten to 1 wrong for an A, 2 for a B, 3 for a C and 4 for a D, so a paper with 5 wrong passes on the standard scale at 66.7% but fails on the 7-point scale. The neighbouring [16-question grading scale](/grading-scale/16-questions/) keeps the same A margin with exact 6.25% steps.',
        ],
      },
      {
        heading: 'Exact boundaries at 80% and 60%',
        paragraphs: [
          'Two scores on this chart sit exactly on cutoffs, and both are worth naming before papers come back. Twelve correct is 80.0% on the nose: a B on the standard scale, a B- on plus/minus, and a C on the 7-point scale. Nine correct is 60.0%: the lowest possible D, a D- on plus/minus, and an F on the 7-point scale. One more miss in either case drops a full letter, to 73.3% and 53.3% respectively.',
          'The remaining scores repeat: 14 of 15 is 93.333…% and displays as 93.3%, 11 of 15 is 73.333…% and displays as 73.3%, and 8 of 15 is 53.333…% and displays as 53.3%. The letter follows the displayed value, so a student checking the chart against a calculator set to two decimals will see 93.33% for the same A.',
        ],
      },
      {
        heading: 'Half credit and the printed chart',
        paragraphs: [
          'Half a question is worth about 3.33 percentage points. That is enough to lift 12.5 of 15 to 83.3%, a plain B on plus/minus instead of the B- that 12 of 15 earns, and to lift 8.5 of 15 to 56.7% — still an F, which is worth knowing before a student counts on partial credit to pass. The [quiz grade calculator](/quiz-grade-calculator/) accepts half misses directly.',
          'Print this chart from the button above and it covers a stack of unit quizzes with one lookup per paper. If the quiz shrinks to twelve items next term, print the [12-question chart](/grading-scale/12-questions/) instead of reusing this one, and if a whole class lands near the 60% line, the [grade curve calculator](/grade-curve-calculator/) shows the effect of curving before any grades are recorded. Students can also check their own margin in advance with [how many questions can I miss](/how-many-questions-can-i-miss/).',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on a 15-question test?',
        answer:
          'Each question is worth 100 ÷ 15 = 6.67% when all fifteen count equally. On a 15-point test that is 1 point per question; on a 30-point test it is 2 points per question.',
      },
      {
        question: 'What is 12 out of 15 as a grade?',
        answer:
          '12 out of 15 is exactly 80%, a B on the standard scale and a B- on the plus/minus scale. On this site’s 7-point scale, where a B starts at 86%, it is a C.',
      },
      {
        question: 'What grade is 10 out of 15?',
        answer:
          '10 out of 15 is 66.7%, a D on the standard scale and a plain D on plus/minus. It passes on those scales but falls below the 72% D cutoff of the 7-point scale.',
      },
      {
        question: 'How many can I miss on a 15-question quiz and still get an A?',
        answer:
          'One. Missing 1 leaves 93.3%, an A on both the standard and 7-point scales. Missing 2 leaves 86.7%, a B, and you can miss 3 and still hold a B at exactly 80%.',
      },
      {
        question: 'What score do I need to pass a 15-question quiz?',
        answer:
          'On the standard scale, 9 correct answers give exactly 60%, the lowest D, so up to 6 misses still pass. On a 7-point scale you need 11 correct, because 10 of 15 is 66.7%, below the 72% cutoff.',
      },
      {
        question: 'Is 8 out of 15 a passing grade?',
        answer:
          'No. 8 out of 15 is 53.3%, an F on the standard, plus/minus and 7-point scales. One more correct answer reaches 60% and the lowest D on the standard scale.',
      },
    ],
    related: [
      rel('/grading-scale/12-questions/', '12-question grading scale', 'The size below, at 8.33% per question.'),
      rel('/grading-scale/16-questions/', '16-question grading scale', 'Exact 6.25% steps, same A margin.'),
      rel('/quiz-grade-calculator/', 'Quiz grade calculator', 'Half-credit misses for short quizzes.'),
      rel('/test-grade-calculator/', 'Test grade calculator', 'For mixed-format papers graded by points.'),
      rel('/how-many-questions-can-i-miss/', 'How many questions can you miss', 'Allowances for every grade boundary.'),
      rel('/grading-scale/', 'All grading scale charts', 'Charts for 5 to 100 questions.'),
    ],
    exampleWrong: 2,
    exampleHeading: 'Worked example: 2 wrong on a 15-question unit quiz',
    exampleScenario: 'A student misses two items on a fifteen-question unit quiz.',
    exampleTakeaway:
      '(15 − 2) ÷ 15 × 100 = 86.666…%, so the grade is 86.7% — a B on the standard, plus/minus and 7-point scales alike.',
  },

  /* ================= 16 questions ================= */
  16: {
    title: 'Grading Scale for 16 Questions — Each Worth 6.25%',
    metaDescription:
      'Grading scale for 16 questions: each answer is exactly 6.25%, so 1 wrong is 93.8% (A) and 3 wrong is 81.3% (B). Percent and letter for every score, printable.',
    intro:
      'This grading scale for 16 questions has the neatest arithmetic of any quiz size: each question is worth exactly 6.25%, a sixteenth of the grade, with no repeating decimals. One wrong answer is 93.8% and an A; three wrong is 81.3% and a B. The notes below cover the miss limits on three scales, the quarter-point rounding that produces scores like 93.8% and 81.3%, and half-credit cases.',
    badge: '16-question test',
    featureList: [
      'Score chart for 0 to 16 wrong answers',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 16 questions',
      '16 question grading scale',
      '16 question test score chart',
      'what is 13 out of 16 as a grade',
    ],
    sections: [
      {
        heading: 'Sixteenths: exact steps, no repeating decimals',
        paragraphs: [
          'Sixteen questions divide into four blocks of four, two halves of eight, or a 12-question core with a 4-question extension, which is why the size appears in chapter tests and skills checks. The percentage steps are exact: 100 ÷ 16 = 6.25% per question, so every score is a whole number of sixteenths and a teacher can verify any row with mental arithmetic.',
          'Exact steps also make the chart a good teaching tool. A student who sees that 12 of 16 is three quarters, 75%, and that each additional question adds 6.25 points can predict the next row without a calculator. For papers where the blocks carry different marks, switch to the [points grade calculator](/points-grade-calculator/) and grade by points instead of counts.',
        ],
      },
      {
        heading: 'Miss limits at 6.25% a question',
        paragraphs: [
          'On the standard scale an A allows 1 wrong (93.8%), a B allows 3 wrong (81.3%), a C allows 4 wrong (75%) and a D allows 6 wrong (62.5%). The seventh miss drops the paper to 56.3% and an F, so the passing margin is six questions.',
          'Plus/minus grading uses the exact steps well: 2 wrong is 87.5% and a B+, 3 wrong is 81.3% and a B-, 5 wrong is 68.8% and a D+. On this site’s 7-point scale (A 93, B 86, C 79, D 72; other schools set their own) the limits are 1 wrong for an A, 2 for a B, 3 for a C and 4 for a D — so the same 5-wrong paper that earns a D on the standard scale fails there. Compare the [18-question grading scale](/grading-scale/18-questions/) if your test grows by two items, or check a target grade with [how many questions can I miss](/how-many-questions-can-i-miss/).',
        ],
      },
      {
        heading: 'Quarter points and one-decimal display',
        paragraphs: [
          'Exact sixteenths end in .25, .5 or .75, and the chart displays one decimal place, rounding halves up. That is why 15 of 16, exactly 93.75%, shows as 93.8%; 13 of 16, exactly 81.25%, shows as 81.3%; and 11 of 16, exactly 68.75%, shows as 68.8%. A grade book storing two decimals will show 93.75% for the same paper, and both figures earn the same letter.',
          'No rounding case on this chart crosses a letter boundary: the closest approaches are 93.8% against the 93% plain-A cutoff and 81.3% against the 80% B cutoff, and both stay on the same side before and after rounding. Students who recompute with a phone calculator and get 93.75 have not found an error; they have found the unrounded value.',
        ],
      },
      {
        heading: 'Half credit, dropped items and printing',
        paragraphs: [
          'Half a question is worth 3.125 percentage points. A paper with 14.5 of 16 correct is 90.625%, displayed as 90.6%: an A on the standard scale and an A- on plus/minus, where 14 of 16 is 87.5% and a B. The [Quick Grade calculator](/) includes the half rows when half points are switched on, and its printable chart matches this page.',
          'Dropping one item produces a 15-question test at 6.67% per question, where 3 wrong is exactly 80% instead of 81.3% — same letter, different percentage on the report, so print the [15-question chart](/grading-scale/15-questions/) for the revised size. The print button above gives a clean copy of this chart for the grade book, and the [letter grade calculator](/letter-grade-calculator/) converts any of these percentages to GPA points when a transcript value is needed.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on a 16-question test?',
        answer:
          'Each question is worth 100 ÷ 16 = 6.25% exactly when all sixteen count equally. Missing one question leaves 93.75%, displayed as 93.8%.',
      },
      {
        question: 'What grade is 3 wrong out of 16?',
        answer:
          '3 wrong leaves 13 correct, which is 81.25%, displayed as 81.3%. That is a B on the standard scale, a B- on plus/minus, and a C on this site’s 7-point scale.',
      },
      {
        question: 'What is 14 out of 16 as a grade?',
        answer:
          '14 out of 16 is 87.5%, a B on the standard scale and a B+ on the plus/minus scale. On the 7-point scale used here it is also a B, since a B starts at 86%.',
      },
      {
        question: 'What is 13 out of 16 as a grade?',
        answer:
          '13 out of 16 is 81.25%, shown as 81.3%. It earns a B on the standard scale and a B- on plus/minus, and it is the lowest B available with whole questions.',
      },
      {
        question: 'What score do I need to pass a 16-question test?',
        answer:
          'On the standard scale, 10 correct answers give 62.5%, the lowest D, so up to 6 misses still pass. On a 7-point scale you need 12 correct, because 11 of 16 is 68.8%, below the 72% cutoff.',
      },
      {
        question: 'Is 9.5 out of 16 a passing grade?',
        answer:
          'No. 9.5 out of 16 is 59.375%, displayed as 59.4%, which is an F on the standard scale. Half a question more reaches 62.5% and the lowest D.',
      },
    ],
    related: [
      rel('/grading-scale/15-questions/', '15-question grading scale', 'The size below, at 6.67% per question.'),
      rel('/grading-scale/18-questions/', '18-question grading scale', 'The size above, at 5.56% per question.'),
      rel('/points-grade-calculator/', 'Points grade calculator', 'For sectioned papers with unequal marks.'),
      rel('/letter-grade-calculator/', 'Letter grade calculator', 'Percent to letter and GPA points.'),
      rel('/how-many-questions-can-i-miss/', 'How many questions can you miss', 'Miss allowances for every grade.'),
      rel('/grading-scale/', 'All grading scale charts', 'Charts for 5 to 100 questions.'),
    ],
    exampleWrong: 3,
    exampleHeading: 'Worked example: 3 wrong on a 16-question chapter test',
    exampleScenario: 'A student misses three items on a sixteen-question chapter test.',
    exampleTakeaway:
      '(16 − 3) ÷ 16 × 100 = 81.25%, displayed as 81.3% — a B on the standard scale, a B- on plus/minus, and a C on the 7-point scale.',
  },

  /* ================= 18 questions ================= */
  18: {
    title: 'Grading Scale for 18 Questions — Each Worth 5.56%',
    metaDescription:
      'Grading scale for 18 questions: each answer is 5.56%, so 1 wrong is 94.4% (A), 3 wrong is 83.3% (B) and 7 wrong is 61.1% (D). Every score listed, printable.',
    intro:
      'This grading scale for 18 questions serves the test that outgrew a quiz: each question is worth 5.56%, so one wrong answer is 94.4% and a solid A, and the passing margin stretches to seven misses. Below are the miss limits on the standard, plus/minus and 7-point scales, the repeating-decimal scores students question, and the options when two items are dropped or a curve is considered.',
    badge: '18-question test',
    featureList: [
      'Score chart for 0 to 18 wrong answers',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 18 questions',
      '18 question grading scale',
      '18 question test score chart',
      'what is 16 out of 18 as a grade',
    ],
    sections: [
      {
        heading: 'Eighteen items: two halves of nine',
        paragraphs: [
          'Eighteen questions often arrive as two sections of nine, three passages with six questions each, or a 15-question quiz with a 3-question extension. At 100 ÷ 18 = 5.555…% per question, no single item dominates, and the difference between neighbouring scores is small enough that the chart, rather than mental arithmetic, earns its place beside the stack of papers.',
          'Sectioned layouts carry a warning: if the second half is worth double the first, counting wrong answers understates misses in the heavy section. Grade that paper by points with the [test grade calculator](/test-grade-calculator/). This chart assumes every one of the eighteen items counts the same.',
        ],
      },
      {
        heading: 'Seven misses still pass, one miss keeps the A',
        paragraphs: [
          'Standard-scale limits for 18 questions: an A allows 1 wrong (94.4%), a B allows 3 wrong (83.3%), a C allows 5 wrong (72.2%) and a D allows 7 wrong (61.1%). The eighth miss falls to 55.6% and an F. Note the pattern — each letter band holds exactly two more misses than the one above it, because 5.56% steps fit a 10-point band almost twice.',
          'Plus/minus readings include a B+ at 2 wrong (88.9%) and a C+ at 4 wrong (77.8%), scores the standard scale simply calls B and C. On this site’s 7-point scale (A 93, B 86, C 79, D 72; district variants exist) the limits are 1 wrong for an A, 2 for a B, 3 for a C and 5 for a D, so a 6-wrong paper passes at 66.7% on the standard scale but fails there. The [20-question grading scale](/grading-scale/20-questions/) is the tidier neighbour, at exactly 5% per question.',
        ],
      },
      {
        heading: 'Repeating decimals, displayed to one place',
        paragraphs: [
          'Scores on this chart repeat in the decimal: 17 of 18 is 94.444…% and displays as 94.4%, 13 of 18 is 72.222…% and displays as 72.2%, and 11 of 18 is 61.111…% and displays as 61.1%. The letter is chosen from the displayed value, and no score here sits close enough to a cutoff for rounding to change its letter.',
          'The score students query most is 13 of 18. At 72.2% it is a C on the standard scale and a C- on plus/minus, yet on the 7-point scale the same percentage is a D, because that scale’s C band starts at 79%. The percentage is identical in all three readings; only the label moves, which is why reporting the percentage beside the letter prevents most disputes.',
        ],
      },
      {
        heading: 'Dropped items, half credit and curving',
        paragraphs: [
          'Removing two faulty items leaves a 16-question test at 6.25% per question, where 3 wrong scores 81.3% instead of 83.3%. Print the [16-question chart](/grading-scale/16-questions/) for the revised paper rather than adjusting this one by hand. Half a question here is worth about 2.78 points, so 16.5 of 18 is 91.7%, an A on the standard scale where 16 of 18 is 88.9% and a B; the [Quick Grade calculator](/) draws the half rows on request.',
          'If the whole class clusters near the D line, check the [grade curve calculator](/grade-curve-calculator/) before recording grades: it shows how each curve method would move these percentages. And because eighteen items is long enough for one bad day to matter, some teachers average the test with a retake — the [average grade calculator](/average-grade-calculator/) handles that mean and shows the median beside it.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on an 18-question test?',
        answer:
          'Each question is worth 100 ÷ 18 = 5.56% when all eighteen count equally. Missing one question leaves 94.4%, and each further miss removes another 5.56 points.',
      },
      {
        question: 'What is 16 out of 18 as a grade?',
        answer:
          '16 out of 18 is 88.9%, a B on the standard scale and a B+ on the plus/minus scale. On this site’s 7-point scale it is also a B, since a B starts at 86%.',
      },
      {
        question: 'What grade is 15 out of 18?',
        answer:
          '15 out of 18 is 83.3%, a B on the standard scale and a plain B on plus/minus. It is the lowest B on this chart, and a C on the 7-point scale.',
      },
      {
        question: 'What is 12 out of 18 as a grade?',
        answer:
          '12 out of 18 is 66.7%, a D on the standard scale and a plain D on plus/minus. It passes on those scales but is an F on the 7-point scale, where a D starts at 72%.',
      },
      {
        question: 'How many can I miss on an 18-question test and still get an A or a B?',
        answer:
          'For an A you can miss 1 question (94.4%); for a B you can miss 3 (83.3%). Two misses give 88.9%, a B on the standard scale and a B+ on plus/minus.',
      },
      {
        question: 'What score do I need to pass an 18-question test?',
        answer:
          'On the standard scale, 11 correct answers give 61.1%, the lowest D, so up to 7 misses still pass. On a 7-point scale you need 13 correct, because 12 of 18 is 66.7%, below the 72% cutoff.',
      },
    ],
    related: [
      rel('/grading-scale/16-questions/', '16-question grading scale', 'Exact 6.25% steps, two items fewer.'),
      rel('/grading-scale/20-questions/', '20-question grading scale', 'Clean fives, at 5% per question.'),
      rel('/test-grade-calculator/', 'Test grade calculator', 'Points earned out of points possible.'),
      rel('/grade-curve-calculator/', 'Grade curve calculator', 'See how a curve shifts every score.'),
      rel('/average-grade-calculator/', 'Average grade calculator', 'Mean and median for retakes and averages.'),
      rel('/grading-scale/', 'All grading scale charts', 'Charts for 5 to 100 questions.'),
    ],
    exampleWrong: 4,
    exampleHeading: 'Worked example: 4 wrong on an 18-question test',
    exampleScenario: 'A student misses four items on an eighteen-question test.',
    exampleTakeaway:
      '(18 − 4) ÷ 18 × 100 = 77.777…%, displayed as 77.8% — a C on the standard scale, a C+ on plus/minus, and a D on the 7-point scale.',
  },
  /* ================= 20 questions ================= */
  20: {
    title: 'Grading Scale for 20 Questions — Miss 2, Keep the A',
    metaDescription:
      'Grading scale for 20 questions: each answer is 5%, so 2 wrong is 90% (A), 4 wrong is 80% (B) and 8 wrong is 60% (D). Percent and letter for every score listed.',
    intro:
      'This grading scale for 20 questions is the workhorse chart for quizzes and short tests: each question is worth exactly 5%, so percentages move in clean fives and two wrong answers still earn an A at 90%. Below are the miss limits on the standard, plus/minus and 7-point scales, the boundary scores at 90, 70 and 60, and how half credit and points-based papers differ.',
    badge: '20-question test',
    featureList: [
      'Score chart for 0 to 20 wrong answers',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 20 questions',
      '20 question grading scale',
      '20 point grading scale',
      'what is 15 out of 20 as a grade',
    ],
    sections: [
      {
        heading: 'Twenty questions, five points each',
        paragraphs: [
          'A 20-question paper is long enough to sample a whole unit and short enough to grade in one sitting, which is why it anchors so many quiz and test routines. The arithmetic could hardly be simpler: 100 ÷ 20 = 5% per question, so the percentage is the number correct multiplied by five. The same table doubles as a 20-point grading scale for papers marked out of 20 marks.',
          'Because the steps are exact, this chart is also the reference teachers reach for when explaining grades to students: every miss costs the same visible 5 points, and the distance to the next letter can be counted in questions. When a paper mixes 1-point items with a 10-point essay, that clarity disappears and the [test grade calculator](/test-grade-calculator/) should grade it by points.',
        ],
      },
      {
        heading: 'Miss limits land exactly on the cutoffs',
        paragraphs: [
          'Standard-scale limits for 20 questions sit precisely on each boundary: an A allows 2 wrong (90%), a B allows 4 wrong (80%), a C allows 6 wrong (70%) and a D allows 8 wrong (60%). There is no slack inside any band — the next miss always drops the letter — but there is also no ambiguity about which side of a cutoff a score falls on.',
          'Plus/minus grading fills the gaps the fives leave: 1 wrong is 95% and a plain A, 3 wrong is 85% and a plain B, 5 wrong is 75% and a plain C, 7 wrong is 65% and a plain D. On this site’s 7-point scale (A 93, B 86, C 79, D 72; schools run variants) the limits are 1 wrong for an A, 2 for a B, 4 for a C and 5 for a D. A student aiming at a specific letter can plan with the [points needed for an A calculator](/points-needed-for-an-a-calculator/), and the [25-question grading scale](/grading-scale/25-questions/) is the next chart up, at 4% per question.',
        ],
      },
      {
        heading: 'Boundary scores students ask about',
        paragraphs: [
          'Three scores on this chart cause most of the questions. Eighteen correct is exactly 90%: an A on the standard scale, an A- on plus/minus, and a B on the 7-point scale. Fourteen correct is exactly 70%: a C, a C-, and an F on the 7-point scale, where passing starts at 72%. Twelve correct is exactly 60%: the lowest D, a D-, and again an F on the 7-point scale.',
          'Reporting the percentage beside the letter settles these cases before they become disputes, because the percentage never changes between scales. If a syllabus promises that 70% passes, the 14-of-20 paper passes whatever label a 7-point chart would give it; the syllabus outranks every chart on this site, including this one.',
        ],
      },
      {
        heading: 'Half credit and the printed chart',
        paragraphs: [
          'Half a question is worth 2.5 percentage points, which is exactly the distance between plus/minus bands at this size. A paper with 17.5 of 20 correct is 87.5%, a B on the standard scale and a B+ on plus/minus, where 17 of 20 is 85%. The [quiz grade calculator](/quiz-grade-calculator/) accepts half misses, and the [Quick Grade calculator](/) prints the chart with half rows included.',
          'Print the chart above and a stack of 20-question tests grades at one lookup per paper, with the scale switch set before printing if your class uses plus/minus. If two items are dropped after a flawed question, the paper becomes an 18-question test at 5.56% per question; use the [18-question chart](/grading-scale/18-questions/) for that stack instead of stretching this one.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on a 20-question test?',
        answer:
          'Each question is worth 100 ÷ 20 = 5% when all twenty count equally. The percentage is the number correct times five: 17 correct is 85%, 13 correct is 65%.',
      },
      {
        question: 'What is the passing score on a 20-question test?',
        answer:
          'On the standard scale, 12 correct answers give exactly 60%, the lowest D, so up to 8 misses still pass. On a 7-point scale you need 15 correct, because 14 of 20 is 70%, below the 72% cutoff.',
      },
      {
        question: 'What is 15 out of 20 as a grade?',
        answer:
          '15 out of 20 is 75%, a C on the standard scale and a plain C on the plus/minus scale. On this site’s 7-point scale it is a D, since a C starts at 79%.',
      },
      {
        question: 'What grade is 19 out of 20?',
        answer:
          '19 out of 20 is 95%, an A on the standard scale and a plain A on plus/minus. It also clears the 93% A cutoff of the 7-point scale, so it is an A on all three.',
      },
      {
        question: 'Is 11 out of 20 a passing grade?',
        answer:
          'No. 11 out of 20 is 55%, an F on the standard, plus/minus and 7-point scales. One more correct answer reaches exactly 60% and the lowest D on the standard scale.',
      },
      {
        question: 'How many can I miss on a 20-question test and still get an A?',
        answer:
          'Two on the standard scale: 18 of 20 is exactly 90%. On plus/minus those two misses give an A-, and on the 7-point scale only one miss keeps an A, at 95%.',
      },
    ],
    related: [
      rel('/grading-scale/18-questions/', '18-question grading scale', 'The size below, at 5.56% per question.'),
      rel('/grading-scale/25-questions/', '25-question grading scale', 'The size above, at 4% per question.'),
      rel('/quiz-grade-calculator/', 'Quiz grade calculator', 'Half-credit misses and miss allowances.'),
      rel('/points-needed-for-an-a-calculator/', 'Points needed for an A', 'Plan the score a target grade requires.'),
      rel('/letter-grade-calculator/', 'Letter grade calculator', 'Percent to letter and GPA points.'),
      rel('/grading-scale/', 'All grading scale charts', 'Charts for 5 to 100 questions.'),
    ],
    exampleWrong: 3,
    exampleHeading: 'Worked example: 3 wrong on a 20-question test',
    exampleScenario: 'A student misses three items on a twenty-question unit test.',
    exampleTakeaway:
      '(20 − 3) ÷ 20 × 100 = 85%, so the grade is 85.0% — a B on the standard and plus/minus scales, and a C on the 7-point scale.',
  },

  /* ================= 25 questions ================= */
  25: {
    title: 'Grading Scale for 25 Questions — Each Worth 4%',
    metaDescription:
      'Grading scale for 25 questions: each answer is 4%, so 2 wrong is 92% (A), 5 wrong is 80% (B) and 10 wrong is 60% (D). Percent and letter for every score listed.',
    intro:
      'This grading scale for 25 questions suits the full unit test: each question is worth exactly 4%, so the percentage is the number correct multiplied by four, with no rounding anywhere on the chart. Two wrong answers still earn an A at 92%, and ten misses is the passing limit. Below are the limits on the standard, plus/minus and 7-point scales, half-credit cases, and what a dropped question changes.',
    badge: '25-question test',
    featureList: [
      'Score chart for 0 to 25 wrong answers',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 25 questions',
      '25 question grading scale',
      '25 question test score chart',
      'how many can i miss on a 25 question test',
    ],
    sections: [
      {
        heading: 'A quarter of a hundred: multiply by four',
        paragraphs: [
          'Twenty-five items is the size of a solid unit test — enough questions to cover several lessons, few enough to mark in an evening. The percentage needs no chart at all once the trick is known: 100 ÷ 25 = 4% per question, so 21 correct is 84% and 18 correct is 72%. The chart earns its keep by adding the letter for each score and by removing arithmetic slips when a stack of papers is waiting.',
          'The same multiply-by-four rule makes this size forgiving to explain. A student can see that each question is worth 4 points, count the distance to the next letter in questions, and check the result against the chart. Papers with weighted sections break the rule, though: a 25-question test with a 20-point essay section belongs in the [test grade calculator](/test-grade-calculator/), graded by points.',
        ],
      },
      {
        heading: 'Miss limits: two for an A, ten to pass',
        paragraphs: [
          'On the standard scale an A allows 2 wrong (92%), a B allows 5 wrong (80% exactly), a C allows 7 wrong (72%) and a D allows 10 wrong (60% exactly). An eleventh miss falls to 56% and an F. The B and D limits sit exactly on their cutoffs, while the A and C limits carry a small cushion.',
          'Plus/minus labels step through the fours neatly: 1 wrong is 96% and a plain A, 3 wrong is 88% and a B+, 4 wrong is 84% and a plain B, 6 wrong is 76% and a plain C, 8 wrong is 68% and a D+. On this site’s 7-point scale (A 93, B 86, C 79, D 72; other districts differ) the limits are 1 wrong for an A, 3 for a B, 5 for a C and 7 for a D. Students targeting a percentage can verify the allowance with [how many questions can I miss](/how-many-questions-can-i-miss/), and the [30-question grading scale](/grading-scale/30-questions/) is the next chart up.',
        ],
      },
      {
        heading: 'No rounding, but half credit still matters',
        paragraphs: [
          'Whole-question scores on this chart are exact multiples of four, so nothing is rounded and nothing is disputed on decimal grounds. Half credit reintroduces the fractions: half a question is worth 2 percentage points, so 22.5 of 25 is exactly 90%, an A on the standard scale and an A- on plus/minus, where 22 of 25 is 88% and a B. The [Quick Grade calculator](/) prints the half rows when half points are on.',
          'A dropped item is the other disruption. Removing one question makes a 24-question test at about 4.17% per question, where 3 wrong scores 87.5% instead of 88% — the same B, but a different figure for the report card. Regenerate the chart for 24 questions on the home page rather than annotating this one.',
        ],
      },
      {
        heading: 'Grading a stack with the printed chart',
        paragraphs: [
          'Print this chart from the button above, set the scale switch first if your class uses plus/minus, and a class set of 25-question tests grades at one lookup per paper. Teachers who run several sizes keep the [20-question chart](/grading-scale/20-questions/) and this one side by side, since quizzes and unit tests often alternate between the two.',
          'If the class average lands well below the B line, the [grade curve calculator](/grade-curve-calculator/) models the common curve methods on these exact percentages before any grade is recorded. And when a student asks what a retake would need to average with this score, the [average grade calculator](/average-grade-calculator/) gives the mean and median of the pair.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on a 25-question test?',
        answer:
          'Each question is worth 100 ÷ 25 = 4% exactly when all twenty-five count equally. Multiply the number correct by four to get the percentage: 23 correct is 92%.',
      },
      {
        question: 'How many questions can I get wrong on a 25-question test and still get an A?',
        answer:
          'Two. Missing 2 leaves 92%, an A on the standard scale and an A- on plus/minus. A third miss gives 88% and a B, and on the 7-point scale only one miss keeps an A.',
      },
      {
        question: 'What grade is 17 out of 25?',
        answer:
          '17 out of 25 is 68%, a D on the standard scale and a D+ on the plus/minus scale. On this site’s 7-point scale it is an F, because a D starts at 72%.',
      },
      {
        question: 'What grade is 3 wrong out of 25?',
        answer:
          '3 wrong leaves 22 correct, which is 88%. That is a B on the standard scale, a B+ on plus/minus, and a B on the 7-point scale, where a B starts at 86%.',
      },
      {
        question: 'How many can I miss on a 25-question test to get an 80 or a 70?',
        answer:
          'To reach 80% you can miss 5 questions, leaving 20 correct. To reach 70% you can miss 7, leaving 18 correct at 72%; an eighth miss drops the score to 68%.',
      },
      {
        question: 'What score do I need to pass a 25-question test?',
        answer:
          'On the standard scale, 15 correct answers give exactly 60%, the lowest D, so up to 10 misses still pass. On a 7-point scale you need 18 correct, because 17 of 25 is 68%, below the 72% cutoff.',
      },
    ],
    related: [
      rel('/grading-scale/20-questions/', '20-question grading scale', 'Clean fives, at 5% per question.'),
      rel('/grading-scale/30-questions/', '30-question grading scale', 'The size above, at 3.33% per question.'),
      rel('/how-many-questions-can-i-miss/', 'How many questions can you miss', 'Allowances for a target grade or percentage.'),
      rel('/test-grade-calculator/', 'Test grade calculator', 'Points earned out of points possible.'),
      rel('/grade-curve-calculator/', 'Grade curve calculator', 'See how a curve shifts every score.'),
      rel('/grading-scale/', 'All grading scale charts', 'Charts for 5 to 100 questions.'),
    ],
    exampleWrong: 3,
    exampleHeading: 'Worked example: 3 wrong on a 25-question unit test',
    exampleScenario: 'A student misses three items on a twenty-five-question unit test.',
    exampleTakeaway:
      '(25 − 3) ÷ 25 × 100 = 88%, so the grade is 88.0% — a B on the standard scale, a B+ on plus/minus, and a B on the 7-point scale.',
  },

  /* ================= 30 questions ================= */
  30: {
    title: 'Grading Scale for 30 Questions — Miss 3, Keep the A',
    metaDescription:
      'Grading scale for 30 questions: each answer is 3.33%, so 3 wrong is 90% (A), 6 wrong is 80% (B) and 12 wrong is 60% (D). Percent and letter for every score.',
    intro:
      'This grading scale for 30 questions covers the chapter test: each question is worth 3.33%, so three wrong answers still earn an A at exactly 90%, and the passing margin reaches twelve misses. Below are the miss limits on the standard, plus/minus and 7-point scales, the repeating-third scores that display as 96.7% and 73.3%, and how sectioned papers should be graded instead.',
    badge: '30-question test',
    featureList: [
      'Score chart for 0 to 30 wrong answers',
      'Standard, plus/minus and 7-point readings',
      'Printable chart with no sign-up',
    ],
    keywords: [
      'grading scale for 30 questions',
      '30 question grading scale',
      '30 question test score chart',
      'what grade is 5 wrong out of 30',
    ],
    sections: [
      {
        heading: 'Thirty items: a chapter test in thirds',
        paragraphs: [
          'Thirty questions is where a quiz becomes a chapter test: enough items to cover several sections, each worth 100 ÷ 30 = 3.333…%. One miss barely registers, which makes the size fairer to students who slip once, and the letter bands each hold three whole questions of room.',
          'The layout often mixes twenty multiple-choice items with ten short answers. If those sections carry equal marks per item, this chart applies as printed. If the short answers are worth two or three points each, the paper is really a 40- or 50-point test and belongs in the [test grade calculator](/test-grade-calculator/), graded by points earned and points possible.',
        ],
      },
      {
        heading: 'Three misses per letter band',
        paragraphs: [
          'Standard-scale limits for 30 questions march in threes: an A allows 3 wrong (90% exactly), a B allows 6 wrong (80%), a C allows 9 wrong (70%) and a D allows 12 wrong (60%). Every limit sits exactly on its cutoff, and a thirteenth miss falls to 56.7% and an F.',
          'Plus/minus grading breaks the symmetry usefully: 2 wrong is 93.3% and a plain A, 5 wrong is 83.3% and a plain B, 8 wrong is 73.3% and a plain C, 11 wrong is 63.3% and a plain D. On this site’s 7-point scale (A 93, B 86, C 79, D 72; schools differ) the limits are 2 wrong for an A, 4 for a B, 6 for a C and 8 for a D. The [25-question grading scale](/grading-scale/25-questions/) below and the 35-question chart above bracket this size for teachers adjusting test length.',
        ],
      },
      {
        heading: 'Repeating thirds and the missing A+',
        paragraphs: [
          'Scores that are not multiples of three repeat in the decimal: 29 of 30 is 96.666…% and displays as 96.7%, 22 of 30 is 73.333…% and displays as 73.3%, and 17 of 30 is 56.666…% and displays as 56.7%. The letter follows the displayed value, and no score on this chart rounds across a cutoff.',
          'One consequence surprises students: 96.7% is a plain A on the plus/minus scale, not an A+, because an A+ starts at 97% and only a perfect paper reaches it with whole questions. Half credit closes the gap — 29.5 of 30 is 98.3% and an A+ — and half a question here is worth about 1.67 points. The [Quick Grade calculator](/) shows the half rows when half points are switched on.',
        ],
      },
      {
        heading: 'Printing, curving and planning ahead',
        paragraphs: [
          'Print the chart above for a class set of chapter tests; at thirty rows it still fits one page, and the scale switch should be set before printing if your class reads plus/minus letters. Keep the [grading scale charts](/grading-scale/) index bookmarked for the weeks when the test shrinks or grows by five items.',
          'A hard chapter sometimes needs a curve, and the [grade curve calculator](/grade-curve-calculator/) applies the common methods to these percentages so the effect on each letter is visible before grades are recorded. Students planning a target can work backwards with [how many questions can I miss](/how-many-questions-can-i-miss/), and anyone converting the result for a transcript can finish with the [letter grade calculator](/letter-grade-calculator/).',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is each question worth on a 30-question test?',
        answer:
          'Each question is worth 100 ÷ 30 = 3.33% when all thirty count equally. Missing one question leaves 96.7%, and every three misses remove exactly 10 percentage points.',
      },
      {
        question: 'What grade is 5 wrong out of 30?',
        answer:
          '5 wrong leaves 25 correct, which is 83.3%. That is a B on the standard scale, a plain B on plus/minus, and a C on this site’s 7-point scale.',
      },
      {
        question: 'What is 22 out of 30 as a grade?',
        answer:
          '22 out of 30 is 73.3%, a C on the standard scale and a plain C on the plus/minus scale. On the 7-point scale used here it is a D, since a C starts at 79%.',
      },
      {
        question: 'Is 17 out of 30 a passing grade?',
        answer:
          'No. 17 out of 30 is 56.7%, an F on the standard, plus/minus and 7-point scales. One more correct answer reaches exactly 60% and the lowest D on the standard scale.',
      },
      {
        question: 'How many can I miss on a 30-question test and still get an A?',
        answer:
          'Three on the standard scale: 27 of 30 is exactly 90%. Those three misses give an A- on plus/minus, and on the 7-point scale only two misses keep an A, at 93.3%.',
      },
      {
        question: 'What score do I need to pass a 30-question test?',
        answer:
          'On the standard scale, 18 correct answers give exactly 60%, the lowest D, so up to 12 misses still pass. On a 7-point scale you need 22 correct, because 21 of 30 is 70%, below the 72% cutoff.',
      },
    ],
    related: [
      rel('/grading-scale/25-questions/', '25-question grading scale', 'Exact fours, at 4% per question.'),
      rel('/grading-scale/35-questions/', '35-question grading scale', 'The size above, at 2.86% per question.'),
      rel('/test-grade-calculator/', 'Test grade calculator', 'For sectioned papers graded by points.'),
      rel('/grade-curve-calculator/', 'Grade curve calculator', 'See how a curve shifts every score.'),
      rel('/how-many-questions-can-i-miss/', 'How many questions can you miss', 'Miss allowances for every grade.'),
      rel('/grading-scale/', 'All grading scale charts', 'Charts for 5 to 100 questions.'),
    ],
    exampleWrong: 5,
    exampleHeading: 'Worked example: 5 wrong on a 30-question chapter test',
    exampleScenario: 'A student misses five items on a thirty-question chapter test.',
    exampleTakeaway:
      '(30 − 5) ÷ 30 × 100 = 83.333…%, displayed as 83.3% — a B on the standard and plus/minus scales, and a C on the 7-point scale.',
  },
};
