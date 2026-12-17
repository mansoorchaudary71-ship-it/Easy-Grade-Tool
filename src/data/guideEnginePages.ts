import type { ToolPageEntry, ToolPageFaq, ToolPageRelated, ToolPageSection, ToolPageTable } from './toolPageTypes';

/**
 * Guides-engine tranche (2026-12-12): long-form guides and trust pages.
 * Every worked number below is plain arithmetic stated in the copy; LMS
 * product behaviour is cited to official vendor help pages in the relevant
 * guide. New pages carry honest 2026-12-12 publish dates via pageDates.ts.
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

export function buildGpaScaleGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/gpa-scale-explained',
    navLabel: 'GPA scale explained',
    h1: 'GPA Scale Explained: 4.0, Weighted, Plus/Minus and Credit Hours',
    title: 'GPA Scale Explained: 4.0, Weighted and Plus/Minus',
    metaDescription: 'The GPA scale explained with a full grade-point table, plus/minus values, credit-hour weighting, weighted bonuses and a worked semester example.',
    badge: 'GPA guide',
    intro: 'On the common 4.0 scale, an A is 4.0 grade points, a B is 3.0, a C is 2.0, a D is 1.0 and an F is 0.0, and GPA is the credit-weighted average of.',
    keywords: ['gpa scale', '4.0 gpa scale', 'grade point scale', 'gpa points chart', 'plus minus gpa scale'],
    featureList: ['Full 4.0 grade-point table', 'Credit hours explained with arithmetic', 'Weighted bonuses kept separate', 'When a percentage is not a GPA'],
    sections: [
      { heading: 'The standard 4.0 scale, letter by letter', paragraphs: [
        'On the standard scale an A is worth 4.0 grade points, a B 3.0, a C 2.0, a D 1.0 and an F 0.0. Plus/minus versions split each letter into smaller.',
        'The College Board describes the 4.0 scale as one common example rather than a universal formula and warns that schools use different cutoffs and may not use pluses and minuses at all. Its general table maps A to 90–100 and 4.0 points, B to 80–89 and 3.0, C to 70–79 and 2.0, with D and F below that. Treat percentage bands as a rough bridge, not a conversion law: your school may award an A from 93, use a 7-point scale, or record only letters. Source: [College Board, How to Calculate Your GPA on a 4.0 Scale](https://collegeplanning.collegeboard.org/plan-for-college/college-basics/how-to-convert-gpa-4.0-scale).',
      ]},
      { heading: 'Credit hours are the weights inside the average', paragraphs: [
        'GPA is not usually a simple average of letters. Each course contributes quality points: grade points multiplied by credit hours. Add the quality.',
        'Suppose you earn an A in a 4-credit course, a B+ in a 3-credit course and a C in a 2-credit course. Quality points are 4.0 × 4 = 16.0, 3.3 × 3 = 9.9.',
      ]},
      { heading: 'Semester, cumulative and major GPA are different averages', paragraphs: [
        'A semester GPA uses one term. A cumulative GPA combines every graded credit in the record, weighted by credits, so early terms become harder to move.',
        'Combining GPAs requires credits. A 3.80 over 60 credits and a 3.20 over 15 credits do not average to 3.50. They combine as (3.80 × 60 + 3.20 × 15) ÷.',
      ]},
      { heading: 'Weighted GPA adds a school policy on top of the scale', paragraphs: [
        'Weighted GPA starts from grade points and adds a bonus for course level, commonly 0.5 for honors and 1.0 for AP or IB in schools that use those.',
        'Keep the two numbers conceptually separate. Unweighted GPA compares grades on a common ceiling; weighted GPA also rewards course difficulty inside.',
      ]},
      { heading: 'Percentages, letters and GPA points are not interchangeable', paragraphs: [
        'A percentage measures performance inside one assessment. A letter compresses that percentage into a band. Grade points then assign a number to the.',
        'When a form asks for a percentage, use the percentage your institution certifies. When it asks for GPA, report the GPA and scale. If you only need an.',
      ]},
      { heading: 'How to read any GPA scale in four checks', paragraphs: [
        'First, find the ceiling: 4.0, 4.33, 5.0 and 10.0 scales all exist. Second, check plus/minus values, especially A+ and D−. Third, confirm whether.',
        'For your own record, enter courses once in the [GPA calculator](/gpa-calculator/) with credits and letters. Then compare the result with the.',
      ]},
      { heading: 'Common mistakes when reading a GPA scale', paragraphs: [
        'Averaging two GPAs without their credits is the classic error: 3.80 over 60 credits and 3.20 over 15 credits combine to 3.68, not 3.50. Converting a.',
        'Watch the edges of the table. Some schools use third-point steps (A− 3.67, B+ 3.33) instead of 3.7 and 3.3, some cap A+ at 4.0 and others award 4.3.',
      ]},
    ],
    table: { heading: 'Common 4.0 grade-point values', intro: 'Plus/minus values vary by school; this is the widely used pattern, not a universal rule.', columns: ['Letter', 'Grade points', 'Letter', 'Grade points'], rows: [['A+','4.0 or 4.3','C+','2.3'],['A','4.0','C','2.0'],['A−','3.7','C−','1.7'],['B+','3.3','D+','1.3'],['B','3.0','D','1.0'],['B−','2.7','D−','0.7'],['F','0.0','—','—']] },
    example: { heading: 'Worked semester on the 4.0 scale', scenario: 'A (4 credits), B+ (3 credits) and C (2 credits).', rows: [{label:'Quality points',value:'16.0 + 9.9 + 4.0 = 29.9'},{label:'Total credits',value:'9'},{label:'Semester GPA',value:'29.9 ÷ 9 = 3.32'}], takeaway: 'Credits decide how hard each grade pulls; ignoring them would give the wrong average.' },
    faqs: [
      { question: 'What is the highest GPA on a 4.0 scale?', answer: 'Usually 4.0. Some schools award 4.3 or 4.33 for an A+, and weighted GPAs can exceed 4.0 because bonuses are.' },
      { question: 'Is a 3.5 GPA the same as 87.5%?', answer: 'No. Dividing 3.5 by 4.0 gives 87.5 arithmetically, but GPA points come from letter bands and credit.' },
      { question: 'Do credit hours matter in GPA?', answer: 'Yes, in most college systems. Quality points equal grade points multiplied by credits, so a high-credit.' },
      { question: 'Why does my calculated GPA differ from my transcript?', answer: 'Common causes are A+ policy, plus/minus values, repeated-course rules, pass/fail exclusions, transfer credits.' },
      { question: 'What GPA scale do colleges use?', answer: 'Many use a 4.0 scale with plus/minus steps, but values and inclusions vary. The institution’s catalog or registrar page controls your official GPA.' },
      { question: 'Can weighted GPA be converted back to unweighted?', answer: 'Only course by course: remove each bonus, restore plain grade points and average with credits. The headline weighted number alone does not contain enough information.' },
    ],
    related: [rel('/gpa-calculator/','GPA calculator','Semester and cumulative GPA with credit weighting.'),rel('/weighted-vs-unweighted-gpa/','Weighted vs unweighted GPA','The same grades under both systems.'),rel('/blog/what-is-a-good-gpa/','What is a good GPA?','Benchmarks by level, without invented statistics.'),rel('/letter-grade-to-gpa/','Letter grade to GPA','What each letter is worth in grade points.'),rel('/blog/how-to-raise-your-gpa/','How to raise your GPA','The math of recovery, term by term.')],
  });
}

export function buildGoodGpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/what-is-a-good-gpa', navLabel: 'What is a good GPA?', h1: 'What Is a Good GPA? Benchmarks for High School, College and Graduate Study',
    title: 'What Is a Good GPA? Benchmarks by School Level', metaDescription: 'What counts as a good GPA in high school, college and graduate school, with honest benchmarks, scale warnings and worked comparisons.',
    badge: 'GPA guide', intro: 'On a 4.0 unweighted scale, 3.0 is generally good — a B average — and 3.5 or above is generally strong. Those are conventions, not universal cutoffs.',
    keywords: ['what is a good gpa','good gpa high school','good college gpa','good graduate gpa','is 3.5 a good gpa'],
    featureList: ['Benchmarks by level, clearly labeled','No invented admission statistics','Scale and weighting warnings','How to judge your own GPA'],
    sections: [
      { heading: 'Start with the scale, not the adjective', paragraphs: [
        'Before calling a GPA good, identify its ceiling and weighting. A 3.6 unweighted on a 4.0 scale, a 4.2 weighted on a 5.0 scale and a 7.8 on a 10-point.',
        'The College Board notes that high schools calculate GPA differently and that colleges may recalculate transcripts, sometimes removing noncore courses or adjusting weighting. That is a useful warning against universal league tables: the reader of your GPA may not use the same formula that produced it. Source: [College Board GPA guidance](https://collegeplanning.collegeboard.org/plan-for-college/college-basics/how-to-convert-gpa-4.0-scale).',
      ]},
      { heading: 'High school: what the ranges usually signal', paragraphs: [
        'On an unweighted 4.0 scale, general guidance often treats 3.5–4.0 as strong, 3.0–3.49 as solid to good, 2.5–2.99 as mixed and below 2.5 as an area.',
        'Weighted GPA needs local context. A 4.2 means little until the bonus table is known: with a 1.0 AP bonus it may reflect mostly As and Bs in advanced.',
      ]},
      { heading: 'College: standing, honors and program thresholds', paragraphs: [
        'In college, 3.5 and above is generally a strong cumulative record, 3.0–3.49 is commonly regarded as good, and 2.0 is a frequent minimum boundary for.',
        'Latin honors and dean’s-list cutoffs are also institutional. One university may reserve its highest honor for 3.9, another for 3.75; a term honor may.',
      ]},
      { heading: 'Graduate school: the floor is often higher', paragraphs: [
        'Graduate programs commonly expect stronger records because admission is selective and coursework is specialized. As general orientation, 3.5–4.0 is.',
        'Once enrolled, graduate GPA rules can be stricter than undergraduate rules. Some programs require a minimum cumulative GPA to remain in good standing.',
      ]},
      { heading: 'Judge the trend and the credits, not only the headline', paragraphs: [
        'Two students can share a 3.30 cumulative GPA with very different stories. One may have improved from 2.8 to 3.8; the other may have fallen from 3.8.',
        'Credits also decide how much room remains. A first-year student with 30 credits can move a cumulative GPA far more in one term than a senior with 105.',
      ]},
      { heading: 'A practical way to answer “is my GPA good?”', paragraphs: [
        'Ask four questions. What scale and weighting produced it? What threshold does the actual decision use? How does it compare with the course difficulty.',
        'Use the [GPA calculator](/gpa-calculator/) for the current record, the [cumulative calculator](/cumulative-gpa-calculator/) for combined terms and.',
      ]},
      { heading: 'Common mistakes when judging whether a GPA is good', paragraphs: [
        'Comparing a weighted GPA with an unweighted benchmark, copying another university’s honors cutoff, and reading the cumulative number without its.',
        'The limit of every general band on this page is the same: it cannot tell you whether you clear a specific scholarship, employer screen, program.',
      ]},
    ],
    table: { heading: 'General GPA orientation bands (4.0 unweighted)', intro: 'General guidance only. Official thresholds come from your school or program.', columns: ['GPA range','Plain-language reading','What to check next'], rows: [['3.5–4.0','Strong','Honors and selective thresholds'],['3.0–3.49','Good to solid','Program and scholarship minima'],['2.5–2.99','Mixed','Trend, major GPA, remaining credits'],['2.0–2.49','Needs attention','Academic-standing rules'],['Below 2.0','At risk in many systems','Advisor and recovery plan urgently']] },
    example: { heading: 'Same GPA, different meaning', scenario: 'Two cumulative records both read 3.30.', rows: [{label:'Student A trend',value:'2.80 → 3.80 (improving)'},{label:'Student B trend',value:'3.80 → 2.80 (falling)'},{label:'Headline GPA',value:'3.30 for both'}], takeaway: 'The trend and recent coursework can matter as much as the cumulative headline.' },
    faqs: [
      { question: 'Is a 3.5 GPA good?', answer: 'On a 4.0 unweighted scale, 3.5 is generally strong in high school and college. Whether it clears a specific.' },
      { question: 'Is a 3.0 GPA good?', answer: 'A 3.0 is commonly a solid B average and may satisfy many minimum requirements, but selective programs and.' },
      { question: 'What GPA do colleges want?', answer: 'There is no single college GPA requirement. Colleges read course rigor, trends and school context, and some.' },
      { question: 'Is a 4.2 weighted GPA good?', answer: 'Usually yes, but only in local context. The bonus table decides what grades produced 4.2, so compare it with your unweighted GPA and course levels.' },
      { question: 'What is a good graduate school GPA?', answer: 'As general orientation, 3.5–4.0 is strong and 3.0–3.49 may be acceptable depending on field and institution. Program minima and funding rules override general bands.' },
      { question: 'Can a low GPA be explained?', answer: 'Yes, briefly and factually: identify the affected period, what changed, and show the subsequent trend..' },
    ],
    related: [rel('/gpa-calculator/','GPA calculator','Check your current semester and cumulative GPA.'),rel('/target-gpa-calculator/','Target GPA calculator','Find the term GPA a goal requires.'),rel('/blog/how-to-raise-your-gpa/','How to raise your GPA','A math-backed recovery plan.'),rel('/blog/gpa-scale-explained/','GPA scale explained','Why scale and credits change the meaning.'),rel('/weighted-vs-unweighted-gpa/','Weighted vs unweighted GPA','Report both numbers correctly.')],
  });
}

export function buildRaiseGpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-raise-your-gpa', navLabel: 'How to raise your GPA', h1: 'How to Raise Your GPA: The Math, the Timeline and a Term Plan',
    title: 'How to Raise Your GPA: Math and a Term Plan', metaDescription: 'How to raise your GPA with credit-weighted math, realistic timelines, course choices, repeat policies and a worked recovery example.',
    badge: 'Student guide', intro: 'You raise a cumulative GPA only by earning term grades above it, and your completed credits decide how fast it can move. Calculate the required term.',
    keywords: ['how to raise your gpa','improve gpa','raise cumulative gpa','gpa recovery','how long to raise gpa'],
    featureList: ['Required term GPA formula','Realistic recovery timelines','Credit-load strategy','Repeat and withdrawal cautions'],
    sections: [
      { heading: 'Calculate the term GPA your target requires', paragraphs: [
        'Let current GPA be G over C completed credits, target T, and next term n credits. The required term GPA is [T × (C + n) − G × C] ÷ n. If the result.',
        'Example: a 2.80 GPA over 60 credits, target 3.00, next term 15 credits. Required term GPA = [3.00 × 75 − 2.80 × 60] ÷ 15 = [225 − 168] ÷ 15 = 3.80..',
      ]},
      { heading: 'Why cumulative GPA moves slowly', paragraphs: [
        'Cumulative GPA is a weighted average with a growing denominator. Early in a degree, one term is a large share of the record; later, the same term is.',
        'A student at 3.20 over 90 credits who earns a perfect 4.00 over 15 credits reaches (288 + 60) ÷ 105 = 3.31. The gain is 0.11 despite a flawless term..',
      ]},
      { heading: 'Choose credits for leverage without overloading', paragraphs: [
        'More credits create more leverage, but only if grades hold. Adding a course you are likely to fail does not raise GPA; it adds low quality points and.',
        'Prioritize high-credit courses where improvement is realistic. Moving a 4-credit course from C (2.0) to B (3.0) adds 4 quality points; the same.',
      ]},
      { heading: 'Fix the grade-production system, not just the final week', paragraphs: [
        'Most GPA recovery is boring: attend, submit every graded item, start assignments before the deadline pressure, and review errors while the next.',
        'Build a weekly grade ledger. For each course, record category weights, points earned, points possible and the score needed on remaining work. The.',
      ]},
      { heading: 'Repeats, withdrawals and pass/fail: read the local rule', paragraphs: [
        'Repeating a course can help or barely matter depending on policy. Some institutions replace the old grade, some average both attempts, and some count.',
        'Before using any of them, read the catalog rule and speak to an advisor, especially where financial aid, athletic eligibility, immigration status or.',
      ]},
      { heading: 'A one-term recovery plan that respects the math', paragraphs: [
        'Week one: calculate required term GPA and set a target with margin. Weeks two to four: confirm every syllabus weight, deadline and grading scale, and.',
        'After grades post, update the cumulative record and reset the horizon. A GPA rarely jumps in one term late in a degree; it climbs through repeated.',
      ]},
      { heading: 'Common mistakes that stall a GPA recovery', paragraphs: [
        'Overloading credits to gain leverage, retaking a course before reading the replacement rule, and letting zeros accumulate while studying for one big.',
        'Use the support that exists before mid-term: check what your institution offers — office hours, tutoring, writing centers and academic advising — and.',
      ]},
    ],
    table: { heading: 'Required term GPA from 2.80 over 60 credits', intro: 'Target 3.00. More future credits lower the required average.', columns: ['Future credits','Required GPA','Reading'], rows: [['15','3.80','Demanding one-term jump'],['30','3.40','Strong but sustainable'],['45','3.27','Steady recovery'],['60','3.20','Long-horizon climb']] },
    example: { heading: 'Worked recovery target', scenario: 'Current 2.80 over 60 credits; target 3.00 after 15 more credits.', rows: [{label:'Current quality points',value:'2.80 × 60 = 168'},{label:'Target quality points',value:'3.00 × 75 = 225'},{label:'Required term GPA',value:'(225 − 168) ÷ 15 = 3.80'}], takeaway: 'The same target over 30 credits needs 3.40 — timeline is a strategy, not a failure.' },
    faqs: [
      { question: 'How fast can I raise my cumulative GPA?', answer: 'It depends on completed credits and future load. Use required term GPA = [target × total credits − current.' },
      { question: 'Is it easier to raise GPA early in college?', answer: 'Yes. Fewer completed credits mean each new term is a larger share of the average, so the same term GPA moves the cumulative figure more.' },
      { question: 'Should I take more credits to raise my GPA faster?', answer: 'Only if you can protect the grades. Extra credits add leverage, but an overload that lowers every grade can reduce GPA and harm progress.' },
      { question: 'Does repeating a course raise GPA?', answer: 'It depends on institutional policy: replacement, averaging or counting both attempts produce different outcomes. Read the catalog rule before repeating.' },
      { question: 'What hurts GPA most?', answer: 'Low grades in high-credit courses and zeros for missing work. Both remove many quality points that later terms must replace.' },
      { question: 'Can one perfect semester fix a low GPA?', answer: 'Sometimes early in a record; rarely late. A 4.00 term always pulls the average up, but the size of the move depends on credits already completed.' },
    ],
    related: [rel('/target-gpa-calculator/','Target GPA calculator','Solve the required term GPA exactly.'),rel('/cumulative-gpa-calculator/','Cumulative GPA calculator','Combine previous and new terms correctly.'),rel('/what-if-grade-calculator/','What-if grade calculator','Model remaining assessments before they happen.'),rel('/blog/what-is-a-good-gpa/','What is a good GPA?','Set a target that matches the real threshold.'),rel('/zero-impact-calculator/','Zero impact calculator','See why missing work is so expensive.')],
  });
}

export function buildPercentageLetterGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/percentage-to-letter-grade-guide', navLabel: 'Percentage to letter grade guide', h1: 'Percentage to Letter Grade: Standard, Plus/Minus and 7-Point Scales',
    title: 'Percentage to Letter Grade Guide: All Common Scales', metaDescription: 'Convert a percentage to a letter grade on standard, plus/minus and 7-point scales, with boundary rules, rounding warnings and worked examples.',
    badge: 'Grading guide', intro: 'A percentage becomes a letter only after a scale is chosen. On the standard scale 90% is an A; on a 7-point scale 90% is a B; with plus/minus bands.',
    keywords: ['percentage to letter grade','percent to letter grade','grade percentage chart','90 percent what grade','letter grade scale'],
    featureList: ['Three common scales compared','Boundary and rounding rules','Points-to-percent worked example','Printable chart links'],
    sections: [
      { heading: 'First turn points into a percentage', paragraphs: [
        'If the score is points rather than a percentage, divide points earned by points possible and multiply by 100. A score of 43 out of 50 is 43 ÷ 50 ×.',
        'Keep extra credit separate until the policy is clear. If bonus points raise the numerator above the original denominator, a percentage above 100 can.',
      ]},
      { heading: 'The standard 90/80/70/60 scale', paragraphs: [
        'The standard scale awards A from 90, B from 80, C from 70, D from 60 and F below 60. It is simple, widely recognized and coarse: 90 and 99 receive.',
        'Use the standard scale only when it is actually the published scale. Many schools use plus/minus, a 7-point scale, mastery levels or standards-based.',
      ]},
      { heading: 'Plus/minus scales add information and boundaries', paragraphs: [
        'A common plus/minus pattern is A 93–100, A− 90–92, B+ 87–89, B 83–86, B− 80–82, C+ 77–79, C 73–76, C− 70–72, D+ 67–69, D 63–66, D− 60–62 and F below.',
        'Plus/minus letters usually feed GPA points in smaller steps: A− 3.7, B+ 3.3 and so on. That makes boundary precision more consequential. An 89.5.',
      ]},
      { heading: 'The 7-point scale is stricter at the top', paragraphs: [
        'On a common 7-point scale, A begins at 93, B at 86, C at 79, D at 72 and F below 72, sometimes with an additional lower band. A student moving.',
        'Teachers using a 7-point scale should publish it before the first graded assessment and keep charts consistent across sections. The printable.',
      ]},
      { heading: 'Rounding: decide before the boundary case arrives', paragraphs: [
        'Rounding policy should be written before grades are near a cutoff. Options include rounding the final percentage to the nearest whole number.',
        'Example: category scores produce 89.96%. Nearest-whole rounding gives 90% and an A on the standard scale. Truncation gives 89% and a B. Unrounded.',
      ]},
      { heading: 'Convert in the right order every time', paragraphs: [
        'The reliable sequence is points → percentage → scale → letter → GPA points if needed. Weighted categories come before the course percentage: multiply.',
        'For a single assessment, use the [test grade calculator](/test-grade-calculator/). For a course, use the [category grade.',
      ]},
      { heading: 'Common mistakes when converting a percentage to a letter', paragraphs: [
        'Reading points as a percentage (43 points is not 43% unless the test was out of 100), rounding 89.5 up without a published rounding rule, and.',
        'When a percentage sits within a point of a boundary, keep the unrounded value, check the syllabus rounding.',
      ]},
    ],
    table: { heading: 'Percentage bands on three common scales', intro: 'Check your syllabus: exact plus/minus and 7-point bands vary. The 7-point column uses A from 93, B from 86, C from 79 and D from 72.', columns: ['Percentage','Standard','Plus/minus','7-point'], rows: [['97–100','A','A+','A'],['93–96','A','A','A'],['90–92','A','A−','B'],['87–89','B','B+','B'],['86','B','B','B'],['83–85','B','B','C'],['80–82','B','B−','C'],['79','C','C+','C'],['77–78','C','C+','D'],['73–76','C','C','D'],['72','C','C−','D'],['70–71','C','C−','F'],['67–69','D','D+','F'],['63–66','D','D','F'],['60–62','D','D−','F'],['Below 60','F','F','F']] },
    example: { heading: 'One score, three letters', scenario: 'A student earns 43 out of 50 points.', rows: [{label:'Percentage',value:'43 ÷ 50 × 100 = 86%'},{label:'Standard scale',value:'B'},{label:'Plus/minus scale',value:'B'},{label:'7-point scale',value:'B (86 is the B cutoff)'}], takeaway: 'At 90% the scales diverge: A standard, A− plus/minus, B on 7-point.' },
    faqs: [
      { question: 'What letter grade is 90%?', answer: 'An A on the standard 90/80/70/60 scale, commonly A− on a plus/minus scale, and a B on a 7-point scale where A begins at 93. Your published scale decides.' },
      { question: 'What letter grade is 85%?', answer: 'A B on the standard scale, commonly B on plus/minus, and a C on a 7-point scale where B begins at 86.' },
      { question: 'How do I convert points to a letter grade?', answer: 'Divide points earned by points possible, multiply by 100, then apply your letter scale. For example, 43/50 = 86%, a B on the standard scale.' },
      { question: 'Does 89.5 round up to an A?', answer: 'Only if the published policy rounds the final percentage to the nearest whole number before banding. Under.' },
      { question: 'Can a percentage above 100 be an A?', answer: 'Yes if extra credit policy allows scores above the original points possible. Some gradebooks cap the percentage at 100; the syllabus or LMS setting controls it.' },
      { question: 'Which scale should I use?', answer: 'The scale in your syllabus, student handbook or LMS course settings. If none is published, ask the teacher rather than assuming the standard scale.' },
    ],
    related: [rel('/letter-grade-calculator/','Letter grade calculator','Convert percent to letter on your scale.'),rel('/grading-scale/','Printable grading charts','Charts for common test lengths.'),rel('/test-grade-calculator/','Test grade calculator','Points earned to percentage and letter.'),rel('/blog/grading-systems-explained/','Grading systems explained','Why letters differ between schools.'),rel('/letter-grade-to-gpa/','Letter grade to GPA','Grade points after the letter is known.')],
  });
}

export function buildFinalExamsGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-final-exams-affect-your-grade', navLabel: 'How final exams affect your grade', h1: 'How Final Exams Affect Your Grade: Weight, Needed Scores and Risk',
    title: 'How Final Exams Affect Your Grade: Needed Scores', metaDescription: 'How a final exam changes your course grade: weight math, needed-score formula, best and worst cases, and worked examples at 10%, 25% and 40%.',
    badge: 'Student guide', intro: 'A final exam affects your grade in proportion to its weight. At 10% it can nudge a borderline result; at 40% it can remake the course grade. The math.',
    keywords: ['how final exams affect grade','final exam weight','what do i need on my final','final grade calculation','exam weight calculator guide'],
    featureList: ['Needed-score formula derived','10%, 25% and 40% compared','Best and worst cases','When a target is impossible'],
    sections: [
      { heading: 'The final is one weighted category', paragraphs: [
        'If coursework before the final is worth 75% and the final 25%, the course grade is 0.75 × current percentage + 0.25 × final percentage. A student at.',
        'A shorter form of the same math is worth memorizing: change in course grade = final weight × (final score − current grade). Score exactly your.',
        'The same formula explains leverage. Each additional point on a 25% final adds 0.25 course points. On a 40% final each point adds 0.40 course points.',
      ]},
      { heading: 'Solve for the score you need', paragraphs: [
        'Rearrange the weighted average. Needed final = (target − current × coursework weight) ÷ final weight, with weights as decimals. For current 88%.',
        'If the answer exceeds 100, the target is impossible under the stated weights unless extra credit or a curve changes the inputs. If it is below zero.',
      ]},
      { heading: 'Weight decides the possible swing', paragraphs: [
        'The maximum swing from a final is bounded by its weight. With a current grade of 88%, a 10% final can move the course result between 79.2% (final 0).',
        'That range also sets revision priorities across subjects. An hour that plausibly adds five exam points is worth two course points in a 40% final and.',
      ]},
      { heading: 'Current grade must mean the right thing', paragraphs: [
        'The formula needs your percentage on the non-final portion, renormalized to that portion. If the gradebook shows 88% including a zero placeholder for.',
        'Check whether categories are dropped, replaced or curved before the final. A dropped quiz, a replaced midterm or a final that can substitute for a.',
      ]},
      { heading: 'Boundaries, rounding and letter targets', paragraphs: [
        'Aim for the percentage boundary, not the letter label. If an A begins at 90 and rounding is not promised, plan for 90.0 rather than 89.5. If the.',
        'Build margin into the target. Needed-score math assumes current percentage and weights are exact; a late grade change, a dropped category or a.',
      ]},
      { heading: 'A final-week plan based on leverage', paragraphs: [
        'List every course with final weight, current percentage, target and needed score. Mark targets already secured, achievable with margin, fragile and.',
        'Use the [final grade planner](/final-grade-planner/) to compare classes side by side, then the [points needed for an A.',
      ]},
      { heading: 'Common mistakes and limits in final-exam math', paragraphs: [
        'Using an LMS grade that already counts the untaken final as a zero, aiming at 89.5 when no rounding is promised, and forgetting that a points-based.',
        'Two syllabus rules can override the formula entirely: a minimum-score or hurdle requirement that must be passed on the final itself, and a.',
      ]},
    ],
    table: { heading: 'Possible course range from 88% before the final', intro: 'Coursework is renormalized to the non-final weight.', columns: ['Final weight','If final = 0','If final = 76','If final = 100'], rows: [['10%','79.2%','86.8%','89.2%'],['25%','66.0%','85.0%','91.0%'],['40%','52.8%','83.2%','92.8%']] },
    example: { heading: 'Needed score for an A', scenario: 'Current 88% on 75% of the course; final worth 25%; target 90%.', rows: [{label:'Banked course points',value:'88 × 0.75 = 66'},{label:'Points still needed',value:'90 − 66 = 24'},{label:'Required final',value:'24 ÷ 0.25 = 96%'}], takeaway: 'A 76% final would land at 85% overall; the A requires near-perfection.' },
    faqs: [
      { question: 'How much can a final exam change my grade?', answer: 'At most, roughly its weight in course points. A 25% final can swing the result across a 25-point range from a zero to a perfect score, before curves or extra credit.' },
      { question: 'What score do I need on my final?', answer: 'Use (target − current percentage × coursework weight) ÷ final weight. Enter the same numbers in the final exam grade calculator for an exact result.' },
      { question: 'What if I need more than 100% on the final?', answer: 'The target is impossible under the current weights. Choose the next achievable boundary unless extra credit, replacement or curving rules change the calculation.' },
      { question: 'Does a final exam replace my lowest test?', answer: 'Only if the syllabus says so. Replacement changes effective weights and must be modelled separately from a simple weighted final.' },
      { question: 'Why does my LMS current grade not match the formula?', answer: 'The LMS may include an empty final as zero, exclude empty categories, drop scores or renormalize weights. Recalculate the non-final portion from category weights.' },
      { question: 'Should I study most for the heaviest final?', answer: 'Usually, after considering needed score and realistic improvement. Weight is leverage: exam points in a 40%.' },
    ],
    related: [rel('/final-exam-grade-calculator/','Final exam grade calculator','Needed score for your target grade.'),rel('/final-grade-planner/','Final grade planner','Compare every class before finals week.'),rel('/what-if-grade-calculator/','What-if grade calculator','Model several remaining assessments.'),rel('/points-needed-for-an-a-calculator/','Points needed for an A','Exact score for the A boundary.'),rel('/blog/percentage-to-letter-grade-guide/','Percentage to letter guide','Boundaries and rounding before you aim.')],
  });
}

export function buildCurvingGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-grade-curving-works', navLabel: 'How grade curving works', h1: 'How Grade Curving Works: Five Methods Compared on the Same Scores',
    title: 'How Grade Curving Works: 5 Methods Compared', metaDescription: 'How grade curving works: flat, top-score, square-root, target-average and bell-curve methods compared on identical scores, with fairness checks.',
    badge: 'Teacher guide', intro: 'Curving means applying one stated formula to every raw score in a class. It does not always raise grades: a bell curve can lower high scores, while.',
    keywords: ['how grade curving works','grade curve methods','bell curve grading','square root curve','curve grades calculator guide'],
    featureList: ['Five methods on identical scores','Who gains and who can lose','Distribution vs repair','Fairness checks before posting'],
    sections: [
      { heading: 'A curve is a transformation, not a synonym for generosity', paragraphs: [
        'Every curve maps each raw score to a new score. Some preserve gaps, some compress them, and a true bell curve can lower a high score when the target.',
        'Our companion guide, [when to curve grades](/blog/when-to-curve-grades/), covers the decision. This guide covers mechanism: what each method does to.',
      ]},
      { heading: 'Flat and top-score curves preserve gaps', paragraphs: [
        'A flat curve adds the same points to everyone, often capped at 100. Scores 55, 62, 70, 78 and 85 become 60, 67, 75, 83 and 90 with +5. Rank and gaps.',
        'Top-score-to-100 adds 100 minus the highest raw score. With a top score of 85, everyone gains 15: 70, 77, 85, 93 and 100. That can over-reward a.',
      ]},
      { heading: 'Square-root and target-average curves lift the bottom differently', paragraphs: [
        'The square-root curve replaces a percentage x with 10 × √x. Thus 55 becomes about 74.2, 70 becomes 83.7 and 85 becomes 92.2. Lower scores gain far.',
        'A target-average curve adds the difference between target mean and current mean. The sample mean is 70; targeting 75 adds five points, identical to.',
      ]},
      { heading: 'A bell curve rebuilds the distribution', paragraphs: [
        'Bell curving converts each score to a z-score—distance from the class mean in standard deviations—then places it on a target mean and spread: curved.',
        'That makes bell curving a relative-grading system: a student’s grade depends partly on classmates. Some professional programs use mandated.',
      ]},
      { heading: 'Choose the method from the failure mode', paragraphs: [
        'If one item was ambiguous, remove it or award credit and recalculate. If the whole test was harder than intended but still discriminated well, a flat.',
        'Check four effects before posting: who crosses each letter boundary, whether anyone loses points, whether gaps still reflect performance differences.',
      ]},
      { heading: 'Publish the rule and keep the raw scores', paragraphs: [
        'Record raw scores, method, parameters and curved scores. Announce the rule to the whole class at once, apply it uniformly and retain the audit trail.',
        'Students checking a curved result should ask for the method and parameters, then reproduce it in the [grade curve.',
      ]},
      { heading: 'Common curving mistakes and limits', paragraphs: [
        'Curving only some students, choosing the target average after seeing who benefits, and using a bell curve to repair one flawed question are fairness.',
        'Know each method’s limit. A square-root curve turns 36% into 60%, so it can pass work that shows little mastery; a bell curve makes every grade.',
      ]},
    ],
    table: { heading: 'Five methods on scores 55, 62, 70, 78, 85', intro: 'Mean 70. Bell curve shown to target mean 75, spread 10, rounded.', columns: ['Method','55 becomes','70 becomes','85 becomes','Gap effect'], rows: [['Flat +5','60','75','90','Preserved'],['Top score +15','70','85','100','Preserved'],['Square root','74.2','83.7','92.2','Compressed'],['Target mean 75','60','75','90','Preserved'],['Bell 75/10','61','75','89','Rescaled']] },
    example: { heading: 'Same class, different gradebooks', scenario: 'Raw scores 55, 62, 70, 78 and 85; mean 70.', rows: [{label:'Flat +5',value:'60, 67, 75, 83, 90'},{label:'Square root',value:'74.2, 78.7, 83.7, 88.3, 92.2'},{label:'Bell to mean 75',value:'61, 68, 75, 82, 89'}], takeaway: 'The method is the policy: identical work earns different letters under different curves.' },
    faqs: [
      { question: 'Does curving always raise grades?', answer: 'No. Flat, top-score and square-root curves usually raise scores, but a bell curve can lower high scores if.' },
      { question: 'What is the fairest way to curve?', answer: 'The method that matches the problem: remove a flawed item, use a transparent flat adjustment for a uniformly.' },
      { question: 'How does a square-root curve work?', answer: 'Replace percentage x with 10 × √x. A 64 becomes 80 and an 81 becomes 90. Lower scores gain much more than higher scores.' },
      { question: 'What is the difference between scaling and curving?', answer: 'Scaling usually multiplies scores by a factor; curving is the broader term for transforming scores, including.' },
      { question: 'Can a teacher curve only some students?', answer: 'A defensible curve applies one rule uniformly. Individual adjustments should be documented corrections for specific errors, not a selective curve.' },
      { question: 'Why did my grade go down after a bell curve?', answer: 'Your z-score was placed on a target distribution with a lower mean or narrower spread than the raw class distribution, so a high raw score mapped to a lower curved score.' },
    ],
    related: [rel('/grade-curve-calculator/','Grade curve calculator','Apply each method to your class scores.'),rel('/blog/when-to-curve-grades/','When to curve grades','Decision checks before choosing a method.'),rel('/class-average-calculator/','Class average calculator','Mean, median and spread for the raw class.'),rel('/average-grade-calculator/','Average grade calculator','Inspect a score list before transforming it.'),rel('/blog/grading-systems-explained/','Grading systems explained','Absolute and relative systems compared.')],
  });
}

export function buildCanvasGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-grades-in-canvas', navLabel: 'Grades in Canvas', h1: 'How to Calculate Grades in Canvas: Groups, Weights and What-If Scores',
    title: 'How to Calculate Grades in Canvas: Weights & What-If', metaDescription: 'How Canvas calculates grades: total points, weighted assignment groups, empty-group renormalization, drop rules, grading schemes and What-If scores.',
    badge: 'LMS guide', intro: 'Canvas calculates a course grade from assignment groups. By default the total is based on points possible; when weighted groups are enabled, Canvas.',
    keywords: ['how to calculate grades in canvas','canvas weighted grades','canvas assignment groups','canvas what-if grades','canvas grade calculation'],
    featureList: ['Weighted-group formula with official example','Empty groups renormalized','Drop-lowest chooses by points impact','Student What-If scores explained'],
    sections: [
      { heading: 'Total points versus weighted assignment groups', paragraphs: [
        'Instructure’s help explains that Canvas calculates the total grade from points possible by default. When “Weight final grade based on assignment.',
        'The official example uses groups weighted 20%, 50% and 30%, with group scores of 75%, 98% and 87%. The final grade is (0.75 × 0.20) + (0.98 × 0.50) +.',
      ]},
      { heading: 'Teacher setup: where the weights live', paragraphs: [
        'Instructure documents this path: Course Navigation → Assignments, then the Assignments Settings button → Assignment Groups Weights. Select “Weight.',
        'Weights may use decimals and can total above or below 100%, although Instructure notes the total should equal 100% in most cases; an extra-credit.',
      ]},
      { heading: 'Empty groups are removed and the rest renormalized', paragraphs: [
        'If a weighted group has no graded items, Canvas removes it and divides by the combined weight of the remaining groups. In the official example, only.',
        'That behavior is sensible for a running grade but dangerous for forecasting if you forget the empty group will eventually count. A student can look.',
      ]},
      { heading: 'Drop rules choose by points impact, not lowest percentage', paragraphs: [
        'Canvas assignment-group rules can drop the lowest or highest specified number of scores and protect named assignments with “Never drop”. The subtle.',
        'Instructure’s example has 100% on 50 points, 65% on 100 points and 50% on 24 points, totalling 127/174 = 73%. Canvas drops the 65% assignment.',
      ]},
      { heading: 'Grading schemes turn percentages into letters', paragraphs: [
        'A course grading scheme can be enabled under Course Navigation → Settings → Course Details by selecting “Enable course grading scheme”, choosing an.',
        'Do not assume a universal Canvas letter scale from the product name. The scheme in the course settings controls the displayed letter, and institution.',
      ]},
      { heading: 'Students: current grade, total grade and What-If', paragraphs: [
        'Canvas continuously calculates a current grade from graded assignments and a total grade across all assignments; the “Calculate based only on graded.',
        'If the instructor hides grade totals, students cannot view current or total grade or group percentages. Multiple Grading Periods can also restrict totals and complicate group rules. When the display and your arithmetic disagree, check hidden totals, empty groups, drop rules and grading periods before assuming a marking error. Sources: [Instructure weighted groups](https://community.instructure.com/en/en/kb/articles/660669-unknown), [assignment-group rules](https://community.instructure.com/en/en/kb/articles/660670-unknown), [grading schemes](https://community.instructure.com/en/kb/articles/661121-unknown) and [What-If Grades](https://community.instructure.com/en/en/kb/articles/662757-unknown).',
      ]},
      { heading: 'Troubleshooting: when your Canvas grade looks wrong', paragraphs: [
        'Check in this order: are assignment groups weighted or is the course graded by total points? Is a heavily weighted group still empty and being.',
        'If the total is hidden, or grading periods split the course, the display may not show enough to reproduce the grade at all. Check your institution’s.',
      ]},
    ],
    table: { heading: 'Canvas weighted-group example', intro: 'Official Instructure example: group percentage × group weight.', columns: ['Group','Weight','Group score','Contribution'], rows: [['Group A','20%','75%','15.0'],['Group B','50%','98%','49.0'],['Group C','30%','87%','26.1'],['Final grade','','','90.1%']] },
    example: { heading: 'When one group is still empty', scenario: 'Only the 20% and 50% groups above have graded items.', rows: [{label:'Weighted points earned',value:'15.0 + 49.0 = 64.0'},{label:'Active weight',value:'70%'},{label:'Displayed grade',value:'64.0 ÷ 0.70 = 91.43%'}], takeaway: 'Canvas renormalizes empty groups out of the running grade; the missing category still matters later.' },
    faqs: [
      { question: 'How does Canvas calculate weighted grades?', answer: 'Canvas finds each assignment group percentage from points earned divided by points possible, multiplies by.' },
      { question: 'Why is my Canvas grade higher than my average?', answer: 'Common reasons are weighted groups, an empty category being renormalized out, a drop rule, or viewing current.' },
      { question: 'Does Canvas drop the lowest percentage?', answer: 'Not necessarily. For drop-lowest rules Canvas removes the score whose removal gives the best group result by.' },
      { question: 'Can students enter hypothetical Canvas scores?', answer: 'Yes. What-If Grades let students enter hypothetical assignment scores and see the recalculated total. Instructors cannot create What-If scores for students.' },
      { question: 'Where are Canvas assignment group weights set?', answer: 'Course Navigation → Assignments → Assignments Settings → Assignment Groups Weights. Enable weighting, enter group percentages and Save.' },
      { question: 'What letter scale does Canvas use?', answer: 'The grading scheme enabled in course settings, which may be an institution account scheme or a course scheme. Check that scheme rather than assuming standard cutoffs.' },
    ],
    related: [rel('/category-grade-calculator/','Category grade calculator','Reproduce Canvas group weights exactly.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast the completed course grade.'),rel('/drop-lowest-score-calculator/','Drop lowest score calculator','Simple drop-lowest averages explained.'),rel('/blog/how-to-calculate-grades-in-google-classroom/','Grades in Google Classroom','Compare category weighting across LMS platforms.'),rel('/final-exam-grade-calculator/','Final exam grade calculator','Needed score when a final category remains.')],
  });
}

export function buildGoogleClassroomGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-grades-in-google-classroom', navLabel: 'Grades in Google Classroom', h1: 'How to Calculate Grades in Google Classroom: Total Points or Weighted Categories',
    title: 'How to Calculate Grades in Google Classroom', metaDescription: 'Google Classroom grade calculation explained: no overall grade, total points, weighted categories, excused work, student view and setup steps.',
    badge: 'LMS guide', intro: 'Google Classroom offers three overall-grade systems: no overall grade, total points, or weighted by category. The choice changes the arithmetic.',
    keywords: ['how to calculate grades in google classroom','google classroom weighted grades','google classroom total points','google classroom grade categories','google classroom overall grade'],
    featureList: ['Three overall-grade systems compared','Official worked examples','Excused work handling','Teacher setup and student view'],
    sections: [
      { heading: 'The three overall-grade choices', paragraphs: [
        'Google’s teacher help lists No overall grade, Total points and Weighted by category. With no overall grade, Classroom does not calculate one and.',
        'Categories are required for weighted grading and optional for the other systems. Grades are calculated for the duration of the class; a new term or.',
      ]},
      { heading: 'Total points: larger assignments carry more weight', paragraphs: [
        'Google’s example is an essay at 90/100 and a test at 95/100: total earned 185, total possible 200, overall grade 92.5%. No category weight is needed.',
        'Total points is transparent when point values were designed as weights. It misleads when points were chosen casually—for example, a 200-point project.',
      ]},
      { heading: 'Weighted by category: average first, then weight', paragraphs: [
        'In Google’s weighted example, Essays count 50% with scores 70 and 80, averaging 75 and contributing 37.5. Tests count 50% with scores 90 and 100.',
        'If a weighted category has nothing in it yet, Classroom leaves it out and rescales the other weights in proportion. Google’s developer guide gives.',
        'One ambiguity must be stated honestly: Google’s teacher help says Classroom finds a student’s average for a category and illustrates it with.',
      ]},
      { heading: 'Teacher setup on the web', paragraphs: [
        'Google documents grading setup on a computer: open the class, go to Settings, choose the option beside “Overall grade calculation”, add grade.',
        'Grading setup and category creation are web/computer tasks, not mobile tasks, in the fetched help. Administrator defaults may populate new classes.',
      ]},
      { heading: 'Excused work, missing work and drop rules', paragraphs: [
        'An assignment marked Excused is removed from that student’s grade calculation in both total-points and weighted systems. Google’s example: five.',
        'Google’s help pages linked below do not document an automatic drop-lowest rule or a student what-if calculator in Google Classroom. Do not promise.',
      ]},
      { heading: 'What students see', paragraphs: [
        'Students see an overall grade only if the teacher shares it. Google’s Android help path is Classroom → class → Classwork → Your work, where the.',
        'Grade categories do not transfer to a student information system through SIS grade export, according to Google’s teacher help. A Classroom category structure may therefore differ from the official report-card structure. Sources: [Google Classroom grading setup](https://support.google.com/edu/classroom/answer/9184995), [student overall grade](https://support.google.com/edu/classroom/answer/9200158?hl=en&co=GENIE.Platform%3DAndroid) and [administrator default grading settings](https://support.google.com/edu/classroom/answer/15237665) and [Google for Developers, Classroom grades guide](https://developers.google.com/workspace/classroom/guides/key-concepts/grades).',
      ]},
      { heading: 'Troubleshooting: when your Classroom grade looks wrong', paragraphs: [
        'Check in this order: which overall-grade system did the teacher choose? Has the teacher shared overall grades with students? Is a weighted category.',
        'Remember the limits: categories do not transfer through SIS grade export, grades run for the duration of the class unless grading periods are used.',
      ]},
    ],
    table: { heading: 'Google Classroom systems compared', intro: 'The same scores can produce different overall grades under each system.', columns: ['System','Formula','Categories','Student overall grade'], rows: [['No overall grade','None','Optional','Not shown'],['Total points','Earned ÷ possible','Optional','If teacher shares'],['Weighted by category','Σ category average × weight','Required, total 100%','If teacher shares']] },
    example: { heading: 'Official weighted-category example', scenario: 'Essays 50% (70, 80) and Tests 50% (90, 100).', rows: [{label:'Essays contribution',value:'75 × 0.50 = 37.5'},{label:'Tests contribution',value:'95 × 0.50 = 47.5'},{label:'Overall grade',value:'85%'}], takeaway: 'Category averages are weighted after averaging; point totals alone do not decide the result.' },
    faqs: [
      { question: 'How does Google Classroom calculate weighted grades?', answer: 'It averages each grade category, multiplies each average by the category weight as a decimal and adds the contributions. Category weights must total 100%.' },
      { question: 'How does total points grading work?', answer: 'Classroom divides total points earned by total points possible. Google’s example, 185/200, gives 92.5%. Larger assignments naturally carry more influence.' },
      { question: 'Does Google Classroom drop the lowest grade?', answer: 'Google’s help pages linked in this guide do not document an automatic drop-lowest rule. It documents marking.' },
      { question: 'Why can’t I see my overall grade in Google Classroom?', answer: 'Your teacher may not share overall grades, or the class may use No overall grade. Student visibility is teacher-controlled.' },
      { question: 'Do excused assignments count as zero?', answer: 'No. Excused assignments are removed from the student’s grade calculation in both total-points and weighted systems.' },
      { question: 'Can grade categories be set up on mobile?', answer: 'Google’s teacher help describes grading setup and category creation on a computer/web, not mobile.' },
    ],
    related: [rel('/category-grade-calculator/','Category grade calculator','Model weighted categories before setting them.'),rel('/points-grade-calculator/','Points grade calculator','Total-points arithmetic in one place.'),rel('/blog/how-to-calculate-grades-in-canvas/','Grades in Canvas','Assignment groups and What-If compared.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast scores Classroom does not model.'),rel('/drop-lowest-score-calculator/','Drop lowest score calculator','External drop-lowest modelling.')],
  });
}

export function buildBlackboardGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-grades-in-blackboard', navLabel: 'Grades in Blackboard', h1: 'How to Calculate Grades in Blackboard LMS: Overall Grade, Weights and Schemas',
    title: 'How to Calculate Grades in Blackboard LMS', metaDescription: 'Blackboard LMS grade calculation explained: Overall Grade points, weighted and advanced formulas, proportional versus equal, drop scores and schemas.',
    badge: 'LMS guide', intro: 'Blackboard LMS, Anthology’s learning platform, calculates an Overall Grade from graded and posted items included by the instructor. The calculation.',
    keywords: ['how to calculate grades in blackboard','blackboard overall grade','blackboard weighted grades','blackboard grading schema','anthology blackboard gradebook'],
    featureList: ['Points, weighted and advanced types','Proportionally versus equally','Graded-points denominator warning','Drop scores and grading schemas'],
    sections: [
      { heading: 'Overall Grade: points, weighted or advanced', paragraphs: [
        'Anthology’s help describes three Overall Grade calculation types. Points selects categories or items and displays earned over available points, such.',
        'The Overall Grade tally counts items the instructor has graded and posted that count toward the course grade. Excluding an item removes its points.',
      ]},
      { heading: 'Proportionally versus equally inside a category', paragraphs: [
        'Within a weighted category, “Proportionally” divides raw scores by total points possible, so larger assignments exert more influence. “Equally”.',
        'Example: scores 9/10 (90%) and 60/100 (60%). Equally gives (90 + 60) ÷ 2 = 75%. Proportionally gives 69/110 = 62.7%. Neither is a software error.',
      ]},
      { heading: 'The denominator setting that makes mid-term grades look alarming', paragraphs: [
        'Blackboard offers “Calculate grades based on points earned out of total graded points.” Selected, the denominator includes graded items only.',
        'A graded zero is not the same as ungraded work. In the official illustration, 82 earned with a graded zero in the denominator becomes 82/200 = 41%..',
      ]},
      { heading: 'Drop Scores and Use only rules', paragraphs: [
        'Per category, Edit calculation rules can Drop Scores—removing a specified number of highest or lowest grades—or Use only the highest or lowest score..',
        'The fetched help does not specify how “lowest” is selected when items carry different point values, so this guide does not assert percentage-based or.',
      ]},
      { heading: 'Total Calculation columns are separate instruments', paragraphs: [
        'Instructors can add Total Calculation columns in addition to the Overall Grade column, weighted or points-based, including weighted columns that.',
        'Do not assume every calculated column is the course grade. A Total Calculation column might represent a unit, a category subtotal or an alternative.',
      ]},
      { heading: 'Grading schemas display the letter; they do not create the percentage', paragraphs: [
        'A grading schema converts points scored divided by points possible into a percentage, maps it to a range and displays a value such as B+ or.',
        'Default schema names and values are administrator-defined. Instructor changes apply only to that course, and later institution changes to a default are not reflected in existing courses. Therefore no universal Blackboard letter scale should be published from the product name. Check Manage Grade Schemas in Gradebook Settings and compare with the [letter grade calculator](/letter-grade-calculator/) using the same ranges. Sources: [Overall Grade column](https://help.anthology.com/blackboard/instructor/en/grading/how-grades-are-calculated/grade-columns/overall-grade-column.html), [Total Calculation column](https://help.anthology.com/blackboard/instructor/en/grading/grading-setup/grade-columns/total-calculation-column.html) and [grading schemas](https://help.anthology.com/blackboard/instructor/en/grading/how-grades-are-calculated/grading-schemas.html).',
      ]},
    ],
    table: { heading: 'Proportionally versus equally: same scores', intro: 'Scores 9/10 and 60/100 inside one weighted category.', columns: ['Setting','Calculation','Category result','Policy meaning'], rows: [['Equally','(90 + 60) ÷ 2','75.0%','Each item counts the same'],['Proportionally','69 ÷ 110','62.7%','Larger item dominates']] },
    example: { heading: 'Why an early Overall Grade can read 27%', scenario: 'A student has earned 82 points; 100 points have been graded; 300 points are included in the course total.', rows: [{label:'Graded-points denominator',value:'82 ÷ 100 = 82%'},{label:'All-included denominator',value:'82 ÷ 300 ≈ 27%'},{label:'With a graded zero',value:'82 ÷ 200 = 41%'}], takeaway: 'The denominator setting, not new learning evidence, explains the alarming mid-term figure.' },
    faqs: [
      { question: 'How does Blackboard calculate the Overall Grade?', answer: 'By the instructor’s chosen type: Points (earned over available), Weighted (percentages of 100), or Advanced.' },
      { question: 'What is the difference between proportionally and equally in Blackboard?', answer: 'Proportionally weights items by points possible; equally averages item percentages. Scores of 90% and 60%.' },
      { question: 'Why is my Blackboard grade so low early in the course?', answer: 'The denominator may include all course points rather than only graded points. Anthology’s example shows 82/300 ≈ 27% versus 82/100 = 82% for graded work only.' },
      { question: 'Can Blackboard drop the lowest grade?', answer: 'Yes. Category calculation rules include Drop Scores and Use only highest or lowest. The fetched help does not.' },
      { question: 'What letter scale does Blackboard use?', answer: 'The grading schema selected for the course, whose defaults are administrator-defined. There is no universal Blackboard band table to assume.' },
      { question: 'Is Blackboard Learn the current product name?', answer: 'Anthology’s current product page calls it Blackboard or Blackboard LMS. This guide uses Blackboard LMS (Anthology) on first mention.' },
    ],
    related: [rel('/category-grade-calculator/','Category grade calculator','Model weighted categories and subtotals.'),rel('/drop-lowest-score-calculator/','Drop lowest score calculator','Equal-weight drop arithmetic.'),rel('/letter-grade-calculator/','Letter grade calculator','Apply your course schema cutoffs.'),rel('/blog/how-to-calculate-grades-in-canvas/','Grades in Canvas','Compare group weighting and What-If.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast remaining Blackboard categories.')],
  });
}

export function buildMoodleGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-grades-in-moodle', navLabel: 'Grades in Moodle', h1: 'How to Calculate Grades in Moodle: Aggregation Methods Explained',
    title: 'How to Calculate Grades in Moodle: Aggregation', metaDescription: 'Moodle grade aggregation explained: Natural, weighted mean, simple weighted mean, mean, median and extra credit, with official worked examples.',
    badge: 'LMS guide', intro: 'Moodle calculates category grades by aggregation: grades are first normalised to percentages, combined by the category’s chosen strategy, then.',
    keywords: ['how to calculate grades in moodle','moodle grade aggregation','moodle weighted mean','moodle natural aggregation','moodle gradebook calculation'],
    featureList: ['Natural aggregation decoded','Weighted mean formula','Official Moodle examples','Admin availability warning'],
    sections: [
      { heading: 'Aggregation starts by normalising every grade', paragraphs: [
        'MoodleDocs explains that all grades are converted to percentage values between 0 and 1, aggregated, then converted to the category item’s.',
        'Empty entries need caution: a missing gradebook entry could mean not submitted, not yet graded or manually deleted. Before treating a category total.',
      ]},
      { heading: 'Natural aggregation: the default, total-points-like method', paragraphs: [
        'Natural aggregation sums grade values scaled by relative weights, and the category maximum is the sum of aggregated item maximums. Moodle’s example.',
        'Extra credit is supported: an item marked to act as extra credit adds its grade without adding its maximum to the category maximum. Moodle’s example.',
      ]},
      { heading: 'Weighted mean and simple weighted mean', paragraphs: [
        'Weighted mean multiplies each normalised grade by an assigned weight, adds the products and divides by total weight. With grades 0.7, 0.25 and 1.0.',
        'Simple weighted mean uses each item’s maximum grade as its weight: (0.7×100 + 0.25×80 + 1.0×10) ÷ 190 = 52.6, the same result as the Natural example.',
      ]},
      { heading: 'Mean, median, highest, lowest and mode', paragraphs: [
        'Mean of grades averages normalised values: (0.7 + 0.25 + 1.0) ÷ 3 = 65. Median takes the middle normalised value, 70 in the example. Highest takes.',
        'Lowest grade is usually combined with aggregating only non-empty grades, according to MoodleDocs, otherwise missing work can dominate the category..',
      ]},
      { heading: 'The administrator decides which methods you can choose', paragraphs: [
        'This is the most important practical limit. MoodleDocs states that by default the only available aggregation type is Natural. Other types must be.',
        'Disabling a type later removes it from the drop-down but does not change existing category calculations. A guide or video from another institution.',
      ]},
      { heading: 'What this guide does not claim', paragraphs: [
        'The official MoodleDocs aggregation page was fetched for this guide; the linked grade-categories page returned an access error during research, so.',
        'What can be verified is enough to audit a total: identify the aggregation strategy, normalise each grade, apply the formula and check extra-credit and empty-grade handling. Source: [MoodleDocs, Grade aggregation](https://docs.moodle.org/405/en/Grade_aggregation). For forecasting outside Moodle, use the [what-if grade calculator](/what-if-grade-calculator/) and the [average grade calculator](/average-grade-calculator/).',
      ]},
    ],
    table: { heading: 'Moodle aggregation on the same three grades', intro: 'Official example items: 70/100, 20/80 and 10/10; category maximum 100.', columns: ['Strategy','Calculation','Result'], rows: [['Mean of grades','(0.7 + 0.25 + 1.0) ÷ 3','65.0'],['Weighted mean (10/5/3)','(7 + 1.25 + 3) ÷ 18','62.5'],['Simple weighted mean','100 ÷ 190','52.6'],['Natural','100 ÷ 190','52.6'],['Median','Middle of 25, 70, 100','70.0'],['Highest / Lowest','Maximum / minimum','100 / 25']] },
    example: { heading: 'Why Natural and mean disagree', scenario: 'Grades 70/100, 20/80 and 10/10 in one category.', rows: [{label:'Natural / simple weighted',value:'100 ÷ 190 = 52.6'},{label:'Mean of percentages',value:'(70 + 25 + 100) ÷ 3 = 65.0'},{label:'Difference',value:'12.4 points from method alone'}], takeaway: 'The aggregation strategy is a grading policy, not a display preference.' },
    faqs: [
      { question: 'How does Moodle calculate category grades?', answer: 'Moodle normalises grades to percentages, aggregates them by the category strategy, then converts the result.' },
      { question: 'What is Natural aggregation in Moodle?', answer: 'A sum-of-grades method scaled by relative weights. In Moodle’s example, 70/100 + 20/80 + 10/10 gives 100/190 = 52.6%. Extra credit can count without adding its maximum.' },
      { question: 'Why can’t I select weighted mean in Moodle?', answer: 'A site administrator must make aggregation types other than Natural available. Availability and forced defaults are site configuration, not teacher preference alone.' },
      { question: 'What is simple weighted mean?', answer: 'Each normalised grade is weighted by the item’s maximum grade. It often matches Natural aggregation when weights have not been forced.' },
      { question: 'Does Moodle drop the lowest grade?', answer: 'This guide does not assert drop-lowest behaviour because the official grade-categories page could not be.' },
      { question: 'Why is my Moodle category total lower than my average percentage?', answer: 'Natural or simple weighted aggregation weights larger-maximum items more heavily, while mean of grades.' },
    ],
    related: [rel('/category-grade-calculator/','Category grade calculator','Weighted-mean planning outside Moodle.'),rel('/points-grade-calculator/','Points grade calculator','Natural aggregation as total points.'),rel('/average-grade-calculator/','Average grade calculator','Mean and median of a score list.'),rel('/blog/how-to-calculate-grades-in-blackboard/','Grades in Blackboard','Compare proportional and equal weighting.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast remaining category outcomes.')],
  });
}

export function buildVerifyCalculationsPage(): ToolPageEntry {
  return guide({
    slug: 'how-we-verify-calculations', navLabel: 'How we verify calculations', h1: 'How We Verify Calculations at Easy Grade Tool',
    title: 'How We Verify Calculations | Easy Grade Tool', metaDescription: 'How Easy Grade Tool verifies calculator formulas: plain functions, automated worked-example tests, official sources, honest dates and corrections.',
    badge: 'Trust & methodology', intro: 'A calculator earns trust by showing its formula, testing the same arithmetic it publishes and admitting where a rule could not be verified. Easy.',
    keywords: ['how we verify calculations','calculator methodology','grade calculator accuracy','formula verification','easy grade tool methodology'],
    featureList: ['Formulas as plain tested functions','Worked examples checked before release','Official sources for institutional rules','Unverified rules labelled estimates'],
    sections: [
      { heading: 'Formulas are code, not screenshots of answers', paragraphs: [
        'Each calculator formula is implemented as a plain function with named inputs and outputs. That matters because the same function can be exercised by.',
        'Before release, the build runs academic-math verification, grading-scale verification and launch checks. The launch audit examines prerendered pages.',
      ]},
      { heading: 'Worked examples are test cases', paragraphs: [
        'Worked examples are chosen to expose boundary behaviour, not only easy middles: impossible needed scores, empty categories, credit weighting, curve.',
        'For example, a student at 88% on 75% of a course needs (90 − 66) ÷ 0.25 = 96% on a 25% final to reach 90%. If a tool returned 92% for those inputs.',
      ]},
      { heading: 'Institutional rules need institutional sources', paragraphs: [
        'Arithmetic is universal; grading policy is not. University CGPA conversions follow each university’s published ordinance or regulation where one can.',
        'When an official rule cannot be verified, the page must say so. Some university conversion formulas circulating on calculator sites could not be.',
      ]},
      { heading: 'Dates mean what they say', paragraphs: [
        'Page “last updated” bylines and schema dates come from each page’s real last-change date, aligned with the sitemap. Unchanged pages are not stamped.',
        'This distinction matters. Editing a guide’s wording updates that guide’s date; it does not prove every formula on the site was rechecked that day..',
      ]},
      { heading: 'Privacy and independence', paragraphs: [
        'Calculations run in the browser and calculator inputs are not sent to a server. The site has no ads and no accounts. It does use Google Analytics to.',
        'No academic reviewer is listed because no real, named reviewer has agreed to be listed. Inventing credentials would be a trust failure. Authorship is.',
      ]},
      { heading: 'How corrections work', paragraphs: [
        'Email [support@easygradetool.com](mailto:support@easygradetool.com) with the calculator or guide, the numbers entered, the result shown and the.',
        'Verified errors are corrected on the affected page. If a formula family was wrong, related pages and examples are checked rather than patching only.',
      ]},
    ],
    table: { heading: 'Verification layers', intro: 'Each layer catches a different class of error; none replaces an official school rule.', columns: ['Layer','What it checks','What it cannot prove'], rows: [['Formula functions','Arithmetic implementation','That a school uses that policy'],['Worked examples','Published numbers match tools','Every possible input'],['Official sources','Ordinances and vendor behaviour','Rules that were not published'],['Launch audit','Pages, links, schema, sitemap','Ranking or admission outcomes'],['Reader corrections','Real-world discrepancies','Unreported errors']] },
    example: { heading: 'A check a reader can reproduce', scenario: 'Current grade 88% on 75% of a course; final worth 25%; target 90%.', rows: [{label:'Banked points',value:'88 × 0.75 = 66'},{label:'Needed final',value:'(90 − 66) ÷ 0.25 = 96%'},{label:'If tool disagrees',value:'Report inputs and expected result'}], takeaway: 'Published arithmetic lets readers audit the calculator instead of trusting it blindly.' },
    faqs: [
      { question: 'Who verifies Easy Grade Tool calculations?', answer: 'Muhammad Mansoor Haidar, the owner and developer, maintains the formulas and automated checks. No separate editorial team or named academic reviewer is claimed.' },
      { question: 'Are worked examples tested?', answer: 'Yes. Formula functions and worked examples are checked by automated verification before release, and guide examples state their arithmetic for reader reproduction.' },
      { question: 'What happens when a formula cannot be verified?', answer: 'It is labelled an estimate with an honest source note, or omitted. Unverifiable institutional rules are not presented as official.' },
      { question: 'When were formulas last checked?', answer: 'Formulas and grading tables were last reviewed on October 25, 2026. Individual page update dates are separate and reflect each page’s real last change.' },
      { question: 'How do I report a wrong result?', answer: 'Email support@easygradetool.com with the page, inputs, shown result, expected result and any official source governing the policy.' },
      { question: 'Are my calculator inputs uploaded?', answer: 'No. Calculations run in your browser. Google Analytics counts visits as disclosed in the privacy policy, but entered grades are not sent for calculation.' },
    ],
    related: [rel('/editorial-policy/','Editorial policy','Authorship, sourcing, dating and corrections.'),rel('/about/','About & methodology','Who runs the site and the formula models.'),rel('/privacy/','Privacy policy','Analytics and browser-local calculation disclosed.'),rel('/contact/','Contact','Send a correction with reproducible inputs.'),rel('/blog/','Grading guides','Guides that show their arithmetic.')],
  });
}

export function buildEditorialPolicyPage(): ToolPageEntry {
  return guide({
    slug: 'editorial-policy', navLabel: 'Editorial policy', h1: 'Editorial Policy: Authorship, Sources, Dates and Corrections',
    title: 'Editorial Policy | Easy Grade Tool', metaDescription: 'Easy Grade Tool editorial policy: named authorship, official-source standards, honest dating, no invented statistics and how corrections are handled.',
    badge: 'Trust & methodology', intro: 'Easy Grade Tool publishes calculators and guides about grading systems that vary by school, university and software platform. This policy states who.',
    keywords: ['editorial policy','easy grade tool editorial standards','corrections policy','grading sources policy','authorship policy'],
    featureList: ['Named owner and author','Official sources first','Honest per-page dates','Corrections by reproducible evidence'],
    sections: [
      { heading: 'Authorship and accountability', paragraphs: [
        'Easy Grade Tool is designed and maintained by Muhammad Mansoor Haidar, its owner and developer. The same person builds the calculators, writes and.',
        'No academic reviewer is listed. A reviewer will be named only if a real person with stated credentials agrees to be listed. Until then, pages must.',
      ]},
      { heading: 'Source hierarchy', paragraphs: [
        'For institutional rules, the governing document wins: university ordinance, examination regulation, registrar publication, syllabus or programme.',
        'Calculator-site repetition is not evidence. A formula copied across many websites remains unverified until traced to an authority. Where research.',
      ]},
      { heading: 'Numbers, statistics and examples', paragraphs: [
        'Worked examples use stated arithmetic and are checked against the relevant calculator. Benchmarks are labelled general guidance unless an official.',
        'When a number is an estimate, the page says estimate. When a conversion depends on a local table, the table or its absence is disclosed. When a.',
      ]},
      { heading: 'Dating policy', paragraphs: [
        'Each page’s visible update date and schema dateModified reflect that page’s real last change and align with the sitemap. Pages are not.',
        'Substantive corrections update the affected page date. Typographical or layout changes also change the page, so its date may move without implying a.',
      ]},
      { heading: 'Corrections and updates', paragraphs: [
        'Send corrections to [support@easygradetool.com](mailto:support@easygradetool.com) with the page, inputs or quoted claim, expected result and.',
        'If a correction affects a family of pages, the family is checked. If evidence remains unavailable, the claim is downgraded to an estimate or removed.',
      ]},
      { heading: 'Independence, advertising and privacy', paragraphs: [
        'The site has no ads and no accounts. Calculations run in the browser; entered grades are not sent to a server for calculation. Google Analytics.',
        'Guides link to calculators because the tools implement the arithmetic being explained. That internal relationship is disclosed by context: the same.',
      ]},
    ],
    table: { heading: 'How claims are treated', intro: 'Evidence strength decides wording.', columns: ['Evidence','Wording used','Example'], rows: [['Official ordinance or vendor help','Stated with citation','University conversion formula'],['Common practice, no universal rule','General guidance','GPA orientation bands'],['Formula not traceable to authority','Labelled estimate','Unverified CGPA conversion'],['No reliable evidence','Omitted','Unfetched LMS menu steps'],['Reader-reported error','Checked, then corrected','Reproducible calculator mismatch']] },
    example: { heading: 'A correction from report to fix', scenario: 'A reader reports that a needed-final result disagrees with hand arithmetic.', rows: [{label:'Report includes',value:'Page, inputs, shown and expected results'},{label:'Check',value:'Reproduce formula and worked example'},{label:'Fix',value:'Correct shared code, retest related pages'}], takeaway: 'Corrections are evidence-led and applied to the formula family, not only the reported URL.' },
    faqs: [
      { question: 'Who writes Easy Grade Tool guides?', answer: 'Muhammad Mansoor Haidar, the owner and developer. There is no separate editorial team, and no academic reviewer is claimed.' },
      { question: 'What sources does Easy Grade Tool trust?', answer: 'Governing institutional documents and official vendor help first, then reputable educational guidance. Repetition across calculator sites is not treated as verification.' },
      { question: 'How are page dates assigned?', answer: 'From each page’s real last change, aligned across byline, schema and sitemap. Pages are not blanket-stamped fresh, and publish dates appear only where known.' },
      { question: 'How do I request a correction?', answer: 'Email support@easygradetool.com with the page, the claim or inputs, the expected result and the governing source if policy is disputed.' },
      { question: 'Does Easy Grade Tool accept sponsored content?', answer: 'The site has no ads. Guides link to its own calculators transparently because the same owner maintains both; external source links are references, not endorsements.' },
      { question: 'What if a rule cannot be verified?', answer: 'The claim is labelled an estimate, narrowed to what evidence supports, or omitted. Missing evidence is stated rather than filled with invention.' },
    ],
    related: [rel('/how-we-verify-calculations/','How we verify calculations','Testing, sources and correction workflow.'),rel('/about/','About & methodology','Owner, formulas and accountability.'),rel('/privacy/','Privacy policy','Analytics disclosure and local calculation.'),rel('/contact/','Contact','Report an error with evidence.'),rel('/blog/','Grading guides','Articles governed by this policy.')],
  });
}

export const GUIDE_ENGINE_PAGES: Record<string, ToolPageEntry> = {
  'blog/gpa-scale-explained': buildGpaScaleGuide(),
  'blog/what-is-a-good-gpa': buildGoodGpaGuide(),
  'blog/how-to-raise-your-gpa': buildRaiseGpaGuide(),
  'blog/percentage-to-letter-grade-guide': buildPercentageLetterGuide(),
  'blog/how-final-exams-affect-your-grade': buildFinalExamsGuide(),
  'blog/how-grade-curving-works': buildCurvingGuide(),
  'blog/how-to-calculate-grades-in-canvas': buildCanvasGuide(),
  'blog/how-to-calculate-grades-in-google-classroom': buildGoogleClassroomGuide(),
  'blog/how-to-calculate-grades-in-blackboard': buildBlackboardGuide(),
  'blog/how-to-calculate-grades-in-moodle': buildMoodleGuide(),
  'how-we-verify-calculations': buildVerifyCalculationsPage(),
  'editorial-policy': buildEditorialPolicyPage(),
};
