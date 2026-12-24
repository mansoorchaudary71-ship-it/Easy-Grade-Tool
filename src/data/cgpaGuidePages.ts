import type { ToolPageEntry, ToolPageFaq, ToolPageRelated, ToolPageSection, ToolPageTable } from './toolPageTypes';

/**
 * CGPA/SGPA blog guides (2026-12-24): the nine /blog/ URLs Google had
 * discovered but which were never published, now built properly.
 * Every worked number is plain arithmetic stated in the copy and checked
 * against the same formulas the calculators use. Conversion multipliers
 * are labelled estimates; the student's own university rule is always
 * named as the authority for anything official.
 */

interface GuideInput {
  slug: string;
  navLabel: string;
  h1: string;
  title: string;
  metaDescription: string;
  badge: string;
  intro: string;
  keywords: string[];
  featureList: string[];
  sections: ToolPageSection[];
  table: ToolPageTable;
  example: ToolPageEntry['example'];
  faqs: ToolPageFaq[];
  related: ToolPageRelated[];
}

function guide(input: GuideInput): ToolPageEntry {
  return {
    slug: input.slug,
    path: `/${input.slug}/`,
    navLabel: input.navLabel,
    h1: input.h1,
    title: input.title,
    metaDescription: input.metaDescription,
    badge: input.badge,
    schemaType: 'WebPage',
    intro: input.intro,
    keywords: input.keywords,
    featureList: input.featureList,
    sections: input.sections,
    lookupTables: [input.table],
    example: input.example,
    faqs: input.faqs,
    related: input.related,
  };
}

const rel = (path: string, label: string, blurb: string): ToolPageRelated => ({ path, label, blurb });

export function buildCgpaFromSgpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-cgpa-from-sgpa',
    navLabel: 'CGPA from SGPA',
    h1: 'How to Calculate CGPA from SGPA: Weight Each Semester by Credits',
    title: 'How to Calculate CGPA from SGPA (With Credits)',
    metaDescription: 'Calculate CGPA from semester SGPAs the correct way: multiply each SGPA by its credits, add, and divide by total credits. Worked examples included.',
    badge: 'CGPA guide',
    intro: 'To calculate CGPA from SGPA, multiply each semester SGPA by the credits earned that semester, add those products, and divide by the total credits. Averaging the SGPAs directly only works when every semester carries exactly the same credits. CGPA is a credit-weighted average of your whole record, so a heavy semester must pull harder than a light one — that single idea is the entire method, and this guide works it through with real numbers.',
    keywords: ['how to calculate cgpa from sgpa', 'cgpa from sgpa formula', 'sgpa to cgpa calculator', 'calculate cgpa all semesters'],
    featureList: ['Credit-weighted formula, step by step', 'When the simple average is safe', 'Three-semester worked example', 'Rounding and backlog warnings'],
    sections: [
      { heading: 'The formula: credits are the weights', paragraphs: [
        'CGPA = (SGPA₁ × Credits₁ + SGPA₂ × Credits₂ + … ) ÷ (Credits₁ + Credits₂ + …). Each product is sometimes called credit points for the semester. Add the credit points, add the credits, divide once at the end. Do not round each semester product before adding; keep full precision until the final division, then round the CGPA the way your university does, commonly to two decimals.',
        'Why weighting matters: suppose semester one is SGPA 9.0 over 20 credits and semester two is SGPA 7.5 over 28 credits. Credit points are 180 and 210, total 390 over 48 credits, so CGPA = 390 ÷ 48 = 8.13. The plain average of 9.0 and 7.5 is 8.25, which overstates the record because the weaker semester was the heavier one. The [cumulative GPA calculator](/cumulative-gpa-calculator/) performs exactly this weighting.',
      ]},
      { heading: 'Step by step with a three-semester record', paragraphs: [
        'Take three semesters: SGPA 8.2 over 24 credits, SGPA 8.6 over 22 credits and SGPA 7.9 over 24 credits. Credit points are 8.2 × 24 = 196.8, 8.6 × 22 = 189.2 and 7.9 × 24 = 189.6. The sum is 575.6 credit points over 70 credits.',
        'Divide once: 575.6 ÷ 70 = 8.222…, reported as CGPA 8.22. Notice the result sits below the middle SGPA because the lowest semester carried joint-heaviest credits. If your transcript shows a different CGPA from the same SGPAs, the usual causes are credits that were excluded, a backlog subject counted differently, or SGPAs that were already rounded before you received them.',
      ]},
      { heading: 'When you may simply average the SGPAs', paragraphs: [
        'If every semester has identical credits, the weighted formula collapses into a plain average, because the common credit value cancels. Four semesters of 24 credits each with SGPAs 8.0, 8.4, 8.8 and 8.4 average to 8.4, and the weighted calculation gives the same 8.4. Many programs keep credits nearly equal, which is why the shortcut often looks right.',
        'Nearly equal is not equal. One semester with a dropped elective, a repeated subject or an extra lab changes the weights, and the shortcut starts to drift — usually by a few hundredths, exactly the margin that matters near a first-class or scholarship cutoff. When the number will be written on a form, use the weighted formula; it takes one extra minute.',
      ]},
      { heading: 'Which credits count, and which may not', paragraphs: [
        'Use the credits your university counts toward the degree record for that semester. Audit courses, non-credit subjects and some pass/fail courses are frequently excluded from CGPA even though they appear on the transcript. If a semester SGPA was computed without a subject, its credit total for your CGPA calculation must also exclude that subject, or the weights will not match the SGPA.',
        'Backlogs and repeats are the other trap. Some universities replace the old grade when a subject is cleared, some average both attempts, and some count the credits only once. No generic formula can know your ordinance. Recompute from subject-level grade points if the semester-level result disagrees with your marksheet, and ask the examination cell which rule applies before disputing a printed CGPA.',
      ]},
      { heading: 'From CGPA to percentage, carefully', paragraphs: [
        'Once you have the CGPA, a percentage is a separate conversion with its own rules. The common estimate multiplies CGPA by 9.5; another widely used formula is (CGPA − 0.75) × 10. For CGPA 8.22 those give 78.09% and 74.7% respectively — a gap large enough to change a division. Neither is automatically official.',
        'Use the conversion your university publishes, and if an employer or application portal names a formula, use that one and say so. Our [CGPA to percentage calculator](/cgpa-to-percentage-calculator/) shows both estimates side by side, and the [conversion guide](/blog/cgpa-to-percentage-conversion-guide/) explains how to choose between them honestly.',
      ]},
      { heading: 'Common mistakes when combining SGPAs', paragraphs: [
        'Averaging SGPAs from semesters with different credits is the classic error, followed by rounding each product early and by mixing a 10-point SGPA with a 4-point GPA from another institution. A subtler mistake is using registered credits instead of earned or counted credits in a semester where a subject was failed and not yet cleared.',
        'Keep a small table of semester, SGPA and counted credits, update it each term, and recompute the running CGPA from the totals rather than chaining rounded CGPAs. Chaining — averaging last year’s rounded CGPA with this semester’s SGPA — compounds rounding and ignores how many credits sit behind each figure.',
      ]},
    ],
    table: { heading: 'Three semesters combined into one CGPA', intro: 'Credit points are SGPA × counted credits; divide the totals once at the end.', columns: ['Semester', 'SGPA', 'Credits', 'Credit points'], rows: [['1', '8.2', '24', '196.8'], ['2', '8.6', '22', '189.2'], ['3', '7.9', '24', '189.6'], ['Total', '—', '70', '575.6 → CGPA 8.22']] },
    example: { heading: 'Worked example: unequal semesters', scenario: 'SGPA 9.0 over 20 credits, then SGPA 7.5 over 28 credits.', rows: [{ label: 'Credit points', value: '180 + 210 = 390' }, { label: 'Total credits', value: '48' }, { label: 'CGPA', value: '390 ÷ 48 = 8.13 (not the 8.25 plain average)' }], takeaway: 'The heavier semester pulls the CGPA toward itself; that is the weighting doing its job.' },
    faqs: [
      { question: 'Can I calculate CGPA by averaging all my SGPAs?', answer: 'Only when every semester has the same counted credits. Otherwise multiply each SGPA by its credits, add the products and divide by total credits.' },
      { question: 'What if I do not know my semester credits?', answer: 'Check the marksheet or scheme of studies; credits are usually printed per subject. Without credits you can only estimate CGPA with a plain average, and you should label it an estimate.' },
      { question: 'Why does my calculated CGPA differ from the transcript?', answer: 'Excluded subjects, backlog or repeat rules, audit courses and pre-rounded SGPAs are the usual causes. Recompute from subject grade points and credits to find where the records diverge.' },
      { question: 'How many decimals should CGPA have?', answer: 'Most universities report two decimals. Keep full precision during calculation and round once at the end, following your university’s rounding rule if it publishes one.' },
      { question: 'Does one bad semester ruin the CGPA?', answer: 'It pulls in proportion to its credits. Early in a degree the denominator is small, so recovery is faster; the improvement guide shows how to compute the SGPA a target CGPA requires.' },
      { question: 'Is CGPA from SGPA the same on a 4.0 scale?', answer: 'Yes, the weighting is identical. Multiply each term GPA by its credit hours, add, and divide by total credit hours.' },
    ],
    related: [rel('/blog/how-to-calculate-sgpa/', 'How to calculate SGPA', 'One semester, subject by subject.'), rel('/blog/sgpa-to-cgpa-conversion/', 'SGPA to CGPA conversion', 'Why there is no direct conversion table.'), rel('/cumulative-gpa-calculator/', 'Cumulative GPA calculator', 'Combine terms with credit weighting.'), rel('/blog/what-is-cgpa/', 'What is CGPA?', 'The definition, scales and neighbours.'), rel('/blog/how-to-improve-cgpa/', 'How to improve CGPA', 'The math of the remaining credits.')],
  });
}

export function buildPercentageFromMarksGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-percentage-from-marks',
    navLabel: 'Percentage from marks',
    h1: 'How to Calculate Percentage from Marks: One Paper or a Whole Marksheet',
    title: 'How to Calculate Percentage from Marks',
    metaDescription: 'Percentage from marks is obtained ÷ total × 100. Learn the aggregate method for a full marksheet, and why averaging subject percentages can mislead.',
    badge: 'Marks guide',
    intro: 'Percentage from marks is marks obtained divided by maximum marks, multiplied by 100. For a full marksheet, add all obtained marks, add all maximum marks, and apply the same division once. That aggregate method is the honest overall percentage. Averaging the percentages of individual subjects gives a different answer whenever subjects carry different maximum marks, and this guide shows exactly when and why.',
    keywords: ['how to calculate percentage from marks', 'marks percentage formula', 'aggregate percentage', 'percentage of marks calculator'],
    featureList: ['Single-paper formula with example', 'Aggregate method for marksheets', 'Why subject averages mislead', 'Grace marks and best-of rules'],
    sections: [
      { heading: 'One paper: obtained ÷ total × 100', paragraphs: [
        'If you scored 437 out of 600, the percentage is 437 ÷ 600 × 100 = 72.83%. That is the whole formula. It works for a quiz (17 out of 20 is 85%), a board paper, or a semester total, as long as the numerator and denominator describe the same assessment.',
        'Keep the division unrounded until the end. Rounding 437 ÷ 600 to 0.73 first and then multiplying gives 73%, which invents a sixth of a percent. Report the percentage to the precision the form asks for — usually two decimals, sometimes a whole number — and use the [percentage calculator](/percentage-calculator/) when the marks are awkward.',
      ]},
      { heading: 'A full marksheet: aggregate, do not average', paragraphs: [
        'For several subjects, total the obtained marks and total the maximum marks, then divide. Subjects of 85/100, 132/200 and 64/100 give 281 obtained out of 400 maximum, which is 70.25%. Every mark counts once, and a 200-mark subject naturally influences the result twice as much as a 100-mark subject.',
        'Compare that with averaging subject percentages: 85%, 66% and 64% average to 71.67%. The average-of-percentages treats the 200-mark subject as equal to the 100-mark ones, so it overstates this student by 1.42 points. When all subjects share the same maximum, both methods agree; the moment maxima differ, only the aggregate is the true overall percentage.',
      ]},
      { heading: 'A small example that exposes the trap', paragraphs: [
        'Score 90 out of 100 in one subject (90%) and 40 out of 200 in another (20%). The average of percentages is 55%, which sounds like a pass with room to spare. The aggregate is 130 out of 300, which is 43.33% — a very different story, and the correct overall figure, because two-thirds of the marks sat in the weak subject.',
        'This is the same weighting principle behind CGPA: bigger components pull harder. Whenever a result combines parts of unequal size — subjects, semesters, assignment categories — weight by size first and divide once. The [grade calculator](/grade-calculator/) applies that logic to weighted categories automatically.',
      ]},
      { heading: 'Best-of, grace marks and excluded subjects', paragraphs: [
        'Boards and universities sometimes compute percentage on a subset: best five subjects, compulsory subjects only, or excluding an additional subject. The formula does not change, but the totals do. If a rule says best five of six, sum the best five obtained and their maxima, and state the basis when you report the percentage.',
        'Grace marks raise the obtained total only if the board adds them to the subject mark; condonation that merely declares a pass may leave the printed marks unchanged. Copy obtained and maximum figures exactly as printed on the marksheet rather than reconstructing them from memory, and if the marksheet itself prints a percentage, that printed figure is the official one.',
      ]},
      { heading: 'Percentage, grade and CGPA are different languages', paragraphs: [
        'A percentage measures marks earned. A letter grade compresses a percentage into a band. CGPA averages grade points across credits. Converting between them always needs a stated rule: the common CGPA × 9.5 estimate, a university formula, or a board table. Without the rule, a converted figure is an estimate and should be labelled one.',
        'If a form asks for percentage and your institution awards CGPA, use the institution’s conversion if it publishes one. Our [CGPA to percentage guide](/blog/converting-cgpa-to-percentage/) compares the common formulas, and the [percentage to letter grade guide](/blog/percentage-to-letter-grade-guide/) covers the banding step.',
      ]},
      { heading: 'Common mistakes with marks percentages', paragraphs: [
        'Dividing by the wrong total is first: using 500 when the paper was out of 600, or forgetting practical marks in either total. Averaging subject percentages with unequal maxima is second. Third is rounding intermediate steps, which quietly moves borderline results across division lines.',
        'Finally, check whether internal assessment, practicals or viva marks belong in both totals. A theory-only percentage and an overall percentage are both legitimate numbers, but they are not interchangeable on an application form. Name which one you are reporting.',
      ]},
    ],
    table: { heading: 'Aggregate percentage from a three-subject marksheet', intro: 'Add obtained marks and maximum marks separately, then divide once.', columns: ['Subject', 'Obtained', 'Maximum', 'Subject %'], rows: [['Subject A', '85', '100', '85%'], ['Subject B', '132', '200', '66%'], ['Subject C', '64', '100', '64%'], ['Aggregate', '281', '400', '70.25%']] },
    example: { heading: 'Worked example: one total', scenario: 'A student scores 437 marks out of a maximum of 600.', rows: [{ label: 'Division', value: '437 ÷ 600 = 0.72833…' }, { label: 'Percentage', value: '0.72833… × 100 = 72.83%' }], takeaway: 'One division, one multiplication, rounding only at the very end.' },
    faqs: [
      { question: 'What is the formula for percentage from marks?', answer: 'Percentage = (marks obtained ÷ maximum marks) × 100. For several subjects, sum obtained marks and maximum marks first, then apply the formula once.' },
      { question: 'Can I average my subject percentages?', answer: 'Only if every subject has the same maximum marks. With unequal maxima, averaging percentages weights small subjects too heavily; use the aggregate method instead.' },
      { question: 'How do I calculate percentage for best five subjects?', answer: 'Add the obtained marks of the best five and their maximum marks, then divide and multiply by 100. Mention the best-five basis when reporting the result.' },
      { question: 'Do grace marks count in the percentage?', answer: 'Only if the board adds them to the printed subject marks. If grace merely declares a pass without changing marks, the percentage uses the printed figures.' },
      { question: 'How many decimals should a marks percentage have?', answer: 'Two decimals is common; follow the form or marksheet convention. Never round before the final step.' },
      { question: 'Is 72.83% a first division?', answer: 'Division boundaries are set by the board or university; 60% is a common first-division threshold in South Asian systems, but your institution’s rule decides.' },
    ],
    related: [rel('/percentage-calculator/', 'Percentage calculator', 'Any obtained and maximum marks.'), rel('/blog/converting-cgpa-to-percentage/', 'Converting CGPA to percentage', 'Which formula, and when it is official.'), rel('/cgpa-to-percentage-calculator/', 'CGPA to percentage calculator', 'Both common estimates side by side.'), rel('/blog/percentage-to-letter-grade-guide/', 'Percentage to letter grade', 'How percentages become letters.'), rel('/grade-calculator/', 'Grade calculator', 'Weighted categories without the trap.')],
  });
}

export function buildSgpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-sgpa',
    navLabel: 'How to calculate SGPA',
    h1: 'How to Calculate SGPA: Grade Points, Credits and One Semester',
    title: 'How to Calculate SGPA Step by Step',
    metaDescription: 'SGPA is total credit points divided by total credits for one semester. A step-by-step method with a grade-point table and a fully worked semester.',
    badge: 'SGPA guide',
    intro: 'SGPA is the credit-weighted average of one semester: multiply each subject’s grade point by its credits, add those credit points, and divide by the semester’s total credits. It describes a single term only. CGPA then combines every semester the same way. This guide builds an SGPA from subject level, explains the grade-point table behind it, and flags the rules that make two universities compute the same marks differently.',
    keywords: ['how to calculate sgpa', 'sgpa formula', 'semester grade point average', 'sgpa calculator credits'],
    featureList: ['Subject-level step-by-step method', 'Grade-point table explained', 'Fully worked semester example', 'Backlog and audit-course rules'],
    sections: [
      { heading: 'The three ingredients: grade, grade point, credits', paragraphs: [
        'Each subject contributes three numbers: the letter grade you earned, the grade point your university assigns to that letter, and the subject’s credits. On a common 10-point scale, A+ or O may be 10, A 9, B+ 8, B 7, C 6, P 5 and F 0, but the exact table is institutional. Some universities use 4.0-scale points instead; the arithmetic is unchanged.',
        'Credit points for a subject are grade point × credits. A 4-credit subject therefore matters twice as much as a 2-credit subject with the same grade. That weighting is deliberate: credits represent the academic load of the subject, so the semester average should reflect where the load actually sat.',
      ]},
      { heading: 'Step by step through one semester', paragraphs: [
        'Suppose four subjects: grade point 10 in a 4-credit subject, 8 in a 3-credit subject, 9 in a 3-credit subject and 7 in a 2-credit subject. Credit points are 40, 24, 27 and 14. Their sum is 105, and total credits are 12.',
        'SGPA = 105 ÷ 12 = 8.75. The plain average of grade points (10 + 8 + 9 + 7) ÷ 4 = 8.5 understates the semester because the best grade sat in the heaviest subject. Whenever credits differ, the weighted result is the SGPA; the plain average is only a rough guess. The [semester GPA calculator](/semester-gpa-calculator/) does this weighting for any scale.',
      ]},
      { heading: 'Where grade points come from: marks bands', paragraphs: [
        'Behind the letter sits a marks band. A university might award grade point 10 for 90–100, 9 for 80–89, 8 for 70–79 and so on, sometimes with relative grading where bands shift with class performance. Two students with identical marks at different universities can receive different grade points, and therefore different SGPAs, without either university being wrong.',
        'That is why an SGPA should travel with its scale and institution. An 8.75 on a 10-point scale and a 3.5 on a 4-point scale may describe similar performance, but neither converts into the other by a universal law. If you must estimate across scales, label it an estimate, as our [GPA to CGPA guide](/blog/gpa-to-cgpa/) explains.',
      ]},
      { heading: 'Failed, audit and non-credit subjects', paragraphs: [
        'A failed subject usually contributes grade point 0 with its credits still in the denominator for that semester, which is why one backlog drags SGPA hard. When the subject is later cleared, universities differ: some replace the grade in the cumulative record, some keep both attempts. The semester SGPA printed at the time often stays as first computed.',
        'Audit and non-credit subjects are commonly excluded from both numerator and denominator. Pass/fail subjects may be excluded too, or counted at a fixed point. Before recomputing an SGPA to check a marksheet, confirm which subjects the university counted; a mismatch there explains most disagreements.',
      ]},
      { heading: 'SGPA, CGPA and percentage in one picture', paragraphs: [
        'SGPA covers one semester, CGPA covers the whole program so far, and percentage covers marks. To combine SGPAs into CGPA, weight each SGPA by its semester credits — the method in our [CGPA from SGPA guide](/blog/how-to-calculate-cgpa-from-sgpa/). To express CGPA as a percentage, apply your university’s conversion rule rather than a generic multiplier.',
        'Keeping the three apart prevents the commonest form-filling error: writing a semester SGPA where cumulative CGPA is asked, or converting with × 9.5 when the institution publishes a different formula. Each number is honest only with its label and scale attached.',
      ]},
      { heading: 'Common mistakes when calculating SGPA', paragraphs: [
        'Averaging grade points without credits, using the wrong grade-point table for your university, and including audit subjects in the denominator are the three frequent errors. A fourth is rounding each subject’s credit points before summing; credit points are usually whole or simple decimals, so keep them exact.',
        'Finally, do not back-calculate SGPA from a percentage. Marks bands compress information: 91 and 99 may both be grade point 10. Once marks become grade points, the original percentage cannot be recovered from the SGPA alone.',
      ]},
    ],
    table: { heading: 'One semester, subject by subject', intro: 'Credit points are grade point × credits; SGPA is their sum divided by total credits.', columns: ['Subject', 'Grade point', 'Credits', 'Credit points'], rows: [['Subject 1', '10', '4', '40'], ['Subject 2', '8', '3', '24'], ['Subject 3', '9', '3', '27'], ['Subject 4', '7', '2', '14'], ['Semester total', '—', '12', '105 → SGPA 8.75']] },
    example: { heading: 'Worked example: the weighted semester', scenario: 'Grade points 10, 8, 9 and 7 in subjects worth 4, 3, 3 and 2 credits.', rows: [{ label: 'Credit points', value: '40 + 24 + 27 + 14 = 105' }, { label: 'Total credits', value: '12' }, { label: 'SGPA', value: '105 ÷ 12 = 8.75' }], takeaway: 'The plain average of grade points would be 8.5; credits move the honest answer to 8.75.' },
    faqs: [
      { question: 'What is the formula for SGPA?', answer: 'SGPA = sum of (grade point × credits) for all counted subjects, divided by the total counted credits of that semester.' },
      { question: 'What is the difference between SGPA and CGPA?', answer: 'SGPA covers one semester; CGPA covers all semesters completed so far, weighting each semester by its credits.' },
      { question: 'Is 8.75 a good SGPA?', answer: 'On a 10-point scale, 8.75 is a strong semester, roughly in the A band of many universities. Exact division or class labels depend on your institution’s rules.' },
      { question: 'How does a backlog affect SGPA?', answer: 'Usually the failed subject adds grade point 0 while its credits remain in the denominator, pulling SGPA down. Later clearance rules vary by university.' },
      { question: 'Can I calculate SGPA from percentage?', answer: 'Not reliably. You need subject grades, grade points and credits; a single percentage has lost the banding and weighting information.' },
      { question: 'Do lab subjects count in SGPA?', answer: 'Yes, if they carry credits and a grade point. Their smaller credit value simply gives them proportionally smaller weight.' },
    ],
    related: [rel('/semester-gpa-calculator/', 'Semester GPA calculator', 'Weighted SGPA for any scale.'), rel('/blog/how-to-calculate-cgpa-from-sgpa/', 'CGPA from SGPA', 'Combine semesters correctly.'), rel('/blog/what-is-cgpa/', 'What is CGPA?', 'Definitions and scales.'), rel('/gpa-calculator/', 'GPA calculator', 'Semester and cumulative GPA together.'), rel('/blog/how-to-improve-cgpa/', 'How to improve CGPA', 'Plan the next semester with math.')],
  });
}

export function buildConvertingCgpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/converting-cgpa-to-percentage',
    navLabel: 'Converting CGPA to percentage',
    h1: 'Converting CGPA to Percentage: Which Formula Should You Use?',
    title: 'Converting CGPA to Percentage: Formula Guide',
    metaDescription: 'Convert CGPA to percentage with the right formula: CGPA × 9.5, (CGPA − 0.75) × 10, or your university rule. Examples show why the choice matters.',
    badge: 'CGPA guide',
    intro: 'There is no single universal formula for converting CGPA to percentage. The two common estimates are percentage = CGPA × 9.5 and percentage = (CGPA − 0.75) × 10, and they can differ by several points for the same CGPA. The correct choice is the one your university, board or application portal specifies. This guide compares the formulas on the same numbers so you can see the gap and choose honestly.',
    keywords: ['converting cgpa to percentage', 'cgpa to percentage formula', 'cgpa x 9.5', 'cgpa percentage conversion'],
    featureList: ['Both common formulas compared', 'Same CGPA, different percentages', 'When a conversion is official', 'What to write on application forms'],
    sections: [
      { heading: 'Why conversion needs a rule at all', paragraphs: [
        'CGPA averages grade points, and grade points come from marks bands. A student with 91% and a student with 99% may both hold grade point 10, so the original percentage is lost inside the CGPA. Any conversion back is therefore an estimate built on an assumed relationship between bands and marks — unless the institution itself defines the conversion, in which case it is official by definition.',
        'That distinction is the whole game. An estimate is fine for planning and rough comparison. For admission, employment or a scholarship form, only the institution’s published formula, or the formula named by the receiving portal, carries authority. Writing an estimated percentage without naming the formula invites a mismatch at document verification.',
      ]},
      { heading: 'Formula one: CGPA × 9.5', paragraphs: [
        'The best-known multiplier is 9.5, popularised by CBSE for its 10-point CGPA, where the board defined percentage as CGPA × 9.5. Many universities and employers in India adopted the same convention. Under it, CGPA 8.4 becomes 79.8%, CGPA 7.5 becomes 71.25% and CGPA 9.0 becomes 85.5%.',
        'Notice the ceiling: a perfect 10.0 CGPA converts to 95%, not 100%. That is not an error; it reflects the banding assumption that grade point 10 represents roughly the 91–100 band, whose midpoint sits near 95. If your university uses × 9.5, a 95% equivalent for a perfect record is simply how the rule reads.',
      ]},
      { heading: 'Formula two: (CGPA − 0.75) × 10', paragraphs: [
        'Several universities define percentage as (CGPA − 0.75) × 10. For CGPA 8.4 that gives 76.5%, which is 3.3 points below the × 9.5 result. For CGPA 7.5 it gives 67.5% against 71.25%, and for CGPA 9.0 it gives 82.5% against 85.5%. The gap narrows as CGPA rises but never disappears below a perfect score.',
        'A third, cruder estimate multiplies by 10, turning 8.4 into 84%. It assumes grade points are percentages in disguise, which banding contradicts, so it usually overstates. Some institutions do publish × 10 or piecewise formulas with different multipliers per CGPA range; those are official for their students regardless of what generic calculators assume.',
      ]},
      { heading: 'How to choose: a decision order', paragraphs: [
        'First, check your marksheet or transcript; many print the equivalent percentage or the formula. Second, check the university ordinance or examination manual. Third, check the receiving side: application portals often state the conversion they accept, and some ask for CGPA and scale instead of a percentage at all. Only when all three are silent should you fall back on a common estimate, labelled as one.',
        'Our [CGPA to percentage calculator](/cgpa-to-percentage-calculator/) shows the × 9.5 and (CGPA − 0.75) × 10 results side by side, and the university pages linked from it give institution-specific rules where verified. The companion [conversion guide](/blog/cgpa-to-percentage-conversion-guide/) provides a ready-reckoner table for both formulas.',
      ]},
      { heading: 'What to write on forms, honestly', paragraphs: [
        'If the form has a CGPA field, enter CGPA and its scale and skip conversion entirely. If it demands a percentage, enter the figure from your institution’s formula and, where a remarks field exists, name the formula. If you must estimate, × 9.5 is the most widely recognised convention for 10-point CGPA, but keep a note of how you derived it.',
        'Never convert twice: do not turn CGPA into percentage with one formula and then feed that percentage into another conversion. And do not round the CGPA before converting; CGPA 8.44 × 9.5 = 80.18%, while rounding to 8.4 first gives 79.8%, a self-inflicted loss.',
      ]},
      { heading: 'Common conversion mistakes', paragraphs: [
        'Using × 9.5 for a 4.0-scale GPA, mixing SGPA into a CGPA conversion, and copying a formula from another university’s page are the frequent errors. A subtler one is converting a CGPA that itself was estimated from SGPAs without credits; errors compound quietly.',
        'Finally, remember that percentage equivalents do not create divisions. Whether 79.8% is first division with distinction or merely first division is set by institutional thresholds, not by the multiplier you chose.',
      ]},
    ],
    table: { heading: 'Same CGPA under three formulas', intro: 'Estimates only; your university or portal rule decides which column is official for you.', columns: ['CGPA', '× 9.5', '(CGPA − 0.75) × 10', '× 10'], rows: [['7.0', '66.5%', '62.5%', '70%'], ['7.5', '71.25%', '67.5%', '75%'], ['8.0', '76%', '72.5%', '80%'], ['8.4', '79.8%', '76.5%', '84%'], ['9.0', '85.5%', '82.5%', '90%'], ['10.0', '95%', '92.5%', '100%']] },
    example: { heading: 'Worked example: CGPA 8.4 three ways', scenario: 'One CGPA, three published-style formulas.', rows: [{ label: 'CGPA × 9.5', value: '79.8%' }, { label: '(CGPA − 0.75) × 10', value: '76.5%' }, { label: 'CGPA × 10', value: '84%' }], takeaway: 'A 7.5-point spread from formula choice alone — which is why the named rule matters more than the arithmetic.' },
    faqs: [
      { question: 'What is the correct formula to convert CGPA to percentage?', answer: 'The one your university, board or receiving portal specifies. Common estimates are CGPA × 9.5 and (CGPA − 0.75) × 10; neither is universal.' },
      { question: 'Why does CGPA × 9.5 give 95% for a perfect 10?', answer: 'Because grade point 10 usually represents a marks band such as 91–100, and 95 is near that band’s midpoint. The multiplier encodes the banding assumption.' },
      { question: 'What is 8.4 CGPA in percentage?', answer: 'By × 9.5 it is 79.8%; by (CGPA − 0.75) × 10 it is 76.5%. Use the formula your institution publishes.' },
      { question: 'Can I convert SGPA to percentage the same way?', answer: 'The same formulas are often applied to SGPA for a semester estimate, but official semester percentages come from marks or the university rule.' },
      { question: 'My portal asks for percentage but my degree shows CGPA. What do I enter?', answer: 'Enter the percentage from your university’s conversion if published; otherwise use the portal’s stated formula, commonly × 9.5, and note the basis if asked.' },
      { question: 'Is CGPA × 10 ever correct?', answer: 'Only if your institution defines it that way. As a generic estimate it usually overstates because it ignores grade banding.' },
    ],
    related: [rel('/cgpa-to-percentage-calculator/', 'CGPA to percentage calculator', 'Both estimates, clearly labelled.'), rel('/blog/cgpa-to-percentage-conversion-guide/', 'Conversion ready-reckoner', 'Table for CGPA 6.0 to 10.0.'), rel('/blog/how-to-calculate-percentage-from-marks/', 'Percentage from marks', 'When you have the actual marks.'), rel('/blog/what-is-cgpa/', 'What is CGPA?', 'Scales and definitions first.'), rel('/gpa-converter/', 'GPA converter', 'Between GPA scales, with warnings.')],
  });
}

export function buildCgpaConversionGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/cgpa-to-percentage-conversion-guide',
    navLabel: 'CGPA conversion table',
    h1: 'CGPA to Percentage Conversion Guide: Ready-Reckoner Table and Rules',
    title: 'CGPA to Percentage Conversion Table & Guide',
    metaDescription: 'A CGPA to percentage conversion table for 6.0–10.0 under × 9.5 and (CGPA − 0.75) × 10, with guidance on official university formulas.',
    badge: 'CGPA guide',
    intro: 'This is the reference table for CGPA to percentage conversion: every CGPA from 6.0 to 10.0 under the two common formulas, CGPA × 9.5 and (CGPA − 0.75) × 10. Use it for quick estimates and planning. For anything official, the table does not replace your university’s published conversion — check the marksheet first, then the ordinance, then the receiving portal’s stated rule.',
    keywords: ['cgpa to percentage conversion guide', 'cgpa percentage table', 'cgpa 8.5 percentage', 'cgpa conversion chart'],
    featureList: ['Full 6.0–10.0 conversion table', 'Both common formulas side by side', 'Official vs estimated figures', 'Division thresholds warning'],
    sections: [
      { heading: 'How to read this table', paragraphs: [
        'Find your CGPA in the first column and read across. The × 9.5 column follows the convention CBSE defined for its 10-point CGPA and many institutions adopted. The (CGPA − 0.75) × 10 column follows a formula several universities publish in their ordinances. The difference between columns is typically three to four percentage points, which is why picking the wrong column can move a result across a cutoff.',
        'Values between table rows scale linearly within each formula, so CGPA 8.35 under × 9.5 is 79.325%, reported as 79.33% or 79.3% depending on required precision. The [CGPA to percentage calculator](/cgpa-to-percentage-calculator/) handles any CGPA to two decimals and shows both formulas together.',
      ]},
      { heading: 'Which column is official for you?', paragraphs: [
        'A conversion is official only when an institution defines it. Your own university’s formula governs your transcript; a receiving university, employer or government portal may impose its own for screening. When the two differ, follow the instructions of the form in front of you and keep the basis documented.',
        'University-specific pages linked from our calculator give verified institution rules where we have them, including piecewise formulas that no single multiplier can reproduce. If your institution is not listed, the ordinance or examination cell is the source to trust — not a generic table, including this one.',
      ]},
      { heading: 'Why the columns differ: banding', paragraphs: [
        'Grade points compress marks bands, so converting back requires an assumption about where inside each band students sat. The × 9.5 rule assumes a perfect CGPA corresponds to about 95%. The (CGPA − 0.75) × 10 rule assumes a lower anchor, giving 92.5% for a perfect CGPA. Both are conventions, not measurements of your actual marks.',
        'If your institution awards marks alongside grades, the true percentage is simply total obtained divided by total maximum, as our [percentage from marks guide](/blog/how-to-calculate-percentage-from-marks/) shows. That figure, when available and certified, beats every conversion table.',
      ]},
      { heading: 'Divisions, classes and cutoffs', paragraphs: [
        'First division, distinction and class labels attach to thresholds set by each institution, often on CGPA directly rather than on a converted percentage. A CGPA of 8.5 might be first class with distinction at one university and plain first class at another. Converting to percentage first and then applying another institution’s division table stacks two foreign rules on your record.',
        'For cutoffs in job or admission notices, read whether the notice speaks in CGPA, percentage or both, and whether it names a conversion. Notices that accept either usually state the equivalence they will use; that statement, not this guide, decides borderline cases.',
      ]},
      { heading: 'Worked readings from the table', paragraphs: [
        'CGPA 7.6 reads 72.2% under × 9.5 and 68.5% under (CGPA − 0.75) × 10. A student near a 70% eligibility line passes under one column and fails under the other, which is precisely why the named rule must be settled before the number is quoted. CGPA 9.2 reads 87.4% and 84.5% respectively.',
        'When you quote a converted figure in a CV or application, a short basis note — “CGPA 8.5/10 (≈80.75% by × 9.5)” — keeps the estimate honest and lets a verifier reproduce it. The companion article on [converting CGPA to percentage](/blog/converting-cgpa-to-percentage/) walks through the decision order in full.',
      ]},
      { heading: 'Limits of any conversion table', paragraphs: [
        'This table assumes a 10-point CGPA. It does not apply to 4.0-scale GPA, to SGPA of a single semester for official purposes, or to institutions with piecewise formulas. It also cannot recover subject-level performance; two students with the same CGPA may have very different marks profiles.',
        'Treat the table as a planning instrument: quick, transparent and labelled. The moment a number leaves your notebook and enters an official form, its authority must come from an institution, not from a ready-reckoner.',
      ]},
    ],
    table: { heading: 'CGPA to percentage ready-reckoner (10-point CGPA)', intro: 'Estimates under the two common formulas. Your university rule, where published, overrides both columns.', columns: ['CGPA', '× 9.5', '(CGPA − 0.75) × 10'], rows: [['6.0', '57%', '52.5%'], ['6.5', '61.75%', '57.5%'], ['7.0', '66.5%', '62.5%'], ['7.5', '71.25%', '67.5%'], ['8.0', '76%', '72.5%'], ['8.5', '80.75%', '77.5%'], ['9.0', '85.5%', '82.5%'], ['9.5', '90.25%', '87.5%'], ['10.0', '95%', '92.5%']] },
    example: { heading: 'Worked example: reading CGPA 8.5', scenario: 'A graduate with CGPA 8.5 needs a percentage for a form that names no formula.', rows: [{ label: 'By × 9.5', value: '80.75%' }, { label: 'By (CGPA − 0.75) × 10', value: '77.5%' }, { label: 'Honest entry', value: 'CGPA 8.5/10, ≈80.75% by × 9.5' }], takeaway: 'Quote the CGPA with its scale and name the multiplier behind any percentage.' },
    faqs: [
      { question: 'What is 8.5 CGPA in percentage?', answer: '80.75% by CGPA × 9.5, or 77.5% by (CGPA − 0.75) × 10. Your university’s published formula decides which is official.' },
      { question: 'What is 7.5 CGPA in percentage?', answer: '71.25% by × 9.5 and 67.5% by (CGPA − 0.75) × 10.' },
      { question: 'Is 7.6 CGPA first class?', answer: 'It depends on your university. Under × 9.5, 7.6 converts to 72.2%; class labels follow institutional CGPA thresholds, not a generic table.' },
      { question: 'Why is there no 100% in the table?', answer: 'Grade point 10 represents a marks band, not perfect marks, so both common formulas anchor a perfect CGPA below 100%.' },
      { question: 'Can I use this table for a 4.0 GPA?', answer: 'No. The table is for 10-point CGPA. A 4.0 GPA needs its own institution rule or a clearly labelled scale estimate.' },
      { question: 'My university formula is piecewise. Which column applies?', answer: 'Neither. A piecewise institutional formula overrides generic multipliers; use it exactly as published.' },
    ],
    related: [rel('/cgpa-to-percentage-calculator/', 'CGPA to percentage calculator', 'Any CGPA, both formulas.'), rel('/blog/converting-cgpa-to-percentage/', 'Which formula to use', 'The decision order explained.'), rel('/blog/what-is-cgpa/', 'What is CGPA?', 'Definition and scales.'), rel('/blog/how-to-calculate-cgpa-from-sgpa/', 'CGPA from SGPA', 'Build the CGPA before converting it.'), rel('/percentage-calculator/', 'Percentage calculator', 'From actual marks, no estimate.')],
  });
}

export function buildGpaToCgpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/gpa-to-cgpa',
    navLabel: 'GPA to CGPA',
    h1: 'GPA to CGPA: Converting Between 4.0 and 10-Point Scales Honestly',
    title: 'GPA to CGPA Conversion: 4.0 to 10-Point Scale',
    metaDescription: 'GPA to CGPA has no universal formula. Learn the proportional estimate, its limits, and when only the institution can convert a 4.0 GPA to a 10-point CGPA.',
    badge: 'CGPA guide',
    intro: 'Converting GPA to CGPA — typically a 4.0-scale GPA into a 10-point CGPA — has no universal formula, because the two scales band marks differently and institutions define their own equivalences. The common proportional estimate multiplies GPA by 2.5, so 3.4 becomes 8.5. That is a planning estimate only. This guide shows the estimate, its limits, and what to do when an official equivalence is required.',
    keywords: ['gpa to cgpa', 'convert gpa to cgpa', '4.0 gpa to 10 point cgpa', 'gpa cgpa conversion'],
    featureList: ['Proportional estimate explained', 'Why no universal formula exists', 'Official equivalence routes', 'How to report both scales'],
    sections: [
      { heading: 'First, name the scales', paragraphs: [
        'GPA usually means a 4.0-scale average in North American systems, while CGPA in South Asian systems usually sits on a 10-point scale — but CGPA also exists on a 4.0 scale in Pakistan and elsewhere, where it is simply the cumulative GPA. Before converting anything, write down both scales: “3.4 on a 4.0 scale” and “8.5 on a 10-point scale” are complete statements; bare numbers are not.',
        'If both records already share a scale, no conversion is needed at all: a cumulative 3.4 is the CGPA. Conversion questions arise only when a form, employer or university thinks in the other scale, and that receiver’s rule is the one that will be applied to you.',
      ]},
      { heading: 'The proportional estimate: GPA × 2.5', paragraphs: [
        'The simplest estimate rescales by the ratio of ceilings: CGPA estimate = GPA ÷ 4.0 × 10 = GPA × 2.5. A 3.4 GPA estimates to 8.5, a 3.0 to 7.5, a 2.8 to 7.0 and a 3.8 to 9.5. It preserves relative position on the scale, which makes it reasonable for rough comparison and target setting.',
        'Its weakness is banding. On many 4.0 scales, A begins near 90–93% and earns 4.0, while on many 10-point scales grade point 10 begins near 90% and 9 covers the eighties. A transcript of straight As is 4.0 and also 10.0, which the proportion handles; a mixed transcript lands differently under each banding table, and the proportion cannot see that.',
      ]},
      { heading: 'Why institutions refuse a single formula', paragraphs: [
        'Universities that evaluate foreign transcripts typically convert course by course using their own grade tables, sometimes through credential-evaluation services. They consider credit hours, course level and the grading scale printed on the transcript. A single multiplier applied to the headline GPA discards all of that, which is why official equivalences are rarely a clean × 2.5.',
        'The same caution runs in reverse. Turning a 10-point CGPA into a 4.0 GPA by dividing by 2.5 gives an estimate for planning applications, but an admissions office will recalculate from the transcript. Our [GPA converter](/gpa-converter/) labels its outputs as estimates for exactly this reason.',
      ]},
      { heading: 'A worked comparison', paragraphs: [
        'Student A holds GPA 3.4 on a 4.0 scale; the proportional estimate is CGPA 8.5. Student B holds CGPA 8.5 on a 10-point scale from an institution whose grade point 9 band starts at 85%. On paper the estimates tie, yet their underlying marks profiles may differ by several percentage points. The estimate is a conversation starter, not a verdict.',
        'If a cutoff matters — say a job notice demanding CGPA 8.0 or equivalent — the notice or the employer decides what counts as equivalent. Ask, or follow the notice’s stated conversion, rather than self-certifying with × 2.5. The [GPA scale guide](/blog/gpa-scale-explained/) explains the 4.0 side of the comparison in detail.',
      ]},
      { heading: 'How to report GPA and CGPA together', paragraphs: [
        'On a CV, report the figure your institution awarded, with scale and institution: “CGPA 8.5/10, XYZ University” or “GPA 3.4/4.0, ABC College”. If the audience thinks in the other scale, add a clearly marked estimate in parentheses. That format is transparent, reproducible and safe at verification.',
        'Never report only the converted number. A verifier comparing your CV with the transcript should find the original figure first and the estimate second, with the method named. Anything else reads as inflation even when the arithmetic was innocent.',
      ]},
      { heading: 'Common GPA-to-CGPA mistakes', paragraphs: [
        'Applying × 9.5 to a 4.0 GPA, converting a semester GPA as if it were cumulative, and chaining conversions — GPA to CGPA estimate, then CGPA estimate to percentage — are the standard errors. Each step adds assumption on assumption until the final number means very little.',
        'Also watch weighted GPA. A weighted 4.6 on a 5.0 high-school scale is not a 4.0-scale GPA and must not enter the × 2.5 estimate. Convert from the unweighted figure, or report weighted and unweighted separately as our [weighted vs unweighted guide](/weighted-vs-unweighted-gpa/) recommends.',
      ]},
    ],
    table: { heading: 'Proportional estimate: 4.0 GPA to 10-point CGPA', intro: 'Estimate only (GPA × 2.5). Official equivalence is set by the receiving institution.', columns: ['GPA (4.0)', 'CGPA estimate (10-point)', 'Plain reading'], rows: [['4.0', '10.0', 'Perfect on both scales'], ['3.8', '9.5', 'Excellent'], ['3.5', '8.75', 'Strong'], ['3.4', '8.5', 'Strong'], ['3.0', '7.5', 'Solid B average'], ['2.5', '6.25', 'Mixed record']] },
    example: { heading: 'Worked example: GPA 3.4', scenario: 'A graduate with GPA 3.4 on a 4.0 scale estimates a 10-point equivalent.', rows: [{ label: 'Proportion', value: '3.4 ÷ 4.0 × 10' }, { label: 'CGPA estimate', value: '8.5 on a 10-point scale' }, { label: 'Honest reporting', value: 'GPA 3.4/4.0 (≈8.5/10 proportional estimate)' }], takeaway: 'The estimate helps planning; the transcript figure remains the official one.' },
    faqs: [
      { question: 'How do I convert GPA to CGPA?', answer: 'For an estimate, multiply a 4.0-scale GPA by 2.5. For anything official, the receiving institution converts from your transcript using its own tables.' },
      { question: 'What is 3.5 GPA in CGPA?', answer: 'Proportionally, 3.5 × 2.5 = 8.75 on a 10-point scale. Treat it as an estimate, not an official equivalence.' },
      { question: 'Is CGPA the same as GPA?', answer: 'CGPA is cumulative across all terms; GPA may describe one term or the cumulative record depending on context. Scales also differ by country and institution.' },
      { question: 'Can I convert CGPA back to GPA by dividing by 2.5?', answer: 'As an estimate, yes: CGPA 8.5 estimates to GPA 3.4. Admissions offices will still recalculate from the transcript.' },
      { question: 'Why do universities not accept × 2.5?', answer: 'Because grade banding, credits and course levels differ between systems. Course-by-course evaluation preserves information a headline multiplier destroys.' },
      { question: 'What should I write on a CV?', answer: 'The awarded figure with its scale and institution first, then any estimate in parentheses with the method named.' },
    ],
    related: [rel('/gpa-converter/', 'GPA converter', 'Scale estimates, clearly labelled.'), rel('/blog/gpa-scale-explained/', 'GPA scale explained', 'The 4.0 scale in full.'), rel('/blog/what-is-cgpa/', 'What is CGPA?', 'The 10-point side defined.'), rel('/blog/converting-cgpa-to-percentage/', 'CGPA to percentage', 'The next conversion, done carefully.'), rel('/weighted-vs-unweighted-gpa/', 'Weighted vs unweighted GPA', 'Which GPA enters a conversion.')],
  });
}

export function buildSgpaToCgpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/sgpa-to-cgpa-conversion',
    navLabel: 'SGPA to CGPA',
    h1: 'SGPA to CGPA Conversion: Why Credits, Not a Table, Do the Work',
    title: 'SGPA to CGPA Conversion Explained',
    metaDescription: 'There is no SGPA to CGPA conversion table: CGPA is the credit-weighted average of all semester SGPAs. See when averaging works and when it fails.',
    badge: 'CGPA guide',
    intro: 'SGPA to CGPA “conversion” is not a table lookup. CGPA is the credit-weighted average of every semester SGPA: multiply each SGPA by its semester credits, add, and divide by total credits. A single SGPA cannot convert into a CGPA at all, because CGPA also depends on every other semester and how many credits each carried. This guide explains the relationship and the equal-credit shortcut.',
    keywords: ['sgpa to cgpa conversion', 'convert sgpa to cgpa', 'sgpa cgpa difference', 'all semester cgpa'],
    featureList: ['Why no conversion table exists', 'Equal-credit shortcut and its limits', 'Unequal credits worked example', 'Running CGPA each semester'],
    sections: [
      { heading: 'Two averages, two scopes', paragraphs: [
        'SGPA summarises one semester. CGPA summarises the whole program up to now. Because CGPA contains the current SGPA plus all previous semesters, knowing one SGPA tells you almost nothing about the CGPA: a student with SGPA 9.0 this term might hold CGPA 7.4 after weak early semesters, or 9.1 after strong ones.',
        'Any website offering to convert a lone SGPA into CGPA is guessing. The honest inputs are the full list of semester SGPAs with their credits, or subject-level grade points and credits for the entire record. Our [CGPA from SGPA guide](/blog/how-to-calculate-cgpa-from-sgpa/) gives the full method; this article focuses on the conversion misconception itself.',
      ]},
      { heading: 'The actual relationship', paragraphs: [
        'CGPA = (SGPA₁ × Credits₁ + SGPA₂ × Credits₂ + …) ÷ total credits. Each semester votes in proportion to its credit load. Early semesters therefore never disappear; they are diluted as total credits grow, which is why CGPA moves slowly in later years and quickly in the first year.',
        'A running CGPA can be updated without the full history if you know the previous CGPA and the credits behind it: new CGPA = (old CGPA × old credits + new SGPA × new credits) ÷ (old + new credits). Use unrounded values where possible, because chaining rounded CGPAs drifts by hundredths over several semesters.',
      ]},
      { heading: 'When averaging SGPAs works', paragraphs: [
        'If every semester carries identical counted credits, the weighted formula reduces to a plain average of SGPAs. Semesters of 24 credits each with SGPAs 8.0, 8.4, 8.8 and 8.4 give CGPA 8.4 either way. Many programs are designed with near-equal semester loads, so students often believe averaging is the rule.',
        'The shortcut breaks with electives dropped, subjects repeated, semesters split for internships, or credit loads that genuinely vary by year. Before trusting an average, compare semester credit totals on your marksheets; if they differ, weight them. The [cumulative GPA calculator](/cumulative-gpa-calculator/) accepts each term with its credits.',
      ]},
      { heading: 'Unequal credits: a worked contrast', paragraphs: [
        'Take SGPA 8.0 over 30 credits and SGPA 9.0 over 10 credits. The plain average is 8.5, which flatters the record. Weighted: (8.0 × 30 + 9.0 × 10) ÷ 40 = 330 ÷ 40 = 8.25. The strong semester was small, so it lifts the CGPA by only a quarter point above the heavy semester.',
        'Reverse the loads — 9.0 over 30 credits and 8.0 over 10 — and CGPA becomes 8.75. Same two SGPAs, three different answers depending on credits: 8.25, 8.5 or 8.75. That spread is the proof that credits, not a conversion table, determine CGPA.',
      ]},
      { heading: 'Backlogs, repeats and excluded subjects', paragraphs: [
        'When a subject is repeated, institutions differ on whether the new grade replaces the old in CGPA, both attempts count, or credits count once with the better grade. The semester SGPA printed originally may remain unchanged even when the cumulative record is revised. Recomputing CGPA from SGPAs alone cannot reproduce those policies.',
        'Audit, non-credit and some pass/fail subjects are excluded from both SGPA and CGPA at many institutions. If your recomputed CGPA disagrees with the transcript, compare counted credits semester by semester before assuming an error; the examination cell can state the exact rule.',
      ]},
      { heading: 'Common SGPA-to-CGPA mistakes', paragraphs: [
        'Converting one SGPA into a CGPA, averaging unequal semesters, and applying percentage multipliers to SGPA and calling the result CGPA are the recurring errors. Another is mixing scales: a 4.0-scale term GPA cannot enter a 10-point CGPA average without an institutional equivalence.',
        'Keep a simple running table — semester, SGPA, counted credits, credit points — and CGPA is always one division away. That table also powers honest planning: it shows exactly how much a future semester can move the cumulative figure.',
      ]},
    ],
    table: { heading: 'Same SGPAs, different credits, different CGPA', intro: 'Credits decide the weight of each semester in the cumulative average.', columns: ['Scenario', 'Semester SGPAs', 'Credits', 'CGPA'], rows: [['Equal loads', '8.0 and 9.0', '20 and 20', '8.50'], ['Strong semester small', '8.0 and 9.0', '30 and 10', '8.25'], ['Strong semester large', '9.0 and 8.0', '30 and 10', '8.75']] },
    example: { heading: 'Worked example: updating a running CGPA', scenario: 'CGPA 8.25 over 40 credits, then a new semester SGPA 9.0 over 20 credits.', rows: [{ label: 'Old credit points', value: '8.25 × 40 = 330' }, { label: 'New credit points', value: '9.0 × 20 = 180' }, { label: 'New CGPA', value: '510 ÷ 60 = 8.50' }], takeaway: 'Previous CGPA plus its credits is enough to update the record — no table required.' },
    faqs: [
      { question: 'Can I convert my SGPA to CGPA directly?', answer: 'No. CGPA depends on all semesters and their credits. One SGPA alone cannot determine it.' },
      { question: 'How do I get CGPA from all my SGPAs?', answer: 'Multiply each SGPA by its semester credits, add the products, and divide by total credits. Averaging SGPAs works only with equal semester credits.' },
      { question: 'Is CGPA just the average of SGPAs?', answer: 'Only when every semester has the same counted credits. Otherwise it is a credit-weighted average, which can differ noticeably.' },
      { question: 'Why did my CGPA move so little after a great semester?', answer: 'Because many credits already sit in the denominator. The new semester votes in proportion to its share of total credits.' },
      { question: 'Does a backlog semester count in CGPA?', answer: 'Its credits and grade points enter under your university’s repeat policy, which may replace, average or retain attempts. Check the ordinance.' },
      { question: 'SGPA 9.0 this semester — what is my CGPA?', answer: 'It cannot be known from that alone. Combine it with previous semesters and credits using the weighted formula.' },
    ],
    related: [rel('/blog/how-to-calculate-cgpa-from-sgpa/', 'CGPA from SGPA', 'The full weighted method.'), rel('/blog/how-to-calculate-sgpa/', 'How to calculate SGPA', 'Build one semester correctly.'), rel('/cumulative-gpa-calculator/', 'Cumulative GPA calculator', 'Combine terms with credits.'), rel('/blog/how-to-improve-cgpa/', 'How to improve CGPA', 'What future semesters can change.'), rel('/blog/what-is-cgpa/', 'What is CGPA?', 'Definitions before conversions.')],
  });
}

export function buildWhatIsCgpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/what-is-cgpa',
    navLabel: 'What is CGPA?',
    h1: 'What Is CGPA? Cumulative Grade Point Average, Scales and Meaning',
    title: 'What Is CGPA? Meaning, Scales & Examples',
    metaDescription: 'CGPA is the cumulative grade point average across all semesters, weighted by credits. Learn the 10-point and 4.0 scales, and how CGPA differs from SGPA.',
    badge: 'CGPA guide',
    intro: 'CGPA — cumulative grade point average — is the credit-weighted average of grade points across every semester of a program completed so far. It is most often reported on a 10-point scale in India and a 4.0 scale in Pakistan and North America. Unlike SGPA, which covers one semester, CGPA is the running record of the whole degree, and it moves more slowly as credits accumulate.',
    keywords: ['what is cgpa', 'cgpa meaning', 'cumulative grade point average', 'cgpa full form'],
    featureList: ['Plain definition with example', '10-point vs 4.0 scales', 'CGPA vs SGPA vs percentage', 'What counts as a good CGPA'],
    sections: [
      { heading: 'The definition, unpacked', paragraphs: [
        'Each subject earns a letter grade, each letter carries grade points, and each subject carries credits reflecting its load. Multiply grade points by credits for every counted subject in every completed semester, add those credit points, and divide by total counted credits. The result is the CGPA.',
        'Because credits weight the average, a 4-credit core subject influences CGPA twice as much as a 2-credit elective with the same grade. CGPA therefore answers a precise question: across the whole record so far, weighted by academic load, what grade point did the student average?',
      ]},
      { heading: 'Scales: 10-point, 4.0 and others', paragraphs: [
        'Indian universities commonly use a 10-point scale where the top grade point is 10. Pakistani universities and North American institutions commonly use a 4.0 scale, where CGPA is simply cumulative GPA. Some systems use 5.0 or other ceilings. The scale is part of the number: CGPA 3.4 is strong on a 4.0 scale and weak on a 10-point scale.',
        'Grade-point tables also differ inside a scale. One university may award 10 for 90–100 marks and 9 for 80–89; another may grade relatively, shifting bands with class performance. Always read CGPA with its institution and scale attached, as our [GPA to CGPA guide](/blog/gpa-to-cgpa/) explains for cross-scale comparisons.',
      ]},
      { heading: 'CGPA vs SGPA vs GPA vs percentage', paragraphs: [
        'SGPA covers one semester; CGPA covers all completed semesters. GPA may mean either a term average or the cumulative average depending on country and institution, which is why transcripts specify. Percentage measures marks directly: obtained divided by maximum, times 100.',
        'These numbers are related but not interchangeable. CGPA is built from banded grade points, so converting it to percentage needs an institutional formula such as × 9.5; the original marks percentage cannot be recovered exactly. Our [conversion guide](/blog/converting-cgpa-to-percentage/) compares the common formulas and their authority.',
      ]},
      { heading: 'A small record, computed', paragraphs: [
        'Suppose two semesters: SGPA 8.2 over 24 credits and SGPA 8.6 over 22 credits. Credit points are 196.8 and 189.2, totalling 386 over 46 credits, so CGPA = 386 ÷ 46 = 8.39. The CGPA sits between the SGPAs, closer to the heavier first semester.',
        'Add a third semester at SGPA 7.9 over 24 credits and the record becomes 575.6 credit points over 70 credits, CGPA 8.22. Each new semester moves the cumulative figure less as the denominator grows — the arithmetic reason early semesters matter and late recovery takes sustained terms. The method is detailed in [how to calculate CGPA from SGPA](/blog/how-to-calculate-cgpa-from-sgpa/).',
      ]},
      { heading: 'What counts as a good CGPA?', paragraphs: [
        'On a 10-point scale, 8.5 and above is generally strong, 7.5–8.49 solid, and thresholds for first class or distinction are set by each university, often around 7.5–8.5 depending on the institution. On a 4.0 scale, 3.5 and above is generally strong and 3.0 a common solid benchmark. These are orientation bands, not universal cutoffs.',
        'Employers and admission committees may set their own minima, and they read CGPA with the institution, program and trend. A rising record finishing at 8.2 can present better than a falling record at the same CGPA. Judge your number against the actual requirement in front of you, as with any GPA benchmark.',
      ]},
      { heading: 'What CGPA does not tell you', paragraphs: [
        'CGPA hides subject-level strengths, the difficulty of electives chosen, and whether performance is rising or falling. Two students at CGPA 8.4 may have very different profiles. That is why transcripts, not headline averages, remain the document of record.',
        'CGPA also depends on institutional policy: backlog replacement, excluded subjects and relative grading all shape it. Comparing CGPAs across universities without those contexts is approximate at best, and converting between scales is an estimate unless an institution defines the equivalence.',
      ]},
    ],
    table: { heading: 'CGPA and its neighbours', intro: 'Same student record, four different questions.', columns: ['Measure', 'Covers', 'Built from'], rows: [['SGPA', 'One semester', 'Grade points × credits, that term'], ['CGPA', 'All completed semesters', 'Grade points × credits, whole record'], ['GPA', 'Term or cumulative (varies)', 'Grade points × credit hours'], ['Percentage', 'Marks assessed', 'Obtained ÷ maximum × 100']] },
    example: { heading: 'Worked example: two semesters', scenario: 'SGPA 8.2 over 24 credits, then SGPA 8.6 over 22 credits.', rows: [{ label: 'Credit points', value: '196.8 + 189.2 = 386' }, { label: 'Total credits', value: '46' }, { label: 'CGPA', value: '386 ÷ 46 = 8.39' }], takeaway: 'CGPA is the weighted average of the whole record, not of the latest semester alone.' },
    faqs: [
      { question: 'What is the full form of CGPA?', answer: 'Cumulative Grade Point Average — the credit-weighted average of grade points across all completed semesters of a program.' },
      { question: 'Is CGPA out of 10 or 4?', answer: 'Both exist. A 10-point scale is common in India; a 4.0 scale is common in Pakistan and North America. The scale must be stated with the number.' },
      { question: 'What is the difference between CGPA and SGPA?', answer: 'SGPA covers one semester; CGPA covers every completed semester, weighting each by its credits.' },
      { question: 'What is a good CGPA?', answer: 'On a 10-point scale, 8.5+ is generally strong and 7.5+ solid; on a 4.0 scale, 3.5+ is generally strong. Institutional thresholds override general bands.' },
      { question: 'Can CGPA be converted to percentage?', answer: 'With an institutional formula, commonly CGPA × 9.5 on a 10-point scale. Without a named rule, the result is an estimate.' },
      { question: 'Does CGPA include failed subjects?', answer: 'Under your university’s policy: failed attempts may be replaced after clearance, averaged, or retained. The ordinance decides.' },
    ],
    related: [rel('/blog/how-to-calculate-cgpa-from-sgpa/', 'CGPA from SGPA', 'Compute the cumulative average.'), rel('/blog/how-to-calculate-sgpa/', 'How to calculate SGPA', 'One semester at a time.'), rel('/cgpa-to-percentage-calculator/', 'CGPA to percentage calculator', 'Labelled conversion estimates.'), rel('/blog/how-to-improve-cgpa/', 'How to improve CGPA', 'Planning with remaining credits.'), rel('/gpa-calculator/', 'GPA calculator', 'Semester and cumulative GPA.')],
  });
}

export function buildImproveCgpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-improve-cgpa',
    navLabel: 'How to improve CGPA',
    h1: 'How to Improve CGPA: The Math of Remaining Credits and a Term Plan',
    title: 'How to Improve CGPA: Math & Term Plan',
    metaDescription: 'Improve CGPA with arithmetic first: compute the SGPA your target requires from remaining credits, then plan subjects, backlogs and study load honestly.',
    badge: 'CGPA guide',
    intro: 'Improving CGPA starts with arithmetic: your target CGPA, current CGPA and remaining credits determine the average SGPA you must earn from now on. If that required SGPA is above the scale maximum, the target needs more time or revision; if it is realistic, subject-level planning decides whether you hit it. This guide computes the requirement and turns it into a term plan.',
    keywords: ['how to improve cgpa', 'raise cgpa', 'target cgpa calculator', 'cgpa improvement plan'],
    featureList: ['Required-SGPA formula with example', 'When a target is impossible', 'Subject-level leverage points', 'Backlog and elective strategy'],
    sections: [
      { heading: 'Compute the SGPA your target requires', paragraphs: [
        'Required average SGPA = (target CGPA × total credits at graduation − current CGPA × credits completed) ÷ credits remaining. Suppose you hold CGPA 7.8 over 120 credits, with 40 credits left, and target 8.2 at 160 credits. You need (8.2 × 160 − 7.8 × 120) ÷ 40 = (1312 − 936) ÷ 40 = 9.4 average SGPA across the remaining credits.',
        'A 9.4 requirement is demanding but not impossible on a 10-point scale. A target of 8.0 instead needs (1280 − 936) ÷ 40 = 8.6, a far more comfortable plan. Running this calculation before promising yourself a number separates ambition from arithmetic. The [target GPA calculator](/target-gpa-calculator/) performs the same logic on any scale.',
      ]},
      { heading: 'Read the requirement honestly', paragraphs: [
        'If the required SGPA exceeds the scale maximum, the target cannot be reached in the remaining credits, full stop. If it sits between 9.0 and 10.0, it demands near-top grades in almost every subject, including heavy ones. Between 8.0 and 9.0 it is a strong but plausible plan for a student whose recent SGPA is already near that range.',
        'Compare the requirement with your best recent semester, not your best subject. Sustaining an average across a full load is harder than peaking once. If the gap is large, extend the horizon if the program allows, revise the target, or check whether backlog replacement rules offer legitimate leverage.',
      ]},
      { heading: 'Spend effort where credits are heavy', paragraphs: [
        'CGPA leverage follows credits. Raising a 4-credit subject from grade point 7 to 9 adds 8 credit points; the same jump in a 2-credit subject adds 4. When study time is scarce, protect heavy core subjects first, while keeping light subjects safely above the pass band so they do not become backlogs.',
        'Map each subject before the term: credits, assessment pattern, and your realistic grade-point range. A simple table of subject, credits and target grade point shows whether the planned semester SGPA actually meets the requirement, instead of discovering the shortfall after results. Our [SGPA guide](/blog/how-to-calculate-sgpa/) shows the subject-level arithmetic.',
      ]},
      { heading: 'Clear backlogs and understand repeat rules', paragraphs: [
        'A failed subject often sits in the record at grade point 0 with credits counted, so clearing it can lift CGPA more than any single new subject — especially where the university replaces the old grade. Confirm the repeat policy in the ordinance: replacement, averaging and best-attempt rules produce very different gains.',
        'Sequence backlog clearance early in the remaining program, while the denominator can still absorb the improvement and prerequisites do not block later subjects. Leaving backlogs to the final semester concentrates risk exactly where recovery time no longer exists.',
      ]},
      { heading: 'Choose electives and load deliberately', paragraphs: [
        'Where electives carry equal credits, choose subjects that match your strengths and assessment style; a genuine interest usually outperforms a rumoured “easy” subject you dislike. Where load is flexible, an extra subject only helps CGPA if its expected grade point beats your required average — otherwise it dilutes the plan while adding work.',
        'Protect the basics that move grades across all subjects: attend, submit every internal assessment, and track marks against grade bands during the term rather than after it. Small internal-assessment losses are the most preventable cause of a grade point slipping a band.',
      ]},
      { heading: 'Track the running CGPA each semester', paragraphs: [
        'After each semester, update credit points and total credits and recompute both current CGPA and the required average for the credits left. The plan should tighten or relax based on evidence. Our [CGPA from SGPA guide](/blog/how-to-calculate-cgpa-from-sgpa/) gives the update formula using previous CGPA and its credits.',
        'If a semester falls short, recompute immediately rather than hoping later terms will compensate silently. Sometimes the honest revision is a slightly lower target reached with a strong trend, which employers and admissions readers often value alongside the headline figure.',
      ]},
    ],
    table: { heading: 'Required average SGPA from CGPA 7.8 (120 credits done, 40 left)', intro: 'Targets are judged against the 10-point maximum and your recent semester performance.', columns: ['Target CGPA', 'Required SGPA (40 credits)', 'Reading'], rows: [['8.0', '8.6', 'Strong, plausible plan'], ['8.2', '9.4', 'Demanding, near-top grades'], ['8.4', '10.2', 'Impossible in remaining credits']] },
    example: { heading: 'Worked example: targeting CGPA 8.2', scenario: 'Current CGPA 7.8 over 120 credits; 40 credits remain; target 8.2 at 160 credits.', rows: [{ label: 'Credit points needed', value: '8.2 × 160 = 1312' }, { label: 'Credit points held', value: '7.8 × 120 = 936' }, { label: 'Required SGPA', value: '(1312 − 936) ÷ 40 = 9.4' }], takeaway: 'The target is possible only with sustained near-top semesters; 8.0 would need a calmer 8.6.' },
    faqs: [
      { question: 'How much can one semester improve my CGPA?', answer: 'In proportion to its credits. A 20-credit semester at SGPA 9.0 lifts CGPA 8.25 over 40 credits to 8.50; with 120 credits already done, the same semester moves it far less.' },
      { question: 'What SGPA do I need to reach my target CGPA?', answer: 'Required SGPA = (target CGPA × total credits − current CGPA × completed credits) ÷ remaining credits. If the result exceeds the scale maximum, revise the target or horizon.' },
      { question: 'Is it too late to improve CGPA in the final year?', answer: 'Not necessarily, but leverage is smaller because the denominator is large. Compute the requirement; backlog clearance under a replacement policy can still help significantly.' },
      { question: 'Do electives help improve CGPA?', answer: 'Only if the expected grade point beats your required average. A weak elective grade dilutes CGPA while adding workload.' },
      { question: 'Should I focus on heavy-credit subjects?', answer: 'Yes, for CGPA leverage: grade-point gains in 4-credit subjects add twice the credit points of 2-credit subjects. Keep light subjects safe from backlog at the same time.' },
      { question: 'What if my required SGPA is above 10?', answer: 'The target is arithmetically unreachable in the remaining credits. Lower the target, extend the program if allowed, or check repeat rules for legitimate gains.' },
    ],
    related: [rel('/target-gpa-calculator/', 'Target GPA calculator', 'Required average for any goal.'), rel('/blog/how-to-calculate-cgpa-from-sgpa/', 'CGPA from SGPA', 'Update the running record.'), rel('/blog/how-to-raise-your-gpa/', 'How to raise your GPA', 'The 4.0-scale recovery plan.'), rel('/blog/what-is-cgpa/', 'What is CGPA?', 'Definitions and good benchmarks.'), rel('/semester-gpa-calculator/', 'Semester GPA calculator', 'Plan the coming term subject by subject.')],
  });
}

export const CGPA_GUIDE_PAGES: Record<string, ToolPageEntry> = {
  'blog/how-to-calculate-cgpa-from-sgpa': buildCgpaFromSgpaGuide(),
  'blog/how-to-calculate-percentage-from-marks': buildPercentageFromMarksGuide(),
  'blog/how-to-calculate-sgpa': buildSgpaGuide(),
  'blog/converting-cgpa-to-percentage': buildConvertingCgpaGuide(),
  'blog/cgpa-to-percentage-conversion-guide': buildCgpaConversionGuide(),
  'blog/gpa-to-cgpa': buildGpaToCgpaGuide(),
  'blog/sgpa-to-cgpa-conversion': buildSgpaToCgpaGuide(),
  'blog/what-is-cgpa': buildWhatIsCgpaGuide(),
  'blog/how-to-improve-cgpa': buildImproveCgpaGuide(),
};
