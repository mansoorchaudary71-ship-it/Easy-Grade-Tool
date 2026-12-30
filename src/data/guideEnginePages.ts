import type { ToolPageEntry, ToolPageFaq, ToolPageRelated, ToolPageSection, ToolPageTable } from './toolPageTypes';
import { CONTENT_REVIEWED_ON } from './siteIdentity';

/** Human form of CONTENT_REVIEWED_ON, so trust-page copy can never drift from the constant other pages render. */
const CONTENT_REVIEWED_LABEL = new Date(`${CONTENT_REVIEWED_ON}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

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
    intro: 'On the common 4.0 scale, an A is 4.0 grade points, a B is 3.0, a C is 2.0, a D is 1.0 and an F is 0.0, and GPA is the credit-weighted average of those points. A GPA scale is a translation table: it turns each letter grade into grade points, then averages those points with credit hours as the weights. The familiar 4.0 scale is only one version. Schools differ on plus/minus steps, whether an A+ can exceed 4.0, and how much extra credit honors or AP courses receive, so the scale printed by your own school is always the authority.',
    keywords: ['gpa scale', '4.0 gpa scale', 'grade point scale', 'gpa points chart', 'plus minus gpa scale'],
    featureList: ['Full 4.0 grade-point table', 'Credit hours explained with arithmetic', 'Weighted bonuses kept separate', 'When a percentage is not a GPA'],
    sections: [
      { heading: 'The standard 4.0 scale, letter by letter', paragraphs: [
        'On the standard scale an A is worth 4.0 grade points, a B 3.0, a C 2.0, a D 1.0 and an F 0.0. Plus/minus versions split each letter into smaller steps, commonly A− 3.7, B+ 3.3, B− 2.7, C+ 2.3, C− 1.7 and D+ 1.3. Some schools cap A+ at 4.0; others award 4.3 or 4.33. That single policy choice changes a transcript, which is why a GPA should always be reported with its scale.',
        'The College Board describes the 4.0 scale as one common example rather than a universal formula and warns that schools use different cutoffs and may not use pluses and minuses at all. Its general table maps A to 90–100 and 4.0 points, B to 80–89 and 3.0, C to 70–79 and 2.0, with D and F below that. Treat percentage bands as a rough bridge, not a conversion law: your school may award an A from 93, use a 7-point scale, or record only letters. Source: [College Board, How to Calculate Your GPA on a 4.0 Scale](https://collegeplanning.collegeboard.org/plan-for-college/college-basics/how-to-convert-gpa-4.0-scale).',
      ]},
      { heading: 'Credit hours are the weights inside the average', paragraphs: [
        'GPA is not usually a simple average of letters. Each course contributes quality points: grade points multiplied by credit hours. Add the quality points, divide by total credits, and the result is the GPA. A four-credit A therefore pulls twice as hard as a two-credit A, while a one-credit elective can soften or sharpen the result only slightly.',
        'Suppose you earn an A in a 4-credit course, a B+ in a 3-credit course and a C in a 2-credit course. Quality points are 4.0 × 4 = 16.0, 3.3 × 3 = 9.9 and 2.0 × 2 = 4.0, for 29.9 points over 9 credits. The GPA is 29.9 ÷ 9 = 3.32. If you ignored credits and averaged 4.0, 3.3 and 2.0, you would get 3.10 and understate the term because the strongest grade sat in the heaviest course.',
      ]},
      { heading: 'Semester, cumulative and major GPA are different averages', paragraphs: [
        'A semester GPA uses one term. A cumulative GPA combines every graded credit in the record, weighted by credits, so early terms become harder to move as the denominator grows. A major GPA filters the same arithmetic to courses in a program. None is more “real” than the others; each answers a different question, and applications or employers may ask for a specific one.',
        'Combining GPAs requires credits. A 3.80 over 60 credits and a 3.20 over 15 credits do not average to 3.50. They combine as (3.80 × 60 + 3.20 × 15) ÷ 75 = 276 ÷ 75 = 3.68. The larger record dominates, exactly as it should. The [cumulative GPA calculator](/cumulative-gpa-calculator/) performs that weighting and shows why one strong term moves a long record slowly.',
      ]},
      { heading: 'Weighted GPA adds a school policy on top of the scale', paragraphs: [
        'Weighted GPA starts from grade points and adds a bonus for course level, commonly 0.5 for honors and 1.0 for AP or IB in schools that use those values. The bonus is local policy, not part of the 4.0 scale itself. Two schools can award different weighted GPAs for identical letters because their bonus tables differ.',
        'Keep the two numbers conceptually separate. Unweighted GPA compares grades on a common ceiling; weighted GPA also rewards course difficulty inside one school’s system. Our [weighted vs unweighted GPA guide](/weighted-vs-unweighted-gpa/) works the same transcript both ways, and the [weighted GPA calculator](/weighted-gpa-calculator/) lets you enter your school’s actual bonuses instead of assuming ours.',
      ]},
      { heading: 'Percentages, letters and GPA points are not interchangeable', paragraphs: [
        'A percentage measures performance inside one assessment. A letter compresses that percentage into a band. Grade points then assign a number to the letter for averaging. Information is lost at each step: 90% and 99% may both become an A and then 4.0 points. That compression is why converting a GPA back into an exact percentage is impossible without the original marks and the school’s bands.',
        'When a form asks for a percentage, use the percentage your institution certifies. When it asks for GPA, report the GPA and scale. If you only need an estimate for planning, the [letter grade calculator](/letter-grade-calculator/) and [GPA converter](/gpa-converter/) label the scale being used so the estimate does not masquerade as an official conversion.',
      ]},
      { heading: 'How to read any GPA scale in four checks', paragraphs: [
        'First, find the ceiling: 4.0, 4.33, 5.0 and 10.0 scales all exist. Second, check plus/minus values, especially A+ and D−. Third, confirm whether credits weight the average and whether pass/fail, repeated or transferred courses are included. Fourth, separate course-level bonuses from grade points. Those four checks prevent nearly every GPA misunderstanding.',
        'For your own record, enter courses once in the [GPA calculator](/gpa-calculator/) with credits and letters. Then compare the result with the transcript. If they differ, the difference usually points to a policy detail—A+ handling, repeated-course replacement, excluded credits or rounding—rather than an arithmetic error.',
      ]},
      { heading: 'Common mistakes when reading a GPA scale', paragraphs: [
        'Averaging two GPAs without their credits is the classic error: 3.80 over 60 credits and 3.20 over 15 credits combine to 3.68, not 3.50. Converting a GPA to a percentage by dividing by 4.0 is the second: 3.5 ÷ 4.0 = 87.5 arithmetically, but letter bands and credit weighting mean it is not an official percentage.',
        'Watch the edges of the table. Some schools use third-point steps (A− 3.67, B+ 3.33) instead of 3.7 and 3.3, some cap A+ at 4.0 and others award 4.3, and some do not use D− at all. If your hand calculation disagrees with a transcript, check those edge values, repeated-course rules and excluded credits before assuming the registrar made an arithmetic error.',
      ]},
    ],
    table: { heading: 'Common 4.0 grade-point values', intro: 'Plus/minus values vary by school; this is the widely used pattern, not a universal rule.', columns: ['Letter', 'Grade points', 'Letter', 'Grade points'], rows: [['A+','4.0 or 4.3','C+','2.3'],['A','4.0','C','2.0'],['A−','3.7','C−','1.7'],['B+','3.3','D+','1.3'],['B','3.0','D','1.0'],['B−','2.7','D−','0.7'],['F','0.0','—','—']] },
    example: { heading: 'Worked semester on the 4.0 scale', scenario: 'A (4 credits), B+ (3 credits) and C (2 credits).', rows: [{label:'Quality points',value:'16.0 + 9.9 + 4.0 = 29.9'},{label:'Total credits',value:'9'},{label:'Semester GPA',value:'29.9 ÷ 9 = 3.32'}], takeaway: 'Credits decide how hard each grade pulls; ignoring them would give the wrong average.' },
    faqs: [
      { question: 'What is the highest GPA on a 4.0 scale?', answer: 'Usually 4.0. Some schools award 4.3 or 4.33 for an A+, and weighted GPAs can exceed 4.0 because bonuses are added for advanced courses. Always state the scale beside the number.' },
      { question: 'Is a 3.5 GPA the same as 87.5%?', answer: 'No. Dividing 3.5 by 4.0 gives 87.5 arithmetically, but GPA points come from letter bands and credit weighting, so that quotient is not an official percentage. Use your institution’s certified percentage when one is required.' },
      { question: 'Do credit hours matter in GPA?', answer: 'Yes, in most college systems. Quality points equal grade points multiplied by credits, so a high-credit course affects GPA more than a low-credit course with the same letter.' },
      { question: 'Why does my calculated GPA differ from my transcript?', answer: 'Common causes are A+ policy, plus/minus values, repeated-course rules, pass/fail exclusions, transfer credits and rounding. Compare course by course against your school’s published scale.' },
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
    badge: 'GPA guide', intro: 'On a 4.0 unweighted scale, 3.0 is generally good — a B average — and 3.5 or above is generally strong. Those are conventions, not universal cutoffs: a good GPA depends on the scale, the level of study and the decision the number will inform. A 3.0 can be solid in one context, the minimum in another and below a program threshold in a third. This guide gives clearly labeled general benchmarks, separates them from official requirements, and shows how to judge your own number without pretending one cutoff fits everyone.',
    keywords: ['what is a good gpa','good gpa high school','good college gpa','good graduate gpa','is 3.5 a good gpa'],
    featureList: ['Benchmarks by level, clearly labeled','No invented admission statistics','Scale and weighting warnings','How to judge your own GPA'],
    sections: [
      { heading: 'Start with the scale, not the adjective', paragraphs: [
        'Before calling a GPA good, identify its ceiling and weighting. A 3.6 unweighted on a 4.0 scale, a 4.2 weighted on a 5.0 scale and a 7.8 on a 10-point CGPA scale are not comparable as bare numbers. Course difficulty, credit load and grading practice also matter. The [GPA scale guide](/blog/gpa-scale-explained/) explains the translation table behind the number.',
        'The College Board notes that high schools calculate GPA differently and that colleges may recalculate transcripts, sometimes removing noncore courses or adjusting weighting. That is a useful warning against universal league tables: the reader of your GPA may not use the same formula that produced it. Source: [College Board GPA guidance](https://collegeplanning.collegeboard.org/plan-for-college/college-basics/how-to-convert-gpa-4.0-scale).',
      ]},
      { heading: 'High school: what the ranges usually signal', paragraphs: [
        'On an unweighted 4.0 scale, general guidance often treats 3.5–4.0 as strong, 3.0–3.49 as solid to good, 2.5–2.99 as mixed and below 2.5 as an area needing attention. These are orientation bands, not admission promises. A student with a 3.4 in demanding courses may present a stronger record than a 3.7 built from less rigorous classes, and colleges read the transcript behind the average.',
        'Weighted GPA needs local context. A 4.2 means little until the bonus table is known: with a 1.0 AP bonus it may reflect mostly As and Bs in advanced courses; with smaller bonuses it implies a different mix. Report weighted and unweighted figures together when an application allows it, and use the [high school GPA calculator](/high-school-gpa-calculator/) to see both from the same courses.',
      ]},
      { heading: 'College: standing, honors and program thresholds', paragraphs: [
        'In college, 3.5 and above is generally a strong cumulative record, 3.0–3.49 is commonly regarded as good, and 2.0 is a frequent minimum boundary for good academic standing at many institutions. That last figure is not universal: programs can set higher progression, scholarship, internship or graduation requirements, and the catalog for your institution controls.',
        'Latin honors and dean’s-list cutoffs are also institutional. One university may reserve its highest honor for 3.9, another for 3.75; a term honor may require a minimum credit load as well as a GPA. Never copy a cutoff from another university. If a threshold matters, find it in the registrar or program handbook and plan against that exact number with the [target GPA calculator](/target-gpa-calculator/).',
      ]},
      { heading: 'Graduate school: the floor is often higher', paragraphs: [
        'Graduate programs commonly expect stronger records because admission is selective and coursework is specialized. As general orientation, 3.5–4.0 is strong, 3.0–3.49 may be acceptable or competitive depending on field and institution, and below 3.0 often needs explanation or compensating evidence. Funding, assistantships and professional programs can impose their own minima.',
        'Once enrolled, graduate GPA rules can be stricter than undergraduate rules. Some programs require a minimum cumulative GPA to remain in good standing and may treat grades below B as failing to meet program expectations. Those are local regulations, not properties of the 4.0 scale, so the program handbook is the source to trust.',
      ]},
      { heading: 'Judge the trend and the credits, not only the headline', paragraphs: [
        'Two students can share a 3.30 cumulative GPA with very different stories. One may have improved from 2.8 to 3.8; the other may have fallen from 3.8 to 2.8. Recent terms, major-course performance and credit load often explain readiness better than the cumulative figure alone. Admissions and employers may ask for major GPA or final-two-years GPA for exactly that reason.',
        'Credits also decide how much room remains. A first-year student with 30 credits can move a cumulative GPA far more in one term than a senior with 105 credits. Before setting a target, calculate the required term GPA. If it exceeds 4.0, the honest plan is a longer horizon or a revised target, not a promise the arithmetic cannot keep.',
      ]},
      { heading: 'A practical way to answer “is my GPA good?”', paragraphs: [
        'Ask four questions. What scale and weighting produced it? What threshold does the actual decision use? How does it compare with the course difficulty and trend? How many credits remain to change it? If the GPA clears the relevant threshold with a credible trend, it is good for that purpose even if a generic chart would label it merely solid.',
        'Use the [GPA calculator](/gpa-calculator/) for the current record, the [cumulative calculator](/cumulative-gpa-calculator/) for combined terms and [how to raise your GPA](/blog/how-to-raise-your-gpa/) for a recovery plan. The aim is not to chase an adjective; it is to meet the real requirement with grades you can sustain.',
      ]},
      { heading: 'Common mistakes when judging whether a GPA is good', paragraphs: [
        'Comparing a weighted GPA with an unweighted benchmark, copying another university’s honors cutoff, and reading the cumulative number without its trend are the three usual errors. A rising 3.30 and a falling 3.30 are different records, and a 4.2 weighted GPA says nothing until the bonus table behind it is known.',
        'The limit of every general band on this page is the same: it cannot tell you whether you clear a specific scholarship, employer screen, program minimum or honors line. Name the actual decision first, find its published threshold, and judge your GPA against that number — not against an adjective.',
      ]},
    ],
    table: { heading: 'General GPA orientation bands (4.0 unweighted)', intro: 'General guidance only. Official thresholds come from your school or program.', columns: ['GPA range','Plain-language reading','What to check next'], rows: [['3.5–4.0','Strong','Honors and selective thresholds'],['3.0–3.49','Good to solid','Program and scholarship minima'],['2.5–2.99','Mixed','Trend, major GPA, remaining credits'],['2.0–2.49','Needs attention','Academic-standing rules'],['Below 2.0','At risk in many systems','Advisor and recovery plan urgently']] },
    example: { heading: 'Same GPA, different meaning', scenario: 'Two cumulative records both read 3.30.', rows: [{label:'Student A trend',value:'2.80 → 3.80 (improving)'},{label:'Student B trend',value:'3.80 → 2.80 (falling)'},{label:'Headline GPA',value:'3.30 for both'}], takeaway: 'The trend and recent coursework can matter as much as the cumulative headline.' },
    faqs: [
      { question: 'Is a 3.5 GPA good?', answer: 'On a 4.0 unweighted scale, 3.5 is generally strong in high school and college. Whether it clears a specific admission, scholarship or honors threshold depends on that institution’s published requirement.' },
      { question: 'Is a 3.0 GPA good?', answer: 'A 3.0 is commonly a solid B average and may satisfy many minimum requirements, but selective programs and honors often expect more. Check the exact threshold for your goal.' },
      { question: 'What GPA do colleges want?', answer: 'There is no single college GPA requirement. Colleges read course rigor, trends and school context, and some recalculate GPA. Use each college’s published admitted-student profile and requirements rather than a generic cutoff.' },
      { question: 'Is a 4.2 weighted GPA good?', answer: 'Usually yes, but only in local context. The bonus table decides what grades produced 4.2, so compare it with your unweighted GPA and course levels.' },
      { question: 'What is a good graduate school GPA?', answer: 'As general orientation, 3.5–4.0 is strong and 3.0–3.49 may be acceptable depending on field and institution. Program minima and funding rules override general bands.' },
      { question: 'Can a low GPA be explained?', answer: 'Yes, briefly and factually: identify the affected period, what changed, and show the subsequent trend. Evidence of sustained improvement carries more weight than a long excuse.' },
    ],
    related: [rel('/gpa-calculator/','GPA calculator','Check your current semester and cumulative GPA.'),rel('/target-gpa-calculator/','Target GPA calculator','Find the term GPA a goal requires.'),rel('/blog/how-to-raise-your-gpa/','How to raise your GPA','A math-backed recovery plan.'),rel('/blog/gpa-scale-explained/','GPA scale explained','Why scale and credits change the meaning.'),rel('/weighted-vs-unweighted-gpa/','Weighted vs unweighted GPA','Report both numbers correctly.')],
  });
}

export function buildRaiseGpaGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-raise-your-gpa', navLabel: 'How to raise your GPA', h1: 'How to Raise Your GPA: The Math, the Timeline and a Term Plan',
    title: 'How to Raise Your GPA: Math and a Term Plan', metaDescription: 'How to raise your GPA with credit-weighted math, realistic timelines, course choices, repeat policies and a worked recovery example.',
    badge: 'Student guide', intro: 'You raise a cumulative GPA only by earning term grades above it, and your completed credits decide how fast it can move. Calculate the required term GPA first; if it is above 4.0, extend the timeline instead of chasing an impossible term. Raising a GPA is an arithmetic problem before it is a motivation problem. Credits already earned decide how fast the cumulative average can move, and the next term’s credit load decides how much leverage you have. This guide calculates what is possible, then turns that number into a course and study plan you can actually follow.',
    keywords: ['how to raise your gpa','improve gpa','raise cumulative gpa','gpa recovery','how long to raise gpa'],
    featureList: ['Required term GPA formula','Realistic recovery timelines','Credit-load strategy','Repeat and withdrawal cautions'],
    sections: [
      { heading: 'Calculate the term GPA your target requires', paragraphs: [
        'Let current GPA be G over C completed credits, target T, and next term n credits. The required term GPA is [T × (C + n) − G × C] ÷ n. If the result is above your scale ceiling, the target cannot be reached in that term. If it is only slightly below the ceiling, the plan may be mathematically possible but fragile: one B can break it.',
        'Example: a 2.80 GPA over 60 credits, target 3.00, next term 15 credits. Required term GPA = [3.00 × 75 − 2.80 × 60] ÷ 15 = [225 − 168] ÷ 15 = 3.80. That is a demanding but possible term. Spread over 30 credits, the requirement falls to [270 − 168] ÷ 30 = 3.40, a far more sustainable plan. The [target GPA calculator](/target-gpa-calculator/) solves the same equation for your numbers.',
      ]},
      { heading: 'Why cumulative GPA moves slowly', paragraphs: [
        'Cumulative GPA is a weighted average with a growing denominator. Early in a degree, one term is a large share of the record; later, the same term is diluted by every credit already banked. This is not a judgment on effort. It is the mathematics of averages, and planning around it prevents both despair and false promises.',
        'A student at 3.20 over 90 credits who earns a perfect 4.00 over 15 credits reaches (288 + 60) ÷ 105 = 3.31. The gain is 0.11 despite a flawless term. The same perfect term after only 30 credits moves 3.20 to (96 + 60) ÷ 45 = 3.47. Knowing which situation you are in changes the target, the timeline and the course load you should attempt.',
      ]},
      { heading: 'Choose credits for leverage without overloading', paragraphs: [
        'More credits create more leverage, but only if grades hold. Adding a course you are likely to fail does not raise GPA; it adds low quality points and consumes time from other classes. A balanced load with courses sequenced sensibly usually beats a heroic overload. Prerequisites, lab hours and assessment clustering matter as much as the credit count.',
        'Prioritize high-credit courses where improvement is realistic. Moving a 4-credit course from C (2.0) to B (3.0) adds 4 quality points; the same letter improvement in a 1-credit course adds 1. Protect the heavy courses first, use office hours early, and track category grades during the term with the [category grade calculator](/category-grade-calculator/) rather than discovering the outcome at the end.',
      ]},
      { heading: 'Fix the grade-production system, not just the final week', paragraphs: [
        'Most GPA recovery is boring: attend, submit every graded item, start assignments before the deadline pressure, and review errors while the next assessment can still benefit. Zeros are especially destructive because they remove points that later excellence must first repay. The [zero impact calculator](/zero-impact-calculator/) shows how one missing assignment can outweigh several strong quizzes.',
        'Build a weekly grade ledger. For each course, record category weights, points earned, points possible and the score needed on remaining work. The [what-if grade calculator](/what-if-grade-calculator/) turns that ledger into scenarios. When a course is slipping, the ledger tells you whether the lever is a final exam, a project, extra credit or simply stopping further losses.',
      ]},
      { heading: 'Repeats, withdrawals and pass/fail: read the local rule', paragraphs: [
        'Repeating a course can help or barely matter depending on policy. Some institutions replace the old grade, some average both attempts, and some count both with credits. Withdrawal may protect GPA but can affect progress, aid or visa status. Pass/fail can shield a risky elective or remove a needed grade from the average. None of these moves is universally safe.',
        'Before using any of them, read the catalog rule and speak to an advisor, especially where financial aid, athletic eligibility, immigration status or program progression is involved. Put the policy outcome into the calculator explicitly: model replacement and both-attempts scenarios separately so the decision rests on your institution’s arithmetic, not folklore.',
      ]},
      { heading: 'A one-term recovery plan that respects the math', paragraphs: [
        'Week one: calculate required term GPA and set a target with margin. Weeks two to four: confirm every syllabus weight, deadline and grading scale, and meet instructors for the heaviest courses. Mid-term: recompute each course from actual points, drop or seek help where policy and evidence justify it, and reallocate study time to the largest recoverable point pools. Final weeks: use needed-score calculations to prioritize revision by weight, not anxiety.',
        'After grades post, update the cumulative record and reset the horizon. A GPA rarely jumps in one term late in a degree; it climbs through repeated terms above the current average. Every term GPA higher than your cumulative GPA pulls the cumulative up, and the [semester GPA calculator](/semester-gpa-calculator/) plus [cumulative calculator](/cumulative-gpa-calculator/) keep that progress visible.',
      ]},
      { heading: 'Common mistakes that stall a GPA recovery', paragraphs: [
        'Overloading credits to gain leverage, retaking a course before reading the replacement rule, and letting zeros accumulate while studying for one big exam all stall recovery. A required term GPA above 4.0 is not a motivation problem either; it means the timeline, not the effort, has to change.',
        'Use the support that exists before mid-term: check what your institution offers — office hours, tutoring, writing centers and academic advising — and use it in the first weeks, before demand peaks. If illness or a documented hardship hits mid-term, ask your institution about incomplete, withdrawal and pass/fail deadlines before the last week, because each option has eligibility and aid consequences that vary by school.',
      ]},
    ],
    table: { heading: 'Required term GPA from 2.80 over 60 credits', intro: 'Target 3.00. More future credits lower the required average.', columns: ['Future credits','Required GPA','Reading'], rows: [['15','3.80','Demanding one-term jump'],['30','3.40','Strong but sustainable'],['45','3.27','Steady recovery'],['60','3.20','Long-horizon climb']] },
    example: { heading: 'Worked recovery target', scenario: 'Current 2.80 over 60 credits; target 3.00 after 15 more credits.', rows: [{label:'Current quality points',value:'2.80 × 60 = 168'},{label:'Target quality points',value:'3.00 × 75 = 225'},{label:'Required term GPA',value:'(225 − 168) ÷ 15 = 3.80'}], takeaway: 'The same target over 30 credits needs 3.40 — timeline is a strategy, not a failure.' },
    faqs: [
      { question: 'How fast can I raise my cumulative GPA?', answer: 'It depends on completed credits and future load. Use required term GPA = [target × total credits − current GPA × completed credits] ÷ future credits. If the result exceeds 4.0, extend the timeline.' },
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
    badge: 'Grading guide', intro: 'A percentage becomes a letter only after a scale is chosen. On the standard scale 90% is an A; on a 7-point scale 90% is a B; with plus/minus bands it may be an A−. This guide compares the common scales, explains boundaries and rounding, and shows how to convert points to a percentage before any letter is assigned.',
    keywords: ['percentage to letter grade','percent to letter grade','grade percentage chart','90 percent what grade','letter grade scale'],
    featureList: ['Three common scales compared','Boundary and rounding rules','Points-to-percent worked example','Printable chart links'],
    sections: [
      { heading: 'First turn points into a percentage', paragraphs: [
        'If the score is points rather than a percentage, divide points earned by points possible and multiply by 100. A score of 43 out of 50 is 43 ÷ 50 × 100 = 86%. Only then apply the letter scale. Skipping the division is the commonest conversion error: 43 points sounds low until the denominator reveals it is a B on the standard scale.',
        'Keep extra credit separate until the policy is clear. If bonus points raise the numerator above the original denominator, a percentage above 100 can be legitimate. If extra credit is capped or added after the letter is found, the result differs. The [test grade calculator](/test-grade-calculator/) shows the percentage before the letter so the policy step stays visible.',
      ]},
      { heading: 'The standard 90/80/70/60 scale', paragraphs: [
        'The standard scale awards A from 90, B from 80, C from 70, D from 60 and F below 60. It is simple, widely recognized and coarse: 90 and 99 receive the same letter, while 89.9 and 90.0 sit on opposite sides of a boundary. That cliff is a property of banding, not a measure of a meaningful learning difference.',
        'Use the standard scale only when it is actually the published scale. Many schools use plus/minus, a 7-point scale, mastery levels or standards-based reporting. The [grading systems guide](/blog/grading-systems-explained/) compares those approaches; this guide’s job is accurate conversion once the system is known.',
      ]},
      { heading: 'Plus/minus scales add information and boundaries', paragraphs: [
        'A common plus/minus pattern is A 93–100, A− 90–92, B+ 87–89, B 83–86, B− 80–82, C+ 77–79, C 73–76, C− 70–72, D+ 67–69, D 63–66, D− 60–62 and F below 60. Exact bands vary, especially A+ and D−, so a copied chart must be checked against the syllabus.',
        'Plus/minus letters usually feed GPA points in smaller steps: A− 3.7, B+ 3.3 and so on. That makes boundary precision more consequential. An 89.5 might round to 90 and become an A− under one policy, remain a B+ under truncation, or stay 89.5 for GPA conversion under another. The [letter grade calculator](/letter-grade-calculator/) lets the scale be selected explicitly instead of assumed.',
      ]},
      { heading: 'The 7-point scale is stricter at the top', paragraphs: [
        'On a common 7-point scale, A begins at 93, B at 86, C at 79, D at 72 and F below 72, sometimes with an additional lower band. A student moving between schools can therefore see 90% change from A to B without any change in performance. The percentage is portable; the letter is local.',
        'Teachers using a 7-point scale should publish it before the first graded assessment and keep charts consistent across sections. The printable [grading scale charts](/grading-scale/) include test-size tables, while the [Quick Grade chart](/) can be set to the cutoffs your school actually uses.',
      ]},
      { heading: 'Rounding: decide before the boundary case arrives', paragraphs: [
        'Rounding policy should be written before grades are near a cutoff. Options include rounding the final percentage to the nearest whole number, truncating, or applying bands to the unrounded value. Each is defensible if announced and applied uniformly; changing policy for one student is not. Category calculations should keep full precision until the final step to avoid compounding rounding errors.',
        'Example: category scores produce 89.96%. Nearest-whole rounding gives 90% and an A on the standard scale. Truncation gives 89% and a B. Unrounded banding also gives B because 89.96 is below 90. The arithmetic is identical; the policy decides. Record the policy in the syllabus and in any gradebook settings that automate it.',
      ]},
      { heading: 'Convert in the right order every time', paragraphs: [
        'The reliable sequence is points → percentage → scale → letter → GPA points if needed. Weighted categories come before the course percentage: multiply each category percentage by its weight, add the products, then apply the letter scale once. Applying letters category by category and averaging letters destroys information and can change the result.',
        'For a single assessment, use the [test grade calculator](/test-grade-calculator/). For a course, use the [category grade calculator](/category-grade-calculator/) and then the [letter grade calculator](/letter-grade-calculator/). For GPA points after the letter, use [letter grade to GPA](/letter-grade-to-gpa/) and check whether your school awards A+ above 4.0.',
      ]},
      { heading: 'Common mistakes when converting a percentage to a letter', paragraphs: [
        'Reading points as a percentage (43 points is not 43% unless the test was out of 100), rounding 89.5 up without a published rounding rule, and applying the standard scale to a class graded on a 7-point scale are the errors that change letters. The table on this page shows why: 86% is a B on all three scales, but 90% is an A, an A− or a B depending on the scale chosen.',
        'When a percentage sits within a point of a boundary, keep the unrounded value, check the syllabus rounding rule, and only then assign the letter. If no scale is published, ask the teacher which scale applies instead of assuming 90/80/70/60.',
      ]},
    ],
    table: { heading: 'Percentage bands on three common scales', intro: 'Check your syllabus: exact plus/minus and 7-point bands vary. The 7-point column uses A from 93, B from 86, C from 79 and D from 72.', columns: ['Percentage','Standard','Plus/minus','7-point'], rows: [['97–100','A','A+','A'],['93–96','A','A','A'],['90–92','A','A−','B'],['87–89','B','B+','B'],['86','B','B','B'],['83–85','B','B','C'],['80–82','B','B−','C'],['79','C','C+','C'],['77–78','C','C+','D'],['73–76','C','C','D'],['72','C','C−','D'],['70–71','C','C−','F'],['67–69','D','D+','F'],['63–66','D','D','F'],['60–62','D','D−','F'],['Below 60','F','F','F']] },
    example: { heading: 'One score, three letters', scenario: 'A student earns 43 out of 50 points.', rows: [{label:'Percentage',value:'43 ÷ 50 × 100 = 86%'},{label:'Standard scale',value:'B'},{label:'Plus/minus scale',value:'B'},{label:'7-point scale',value:'B (86 is the B cutoff)'}], takeaway: 'At 90% the scales diverge: A standard, A− plus/minus, B on 7-point.' },
    faqs: [
      { question: 'What letter grade is 90%?', answer: 'An A on the standard 90/80/70/60 scale, commonly A− on a plus/minus scale, and a B on a 7-point scale where A begins at 93. Your published scale decides.' },
      { question: 'What letter grade is 85%?', answer: 'A B on the standard scale, commonly B on plus/minus, and a C on a 7-point scale where B begins at 86.' },
      { question: 'How do I convert points to a letter grade?', answer: 'Divide points earned by points possible, multiply by 100, then apply your letter scale. For example, 43/50 = 86%, a B on the standard scale.' },
      { question: 'Does 89.5 round up to an A?', answer: 'Only if the published policy rounds the final percentage to the nearest whole number before banding. Under truncation or unrounded banding, 89.5 remains below the 90 cutoff.' },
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
    badge: 'Student guide', intro: 'A final exam affects your grade in proportion to its weight. At 10% it can nudge a borderline result; at 40% it can remake the course grade. The math is a weighted average, and once the weight is known you can calculate exactly what score you need, what is already safe and what is mathematically out of reach.',
    keywords: ['how final exams affect grade','final exam weight','what do i need on my final','final grade calculation','exam weight calculator guide'],
    featureList: ['Needed-score formula derived','10%, 25% and 40% compared','Best and worst cases','When a target is impossible'],
    sections: [
      { heading: 'The final is one weighted category', paragraphs: [
        'If coursework before the final is worth 75% and the final 25%, the course grade is 0.75 × current percentage + 0.25 × final percentage. A student at 88% before a 25% final who scores 76% finishes at 66 + 19 = 85%. The final did not “count as a test grade” in isolation; it replaced one quarter of the course average.',
        'A shorter form of the same math is worth memorizing: change in course grade = final weight × (final score − current grade). Score exactly your current grade and nothing moves; score 20 points below it on a 25% final and you lose 0.25 × 20 = 5 course points.',
        'The same formula explains leverage. Each additional point on a 25% final adds 0.25 course points. On a 40% final each point adds 0.40 course points, while on a 10% final it adds only 0.10. Weight is the exchange rate between exam performance and course outcome.',
      ]},
      { heading: 'Solve for the score you need', paragraphs: [
        'Rearrange the weighted average. Needed final = (target − current × coursework weight) ÷ final weight, with weights as decimals. For current 88%, coursework weight 0.75, final weight 0.25 and target 90%, the need is (90 − 66) ÷ 0.25 = 96%. A target of 85% needs (85 − 66) ÷ 0.25 = 76%.',
        'If the answer exceeds 100, the target is impossible under the stated weights unless extra credit or a curve changes the inputs. If it is below zero, the target is already secured even with a zero, though attendance or minimum-score rules may still apply. The [final exam grade calculator](/final-exam-grade-calculator/) performs this inversion and flags impossible targets plainly.',
      ]},
      { heading: 'Weight decides the possible swing', paragraphs: [
        'The maximum swing from a final is bounded by its weight. With a current grade of 88%, a 10% final can move the course result between 79.2% (final 0) and 89.2% (final 100). A 25% final gives a range of 66–91%. A 40% final gives 52.8–92.8%. Students often fear or dismiss finals without checking which of these worlds they inhabit.',
        'That range also sets revision priorities across subjects. An hour that plausibly adds five exam points is worth two course points in a 40% final and half a course point in a 10% final. Allocate effort by weight, current boundary distance and realistic improvement, not by which subject feels most dramatic.',
      ]},
      { heading: 'Current grade must mean the right thing', paragraphs: [
        'The formula needs your percentage on the non-final portion, renormalized to that portion. If the gradebook shows 88% including a zero placeholder for the untaken final, that is not the input. Remove the final category, average the completed categories by their weights, and use that as current percentage. LMS totals can hide this distinction, especially when empty categories are excluded or included differently.',
        'Check whether categories are dropped, replaced or curved before the final. A dropped quiz, a replaced midterm or a final that can substitute for a lower exam changes the effective weights. The syllabus rule comes first; the calculator then applies it. Our [what-if grade calculator](/what-if-grade-calculator/) is useful when several assessments remain, not only the final.',
      ]},
      { heading: 'Boundaries, rounding and letter targets', paragraphs: [
        'Aim for the percentage boundary, not the letter label. If an A begins at 90 and rounding is not promised, plan for 90.0 rather than 89.5. If the syllabus rounds final course percentages to the nearest whole number, 89.5 may be enough, but that policy must be explicit. The [percentage to letter guide](/blog/percentage-to-letter-grade-guide/) explains why the scale and rounding rule matter.',
        'Build margin into the target. Needed-score math assumes current percentage and weights are exact; a late grade change, a dropped category or a marking correction can move the boundary. Aiming five exam points above the minimum converts fragile arithmetic into a plan with slack.',
      ]},
      { heading: 'A final-week plan based on leverage', paragraphs: [
        'List every course with final weight, current percentage, target and needed score. Mark targets already secured, achievable with margin, fragile and impossible. Revise first where needed score is achievable and weight is high; maintain secured courses; for impossible targets, choose the next letter boundary and protect it rather than chasing a number the weights forbid.',
        'Use the [final grade planner](/final-grade-planner/) to compare classes side by side, then the [points needed for an A calculator](/points-needed-for-an-a-calculator/) for a specific boundary. The goal is not false certainty. It is knowing exactly which exam points matter, and spending the final week buying those points.',
      ]},
      { heading: 'Common mistakes and limits in final-exam math', paragraphs: [
        'Using an LMS grade that already counts the untaken final as a zero, aiming at 89.5 when no rounding is promised, and forgetting that a points-based syllabus hides the weight (a 300-point final in a 1,000-point course is a 30% final) are the usual traps. Recalculate the non-final portion from category weights before trusting any needed score.',
        'Two syllabus rules can override the formula entirely: a minimum-score or hurdle requirement that must be passed on the final itself, and a replacement rule that swaps the final for a lower exam. Check your institution’s syllabus for both before planning around the weighted average alone.',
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
      { question: 'Should I study most for the heaviest final?', answer: 'Usually, after considering needed score and realistic improvement. Weight is leverage: exam points in a 40% final move the course grade four times as much as in a 10% final.' },
    ],
    related: [rel('/final-exam-grade-calculator/','Final exam grade calculator','Needed score for your target grade.'),rel('/final-grade-planner/','Final grade planner','Compare every class before finals week.'),rel('/what-if-grade-calculator/','What-if grade calculator','Model several remaining assessments.'),rel('/points-needed-for-an-a-calculator/','Points needed for an A','Exact score for the A boundary.'),rel('/blog/percentage-to-letter-grade-guide/','Percentage to letter guide','Boundaries and rounding before you aim.')],
  });
}

export function buildCurvingGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-grade-curving-works', navLabel: 'How grade curving works', h1: 'How Grade Curving Works: Five Methods Compared on the Same Scores',
    title: 'How Grade Curving Works: 5 Methods Compared', metaDescription: 'How grade curving works: flat, top-score, square-root, target-average and bell-curve methods compared on identical scores, with fairness checks.',
    badge: 'Teacher guide', intro: 'Curving means applying one stated formula to every raw score in a class. It does not always raise grades: a bell curve can lower high scores, while flat and square-root curves lift them. Grade curving transforms raw scores by a published rule. The method matters more than the label: adding five points to everyone, scaling the top score to 100 and rebuilding a class onto a bell curve produce different gradebooks from identical work. This guide compares the methods on the same scores and separates repairing a flawed test from forcing a distribution.',
    keywords: ['how grade curving works','grade curve methods','bell curve grading','square root curve','curve grades calculator guide'],
    featureList: ['Five methods on identical scores','Who gains and who can lose','Distribution vs repair','Fairness checks before posting'],
    sections: [
      { heading: 'A curve is a transformation, not a synonym for generosity', paragraphs: [
        'Every curve maps each raw score to a new score. Some preserve gaps, some compress them, and a true bell curve can lower a high score when the target distribution sits below it. Calling all of these “the curve” hides the policy choice. Students deserve the formula, the reason and the before-and-after effect stated plainly.',
        'Our companion guide, [when to curve grades](/blog/when-to-curve-grades/), covers the decision. This guide covers mechanism: what each method does to rank, gaps, boundaries and incentives. Try the same class in the [grade curve calculator](/grade-curve-calculator/) to inspect individual movements rather than trusting averages.',
      ]},
      { heading: 'Flat and top-score curves preserve gaps', paragraphs: [
        'A flat curve adds the same points to everyone, often capped at 100. Scores 55, 62, 70, 78 and 85 become 60, 67, 75, 83 and 90 with +5. Rank and gaps are unchanged; only boundary crossings change. It is transparent and easy to explain, but it does not distinguish a flawed easy question from a flawed hard one.',
        'Top-score-to-100 adds 100 minus the highest raw score. With a top score of 85, everyone gains 15: 70, 77, 85, 93 and 100. That can over-reward a class where one strong student still fell short for ordinary reasons. A variant scales proportionally, multiplying by 100 ÷ top score, which widens gaps instead of preserving them. Name the variant; “top score curve” alone is ambiguous.',
      ]},
      { heading: 'Square-root and target-average curves lift the bottom differently', paragraphs: [
        'The square-root curve replaces a percentage x with 10 × √x. Thus 55 becomes about 74.2, 70 becomes 83.7 and 85 becomes 92.2. Lower scores gain far more than higher scores, gaps compress, and almost nobody fails. It can rescue a severely mis-pitched test, but it also destroys discrimination among weak performances.',
        'A target-average curve adds the difference between target mean and current mean. The sample mean is 70; targeting 75 adds five points, identical to the flat example. Its honesty depends on the target: choosing the mean after seeing who benefits invites manipulation. Set the target from assessment design or department policy, not from a preferred pass rate.',
      ]},
      { heading: 'A bell curve rebuilds the distribution', paragraphs: [
        'Bell curving converts each score to a z-score—distance from the class mean in standard deviations—then places it on a target mean and spread: curved score = target mean + (raw score − class mean) ÷ class standard deviation × target spread. State whether the standard deviation is the population or sample version; on the scores in the table below (mean 70, population standard deviation about 10.75) that choice is what produces 61, 68, 75, 82 and 89 after rounding. Rank is preserved, but gaps are rescaled. If the target mean is below the class’s high scores, top students can lose points; if the spread is narrowed, differences shrink; if widened, they grow.',
        'That makes bell curving a relative-grading system: a student’s grade depends partly on classmates. Some professional programs use mandated distributions, while other institutions prohibit predetermined curves. Policy varies by institution, so the governing rule is local. A bell curve should never be smuggled in as a repair for one bad question; removing or reweighting that question is the cleaner fix.',
      ]},
      { heading: 'Choose the method from the failure mode', paragraphs: [
        'If one item was ambiguous, remove it or award credit and recalculate. If the whole test was harder than intended but still discriminated well, a flat or target-average adjustment preserves its information. If the top score was depressed by a known disruption, top-score methods may fit. If the institution mandates relative distribution, a bell curve is policy, not teacher improvisation.',
        'Check four effects before posting: who crosses each letter boundary, whether anyone loses points, whether gaps still reflect performance differences, and whether the method can be explained in one sentence. The [class average calculator](/class-average-calculator/) helps inspect mean, median and spread so the decision starts from the distribution, not from complaints.',
      ]},
      { heading: 'Publish the rule and keep the raw scores', paragraphs: [
        'Record raw scores, method, parameters and curved scores. Announce the rule to the whole class at once, apply it uniformly and retain the audit trail for appeals. Individual “bumps” after a published curve undermine both fairness and trust. If an error is found, correct the rule for everyone affected, not only the student who noticed.',
        'Students checking a curved result should ask for the method and parameters, then reproduce it in the [grade curve calculator](/grade-curve-calculator/). Teachers should expect that scrutiny. A defensible curve survives being shown; a secret adjustment usually does not.',
      ]},
      { heading: 'Common curving mistakes and limits', paragraphs: [
        'Curving only some students, choosing the target average after seeing who benefits, and using a bell curve to repair one flawed question are fairness errors, not method choices. Cap and floor rules matter too: a flat +5 with a cap at 100 gives a 97 and a 100 the same curved score, so state the cap before posting.',
        'Know each method’s limit. A square-root curve turns 36% into 60%, so it can pass work that shows little mastery; a bell curve makes every grade depend partly on classmates; a top-score curve lets one strong paper set everyone else’s bonus. If the method cannot be explained in one sentence to the whole class, it is not ready to post.',
      ]},
    ],
    table: { heading: 'Five methods on scores 55, 62, 70, 78, 85', intro: 'Mean 70. Bell curve shown to target mean 75, spread 10, rounded.', columns: ['Method','55 becomes','70 becomes','85 becomes','Gap effect'], rows: [['Flat +5','60','75','90','Preserved'],['Top score +15','70','85','100','Preserved'],['Square root','74.2','83.7','92.2','Compressed'],['Target mean 75','60','75','90','Preserved'],['Bell 75/10','61','75','89','Rescaled']] },
    example: { heading: 'Same class, different gradebooks', scenario: 'Raw scores 55, 62, 70, 78 and 85; mean 70.', rows: [{label:'Flat +5',value:'60, 67, 75, 83, 90'},{label:'Square root',value:'74.2, 78.7, 83.7, 88.3, 92.2'},{label:'Bell to mean 75',value:'61, 68, 75, 82, 89'}], takeaway: 'The method is the policy: identical work earns different letters under different curves.' },
    faqs: [
      { question: 'Does curving always raise grades?', answer: 'No. Flat, top-score and square-root curves usually raise scores, but a bell curve can lower high scores if the target mean or spread is set below the class’s raw performance.' },
      { question: 'What is the fairest way to curve?', answer: 'The method that matches the problem: remove a flawed item, use a transparent flat adjustment for a uniformly hard test, and use distribution curves only where policy requires relative grading.' },
      { question: 'How does a square-root curve work?', answer: 'Replace percentage x with 10 × √x. A 64 becomes 80 and an 81 becomes 90. Lower scores gain much more than higher scores.' },
      { question: 'What is the difference between scaling and curving?', answer: 'Scaling usually multiplies scores by a factor; curving is the broader term for transforming scores, including adding points or rebuilding a distribution. Always ask for the exact formula.' },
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
    badge: 'LMS guide', intro: 'Canvas calculates a course grade from assignment groups. By default the total is based on points possible; when weighted groups are enabled, Canvas first finds each group percentage, multiplies it by the group weight and adds the products. Empty groups, drop rules and hidden totals can make the displayed grade differ from a simple average, so the group setup matters as much as the scores.',
    keywords: ['how to calculate grades in canvas','canvas weighted grades','canvas assignment groups','canvas what-if grades','canvas grade calculation'],
    featureList: ['Weighted-group formula with official example','Empty groups renormalized','Drop-lowest chooses by points impact','Student What-If scores explained'],
    sections: [
      { heading: 'Total points versus weighted assignment groups', paragraphs: [
        'Instructure’s help explains that Canvas calculates the total grade from points possible by default. When “Weight final grade based on assignment groups” is enabled, weight belongs to the group, not to each assignment. Inside a group, Canvas divides total points earned by total points possible. It then multiplies each group percentage by that group’s weight and adds the results.',
        'The official example uses groups weighted 20%, 50% and 30%, with group scores of 75%, 98% and 87%. The final grade is (0.75 × 0.20) + (0.98 × 0.50) + (0.87 × 0.30) = 0.901, or 90.1%. Reproduce any course with the [category grade calculator](/category-grade-calculator/) by entering each group percentage and weight.',
      ]},
      { heading: 'Teacher setup: where the weights live', paragraphs: [
        'Instructure documents this path: Course Navigation → Assignments, then the Assignments Settings button → Assignment Groups Weights. Select “Weight final grade based on assignment groups”, enter a percentage weight for each group and Save. Weights then appear in the Gradebook for instructors and students, and students are notified when weights change.',
        'Weights may use decimals and can total above or below 100%, although Instructure notes the total should equal 100% in most cases; an extra-credit group can push it above 100%. A group weighted 0% does not count toward the final grade. Before diagnosing a surprising total, inspect the group weights rather than averaging assignment percentages by hand.',
      ]},
      { heading: 'Empty groups are removed and the rest renormalized', paragraphs: [
        'If a weighted group has no graded items, Canvas removes it and divides by the combined weight of the remaining groups. In the official example, only the 20% group at 75% and 50% group at 98% have grades: [(0.75 × 0.20) + (0.98 × 0.50)] ÷ 0.70 = 91.43%. The missing 30% group does not drag the current grade toward zero.',
        'That behavior is sensible for a running grade but dangerous for forecasting if you forget the empty group will eventually count. A student can look safely above 90 while a heavily weighted final category is still empty. Use the [what-if grade calculator](/what-if-grade-calculator/) to model the completed course, including categories Canvas is currently renormalizing away.',
      ]},
      { heading: 'Drop rules choose by points impact, not lowest percentage', paragraphs: [
        'Canvas assignment-group rules can drop the lowest or highest specified number of scores and protect named assignments with “Never drop”. The subtle point is selection: for drop-lowest, Canvas removes the score that produces the best possible group result by total points, not necessarily the lowest percentage.',
        'Instructure’s example has 100% on 50 points, 65% on 100 points and 50% on 24 points, totalling 127/174 = 73%. Canvas drops the 65% assignment, leaving 62/74 = 84%, rather than dropping the 50% assignment. Rules are set from Assignments → the group Options menu → Edit, and enough scores must exist for drops plus Never Drop items to apply. Our [drop lowest score calculator](/drop-lowest-score-calculator/) is useful for simple averages, but Canvas points impact must be checked in the Gradebook.',
      ]},
      { heading: 'Grading schemes turn percentages into letters', paragraphs: [
        'A course grading scheme can be enabled under Course Navigation → Settings → Course Details by selecting “Enable course grading scheme”, choosing an account or course scheme, or adding a new one, then updating course details. Assignments use the course default unless another scheme is selected. Institution-built account schemes can be linked into a course.',
        'Do not assume a universal Canvas letter scale from the product name. The scheme in the course settings controls the displayed letter, and institution schemes are controlled by the institution. Compare the percentage with the scheme actually enabled, then use the [letter grade calculator](/letter-grade-calculator/) only with those same cutoffs.',
      ]},
      { heading: 'Students: current grade, total grade and What-If', paragraphs: [
        'Canvas continuously calculates a current grade from graded assignments and a total grade across all assignments; the “Calculate based only on graded assignments” choice determines which view is shown. What-If Grades let a student click an assignment grade, enter a hypothetical score and see the recalculated total. Only students can enter or view their What-If scores.',
        'If the instructor hides grade totals, students cannot view current or total grade or group percentages. Multiple Grading Periods can also restrict totals and complicate group rules. When the display and your arithmetic disagree, check hidden totals, empty groups, drop rules and grading periods before assuming a marking error. Sources: [Instructure weighted groups](https://community.instructure.com/en/en/kb/articles/660669-unknown), [assignment-group rules](https://community.instructure.com/en/en/kb/articles/660670-unknown), [grading schemes](https://community.instructure.com/en/kb/articles/661121-unknown) and [What-If Grades](https://community.instructure.com/en/en/kb/articles/662757-unknown).',
      ]},
      { heading: 'Troubleshooting: when your Canvas grade looks wrong', paragraphs: [
        'Check in this order: are assignment groups weighted or is the course graded by total points? Is a heavily weighted group still empty and being renormalized out? Is a drop rule removing a different score than the lowest percentage? Are you viewing the current grade (graded work only) or the total grade across all assignments?',
        'If the total is hidden, or grading periods split the course, the display may not show enough to reproduce the grade at all. Check your institution’s course settings and ask the instructor which view and weights apply before assuming a marking error; bring your group-by-group arithmetic so the disagreement can be located precisely.',
      ]},
    ],
    table: { heading: 'Canvas weighted-group example', intro: 'Official Instructure example: group percentage × group weight.', columns: ['Group','Weight','Group score','Contribution'], rows: [['Group A','20%','75%','15.0'],['Group B','50%','98%','49.0'],['Group C','30%','87%','26.1'],['Final grade','','','90.1%']] },
    example: { heading: 'When one group is still empty', scenario: 'Only the 20% and 50% groups above have graded items.', rows: [{label:'Weighted points earned',value:'15.0 + 49.0 = 64.0'},{label:'Active weight',value:'70%'},{label:'Displayed grade',value:'64.0 ÷ 0.70 = 91.43%'}], takeaway: 'Canvas renormalizes empty groups out of the running grade; the missing category still matters later.' },
    faqs: [
      { question: 'How does Canvas calculate weighted grades?', answer: 'Canvas finds each assignment group percentage from points earned divided by points possible, multiplies by the group weight and adds the products. Empty groups are removed and remaining weights renormalized.' },
      { question: 'Why is my Canvas grade higher than my average?', answer: 'Common reasons are weighted groups, an empty category being renormalized out, a drop rule, or viewing current grade based only on graded assignments rather than total grade.' },
      { question: 'Does Canvas drop the lowest percentage?', answer: 'Not necessarily. For drop-lowest rules Canvas removes the score whose removal gives the best group result by total points, which can be a higher percentage on a larger assignment.' },
      { question: 'Can students enter hypothetical Canvas scores?', answer: 'Yes. What-If Grades let students enter hypothetical assignment scores and see the recalculated total. Instructors cannot create What-If scores for students.' },
      { question: 'Where are Canvas assignment group weights set?', answer: 'Course Navigation → Assignments → Assignments Settings → Assignment Groups Weights. Enable weighting, enter group percentages and Save.' },
      { question: 'What letter scale does Canvas use?', answer: 'The grading scheme enabled in course settings, which may be an institution account scheme or a course scheme. Check that scheme rather than assuming standard cutoffs.' },
    ],
    related: [rel('/blog/how-to-calculate-grades-in-schoology/','Grades in Schoology','Total Points vs Percent, Missing vs Excused.'),rel('/category-grade-calculator/','Category grade calculator','Reproduce Canvas group weights exactly.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast the completed course grade.'),rel('/drop-lowest-score-calculator/','Drop lowest score calculator','Simple drop-lowest averages explained.'),rel('/blog/how-to-calculate-grades-in-google-classroom/','Grades in Google Classroom','Compare category weighting across LMS platforms.'),rel('/final-exam-grade-calculator/','Final exam grade calculator','Needed score when a final category remains.')],
  });
}

export function buildGoogleClassroomGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-grades-in-google-classroom', navLabel: 'Grades in Google Classroom', h1: 'How to Calculate Grades in Google Classroom: Total Points or Weighted Categories',
    title: 'How to Calculate Grades in Google Classroom', metaDescription: 'Google Classroom grade calculation explained: no overall grade, total points, weighted categories, excused work, student view and setup steps.',
    badge: 'LMS guide', intro: 'Google Classroom offers three overall-grade systems: no overall grade, total points, or weighted by category. The choice changes the arithmetic completely. Total points rewards larger assignments naturally; weighted categories first average each category, then apply the category percentage. Excused work is removed from the calculation, and students see an overall grade only when the teacher shares it.',
    keywords: ['how to calculate grades in google classroom','google classroom weighted grades','google classroom total points','google classroom grade categories','google classroom overall grade'],
    featureList: ['Three overall-grade systems compared','Official worked examples','Excused work handling','Teacher setup and student view'],
    sections: [
      { heading: 'The three overall-grade choices', paragraphs: [
        'Google’s teacher help lists No overall grade, Total points and Weighted by category. With no overall grade, Classroom does not calculate one and students cannot check it. Total points divides all points earned by all points possible. Weighted by category averages each category, multiplies by its weight and adds the category contributions.',
        'Categories are required for weighted grading and optional for the other systems. Grades are calculated for the duration of the class; a new term or semester requires a new class. That last point matters when comparing a Classroom total with a school report that resets by term.',
      ]},
      { heading: 'Total points: larger assignments carry more weight', paragraphs: [
        'Google’s example is an essay at 90/100 and a test at 95/100: total earned 185, total possible 200, overall grade 92.5%. No category weight is needed because point values already encode importance. A 100-point test affects the result ten times as much as a 10-point quiz with the same percentage gap.',
        'Total points is transparent when point values were designed as weights. It misleads when points were chosen casually—for example, a 200-point project and a 20-point final exam—because the gradebook faithfully implements the accidental weighting. Audit point values before choosing this system, and reproduce totals with the [points grade calculator](/points-grade-calculator/).',
      ]},
      { heading: 'Weighted by category: average first, then weight', paragraphs: [
        'In Google’s weighted example, Essays count 50% with scores 70 and 80, averaging 75 and contributing 37.5. Tests count 50% with scores 90 and 100, averaging 95 and contributing 47.5. The overall grade is 85%. Category weights must add to 100% before settings can save.',
        'If a weighted category has nothing in it yet, Classroom leaves it out and rescales the other weights in proportion. Google’s developer guide gives weights of 20% homework, 10% practice problems and 70% quizzes with no practice problems present: the weights adjust to about 22% and 78% (20 ÷ 90 and 70 ÷ 90). Expect the overall grade to shift when the first item lands in an empty category.',
        'One ambiguity must be stated honestly: Google’s teacher help says Classroom finds a student’s average for a category and illustrates it with assignments out of 100, but does not specify whether unequal point values are averaged by points or by percentages. Do not assert either behavior from that page. If your categories mix point values, test with a dummy student or consult current Google support before promising students a formula. The [category grade calculator](/category-grade-calculator/) models the documented category-weight step.',
      ]},
      { heading: 'Teacher setup on the web', paragraphs: [
        'Google documents grading setup on a computer: open the class, go to Settings, choose the option beside “Overall grade calculation”, add grade categories and Save. For weighted grading, enter each category percentage as a whole number and make the total 100%. For total points or no overall grade, categories can carry default points.',
        'Grading setup and category creation are web/computer tasks, not mobile tasks, in the fetched help. Administrator defaults may populate new classes, including grading scales and categories, while teachers can edit class settings. If a new class opens with unexpected categories, check whether district defaults supplied them.',
      ]},
      { heading: 'Excused work, missing work and drop rules', paragraphs: [
        'An assignment marked Excused is removed from that student’s grade calculation in both total-points and weighted systems. Google’s example: five assignments at 100% plus one Excused still average 100%. Excused is therefore an exclusion mechanism, not a zero and not a dropped lowest score.',
        'Google’s help pages linked below do not document an automatic drop-lowest rule or a student what-if calculator in Google Classroom. Do not promise either feature from this guide. Teachers who need drop-lowest arithmetic can model it externally with the [drop lowest score calculator](/drop-lowest-score-calculator/) and apply school policy manually, while students can forecast with the [what-if grade calculator](/what-if-grade-calculator/).',
      ]},
      { heading: 'What students see', paragraphs: [
        'Students see an overall grade only if the teacher shares it. Google’s Android help path is Classroom → class → Classwork → Your work, where the overall grade appears beside the profile picture and can be tapped for details. If no grade appears, the teacher does not share overall grades; that absence is a setting, not proof of a zero.',
        'Grade categories do not transfer to a student information system through SIS grade export, according to Google’s teacher help. A Classroom category structure may therefore differ from the official report-card structure. Sources: [Google Classroom grading setup](https://support.google.com/edu/classroom/answer/9184995), [student overall grade](https://support.google.com/edu/classroom/answer/9200158?hl=en&co=GENIE.Platform%3DAndroid) and [administrator default grading settings](https://support.google.com/edu/classroom/answer/15237665) and [Google for Developers, Classroom grades guide](https://developers.google.com/workspace/classroom/guides/key-concepts/grades).',
      ]},
      { heading: 'Troubleshooting: when your Classroom grade looks wrong', paragraphs: [
        'Check in this order: which overall-grade system did the teacher choose? Has the teacher shared overall grades with students? Is a weighted category still empty, so its weight is being spread over the others? Is work marked Excused (removed) being confused with missing work, whose treatment you should confirm with your teacher?',
        'Remember the limits: categories do not transfer through SIS grade export, grades run for the duration of the class unless grading periods are used, and the official report may come from a different system with different weights. If Classroom and the report card disagree, ask your institution which system is authoritative.',
      ]},
    ],
    table: { heading: 'Google Classroom systems compared', intro: 'The same scores can produce different overall grades under each system.', columns: ['System','Formula','Categories','Student overall grade'], rows: [['No overall grade','None','Optional','Not shown'],['Total points','Earned ÷ possible','Optional','If teacher shares'],['Weighted by category','Σ category average × weight','Required, total 100%','If teacher shares']] },
    example: { heading: 'Official weighted-category example', scenario: 'Essays 50% (70, 80) and Tests 50% (90, 100).', rows: [{label:'Essays contribution',value:'75 × 0.50 = 37.5'},{label:'Tests contribution',value:'95 × 0.50 = 47.5'},{label:'Overall grade',value:'85%'}], takeaway: 'Category averages are weighted after averaging; point totals alone do not decide the result.' },
    faqs: [
      { question: 'How does Google Classroom calculate weighted grades?', answer: 'It averages each grade category, multiplies each average by the category weight as a decimal and adds the contributions. Category weights must total 100%.' },
      { question: 'How does total points grading work?', answer: 'Classroom divides total points earned by total points possible. Google’s example, 185/200, gives 92.5%. Larger assignments naturally carry more influence.' },
      { question: 'Does Google Classroom drop the lowest grade?', answer: 'Google’s help pages linked in this guide do not document an automatic drop-lowest rule. It documents marking work Excused, which removes it from that student’s calculation.' },
      { question: 'Why can’t I see my overall grade in Google Classroom?', answer: 'Your teacher may not share overall grades, or the class may use No overall grade. Student visibility is teacher-controlled.' },
      { question: 'Do excused assignments count as zero?', answer: 'No. Excused assignments are removed from the student’s grade calculation in both total-points and weighted systems.' },
      { question: 'Can grade categories be set up on mobile?', answer: 'Google’s teacher help describes grading setup and category creation on a computer/web, not mobile.' },
    ],
    related: [rel('/blog/how-to-calculate-grades-in-schoology/','Grades in Schoology','Total Points vs Percent, Missing vs Excused.'),rel('/category-grade-calculator/','Category grade calculator','Model weighted categories before setting them.'),rel('/points-grade-calculator/','Points grade calculator','Total-points arithmetic in one place.'),rel('/blog/how-to-calculate-grades-in-canvas/','Grades in Canvas','Assignment groups and What-If compared.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast scores Classroom does not model.'),rel('/drop-lowest-score-calculator/','Drop lowest score calculator','External drop-lowest modelling.')],
  });
}

export function buildBlackboardGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-grades-in-blackboard', navLabel: 'Grades in Blackboard', h1: 'How to Calculate Grades in Blackboard',
    title: 'How Blackboard Calculates Grades: Points, Weighted and Graded Points | Easy Grade Tool', metaDescription: 'How Blackboard calculates grades: Points, Weighted and Advanced, proportionally versus equally, graded-points denominator, exemptions, drop scores and automatic zeros.',
    badge: 'LMS guide', intro: 'Blackboard calculates your overall grade using one of three methods selected by your instructor: Points, Weighted or Advanced (a custom formula). The Overall Grade column combines the items your instructor grades and posts that count toward the course grade. Your result depends on which assignments and categories are included, how ungraded work is treated, and whether any activities are exempt. Grade visibility also depends on an instructor-controlled setting.',
    keywords: ['how to calculate grades in blackboard','blackboard overall grade','blackboard weighted grades','blackboard graded points','anthology blackboard gradebook'],
    featureList: ['Points, Weighted and Advanced types','Proportionally versus equally','Graded-points denominator explained','Exemptions, drop scores and automatic zeros'],
    sections: [
      { heading: 'Points: earned points divided by points available', paragraphs: [
        'The Points method divides your earned points by the maximum points available from the items and categories your instructor includes; those included assessments determine the course total. Example A: a quiz at 36/40 and an exam at 142/200, with a 160-point final not yet graded. Counting only graded work gives (36 + 142) ÷ (40 + 200) = 178 ÷ 240 = 74.17%.',
        'The result can also display as a points fraction, such as 745/800, where the maximum depends on the included items and categories. Check your own earned against available points with the [points grade calculator](/points-grade-calculator/).',
      ]},
      { heading: 'Weighted: category percentages times category weights', paragraphs: [
        'The Weighted method gives each category or individual item a percentage of a final grade worth 100%. Example B: homework 92% weighted 20%, tests 78% weighted 50% and a final 84% weighted 30% give 0.20 × 92 + 0.50 × 78 + 0.30 × 84 = 18.4 + 39 + 25.2 = 82.6%. Tests influence the result most because they carry half the weight.',
        'Unlocked weights auto-balance so the complete calculation equals 100%. Reproduce a weighted course with the [category grade calculator](/category-grade-calculator/).',
      ]},
      { heading: 'Proportionally or equally inside a category', paragraphs: [
        'Inside a weighted category, Proportionally combines raw earned and available points, so larger items matter more; Equally converts each item to a percentage and averages them. Example C: quizzes at 18/20 (90%) and 60/100 (60%) give (18 + 60) ÷ (20 + 100) = 78 ÷ 120 = 65% proportionally, but (90% + 60%) ÷ 2 = 75% equally.',
        'The 100-point quiz pulls the proportional result down; the equal average treats both quizzes the same. Compare percentage averages with the [average grade calculator](/average-grade-calculator/).',
      ], table: { columns: ['Setting','Calculation approach','Category result'], rows: [['Proportionally','Combines raw earned and available points','65%'],['Equally','Averages individual assessment percentages','75%']] } },
      { heading: 'Graded points only, or every point in the course', paragraphs: [
        'The denominator setting decides whether ungraded work counts. In example A the ungraded final is worth 160 points: with “points earned out of total graded points” selected, 178 ÷ 240 = 74.17%; not selected, every included point counts and 178 ÷ 400 = 44.5%.',
        'That is why an early Blackboard grade can look far lower than your completed scores suggest. The scores have not changed; the points included in the calculation have.',
      ], table: { columns: ['Blackboard setting','Available points counted','Overall grade'], rows: [['Graded points only selected','240','74.17%'],['Graded points only not selected','400','44.5%']] } },
      { heading: 'Exempt and excluded items: your maximum can differ from a classmate’s', paragraphs: [
        'Excluding an item within a category removes its points from the total available in the course. An exemption is personal: the activity leaves your overall grade calculation, its maximum points leave your personal course maximum, and it is neither marked late nor given an automatic zero. You can still submit for feedback, but the grade counts only if the exemption is removed.',
        'So a 50-point exemption in a 500-point course makes your maximum 450 points, while a classmate without it keeps 500. Two students can legitimately have different possible-point totals in the same course.',
      ]},
      { heading: 'Drop scores and use only', paragraphs: [
        'Category calculation rules can Drop Scores, removing a specified number of the highest or lowest grades, or Use only, removing all grades except the highest or lowest score. Quiz percentages of 55, 70, 85 and 95 with the lowest dropped average to (70 + 85 + 95) ÷ 3 = 83.33%.',
        'Check which rule your instructor selected before estimating your grade, and model removal with the [drop lowest score calculator](/drop-lowest-score-calculator/).',
      ]},
      { heading: 'Automatic zeros for past-due work', paragraphs: [
        'Gradebook settings can assign automatic zeros to past-due work, lowering your overall grade before any manual score exists. You can still submit late to update the grade, and students with due-date accommodations are not affected.',
        'Before comparing your grade with your expected average, check for past-due zeros, and estimate their effect with the [zero impact calculator](/zero-impact-calculator/).',
      ]},
      { heading: 'Why your overall grade may not be visible', paragraphs: [
        'The overall grade appears only when the instructor has set up the Overall Grade column and selected Show to Students; then you can also see calculation details, including item and category weighting. Anonymously graded assessments stay out of calculations until anonymity is turned off.',
        'The grade may display as a letter, percentage, points, Complete/Incomplete or another course schema. Letter boundaries come from that schema, so never assume a percentage automatically equals a particular letter.',
      ]},
      { heading: 'Which method is my course using?', paragraphs: [
        'First, compare earned points with available points, testing both the graded-points-only and all-points denominators. Second, combine visible category percentages with possible weights and see whether the weighted result matches your display.',
        'If neither matches, your instructor may use Advanced, a custom formula whose parts visible numbers may not reveal. Test future scores with the [what-if grade calculator](/what-if-grade-calculator/).',
      ]},
      { heading: 'Common errors', paragraphs: [
        'Using every course point when only graded points count, and averaging weighted categories as if equal, are the two classic errors; match the denominator setting and multiply each category percentage by its weight. Averaging quiz percentages under Proportionally is the third: combine raw points instead.',
        'Counting an exempt activity as zero and ignoring dropped scores or automatic zeros complete the list. Calculation types, weights, exemptions, automatic zeros and visibility are set by the instructor and institution; your syllabus and instructor are the final reference. Compare [how Schoology calculates grades](/blog/how-to-calculate-grades-in-schoology/), [how Moodle calculates grades](/blog/how-to-calculate-grades-in-moodle/) and [how Canvas calculates grades](/blog/how-to-calculate-grades-in-canvas/).',
      ]},
      { heading: 'Sources', paragraphs: [
        'Anthology Blackboard Help: Overall Grade Column, Grant Exceptions and Exemptions, Gradebook Settings and Course Grades.',
      ]},
    ],
    table: { heading: 'Blackboard worked examples at a glance', intro: 'The same scores under different instructor settings.', columns: ['Example','Setting','Result'], rows: [['Quiz 36/40, exam 142/200, final ungraded','Graded points only','178 ÷ 240 = 74.17%'],['Same scores','Every course point','178 ÷ 400 = 44.5%'],['Homework/tests/final 92/78/84','Weighted 20/50/30','82.6%'],['Quizzes 18/20 and 60/100','Proportionally / Equally','65% / 75%']] },
    example: { heading: 'Why an early grade can read 44.5%', scenario: 'A student earned 178 points from 240 graded points, with a 160-point final still ungraded in a 400-point course.', rows: [{label:'Graded points only',value:'178 ÷ 240 = 74.17%'},{label:'Every course point',value:'178 ÷ 400 = 44.5%'}], takeaway: 'The denominator setting, not the scores, causes the gap.' },
    faqs: [
      { question: 'How does Blackboard calculate the overall grade?', answer: 'Blackboard uses the method your instructor selected: Points, Weighted or Advanced. Points divides earned points by available points, Weighted combines item or category percentages using assigned weights, and Advanced uses a custom formula. The Overall Grade column tallies graded and posted items that count toward the course grade.' },
      { question: 'What is the difference between Points and Weighted in Blackboard?', answer: 'Points uses earned points divided by available points from included items and categories. Weighted uses percentages assigned to individual items or categories, so a category with a larger assigned weight contributes more to your overall grade than one with a smaller weight.' },
      { question: 'Why is my Blackboard grade so low early in the term?', answer: 'Ungraded assessments may be included in the total possible points: 178 earned from 400 possible gives 44.5%, while counting only 240 graded points gives 74.17%. Automatic zeros for past-due work can also reduce your displayed result.' },
      { question: 'Does an exempt assignment count in Blackboard?', answer: 'No. An exempt activity is excluded from your overall grade calculation and its maximum points are removed from your possible course points. It is not marked late or given an automatic zero, and you can still submit for feedback unless the exemption is removed.' },
      { question: 'Can Blackboard drop my lowest grade?', answer: 'Yes. The Drop Scores rule lets the instructor remove a specified number of the highest or lowest grades within a category. Use only works differently, removing all grades except the highest or lowest score. Either rule applies only if your instructor set it.' },
      { question: 'Why can’t I see my overall grade in Blackboard?', answer: 'The overall grade appears only when the instructor set up the Overall Grade column and selected Show to Students. If it is missing, that setting may not be enabled. Anonymously graded assessments are also excluded until anonymity is turned off.' },
    ],
    related: [rel('/blog/how-to-calculate-grades-in-schoology/','Grades in Schoology','Total Points vs Percent, Missing vs Excused.'),rel('/category-grade-calculator/','Category grade calculator','Model weighted categories and subtotals.'),rel('/points-grade-calculator/','Points grade calculator','Earned over available points.'),rel('/blog/how-to-calculate-grades-in-moodle/','Grades in Moodle','Natural aggregation compared.'),rel('/blog/how-to-calculate-grades-in-canvas/','Grades in Canvas','Compare group weighting and What-If.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast remaining Blackboard categories.')],
  });
}

export function buildMoodleGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-grades-in-moodle', navLabel: 'Grades in Moodle', h1: 'How to Calculate Grades in Moodle',
    title: 'How Moodle Calculates Grades: Natural, Weighted Mean and Empty Grades | Easy Grade Tool', metaDescription: 'How Moodle calculates grades: Natural aggregation, weighted mean, empty grades counted as zero or ignored, hidden items, drop lowest and rounding, with worked examples.',
    badge: 'LMS guide', intro: 'Moodle calculates grades using an aggregation method assigned to each grade category, including the course total. This method determines how individual assignments, quizzes and exams contribute to the final result. Natural is the default aggregation method, but other methods may be available depending on the school’s settings. Empty-grade handling and hidden-item settings can also change the result or prevent students from seeing the total.',
    keywords: ['how to calculate grades in moodle','moodle grade aggregation','moodle weighted mean','moodle natural aggregation','moodle gradebook calculation'],
    featureList: ['Natural aggregation with weight overrides','Mean and weighted mean compared','Empty grades: ignored or zero','Hidden items and rounding explained'],
    sections: [
      { heading: 'Natural aggregation: points first, unless weights are overridden', paragraphs: [
        'Natural aggregation combines earned points and available points, using item weights when the teacher changes them. Without weight overrides, it works like a total-points calculation: points earned divided by points possible.',
        'Example A: scores of 70/100 (70%), 20/80 (25%) and 10/10 (100%). Natural without overrides gives (70 + 20 + 10) ÷ (100 + 80 + 10) = 100 ÷ 190 = 52.63%. Each assessment contributes by its available points, so do not simply average the displayed percentages. Check points-based totals with the [points grade calculator](/points-grade-calculator/).',
        'Example B: a quiz at 18/20 (90%) and an exam at 70/100 (70%). Automatic Natural weights give (18 + 70) ÷ (20 + 100) = 88 ÷ 120 = 73.33%. If the teacher overrides the quiz weight to 50%, the exam adjusts to 50% and the total becomes 0.50 × 90% + 0.50 × 70% = 80%. Changing one weight adjusts the others to keep 100%; equal weights make Natural behave like a plain mean.',
      ]},
      { heading: 'Mean and weighted mean: percentages first', paragraphs: [
        'Mean-based methods combine percentages, not raw points, so each assessment’s influence differs. Options other than Natural must be enabled by the site administrator.',
        'On Example A, mean of grades gives (70% + 25% + 100%) ÷ 3 = 65%, each item counting equally. Weighted mean with weights 10, 5 and 3 gives (0.70 × 10 + 0.25 × 5 + 1.00 × 3) ÷ 18 = 62.5%. Simple weighted mean weights by maximum grade, matching Natural’s 52.63% here. Compare weights with the [category grade calculator](/category-grade-calculator/).',
      ], table: { columns: ['Aggregation method','How it combines grades','Result'], rows: [['Natural','Adds earned points and divides by possible points','52.63%'],['Mean of grades','Gives each assessment percentage equal importance','65%'],['Weighted mean','Applies the specified weights to percentages','62.5%'],['Simple weighted mean','Weights each item according to its maximum grade','52.63%']] } },
      { heading: 'Empty grades: ignored or counted as zero', paragraphs: [
        'An ungraded assessment is either excluded or treated as zero, depending on the category’s Exclude empty grades setting: enabled ignores ungraded items; disabled counts them as zero.',
        'Example C: assessments scored 80 and 90, a third ungraded. Excluded: (80 + 90) ÷ 2 = 85. Counted as zero: (80 + 90 + 0) ÷ 3 = 56.67. The setting, not the scores, causes the gap. See a zero’s effect with the [zero impact calculator](/zero-impact-calculator/).',
      ]},
      { heading: 'Hidden items: why your total may be missing or different', paragraphs: [
        'A total containing hidden items can be hidden from students. The teacher can instead show a total excluding hidden items, or including hidden items with grades.',
        'A missing total may simply be a visibility setting, not a failed calculation. If your total does not match visible assessments, hidden items may explain the difference.',
      ]},
      { heading: 'Drop the lowest, keep the highest and extra credit', paragraphs: [
        'Drop the lowest removes the specified number of lowest grades; Keep the highest keeps only the highest. Both cannot operate together — if both are set, only Drop the lowest is usable.',
        'Under Natural, every item must share the same weight and maximum grade, with no subcategories and no extra-credit items. Check removal effects with the [drop lowest score calculator](/drop-lowest-score-calculator/).',
        'Extra credit works with Natural and simple weighted mean: the earned grade adds to the total, but its maximum does not. Estimate effects with the [extra credit calculator](/extra-credit-calculator/).',
      ]},
      { heading: 'Rounding and grade letters: display is not calculation', paragraphs: [
        'Moodle calculates to five decimal places; displayed decimals are a separate setting. A grade may display rounded up while the underlying value sits just below a letter boundary.',
        'Letter boundaries are set for the site or course — never assume a standard scale. Check the syllabus or ask the teacher which boundaries apply.',
      ]},
      { heading: 'Which method is my course using?', paragraphs: [
        'First, add earned points and divide by possible points; a match suggests Natural without overrides. Second, average the individual percentages; a match suggests mean of grades, and no match points to different weights.',
        'Third, check ungraded and hidden items, testing possibilities with the [what-if grade calculator](/what-if-grade-calculator/). Visible numbers narrow it down but cannot confirm every teacher setting.',
      ]},
      { heading: 'Common errors', paragraphs: [
        'Averaging percentages under Natural is the classic error; add points instead. Assuming equal importance is the second: a quiz and exam weigh equally only if the teacher overrode weights.',
        'Also check ungraded items (ignored or zero), hidden items (excluded or included), and rounded displays against real letter boundaries. Settings belong to the school and teacher; the syllabus is the final word. Compare [how Schoology calculates grades](/blog/how-to-calculate-grades-in-schoology/), [how Canvas calculates grades](/blog/how-to-calculate-grades-in-canvas/) and [how Blackboard calculates grades](/blog/how-to-calculate-grades-in-blackboard/).',
      ]},
      { heading: 'Sources', paragraphs: [
        'MoodleDocs: Grade aggregation, Natural weighting and Grade categories. Carleton and St. Olaf Moodle help: hidden items and total display. Moodle grade settings help: calculation accuracy and displayed decimals.',
      ]},
    ],
    table: { heading: 'Moodle aggregation on the same three grades', intro: 'Assessments scored 70/100, 20/80 and 10/10.', columns: ['Aggregation method','Calculation','Result'], rows: [['Natural','100 ÷ 190','52.63%'],['Mean of grades','(70% + 25% + 100%) ÷ 3','65%'],['Weighted mean (10/5/3)','(0.70 × 10 + 0.25 × 5 + 1.00 × 3) ÷ 18','62.5%'],['Simple weighted mean','Weighted by maximum grade','52.63%']] },
    example: { heading: 'Why the empty-grade setting changes the total', scenario: 'Three assessments scored 80 and 90, with the third not yet graded.', rows: [{label:'Empty grades excluded',value:'(80 + 90) ÷ 2 = 85'},{label:'Empty grades as zero',value:'(80 + 90 + 0) ÷ 3 = 56.67'}], takeaway: 'The setting, not the scores, causes the gap between 85 and 56.67.' },
    faqs: [
      { question: 'How does Moodle calculate a course total?', answer: 'Moodle combines grades using the aggregation method assigned to the course total category. Natural, the default, uses points and relative weights; other available methods average percentages or apply specified weights. Empty-grade and hidden-item settings can also affect the result.' },
      { question: 'What is the difference between Natural and mean of grades in Moodle?', answer: 'Natural combines earned points against possible points, unless the teacher overrides weights. Mean of grades averages individual percentages, giving each item equal importance. With different maximum grades, the two methods can produce different totals from identical scores.' },
      { question: 'Does an ungraded assignment count as zero in Moodle?', answer: 'It depends on the Exclude empty grades setting. Enabled, Moodle ignores ungraded items; disabled, empty items count as zero in averages and totals, which can lower a total considerably while assessments await grades.' },
      { question: 'Why is my Moodle course total hidden?', answer: 'A total containing hidden items can be hidden from students. The teacher can instead show a total excluding hidden items, or including hidden items with grades. No visible total does not mean no grade was calculated.' },
      { question: 'Why won’t Moodle drop my lowest grade?', answer: 'Under Natural, Drop the lowest works only when all items share the same weight and maximum grade, with no subcategories and no extra-credit items. It also cannot run with Keep the highest; if both are set, only Drop the lowest is usable.' },
      { question: 'Does Moodle round grades up to the next letter?', answer: 'Moodle calculates to five decimal places; displayed decimals are a separate setting. A rounded display does not guarantee the underlying grade reaches the next letter boundary, which is set for the site or course — check your syllabus.' },
    ],
    related: [rel('/blog/how-to-calculate-grades-in-schoology/','Grades in Schoology','Total Points vs Percent, Missing vs Excused.'),rel('/category-grade-calculator/','Category grade calculator','Weighted-mean planning outside Moodle.'),rel('/points-grade-calculator/','Points grade calculator','Natural aggregation as total points.'),rel('/zero-impact-calculator/','Zero impact calculator','What an empty grade counted as zero does.'),rel('/blog/how-to-calculate-grades-in-blackboard/','Grades in Blackboard','Compare proportional and equal weighting.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast remaining category outcomes.')],
  });
}

export function buildSchoologyGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/how-to-calculate-grades-in-schoology', navLabel: 'Grades in Schoology', h1: 'How to Calculate Grades in Schoology',
    title: 'How Schoology Calculates Grades: Total Points vs Percent', metaDescription: 'Schoology grades use Total Points or Percent per category, then category weights. See both methods with worked examples, Missing vs Excused, and rounding.',
    badge: 'LMS guide', intro: 'Schoology calculates grades using the grading categories set up by the teacher. Each category uses either Total Points or Percent to calculate its grade. If categories have weights, Schoology multiplies each category grade by its weight and combines the results. A Missing assignment counts as zero, while Excused and Incomplete assignments are excluded from the calculation. These settings explain why your displayed grade may differ from a calculation based on assignment scores alone.',
    keywords: ['how to calculate grades in schoology','how does schoology calculate grades','schoology total points vs percent','schoology weighted categories','schoology missing grade'],
    featureList: ['Interactive Total Points vs Percent simulator','Weighted categories with worked example','Missing vs Excused impact table','Which setting is my class using? checklist'],
    sections: [
      { heading: 'Total Points vs Percent: same scores, two grades', paragraphs: [
        'Schoology can calculate a category using Total Points or Percent. Both methods use the same assignment scores, but they can produce different category grades because they give assignments different levels of influence. Total Points adds all earned points and divides them by all possible points in the category. Percent calculates each assignment percentage separately and averages those percentages.',
        'Consider a category with a quiz scored 9/10 (90%) and a test scored 85/100 (85%). Under Total Points the category grade is 94 ÷ 110 = 85.45%. Under Percent it is (90% + 85%) ÷ 2 = 87.5%. The 100-point test has ten times the influence of the 10-point quiz under Total Points, while both assignments contribute equally under Percent. Try your own scores in the simulator above, or check a points-based grade with the [points grade calculator](/points-grade-calculator/).',
      ]},
      { heading: 'Weighted categories: the weights are relative', paragraphs: [
        'Weighted grading combines category percentages according to their assigned weights: multiply each category percentage by its weight, add those results, and divide by the sum of the weights. A category with a higher weight has more influence on the overall grade. For example, tests weighted 60 at 85% and homework weighted 40 at 92% give (0.6 × 85) + (0.4 × 92) = 51 + 36.8 = 87.8%.',
        'Category weights are relative, not necessarily fixed percentages. Four categories with weights of 100 each contribute 25% apiece, because their combined weight is 400. A category assigned a weight of 100 does not automatically contribute 100% to the final grade. Reproduce any course with the [category grade calculator](/category-grade-calculator/).',
      ]},
      { heading: 'Empty categories: your weight is redistributed', paragraphs: [
        'An empty weighted category does not necessarily reduce your grade. Schoology distributes its weight among the other categories until the first grade is recorded in that empty category. If one of three weighted categories has no graded materials yet, the available weights are redistributed across the categories that have grades.',
        'When the first grade enters the previously empty category, the distribution changes, and that first grade can move the overall grade substantially because the category begins contributing to the calculation. This explains why your overall grade might change significantly even when your scores in previously graded categories remain unchanged.',
      ]},
      { heading: 'Missing, Excused and Incomplete', paragraphs: [
        'Missing assignments count as zero in the grade calculation: Schoology support describes Missing as the calculation equivalent of giving the student a zero. Excused and Incomplete assignments are excluded, just like blank gradebook cells; neither factors into the overall grade.',
        'Take the earlier example, 9/10 plus 85/100, at 85.45% under Total Points, and add another 10-point quiz. Marked Missing, the category becomes 94 ÷ 120 = 78.33%, because the possible points remain in the calculation while the earned points are zero. Marked Excused, the category stays at 85.45%. See what a zero does to your own average with the [zero impact calculator](/zero-impact-calculator/).',
      ], table: { columns: ['Situation','Calculation','Category grade'], rows: [['No additional quiz','94 ÷ 110','85.45%'],['Additional quiz marked Missing','94 ÷ 120','78.33%'],['Additional quiz marked Excused','94 ÷ 110','85.45%']] } },
      { heading: 'Drop lowest, extra credit and rounding', paragraphs: [
        'A grading category can be configured to automatically drop the lowest n grades; the number dropped depends on the category setting, and the dropped grade is excluded according to that rule. Estimate the effect of removing a low score with the [drop lowest score calculator](/drop-lowest-score-calculator/). Extra credit is given by awarding more points than an assignment’s total value — for example 105 points for a 100-point assignment — and its effect depends on the category calculation method. Check it with the [extra credit calculator](/extra-credit-calculator/).',
        'Rounding depends on the teacher’s settings. When “Round Period/Final Grades” is checked, period and final grades round to the nearest whole percent: 89.6% displays as 90% and 89.4% as 89%. If the setting is not checked, decimal values are displayed instead. Rounding is a teacher-controlled setting, not a universal rule that applies to every Schoology class.',
      ]},
      { heading: 'Grading periods, midterms and finals', paragraphs: [
        'Grading periods and exams can be weighted into a final grade. With quarter 1 at 40%, quarter 2 at 40% and a final exam at 20%, grades of 88, 84 and 80 combine as (0.4 × 88) + (0.4 × 84) + (0.2 × 80) = 35.2 + 33.6 + 16 = 84.8%. A final exam can therefore affect the overall result even when the quarter grades remain unchanged. Combine your own periods with the [semester grade calculator](/semester-grade-calculator/).',
        'Changing grading category weights changes calculated grades in every grading period, not just the current one. A mid-year weight change can move grades that looked settled, which is worth remembering before questioning a number that changed without new scores.',
      ]},
      { heading: 'Which setting is my class using?', paragraphs: [
        'You can identify the calculation method by comparing your visible assignment scores with the category percentage Schoology shows. First, calculate the Total Points result: add the earned points from your graded assignments, divide by the total possible points, and compare with the displayed category grade. Second, calculate the Percent result: convert each assignment score to a percentage, average those percentages, and compare again. In the worked example, Total Points produces 85.45% while Percent produces 87.5% — whichever matches your display is your class setting. The simulator at the top of this page does both calculations for your own scores.',
        'Third, check the overall grade: consider the visible category percentages and their weights, whether any assignments are Missing, Excused or Incomplete, whether a category is still empty, and whether the displayed result has been rounded. Your visible scores may not explain every difference if the teacher has configured additional grading options. To test how a different score would affect your result, use the [what-if grade calculator](/what-if-grade-calculator/).',
      ]},
      { heading: 'Why Schoology and PowerSchool can disagree', paragraphs: [
        'Schoology grades may sync to a student information system such as PowerSchool, and the two can display different grades because their calculations or grading information may not match. Common causes: different calculation methods (Percent in one system, points in the other), assignments syncing by due date into a different quarter, drop-lowest or rounding set in one system only, unused categories, or a factor of zero in PowerTeacher Pro meaning the item has no weight.',
        'The report-card grade comes from the student information system, not from Schoology. Your teacher can confirm which displayed number is official. Other gradebooks make their own choices: compare [how Canvas calculates grades](/blog/how-to-calculate-grades-in-canvas/), [how Blackboard calculates grades](/blog/how-to-calculate-grades-in-blackboard/) and [how Moodle calculates grades](/blog/how-to-calculate-grades-in-moodle/).',
      ]},
      { heading: 'Common errors', paragraphs: [
        'Most incorrect Schoology grade calculations happen because students overlook category settings, assignment statuses or grading weights. Averaging assignment percentages when the category uses Total Points is the classic error: add earned points and divide by total possible points instead. Treating category weights as fixed percentages is the second: divide each weight by the sum of all weights to find its relative contribution.',
        'Counting an Excused assignment as zero, ignoring a Missing assignment that counts as zero, and assuming every displayed decimal is rounded complete the list. Before questioning an overall grade, check the calculation method, category weights, assignment statuses and rounding setting. Weights, rounding and grading scales are set by the school and teacher; the syllabus and teacher are the final word.',
      ]},
      { heading: 'Sources', paragraphs: [
        'Category calculation settings (Percent or Total Points): Schoology API documentation, grading categories. Missing, Excused and Incomplete effects: Schoology support, exceptions in the gradebook. Relative weights, empty-category redistribution, drop lowest, extra credit, grading-period weights and weight changes affecting all periods: Peninsula School District Schoology setup guide (a district guide, labelled as such). Rounding to the nearest percent with “Round Period/Final Grades” is documented in district and teacher guidance and is a teacher-controlled setting, not a universal Schoology rule. Anything not traceable to these sources — letter-grade cutoffs, app menu paths, district policies — is omitted rather than guessed.',
      ]},
    ],
    table: { heading: 'Total Points vs Percent on the same scores', intro: 'Quiz 9/10 and test 85/100 in one category.', columns: ['Calculation method','Calculation','Category grade'], rows: [['Total Points','94 ÷ 110','85.45%'],['Percent','(90% + 85%) ÷ 2','87.5%']] },
    example: { heading: 'Weighted categories worked example', scenario: 'Tests weighted 60 at 85%, homework weighted 40 at 92%.', rows: [{label:'Tests contribution',value:'0.6 × 85 = 51'},{label:'Homework contribution',value:'0.4 × 92 = 36.8'},{label:'Overall grade',value:'51 + 36.8 = 87.8%'}], takeaway: 'Weights are relative: four categories weighted 100 each are 25% each.' },
    faqs: [
      { question: 'How does Schoology calculate a weighted grade?', answer: 'Schoology multiplies each category percentage by its assigned weight, adds the results and divides by the total category weight. Tests at 85% with weight 60 and homework at 92% with weight 40 produce an overall grade of 87.8%.' },
      { question: 'What is the difference between Total Points and Percent in Schoology?', answer: 'Total Points divides the sum of earned points by the sum of possible points. Percent calculates each assignment’s percentage separately and averages those percentages. For a 9/10 quiz and an 85/100 test, Total Points produces 85.45%, while Percent produces 87.5%.' },
      { question: 'Does Missing count as a zero in Schoology?', answer: 'Yes. A Missing assignment has the calculation effect of a zero: its possible points remain included, but it contributes no earned points. Excused and Incomplete assignments are different — neither affects the overall grade, and both are treated like blank gradebook cells.' },
      { question: 'Does Schoology round grades?', answer: 'Rounding depends on the teacher’s settings. When “Round Period/Final Grades” is checked, period and final grades round to the nearest whole percent: 89.6% displays as 90%, while 89.4% displays as 89%. Without this setting, decimal values appear.' },
      { question: 'Why is my Schoology grade different from PowerSchool?', answer: 'The systems can use different calculation methods, grading periods, drop-lowest settings or rounding rules. Assignments may sync into different quarters, and unused categories or a zero factor in PowerTeacher Pro can affect the result. The report-card grade comes from the student information system; your teacher can confirm the official grade.' },
      { question: 'What happens when a Schoology category has no grades yet?', answer: 'Schoology redistributes the weight of an empty category across the other categories that already have graded materials, until the first grade is entered in the empty category. That first grade can significantly change the overall percentage because the category then begins contributing to the calculation.' },
    ],
    related: [rel('/category-grade-calculator/','Category grade calculator','Reproduce Schoology category weights exactly.'),rel('/points-grade-calculator/','Points grade calculator','Total Points arithmetic in one place.'),rel('/zero-impact-calculator/','Zero impact calculator','What a Missing mark does to your average.'),rel('/blog/how-to-calculate-grades-in-canvas/','Grades in Canvas','Assignment groups and What-If compared.'),rel('/blog/how-to-calculate-grades-in-moodle/','Grades in Moodle','Aggregation methods compared.')],
  });
}

export function buildVerifyCalculationsPage(): ToolPageEntry {
  return guide({
    slug: 'how-we-verify-calculations', navLabel: 'How we verify calculations', h1: 'How We Verify Calculations at Easy Grade Tool',
    title: 'How We Verify Calculations | Easy Grade Tool', metaDescription: 'How Easy Grade Tool verifies calculator formulas: plain functions, automated worked-example tests, official sources, honest dates and corrections.',
    badge: 'Trust & methodology', intro: 'A calculator earns trust by showing its formula, testing the same arithmetic it publishes and admitting where a rule could not be verified. Easy Grade Tool is built and maintained by Muhammad Mansoor Haidar, its owner and developer. There is no separate engineering or editorial team and no named academic reviewer is claimed. This page states exactly what is checked, what is not, and how errors are corrected.',
    keywords: ['how we verify calculations','calculator methodology','grade calculator accuracy','formula verification','easy grade tool methodology'],
    featureList: ['Formulas as plain tested functions','Worked examples checked before release','Official sources for institutional rules','Unverified rules labelled estimates'],
    sections: [
      { heading: 'Formulas are code, not screenshots of answers', paragraphs: [
        'Each calculator formula is implemented as a plain function with named inputs and outputs. That matters because the same function can be exercised by automated tests, reused by related tools and compared with the worked example printed beside it. A result typed into page copy by hand can drift from the tool; a result produced or checked from shared arithmetic is far less likely to.',
        'Before release, the build runs academic-math verification, grading-scale verification and launch checks. The launch audit examines prerendered pages for sitemap and canonical consistency, titles and descriptions, social images, structured data and internal targets. Passing tests do not prove a school policy; they prove the site implements its stated formula consistently.',
      ]},
      { heading: 'Worked examples are test cases', paragraphs: [
        'Worked examples are chosen to expose boundary behaviour, not only easy middles: impossible needed scores, empty categories, credit weighting, curve methods that can lower a score, and conversions where a borrowed formula would be wrong. When an example appears in a guide, its arithmetic is stated in the copy so a reader can reproduce it without trusting the calculator.',
        'For example, a student at 88% on 75% of a course needs (90 − 66) ÷ 0.25 = 96% on a 25% final to reach 90%. If a tool returned 92% for those inputs, the example and tool would disagree visibly. That disagreement is treated as a defect to fix, not as two acceptable answers.',
      ]},
      { heading: 'Institutional rules need institutional sources', paragraphs: [
        'Arithmetic is universal; grading policy is not. University CGPA conversions follow each university’s published ordinance or regulation where one can be verified. LMS behaviour in our guides is cited to official vendor help pages. General GPA guidance distinguishes common practice from official thresholds and tells readers that a syllabus, registrar or programme handbook wins.',
        'When an official rule cannot be verified, the page must say so. Some university conversion formulas circulating on calculator sites could not be traced to an ordinance during research; those are labelled estimates with honest source notes rather than presented as verified. Absence of evidence is reported as absence, never filled with a plausible invention.',
      ]},
      { heading: 'Dates mean what they say', paragraphs: [
        `Schema dateModified values come from each page’s real last-change date, aligned with the sitemap lastmod. Unchanged pages are not stamped fresh to look current. Publish dates are claimed only where the ship date is known. Separately, formulas and grading tables were last reviewed on ${CONTENT_REVIEWED_LABEL}; that review date moves only when formulas are actually re-verified.`,
        'This distinction matters. Editing a guide’s wording updates that guide’s date; it does not prove every formula on the site was rechecked that day. Conversely, a formula correction should update the affected page and, when the broader review is genuinely repeated, the formulas-last-checked date.',
      ]},
      { heading: 'Privacy and independence', paragraphs: [
        'Calculations run in the browser and calculator inputs are not sent to a server. The site has no ads and no accounts. It does use Google Analytics to count visits, as disclosed in the [privacy policy](/privacy/); analytics is not a licence to collect coursework, and entered grades are not transmitted for calculation.',
        'No academic reviewer is listed because no real, named reviewer has agreed to be listed. Inventing credentials would be a trust failure. Authorship is therefore plain: Muhammad Mansoor Haidar builds the calculators, checks the formulas and answers correction email.',
      ]},
      { heading: 'How corrections work', paragraphs: [
        'Email [support@easygradetool.com](mailto:support@easygradetool.com) with the calculator or guide, the numbers entered, the result shown and the result expected, plus the official source if a policy is disputed. A reproducible arithmetic error is fixed in code and covered by a test where practical. A policy correction needs the governing document or a precise pointer to it.',
        'Verified errors are corrected on the affected page. If a formula family was wrong, related pages and examples are checked rather than patching only the reported URL. The [editorial policy](/editorial-policy/) explains authorship, sourcing, dating and correction standards in full.',
      ]},
    ],
    table: { heading: 'Verification layers', intro: 'Each layer catches a different class of error; none replaces an official school rule.', columns: ['Layer','What it checks','What it cannot prove'], rows: [['Formula functions','Arithmetic implementation','That a school uses that policy'],['Worked examples','Published numbers match tools','Every possible input'],['Official sources','Ordinances and vendor behaviour','Rules that were not published'],['Launch audit','Pages, links, schema, sitemap','Ranking or admission outcomes'],['Reader corrections','Real-world discrepancies','Unreported errors']] },
    example: { heading: 'A check a reader can reproduce', scenario: 'Current grade 88% on 75% of a course; final worth 25%; target 90%.', rows: [{label:'Banked points',value:'88 × 0.75 = 66'},{label:'Needed final',value:'(90 − 66) ÷ 0.25 = 96%'},{label:'If tool disagrees',value:'Report inputs and expected result'}], takeaway: 'Published arithmetic lets readers audit the calculator instead of trusting it blindly.' },
    faqs: [
      { question: 'Who verifies Easy Grade Tool calculations?', answer: 'Muhammad Mansoor Haidar, the owner and developer, maintains the formulas and automated checks. No separate editorial team or named academic reviewer is claimed.' },
      { question: 'Are worked examples tested?', answer: 'Yes. Formula functions and worked examples are checked by automated verification before release, and guide examples state their arithmetic for reader reproduction.' },
      { question: 'What happens when a formula cannot be verified?', answer: 'It is labelled an estimate with an honest source note, or omitted. Unverifiable institutional rules are not presented as official.' },
      { question: 'When were formulas last checked?', answer: `Formulas and grading tables were last reviewed on ${CONTENT_REVIEWED_LABEL}. Individual page update dates are separate and reflect each page’s real last change.` },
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
    badge: 'Trust & methodology', intro: 'Easy Grade Tool publishes calculators and guides about grading systems that vary by school, university and software platform. This policy states who is accountable, which sources outrank others, how dates are assigned, what happens when evidence is missing and how corrections are made. It describes actual practice, including its limits.',
    keywords: ['editorial policy','easy grade tool editorial standards','corrections policy','grading sources policy','authorship policy'],
    featureList: ['Named owner and author','Official sources first','Honest per-page dates','Corrections by reproducible evidence'],
    sections: [
      { heading: 'Authorship and accountability', paragraphs: [
        'Easy Grade Tool is designed and maintained by Muhammad Mansoor Haidar, its owner and developer. The same person builds the calculators, writes and checks the guides, and answers correction email. There is no separate engineering or editorial team. Bylines and structured data name the owner rather than hiding behind an anonymous “team”.',
        'No academic reviewer is listed. A reviewer will be named only if a real person with stated credentials agrees to be listed. Until then, pages must not imply independent academic review. Automated tests support accuracy; they are not a substitute for subject-matter review, and this policy does not pretend otherwise.',
      ]},
      { heading: 'Source hierarchy', paragraphs: [
        'For institutional rules, the governing document wins: university ordinance, examination regulation, registrar publication, syllabus or programme handbook. For software behaviour, official vendor help documentation wins over tutorials and forum posts. For general guidance, reputable educational organisations may be cited, with common practice labelled as guidance rather than law.',
        'Calculator-site repetition is not evidence. A formula copied across many websites remains unverified until traced to an authority. Where research finds contradictory documents, the page explains scope—programme, regulation year, campus or platform version—instead of selecting the answer that is easiest to implement.',
      ]},
      { heading: 'Numbers, statistics and examples', paragraphs: [
        'Worked examples use stated arithmetic and are checked against the relevant calculator. Benchmarks are labelled general guidance unless an official threshold is cited. Admission, employment and honours outcomes are never promised from a GPA range, and statistics are not invented to make a guide sound authoritative.',
        'When a number is an estimate, the page says estimate. When a conversion depends on a local table, the table or its absence is disclosed. When a target is mathematically impossible, the guide says impossible rather than softening the result into encouragement.',
      ]},
      { heading: 'Dating policy', paragraphs: [
        `Each page’s schema dateModified reflects that page’s real last change and aligns with the sitemap lastmod. Pages are not blanket-stamped with the current date. Publish dates appear only where the ship date is known. A separate formulas-last-checked date—${CONTENT_REVIEWED_LABEL}—moves only after formulas and grading tables are actually re-verified.`,
        'Substantive corrections update the affected page date. Typographical or layout changes also change the page, so its date may move without implying a formula review. Readers should use the formulas-last-checked date for formula currency and the page date for content currency.',
      ]},
      { heading: 'Corrections and updates', paragraphs: [
        'Send corrections to [support@easygradetool.com](mailto:support@easygradetool.com) with the page, inputs or quoted claim, expected result and governing source. Reproducible arithmetic errors are fixed in the shared formula where possible and checked against related examples. Policy corrections require evidence strong enough to identify scope.',
        'If a correction affects a family of pages, the family is checked. If evidence remains unavailable, the claim is downgraded to an estimate or removed rather than defended. University conversions are corrected when ordinances change and the change is verified.',
      ]},
      { heading: 'Independence, advertising and privacy', paragraphs: [
        'The site has no ads and no accounts. Calculations run in the browser; entered grades are not sent to a server for calculation. Google Analytics counts visits and is disclosed in the [privacy policy](/privacy/). External links are provided as sources or references, not as endorsements of every claim on the destination site.',
        'Guides link to calculators because the tools implement the arithmetic being explained. That internal relationship is disclosed by context: the same owner maintains both. No guide should present a calculator result as an official institutional decision. Your syllabus, registrar, programme handbook or LMS configuration remains authoritative.',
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

export function buildLateWorkGuide(): ToolPageEntry {
  return guide({
    slug: 'blog/late-work-policies-explained', navLabel: 'Late work policies', h1: 'Late Work Policies Explained: Penalties, Caps, Ceilings and Floors',
    title: 'Late Work Policies Explained: Per-Day Penalties, Caps and Ceilings | Easy Grade Tool', metaDescription: 'Late work penalties explained: per-day deductions, caps, grade ceilings and floors, with worked examples and a late penalty calculator to check your grade.',
    badge: 'Grading guide', intro: 'There is no single late-work rule that applies to every class. The syllabus sets the penalty type, rate and submission conditions, and some syllabi use per-day deductions, penalty caps, grade ceilings or grade floors. These four methods can produce very different grades for the same late paper, so identifying which method applies explains how much a late submission costs and why the recorded grade may differ from your expectation. Start with the [grade calculator](/grade-calculator/) only after the late penalty itself is clear.',
    keywords: ['late work policy','late penalty calculator','per day late penalty','late work grade ceiling','grade floor missing work'],
    featureList: ['Percentage points versus percent off','Penalty caps with worked example','Ceilings and floors compared','Grace periods and hard deadlines'],
    sections: [
      { heading: 'Per-day penalties: percentage points or percent of your score?', paragraphs: [
        'Some syllabi use a per-day deduction that reduces a score for every day it is late. The key detail is whether the deduction removes percentage points from the original grade or takes a percentage off the remaining earned score. Example A: a paper earns 90 out of 100, submitted 3 days late under a 10%-per-day penalty. Percentage points off gives 90 − (10 × 3) = 60. Percent off each day gives 90 × 0.90 × 0.90 × 0.90 = 65.61.',
        'Same paper, same delay, same stated rate, two different grades — the syllabus wording decides. Some syllabi state points per day instead, such as 5 points per day off the earned score. Check the exact wording, then use the [late penalty calculator](/late-penalty-calculator/) for the deduction and the [points grade calculator](/points-grade-calculator/) for the underlying points grade.',
      ], table: { columns: ['Method','How the deduction works','Recorded grade'], rows: [['Percentage points','Subtract 10 points for each late day','60'],['Percent off','Reduce the remaining score by 10% each day','65.61']] } },
      { heading: 'Penalty caps: the most you can lose', paragraphs: [
        'Some syllabi cap the total deduction. Once the maximum penalty is reached, additional late days do not increase it under this policy type. Example B: a paper earns 84 and is 8 days late under 10% per day with a maximum deduction of 50%. Without the cap the deduction would reach 80%; with it, the deduction stops at 50%, so the recorded grade is 84 × 0.50 = 42.',
        'When checking a cap, identify both the daily deduction and the maximum permitted penalty. Calculating the daily deduction alone can give a lower grade than the policy actually allows.',
      ] },
      { heading: 'Grade ceilings: the highest grade late work can earn', paragraphs: [
        'Some syllabi set a ceiling: the highest recorded score late work can earn. It limits the top grade rather than subtracting a fixed amount. Example C: late work can earn at most 70. A paper earning 92 is recorded as 70; a paper earning 64 stays 64, because it is already below the ceiling.',
        'A ceiling is not a per-day deduction or a cap. It restricts the maximum, and work below it is unchanged. Do not assume every late assignment automatically receives the ceiling score.',
      ] },
      { heading: 'Grade floors: the lowest grade submitted work can earn', paragraphs: [
        'Some syllabi set a floor: the minimum recorded score for submitted late work. Example D: submitted late work earns at least 50, so a paper at 35 after the penalty is recorded as 50.',
        'Missing work is different. An assignment never submitted is not late work, and a floor for submitted work does not turn it into a 50 unless the syllabus says so. See the effect of a missing mark with the [zero impact calculator](/zero-impact-calculator/).',
      ] },
      { heading: 'Grace periods, windows and hard deadlines', paragraphs: [
        'Some syllabi allow a grace period with no penalty, then apply the penalty, then stop accepting work at a hard deadline. Example E: due Monday, 2-day grace period, hard deadline Friday. Tuesday or Wednesday submission: no penalty. Thursday: penalty applies. After Friday: not accepted, recorded as missing under this policy type.',
        'Exact days and times come from the syllabus, including whether weekends, holidays or partial days count as late days — do not assume either way. Model outcomes with the [what-if grade calculator](/what-if-grade-calculator/).',
      ], table: { columns: ['Submission day','Result'], rows: [['Tuesday or Wednesday','No penalty (grace period)'],['Thursday','Penalty applies'],['After Friday','Not accepted; recorded as missing']] } },
      { heading: 'Which policy does my class use?', paragraphs: [
        'First, identify the penalty wording: per-day deduction, percentage points, percent off, points per day, maximum penalty, ceiling or floor, with the stated rate and any maximum or minimum. Second, check the submission conditions: due date, grace period, window, hard deadline and how late days are counted. Third, determine the recorded-score method before applying any calculation.',
        'If your class uses grading categories, the [category grade calculator](/category-grade-calculator/) shows how the assignment contributes to its category once its recorded grade is known.',
      ] },
      { heading: 'Common errors', paragraphs: [
        'Treating percentage points and percent off as identical is the classic error; they produce different grades. Ignoring the penalty cap overstates the deduction, and confusing a ceiling with a deduction removes points the policy never removed.',
        'Applying a floor to missing work and assuming how weekends or partial days count complete the list. Penalty type, rate, cap, ceiling, floor, grace period and deadline are set by the school and teacher; check the syllabus or ask the teacher before assuming any number here applies to your class. Other gradebooks: [how Schoology calculates grades](/blog/how-to-calculate-grades-in-schoology/), [how Moodle calculates grades](/blog/how-to-calculate-grades-in-moodle/) and [how Blackboard calculates grades](/blog/how-to-calculate-grades-in-blackboard/).',
      ] },
      { heading: 'Sources', paragraphs: [
        'Late-work rules are set by each school, district and teacher in the syllabus or assignment instructions, which are the final word. The examples on this page are arithmetic illustrations of common policy types, not any one school’s rule.',
      ] },
    ],
    table: { heading: 'Late-work examples at a glance', intro: 'The same earned score under different policy types.', columns: ['Example','Policy','Recorded grade'], rows: [['90, 3 days late, 10% per day','Percentage points','60'],['90, 3 days late, 10% per day','Percent off','65.61'],['84, 8 days late, 50% cap','Penalty cap','42'],['92 earned, ceiling 70','Grade ceiling','70'],['35 after penalty, floor 50','Grade floor','50']] },
    example: { heading: 'Why wording changes the grade', scenario: 'A paper earns 90 and is 3 days late under a stated 10%-per-day penalty.', rows: [{label:'Percentage points',value:'90 − (10 × 3) = 60'},{label:'Percent off',value:'90 × 0.90 × 0.90 × 0.90 = 65.61'}], takeaway: 'The syllabus wording, not the rate alone, decides which grade is recorded.' },
    faqs: [
      { question: 'How much do you lose for turning work in late?', answer: 'It depends on your class policy. Some syllabi deduct a percentage or points for each late day; others set a penalty cap, grade ceiling or grade floor. Check the syllabus for the exact rate, method and deadline before estimating the loss.' },
      { question: 'What is the difference between percentage points and percent off?', answer: 'Percentage points are subtracted directly from the original grade. Percent off reduces the remaining earned score by a percentage each day. A 90 three days late at 10% per day gives 60 by points and 65.61 by percent off.' },
      { question: 'What is a late penalty cap?', answer: 'A cap is the maximum total deduction allowed. With 10% per day and a 50% cap, an 84 submitted 8 days late is recorded as 42, because the deduction stops at 50% instead of reaching 80%.' },
      { question: 'What does a grade ceiling for late work mean?', answer: 'A ceiling sets the highest grade late work can receive. Under a ceiling of 70, a paper earning 92 is recorded as 70, while a paper earning 64 stays 64 because it is already below the ceiling.' },
      { question: 'Does a grade floor apply to missing work?', answer: 'Not automatically. A floor sets a minimum for work actually submitted late, such as raising 35 to 50. Missing work was never submitted, and a floor does not make it a 50 unless the syllabus says so.' },
      { question: 'What happens after a hard deadline?', answer: 'A hard deadline is the final submission limit in the policy. Under some syllabi, work after it is not accepted and is recorded as missing. Exact dates, times and consequences come from your assignment instructions.' },
    ],
    related: [rel('/late-penalty-calculator/','Late penalty calculator','Calculate a per-day deduction.'),rel('/grade-calculator/','Grade calculator','Check the overall grade.'),rel('/zero-impact-calculator/','Zero impact calculator','What a missing mark does.'),rel('/blog/how-to-calculate-grades-in-moodle/','Grades in Moodle','Aggregation methods compared.'),rel('/blog/how-to-calculate-grades-in-blackboard/','Grades in Blackboard','Points, Weighted and Advanced.'),rel('/what-if-grade-calculator/','What-if grade calculator','Forecast remaining outcomes.')],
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
  'blog/how-to-calculate-grades-in-schoology': buildSchoologyGuide(),
  'blog/late-work-policies-explained': buildLateWorkGuide(),
  'how-we-verify-calculations': buildVerifyCalculationsPage(),
  'editorial-policy': buildEditorialPolicyPage(),
};
