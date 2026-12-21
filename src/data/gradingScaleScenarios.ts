import type { ToolPageSection } from './toolPageTypes';

/**
 * One classroom scenario per grading-scale size (similarity fix 2026-12-21).
 * Each scenario is written around that size's own arithmetic — a tally, a
 * stack of papers, a borderline conversation — so sibling chart pages carry
 * genuinely different guidance instead of the same scaffolding. Every
 * percentage and letter below was checked against the chart math
 * (standard 90/80/70/60 unless a plus/minus letter is named).
 */
export const GRADING_SCALE_SCENARIOS: Record<number, ToolPageSection> = {
  5: {
    heading: 'Reading a five-question exit ticket pile',
    paragraphs: [
      'Picture the last five minutes of a lesson: thirty exit tickets, each with five questions, and a teacher sorting them into three piles before the bell. The piles almost choose themselves. Perfect tickets (100%) show the idea landed. Four-of-five tickets sit at 80%, close enough that one reteach example usually fixes the slip. Three-of-five tickets, at 60%, flag the students who need the idea again tomorrow, and anything lower goes into the intervention pile.',
      'That sorting habit is the honest way to use a chart this coarse. Recording 80% as a stand-alone grade pretends to a precision five questions cannot support, because the next score down is 60% with nothing between. Many teachers therefore log the ticket as a completion check or fold several tickets together: four exit tickets across a week make twenty questions, where each answer is worth 5% and the [20-question grading scale](/grading-scale/20-questions/) gives a far steadier picture of the same students.',
      'If one ticket must carry a letter, say so before the lesson and show the class the stakes: a single careless answer costs the A. Students who know that tend to spend their last minute checking rather than rushing, which is the behaviour a five-question check is really testing.',
    ],
  },
  10: {
    heading: 'A spelling test marked in tens',
    paragraphs: [
      'Friday spelling tests are where the ten-question chart earns its keep. A teacher reads down a list of thirty papers, counting correct spellings and appending a zero: nine right becomes 90%, eight becomes 80%, seven becomes 70%. No calculator, no lookup, and the whole stack is marked before the kettle boils. The chart above matters most for the conversations afterwards, when a parent asks why 8 of 10 is a B rather than something softer.',
      'The answer is in the steps. Each word carries a tenth of the grade, so the distance from a B to an A is exactly one word, and from a C to a B is one word again. Half credit for a word that is phonetically right but misspelled changes the picture: 8.5 of 10 is 85%, halfway between the two letters, which is why many spelling programmes either allow halves or mark strictly right-or-wrong and say so in advance.',
      'Averaging across a term softens the coarseness. Four weekly tests of ten words combine into forty questions, and a student who scored 8, 9, 7 and 9 has 33 of 40, which is 82.5% — a fairer summary than any single Friday.',
    ],
  },
  12: {
    heading: 'Twelve vocabulary words, one awkward decimal',
    paragraphs: [
      'A twelve-word vocabulary quiz looks innocent until the percentages arrive: 11 of 12 displays as 91.7%, 10 of 12 as 83.3%, 9 of 12 as 75% and 8 of 12 as 66.7%. A student who missed two words has not scored "about 85" — the chart says 83.3%, a B, and the repeating thirds are the reason teachers print this size instead of estimating.',
      'The borderline worth rehearsing is 7 of 12. At 58.3% it falls below the usual 60% pass line, while 8 of 12 at 66.7% clears it with room. One word separates a pass from a fail, so if the quiz counts toward a grade, students deserve to know that before they start. Where a department passes students at 70%, the line moves to 9 of 12, and the same paper that passed under one policy fails under the other.',
      'Combining quizzes helps again: three twelve-word checks make thirty-six questions, each worth about 2.78%, and a single missed word stops deciding letters. Until then, this chart is the quickest way to mark the stack honestly.',
    ],
  },
  15: {
    heading: 'Fifteen questions across three short sections',
    paragraphs: [
      'Fifteen questions often arrive as three blocks of five — five recall items, five application items, five from the reading. Marked as one paper, each question is worth about 6.67%, and the scores step 93.3, 86.7, 80, 73.3, 66.7. A student with 13 of 15 sits at 86.7%, a B that is one question short of the A line at 14.',
      'The section structure tempts teachers to grade each block separately and average the three percentages. With equal blocks that gives the same answer as counting all fifteen, but only while every block really has five questions. Drop one item from a block and the average-of-percentages quietly overweights the smaller block; counting correct answers out of the new total stays honest.',
      'For feedback, the blocks are still useful: a paper scoring 5, 5 and 2 across the sections totals 12 of 15, exactly 80%, and the weak block is obvious. Reporting the total beside the block scores tells the student both the grade and where to revise, which a single percentage never does.',
    ],
  },
  16: {
    heading: 'Sixteen items and the sixteenths ladder',
    paragraphs: [
      'Sixteen questions divide the grade into sixteenths of 6.25%, so every score is exact: 15 of 16 displays as 93.8%, 14 as 87.5%, 13 as 81.3% and 12 as 75%. A maths check built as four rows of four problems lands here naturally, and the exact steps mean no rounding argument ever reaches the teacher’s desk.',
      'The interesting borderline is 11 of 16, which displays as 68.8% — a D that sits one question below the C line at 12. Students often read 11 correct as "most of them right" and expect a C; the chart shows why the letter is lower, and why one more correct answer, worth 6.25 points, changes it. Showing that single step usually ends the dispute faster than explaining percentages in the abstract.',
      'Quarter credit fits this size neatly too. A problem marked out of four steps, with three steps right, contributes three-quarters of a question; two such problems equal one and a half questions, or about 9.4 points. Papers marked that way belong in a points calculation, with this chart as the whole-question reference.',
    ],
  },
  18: {
    heading: 'Two halves of nine: an eighteen-question check',
    paragraphs: [
      'Eighteen questions frequently means two halves of nine — a morning and afternoon check, or two topics given equal room. Each answer is worth about 5.56%, so 17 of 18 displays as 94.4%, 16 as 88.9%, 15 as 83.3% and 14 as 77.8%. A student who aced the first half and missed three in the second has 15 of 18, a B, and the split shows exactly where the marks went.',
      'Grading the halves separately and averaging can mislead when a question is dropped from one half. Nine questions at 100% and eight at 75% average 87.5% as percentages, but the paper is really 15 of 17, which displays as 88.2%. Counting answers over the combined total avoids that quiet distortion.',
      'The pass conversation at this size: 11 of 18 displays as 61.1%, just over a 60% line, while 10 of 18 is 55.6% and below it. One question, worth five and a half points, is the whole margin — worth announcing before a check that counts.',
    ],
  },
  20: {
    heading: 'Grading a class set of twenty-question quizzes',
    paragraphs: [
      'Twenty questions at 5% each is the stack a teacher can mark standing up. Count the misses, multiply the correct answers by five, write the percentage: 17 correct is 85%, 15 is 75%, 13 is 65%. The chart above is mostly for the students, who check their margin before the quiz — two misses keep the A, four keep the B, and eight is the last passing score where 60% passes.',
      'The disputes at this size cluster on the exact boundaries. Eighteen correct is exactly 90% and an A; seventeen is 85% and a B, with no score between them unless half credit is given. A half mark lifts 17.5 of 20 to 87.5%, still a B, so half credit alone never rescues an A here — a fact worth knowing before promising borderline students that it might.',
      'Across a term, five twenty-question quizzes combine into a hundred questions, and the average of the five percentages equals the overall percentage exactly, because every quiz carries the same weight. That is the quiet virtue of this size: weekly scores and term scores speak the same language.',
    ],
  },
  25: {
    heading: 'Twenty-five questions, counted in fours',
    paragraphs: [
      'A twenty-five-question test grades in fours: each answer is worth 4%, so 24 correct is 96%, 22 is 88%, 21 is 84% and 20 is exactly 80%. Teachers who think in quarters like this size because the A line, at 23 correct and 92%, leaves room for two slips, and the pass line at 15 correct is a clean three-fifths of the paper.',
      'The score that surprises students is 17 of 25. It feels like a solid majority, yet it is 68%, a D, because eight misses at four points each remove nearly a third of the grade. Showing the subtraction — 100 minus eight fours — usually persuades faster than pointing at the letter.',
      'Sectioned papers need care: twenty multiple-choice items plus five short answers grade on this chart only if every item counts once. If the short answers carry double marks, the paper totals thirty points, and the [30-question grading scale](/grading-scale/30-questions/) percentages, or a points calculation, describe it better.',
    ],
  },
  30: {
    heading: 'A chapter test stack, marked in thirds',
    paragraphs: [
      'Thirty questions is the chapter-test workhorse, and its percentages repeat in thirds: 29 of 30 displays as 96.7%, 25 as 83.3%, 22 as 73.3% and 19 as 63.3%. Marking a stack goes fastest by counting misses — three misses is exactly 90% and the lowest A, six misses is exactly 80%, nine is exactly 70%, twelve is exactly 60%. Every letter boundary is a whole number of misses, which makes this chart unusually easy to explain to a class.',
      'The plus/minus reading adds one wrinkle students notice: 29 of 30, at 96.7%, is a plain A rather than an A+, because the A+ line sits at 97% and only a perfect paper reaches it with whole questions. Half credit bridges the gap — 29.5 of 30 displays as 98.3% — so departments that award halves should expect the question and decide the policy in advance.',
      'For revision planning, the thirds cut the other way: improving by three questions anywhere on the paper gains exactly ten percentage points, a full letter band. That makes "three more right than last chapter" a concrete, reachable target to set a student sitting at 22 of 30.',
    ],
  },
  35: {
    heading: 'Thirty-five questions and the fourth miss',
    paragraphs: [
      'The story of a 35-question unit test is the fourth miss. Three wrong answers leave 32 correct, 91.4% and an A; the fourth drops the paper to 31 correct, 88.6% and a B. Students who track their own margin during the test often relax after three uncertain answers and then meet the boundary they forgot. Printing the miss limits where the class can see them turns that surprise into a plan.',
      'Lower down the chart the steps are gentler. Seven misses is exactly 80%, ten misses displays as 71.4%, and fourteen misses is exactly 60%, the last passing score where 60% passes. A student at 26 of 35, displaying 74.3%, needs two more correct answers to reach the B line at 28 — a gap small enough to close with one revised topic.',
      'Teachers marking sections separately should watch the weighting: twenty-five multiple-choice items plus ten short answers grade on this chart only at one mark each. Double-mark the short answers and the paper is worth forty-five points, which the [45-question grading scale](/grading-scale/45-questions/) describes more honestly.',
    ],
  },
  40: {
    heading: 'Forty questions and the comfort of halves',
    paragraphs: [
      'Forty questions produce the friendliest percentages in the cupboard: halves all the way down. Thirty-nine correct is 97.5%, thirty-seven is 92.5%, thirty-five is 87.5%, thirty-three is 82.5%. A teacher can mark a stack by counting misses and subtracting two and a half points each time, and a student can check the result mentally, which is why this size survives in so many departments.',
      'The boundaries are equally clean. Thirty-six correct is exactly 90% and the lowest A; thirty-two is exactly 80%; twenty-eight is exactly 70%; twenty-four is exactly 60%. No score hides between letters, so borderline conversations are short: the paper is on one side of a line or the other, and half credit, worth 1.25 points, is the only way to land between.',
      'Papers marked out of eighty with forty equal items use the same chart after halving the points. Seventy points becomes thirty-five correct, 87.5% and a B — a conversion worth writing on the board before results day, because students reliably misread 70 of 80 as 70%.',
    ],
  },
  45: {
    heading: 'The midterm where 40 out of 45 starts an argument',
    paragraphs: [
      'Every teacher who sets a 45-question midterm meets the same conversation: a student with 40 correct expects an A and receives 88.9%, a B. The arithmetic is unforgiving — each question is worth about 2.22%, five misses remove just over eleven points, and the A line sits at 41 correct. Showing the subtraction, 100 minus five lots of 2.22, settles most cases; showing that 40.5 with half credit reaches exactly 90% settles the rest, one way or the other.',
      'The rest of the chart is calmer. Thirty-six correct is exactly 80%, thirty-three displays as 73.3%, twenty-seven is exactly 60% and the last passing score where 60% passes. A student at 38 of 45, displaying 84.4%, needs three more correct answers for the A — a target that usually means one weak topic rather than general revision.',
      'Mixed-format midterms deserve a weighting check before marking: thirty multiple-choice items, ten true/false and five short answers grade on this chart only at equal marks. Weight the short answers double and the paper totals fifty points, a different chart entirely.',
    ],
  },
  50: {
    heading: 'Fifty questions: doubling down the stack',
    paragraphs: [
      'A fifty-question exam is marked by doubling. Forty-three correct becomes 86%, thirty-nine becomes 78%, thirty-one becomes 62%. A teacher with a class set and a pen can finish the percentages faster than the students can pack their bags, and the chart above exists mainly to attach letters: 45 correct is the lowest A at 90%, 40 is exactly 80%, 35 is exactly 70%, 30 is exactly 60%.',
      'The doubling trick also exposes the commonest misreading. A score of 37 of 50 feels like a pass with room to spare, and at 74% it is a C — but students who hear "thirty-seven" and think of a percentage undersell themselves by half. Writing both numbers on the paper, 37 of 50 and 74%, prevents the confusion at parents’ evening.',
      'Half marks produce the odd percentages: 44.5 of 50 is 89%, one half-mark below an A. Departments that award halves should decide whether 89% rounds up before the exam, not after a queue forms at the desk.',
    ],
  },
  60: {
    heading: 'A sixty-question final, section by section',
    paragraphs: [
      'Sixty-question finals usually split into sections, and the split is where the marks hide. Suppose forty multiple-choice items and twenty short answers, all counting once: a student scoring 34 of 40 and 14 of 20 has 48 of 60, exactly 80% and a B. The section scores show a strong first half and a weaker second, which is the feedback that matters, while the total gives the letter.',
      'The boundaries step by six misses: 54 correct is exactly 90%, 48 is exactly 80%, 42 is exactly 70%, 36 is exactly 60%. Between them the percentages cycle in thirds — 51 correct is 85%, 50 displays as 83.3%, 49 displays as 81.7% — so the chart saves real time across a stack of finals.',
      'Weighting changes everything, though. If the short-answer section counts double, that same student has 34 plus 28, which is 62 of 80 points, 77.5% and a C. Announcing the weighting before the exam, and grading by points when it applies, keeps the final fair and the appeals short.',
    ],
  },
  75: {
    heading: 'Seventy-five questions and the long-paper effect',
    paragraphs: [
      'On a 75-question paper, no single answer matters much — each is worth about 1.33% — and that changes how students should spend their time. Five uncertain questions, even if all five go wrong, cost under seven points: a student confident of 73 answers who misses all five uncertain ones still has 68 correct, displaying 90.7% and holding the lowest A, and only a sixth miss drops the paper to a B.',
      'The landmarks are worth memorising before a long final: 68 correct keeps the A, 60 correct is exactly 80%, 53 correct displays as 70.7% and holds the C, and 45 correct is exactly 60%. A student who counts roughly sixty confident answers knows the B is safe and can spend remaining time on the hardest section instead of rechecking easy items.',
      'Guessing penalties rewrite the arithmetic entirely. If a teacher deducts a fraction of a mark per wrong answer, counting correct answers overstates the score, and the paper must be graded by points with the penalty applied. The chart above assumes no penalty, which is worth confirming from the exam rubric.',
    ],
  },
  80: {
    heading: 'Eighty questions in two sittings',
    paragraphs: [
      'Eighty questions often means two papers of forty, sat on different days. Combined at equal weight, each question is worth 1.25% and the boundaries step by eight misses: 72 correct is exactly 90%, 64 is exactly 80%, 56 is exactly 70%, 48 is exactly 60%. A student scoring 38 on the first paper and 34 on the second has 72 of 80 and the lowest A, a fact neither paper shows alone.',
      'Averaging the two percentages gives the same answer here only because both papers have forty questions. If the second sitting shrinks to thirty questions, the combined paper is seventy questions and the percentages must be weighted by size; counting total correct answers over the combined total handles it automatically.',
      'The quarter percentages — 98.8, 97.5, 96.3 — display to one decimal on the chart, and no displayed value crosses a letter line at this size. That makes eighty a calm size to mark: the only arguments are about the answers themselves, not about rounding.',
    ],
  },
  100: {
    heading: 'A hundred questions, where the score is the percentage',
    paragraphs: [
      'The hundred-question exam removes the arithmetic and leaves the judgement. Eighty-seven correct is 87%, and the only question is which letter a syllabus attaches: a B under the usual 90/80/70/60 rules, a B+ under plus/minus grading, a B again on a 7-point scale where the B line sits at 86%. Departments that publish their scale beside the results save themselves a week of queries.',
      'Boundaries are ten misses apart — 90, 80, 70 and 60 correct — so a student can track the margin precisely. The painful score is 89: one question below the A, with nothing to round, because 89 of 100 is exactly 89.0%. Half credit creates the famous 89.5, and whether that rounds to an A is a policy decision to publish before the exam, not negotiate after it.',
      'Papers totalling a hundred points across fewer questions behave identically, which is why fifty two-point questions grade on this chart too. Any other total — ninety points, a hundred and twenty — needs the division done properly, and the percentage then reads its letter from the same lines.',
    ],
  },
};

/** Second unique section per size: the mistake that size invites. */
export const GRADING_SCALE_MISTAKES: Record<number, ToolPageSection> = {
  5: {
    heading: 'The five-question mistake: treating 80% as a near miss',
    paragraphs: [
      'With five questions, 4 correct is 80% and students often describe it as "nearly full marks". Arithmetically it is one whole letter below the top, because the missing question carried a fifth of the grade. The same single slip on a twenty-question quiz would cost five points, not twenty. Judging effort by the letter alone therefore punishes small checks out of proportion.',
      'The fair response is to weight the check by its size. A five-question ticket folded into a category with larger tests contributes its 80% at a small weight, where it belongs. Recorded alone as a headline grade, it claims a precision the format never had — and the next ticket, at 60% or 100%, will swing the average just as violently.',
    ],
  },
  10: {
    heading: 'The ten-question mistake: averaging letters instead of scores',
    paragraphs: [
      'Ten-question quizzes produce tidy percentages, which tempts students to average the letters: a B and an A "make about a B+". Letters are ranges, not numbers. A B at 80% and an A at 100% average 90%, while a B at 80% and an A at 90% average 85% — both pairs read as B-plus-A, yet the true averages differ by five points.',
      'Average the percentages instead, or better, add the correct answers: 8 and 10 make 18 of 20, which is 90%; 8 and 9 make 17 of 20, which is 85%. The [average grade calculator](/average-grade-calculator/) does the same sum for longer lists and shows the median beside the mean, so one bad Friday does not distort the picture.',
    ],
  },
  12: {
    heading: 'The twelve-question mistake: rounding 58.3% up to a pass',
    paragraphs: [
      'Seven correct of twelve displays as 58.3%, and the kind-hearted instinct is to call it "about sixty" and pass the student. That rounding invents nearly two percentage points — more than a fifth of a question — and it is unfair to the student who scored 8 of 12 and earned 66.7% outright. If a department wants 7 of 12 to pass, the honest route is a stated pass line at 58% or lower, applied to everyone.',
      'The same discipline applies at the top: 11 of 12 displays as 91.7%, an A that needs no help, while 10 of 12 at 83.3% is a B that rounding cannot lift. Publishing the chart before the quiz, with the pass line marked, prevents the corridor negotiation afterwards.',
    ],
  },
  15: {
    heading: 'The fifteen-question mistake: equal sections that are not equal',
    paragraphs: [
      'Fifteen questions in three blocks of five invite a particular error: grading each block as a percentage and averaging the three. It works only while the blocks stay equal. Remove one flawed item from the last block and the blocks become five, five and four; averaging their percentages now weights each question in the short block a quarter more than the others.',
      'Counting answers avoids the trap. A student with 5, 4 and 3 correct across those blocks has 12 of 14, which displays as 85.7%. Averaging 100%, 80% and 75% gives 85% — close, but wrong, and the gap widens as blocks diverge. Total correct over total questions is the rule that survives dropped items.',
    ],
  },
  16: {
    heading: 'The sixteen-question mistake: reading 68.8% as a C',
    paragraphs: [
      'Eleven correct of sixteen displays as 68.8%, and because it rounds to 69, students regularly argue it is "basically seventy" and therefore a C. The C line is 70%, reached at 12 correct and exactly 75% — there is no score between 68.8% and 75% with whole questions, so the gap is a full question, not a rounding whisker.',
      'Half credit is the only bridge: 11.5 of 16 displays as 71.9% and earns the C. Departments that mark in halves should expect this exact case and decide in advance whether a half-credit answer can carry a student across a letter line, rather than improvising beside a queue of sixteen-question papers.',
    ],
  },
  18: {
    heading: 'The eighteen-question mistake: forgetting the second half',
    paragraphs: [
      'Two halves of nine create a reporting trap: a student told they scored 8 of 9 on the first half hears 88.9% and stops listening, even if the second half was 5 of 9. Combined, the paper is 13 of 18, displaying 72.2% and a C. Neither half alone describes the result, and reporting halves without the total invites exactly that misunderstanding.',
      'The fix is presentational. Write the combined score first — 13 of 18, 72.2% — and the half scores after it as feedback. Students then see the grade they earned and the topic that cost them, in that order, and the stronger half stops masquerading as the whole result.',
    ],
  },
  20: {
    heading: 'The twenty-question mistake: five points is not five percent of effort',
    paragraphs: [
      'Each question on a twenty-question quiz is worth five percentage points, and students sometimes hear that as "each question is only five percent, so one slip hardly matters". Two slips cost ten points and a full letter: 18 correct is 90% and an A, 16 correct is 80% and a B. The margin feels generous until it is spent.',
      'The reverse mistake appears in revision plans. A student at 14 of 20, exactly 70%, who wants a B needs two more correct answers, not a vague promise to "try harder". Naming the two questions — usually one topic — turns the target into work that can actually be done before the next quiz.',
    ],
  },
  25: {
    heading: 'The twenty-five-question mistake: counting misses as percents',
    paragraphs: [
      'Twenty-five questions invite a subtraction error: a student who missed six answers reports "94%" by taking six from a hundred. Each miss actually removes four points, so six misses remove twenty-four, leaving 19 of 25 and 76%. The mistake survives because twenty-five feels like a percentage already.',
      'The reliable habit is to count correct answers and multiply by four. Nineteen correct times four is 76%; twenty-one times four is 84%. Teachers can kill the error at source by writing the multiplier on the paper — "each question 4%" — beside the score, so the conversion is visible when the paper goes home.',
    ],
  },
  30: {
    heading: 'The thirty-question mistake: thirds that look like errors',
    paragraphs: [
      'Percentages in thirds — 96.7, 83.3, 73.3, 63.3 — look like misprints to students used to tidy scores, and a paper marked 83.3% sometimes comes back with "should this be 85?" written on it. It should not: 25 of 30 is 83.333…%, displayed to one decimal, and the nearest tidy scores are 80% at 24 correct and 86.7% at 26.',
      'Showing the division once, on the board, with the repeating decimal visible, ends most queries. The letter follows the displayed value, and at this size no displayed value sits close enough to a cutoff for rounding to change a letter — 27 correct is exactly 90%, and 26 is 86.7%, safely below.',
    ],
  },
  35: {
    heading: 'The thirty-five-question mistake: section scores added as percents',
    paragraphs: [
      'A unit test split into twenty-five multiple-choice items and ten short answers produces two percentages that must not simply be added or averaged. A student scoring 20 of 25 (80%) and 6 of 10 (60%) has not scored 70% by averaging, unless the sections carry equal weight — at one mark per item the paper is 26 of 35, displaying 74.3%.',
      'Averaging section percentages weights the ten short answers as heavily as the twenty-five multiple-choice items. Sometimes that is the intended design, and then it should be stated and graded by points. When it is not intended, total correct over total questions is the only honest summary, and this chart reads it directly.',
    ],
  },
  40: {
    heading: 'The forty-question mistake: halves mistaken for rounding',
    paragraphs: [
      'Scores such as 87.5% and 82.5% look like rounded figures, and students occasionally ask whether 87.5% "rounds to 88, so is it a B+ anyway?" With plus/minus letters 87.5% already sits in the B+ band, which starts at 87%, so no rounding is needed — the half is exact, not an approximation of something else.',
      'The distinction matters at 89.5% equivalents elsewhere, but on forty questions every percentage is exact to the half point: 35 correct is 87.5%, 36 is exactly 90%. Nothing is being rounded, so nothing can be argued up. That exactness is the strongest reason to choose forty when a department wants quiet results days.',
    ],
  },
  45: {
    heading: 'The forty-five-question mistake: expecting ninths to be tenths',
    paragraphs: [
      'Forty-five questions produce ninths, and the recurring error is treating each question as worth two points because forty-five is "nearly fifty". Five misses at two points each suggests 90% and an A; the true value, five misses at about 2.22 points, gives 88.9% and a B. The gap between the estimate and the chart is exactly the famous 40-of-45 argument.',
      'The cure is to publish the miss limits with the midterm brief: four misses keep the A, nine keep the B, eighteen still pass where 60% passes. Students who know the allowances stop estimating with the wrong multiplier, and the chart above becomes a reference instead of a surprise.',
    ],
  },
  50: {
    heading: 'The fifty-question mistake: halving instead of doubling',
    paragraphs: [
      'The doubling shortcut has a mirror-image error: a student with 31 correct of 50, told to convert the score, halves 31 and reports about 15% — or, more commonly, reports 31% itself. The percentage is 62%, because each question carries two points. The error sounds absurd in print and happens every term in corridors.',
      'Writing the conversion on the paper prevents it: "31 of 50 = 62%". Once both numbers appear together a few times, students internalise that the percentage is always the larger figure at this size, and the chart’s letter — a D at 62%, two points above the pass line — stops looking like a marking mistake.',
    ],
  },
  60: {
    heading: 'The sixty-question mistake: section percentages averaged blindly',
    paragraphs: [
      'A final split into forty multiple-choice items and twenty short answers yields two percentages that average correctly only if the sections are meant to count equally. A student with 36 of 40 (90%) and 10 of 20 (50%) averages 70% by section, but at one mark per item the paper is 46 of 60, displaying 76.7% — a different letter, earned by the larger section.',
      'Neither answer is wrong in the abstract; they encode different weightings. The mistake is choosing one silently. Exam rubrics should state whether sections count by item or by section, and marking should follow the statement, with points used whenever the weighting is anything but one mark per question.',
    ],
  },
  75: {
    heading: 'The seventy-five-question mistake: relaxing too early',
    paragraphs: [
      'Long papers breed a pacing error: because each question is worth only about 1.33%, students spend ten minutes perfecting one hard item while five easier ones wait unanswered. Five blank answers cost about 6.7 points — the difference between 68 correct at 90.7% and 63 correct at 84% — far more than the single hard item could ever repay.',
      'The chart suggests the strategy: secure the confident answers first, bank the letter they guarantee, then return to the hard items with the remaining time. On a seventy-five-question paper, breadth beats depth until the last few minutes, and the miss allowances above show exactly how much room that strategy buys.',
    ],
  },
  80: {
    heading: 'The eighty-question mistake: adding two papers as percentages',
    paragraphs: [
      'Two sittings of forty questions each produce two percentages, and adding or averaging them works only while both sittings stay at forty. If the second paper shrinks to thirty questions after items are dropped, a student scoring 36 of 40 (90%) and 21 of 30 (70%) has not averaged 80%: the combined paper is 57 of 70, displaying 81.4%.',
      'Counting total correct answers over the combined total handles every version of this, including dropped items and unequal sittings. It is also the number a transcript ultimately needs. Report the combined score first and the sitting scores as feedback, and the eighty-question chart applies whenever the sittings really do total eighty.',
    ],
  },
  100: {
    heading: 'The hundred-question mistake: hunting for a rounding rescue',
    paragraphs: [
      'With a hundred questions there is no conversion to hide behind, so borderline hope attaches to rounding: 89 correct becomes "89%, which rounds to 90". It does not. Eighty-nine of a hundred is exactly 89.0%, a B under the usual 90/80/70/60 rules and a B+ under plus/minus grading, and only a published policy that lifts scores from 89% — not from 89.5% — changes that.',
      'The honest conversation is about the one question, not the arithmetic. Which item was missed, and was it knowledge, reading or time? A student who can name the cause has a revision target; a student arguing about rounding has a grievance. Publishing the boundary policy before the exam keeps the conversation on the learning.',
    ],
  },
};

/** One additional size-specific FAQ per chart (similarity fix 2026-12-21). */
export const GRADING_SCALE_EXTRA_FAQS: Record<number, { question: string; answer: string }> = {
  5: { question: 'Should a 5-question check count as a full grade?', answer: 'Only with caution. Each answer carries 20% of the result, so one slip moves the letter by a whole band. Most teachers fold several five-question checks together — four of them make twenty questions at 5% each — or record the check as completion rather than a headline grade.' },
  10: { question: 'Why does one word change my whole letter on a 10-question quiz?', answer: 'Because each of the ten answers is worth 10% of the grade. Nine correct is 90% and an A, eight is 80% and a B, with no whole-question score between them. Half credit, where allowed, creates the missing step: 8.5 of 10 is 85%.' },
  12: { question: 'Is 7 out of 12 a pass?', answer: '7 of 12 displays as 58.3%, below a 60% pass line, so it is an F under standard cutoffs. Eight correct displays as 66.7% and passes with a D. If your school passes students at a lower line, that stated policy decides instead.' },
  15: { question: 'My 15-question test had three sections. How should it be graded?', answer: 'If every question counts once, count correct answers out of fifteen: 12 of 15 is exactly 80%. Averaging the three section percentages gives the same answer only while each section really has five questions; once a section loses an item, total correct over total questions stays honest.' },
  16: { question: 'What does 11 out of 16 mean for my grade?', answer: '11 of 16 displays as 68.8%, a D under standard cutoffs, one question below the C line at 12 correct and 75%. A half-credit answer lifts the paper to 11.5 of 16, displaying 71.9% and earning the C.' },
  18: { question: 'I scored 8 of 9 and 5 of 9 on two halves. What is my grade?', answer: 'Combined, the paper is 13 of 18, which displays as 72.2% and a C under standard cutoffs. The halves are useful feedback — the second topic needs work — but neither half alone is the grade.' },
  20: { question: 'How many more correct answers do I need for a B on 20 questions?', answer: 'A B starts at 16 correct, exactly 80%. From 14 correct (70%) that is two more answers; from 15 correct (75%) it is one. Each additional correct answer adds five percentage points at this size.' },
  25: { question: 'I missed 6 questions out of 25. Why is that not 94%?', answer: 'Each miss removes four percentage points, not one. Six misses remove twenty-four points, leaving 19 of 25, which is 76%. Counting correct answers and multiplying by four gives the percentage directly.' },
  30: { question: 'Why is my 30-question score 83.3% instead of a round number?', answer: 'Thirty questions divide the grade into thirds: 25 of 30 is 83.333…%, displayed as 83.3%. The nearest round scores are 80% at 24 correct and 86.7% at 26, so the decimal is exact arithmetic, not a rounding error.' },
  35: { question: 'What happens after the fourth miss on 35 questions?', answer: 'Three misses leave 32 correct, 91.4% and an A. The fourth miss drops the paper to 31 correct, 88.6% and a B. After that the steps soften: seven misses is exactly 80%, and fourteen is exactly 60%.' },
  40: { question: 'Is 87.5% on 40 questions rounded up from something?', answer: 'No. Thirty-five correct of forty is exactly 87.5%, because each question is worth 2.5%. With plus/minus letters that score already sits in the B+ band, which starts at 87%, so no rounding is involved.' },
  45: { question: 'Why do teachers say four misses keep the A on 45 questions?', answer: 'Four misses leave 41 correct, displaying 91.1% and an A. A fifth miss gives 40 correct and 88.9%, a B, because each question carries about 2.22 points. The allowance is four, not the five a quick estimate suggests.' },
  50: { question: 'I got 31 out of 50. Is that really only 62%?', answer: 'Yes: each question is worth two points, so 31 correct doubles to 62%, a D under standard cutoffs and two points above the pass line. Thirty-five correct would be 70% and a C; forty would be 80% and a B.' },
  60: { question: 'My final had 40 multiple-choice and 20 short answers. Does this chart apply?', answer: 'Yes, if every item counts once: add the correct answers across both sections and read the total out of sixty. If the short answers carry double marks, grade by points instead, because the paper is then worth eighty points.' },
  75: { question: 'How should I pace a 75-question exam?', answer: 'Secure the confident answers first. Each question is worth about 1.33%, so five blanks cost roughly 6.7 points, while one hard item can only repay 1.33. Bank the letter your confident answers guarantee — 68 correct holds an A — then return to the hard questions.' },
  80: { question: 'Two papers of 40 questions each: how do I combine them?', answer: 'Add the correct answers and read the total out of eighty: 38 plus 34 makes 72 of 80, exactly 90% and an A. Averaging the two percentages works only while both papers really have forty questions.' },
  100: { question: 'Does 89 out of 100 round up to an A?', answer: 'No. Eighty-nine of a hundred is exactly 89.0%, a B under standard cutoffs and a B+ with plus/minus letters. Rounding policies usually lift 89.5% and above; only a stated school policy that lifts from 89% itself would change the letter.' },
};
