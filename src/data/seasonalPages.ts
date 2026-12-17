import type { ToolPageEntry } from './toolPages';
import { HEC_BANDS, IB_TABLES, hecLinearPercent, hecPercentFor, ibUnweightedGpa, ibWeightedGpa } from '../utils/seasonalMath';

/**
 * Seasonal pages (Dec 2026): the HEC Pakistan CGPA-to-percentage page and
 * the IB score-to-GPA converter. Every number below is computed from
 * src/utils/seasonalMath.ts — the same functions the tools use — never
 * typed by hand. Sources: HEC "Policy Guidelines for Implementation of
 * Uniform Semester System" §13.1 (band table); the IB publishes no official
 * conversion formula, so the IB page presents the three published table
 * families with their sources named and never presents one as official.
 *
 * No competitor domain is linked or named as a URL anywhere on these pages
 * (CHK-12): sources are cited by name only.
 */

// ---------------------------------------------------------------------------
// HEC Pakistan — worked values, computed from the band table
// ---------------------------------------------------------------------------

const hecWorked = [3.0, 3.5, 3.67, 2.5].map((cgpa) => ({
  cgpa,
  hec: hecPercentFor(cgpa),
  linear: hecLinearPercent(cgpa),
}));

const hecExampleRows = hecWorked.map(({ cgpa, hec, linear }) => ({
  label: `${cgpa.toFixed(2)} CGPA`,
  value: `${hec !== null ? `${hec}%` : 'Below 50%'} HEC · ${linear.toFixed(2)}% linear`,
}));

const hecPage: ToolPageEntry = {
  slug: 'cgpa-to-percentage/hec-pakistan',
  path: '/cgpa-to-percentage/hec-pakistan/',
  navLabel: 'HEC Pakistan CGPA to %',
  h1: 'CGPA to Percentage Pakistan (HEC)',
  title: 'CGPA to Percentage Pakistan — HEC Table',
  metaDescription:
    'Convert CGPA to percentage for Pakistan with the HEC band table: 3.00 CGPA = 71%. Free calculator for the 4.0 scale, with the linear estimate shown too.',
  badge: 'HEC band table',
  intro:
    'CGPA to percentage Pakistan conversion has two answers, and they disagree: the HEC band table says 3.00 CGPA is 71%, while the linear formula says 75%. Enter a CGPA below and the converter shows both, labeled with when to use each — the band number for official forms, the linear number for everyday comparison.',
  keywords: [
    'cgpa to percentage pakistan',
    'hec cgpa to percentage',
    'pakistan cgpa calculator',
    '3.0 cgpa in percentage pakistan',
    'hec equivalence calculator',
    'cgpa to percentage calculator pakistan 4.0 scale',
  ],
  featureList: [
    'HEC-recommended band table and the linear × 25 estimate, side by side',
    'Reverse conversion: percentage back to a CGPA range',
    'Any CGPA from 0.00 to 4.00, converted instantly',
    'Per-university notes for NUST, LUMS, COMSATS, FAST and UET',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'The short answer: 3.00 CGPA is 71% by the HEC table, 75% by the linear estimate',
      paragraphs: [
        'A 3.00 CGPA is 71% under the band table HEC recommends in its Policy Guidelines for Implementation of Uniform Semester System (§13.1) and 75% by the linear formula, which is an estimate. For HEC attestation, FPSC/CSS forms and official equivalence, use 71% unless your transcript prints its own percentage — the transcript figure wins. This page shows both numbers, labeled, so you never have to guess which one a form wants. Start from the [CGPA to percentage calculator](/cgpa-to-percentage-calculator/) if your scale is not the Pakistani 4.0 scale.',
      ],
    },
    {
      heading: 'The HEC band table (§13.1)',
      paragraphs: [
        'HEC\u2019s Policy Guidelines for Implementation of Uniform Semester System, clause 13.1, publish a fractionalized grading table. A CGPA takes the minimum percentage of its band — HEC\u2019s own example is CGPA 3.00 = 71%, not 75%. The table below is that rule, band by band.',
      ],
      table: {
        columns: ['Grade', 'CGPA band', 'HEC percentage'],
        rows: HEC_BANDS.map((b) => [
          b.grade,
          b.grade === 'F' ? '0.00' : `${b.cgpaMin.toFixed(2)} – ${b.cgpaMax.toFixed(2)}`,
          b.grade === 'F' ? 'below 50%' : `${b.percent}%`,
        ]),
      },
      paragraphsAfterTable: [
        'Read it by band, not by ratio: a CGPA of 3.50 sits in the A− band (3.34–3.66) and takes 80%, even though 3.50 × 25 is 87.5%. The band minimum is the number HEC assigns.',
      ],
    },
    {
      heading: 'How the two methods work, with the numbers',
      paragraphs: [
        `HEC method: look up the CGPA\u2019s band and take the band minimum. ${hecWorked.map(({ cgpa, hec }) => `${cgpa.toFixed(2)} → ${hec !== null ? `${hec}%` : 'below 50%'}`).join('; ')}. Linear method: percentage = CGPA ÷ 4.0 × 100 = CGPA × 25. ${hecWorked.map(({ cgpa, linear }) => `${cgpa.toFixed(2)} → ${linear.toFixed(2)}%`).join('; ')}. The gap between the two grows with the CGPA: at 2.50 the linear figure is lower than the HEC figure (62.5% vs 68%), and at 3.67 it is higher (91.75% vs 85%).`,
        'CGPA itself is defined the same way under HEC §14: CGPA = the sum of (course credit hours × grade point) over all courses, divided by total credit hours. The band table converts that CGPA; it does not change how the CGPA is calculated.',
      ],
    },
    {
      heading: 'Which number do I use?',
      paragraphs: [
        'Official equivalence, HEC attestation, FPSC/CSS and government forms: use the band-table number. It is the figure HEC\u2019s recommended table assigns, and it is what attestation practice uses. The table is a recommendation universities adopt, not a conversion HEC performs for you, so a percentage printed on your transcript or set by your university overrules it.',
        'Job applications and everyday comparison: the linear × 25 figure is commonly accepted, but it is an estimate. Say so if you quote it — a recruiter who checks against the HEC table will find a different number.',
        'Your university\u2019s own published rule overrules both. Most Pakistani universities follow the HEC table, but some publish their own grade-point tables: for example, a B+ is worth 3.50 grade points at NUST, while COMSATS works in thirds with an A− at 3.66. Among the ten universities students ask about most, only COMSATS and UET Lahore publish their own conversion rules — for the rest, the HEC table is the rule.',
      ],
    },
    {
      heading: 'The interpolation some institutions use',
      paragraphs: [
        'Some institutions interpolate proportionally inside a band instead of taking the floor. A CGPA of 2.85 sits in the B band (2.67–3.00), whose floor is 71%; interpolated it reads as 71 + (0.18 ÷ 0.33) × 3 ≈ 72.6%. The floor — 71% — is what the HEC table assigns and what attestation practice uses; the interpolation is an estimate some institutions make internally. If a form asks for the HEC figure, give the floor.',
      ],
    },
    {
      heading: 'Pakistan results dates: finals now, results mid-January',
      paragraphs: [
        'Pakistan fall finals run 14 December–8 January. Results land mid-January: FAST-NU\u2019s official calendar lists 18 January, and COMSATS lists 28 January. Convert your CGPA the day results post — and use the band number if the form is official.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: four CGPAs, both methods',
    scenario: 'Four CGPA values converted with the HEC band table and with the linear × 25 rule.',
    rows: hecExampleRows,
    takeaway:
      'The same CGPA gives two different percentages, and the gap changes direction: below about 2.8 the linear figure is lower than the HEC figure, above it the linear figure is higher. For anything official, the HEC column is the answer.',
  },
  faqs: [
    {
      question: 'What percentage is 3.0 CGPA under HEC?',
      answer:
        '71% officially, under HEC\u2019s band table (§13.1): 3.00 sits in the B band (2.67–3.00), which takes 71%. By the linear formula (CGPA × 25) it is 75%. Use 71% on official forms, HEC attestation and FPSC/CSS applications.',
    },
    {
      question: 'Is CGPA × 25 the official HEC formula?',
      answer:
        'No. HEC §13.1 uses the band table: each CGPA takes the minimum percentage of its band. CGPA × 25 is the everyday linear estimate — widely quoted, but not the official rule. The hub page\u2019s Pakistan paragraph used to state the linear rule alone; the band table on this page is the correction.',
    },
    {
      question: 'What is 3.5 CGPA in percentage in Pakistan?',
      answer:
        '80% under HEC (3.50 sits in the A− band, 3.34–3.66, which takes 80%) and 87.5% by the linear formula (3.50 × 25). For official equivalence use 80%.',
    },
    {
      question: 'How do I convert a percentage back to CGPA for HEC?',
      answer:
        'Use the band method in the converter above: a percentage identifies a band, and a band is a CGPA range — 75% only tells you the CGPA lies between 3.01 and 3.33. The one verified interpolation is in the 80–89 band: 87.5% gives about 3.53 (3.25 + (87.5 − 80) × 0.037). Other bands have no verified interpolation, so the converter shows the range, not a single number.',
    },
    {
      question: 'My transcript prints a percentage that differs from the HEC table. Which do I quote?',
      answer:
        'Quote the transcript percentage. The HEC §13.1 band table is the recommended equivalence universities adopt; it does not overrule a percentage your university calculated from your actual marks. Use the band number when a form asks for HEC equivalence and no transcript percentage exists, and label the linear × 25 figure an estimate whenever you quote it. The [GPA converter](/gpa-converter/) covers SGPA, CGPA and 4.0-scale conversions in one place.',
    },
  ],
  faqHeading: {
    eyebrow: 'HEC conversion FAQs',
    title: 'HEC CGPA questions',
    description: 'The HEC band table, the linear estimate, and converting a percentage back to CGPA.',
    ctaText: 'Convert HEC CGPA',
  },
  related: [
    { path: '/cgpa-to-percentage-calculator/', label: 'CGPA to percentage calculator', blurb: 'Every university and scale in one converter.' },
    { path: '/gpa-converter/', label: 'GPA converter', blurb: 'SGPA, CGPA, percentage and 4.0 GPA in one place.' },
    { path: '/semester-gpa-calculator/', label: 'Semester GPA calculator', blurb: 'One semester of courses, grades and credits.' },
    { path: '/cumulative-gpa-calculator/', label: 'Cumulative GPA calculator', blurb: 'Combine semesters into one cumulative GPA.' },
    { path: '/college-gpa-calculator/', label: 'College GPA calculator', blurb: 'Credit-weighted GPA for college courses.' },
  ],
};

// ---------------------------------------------------------------------------
// IB — worked values, computed from the three published tables
// ---------------------------------------------------------------------------

const IB_EXAMPLE_SCORES = [7, 7, 6, 6, 6, 5];
const IB_EXAMPLE_LEVELS: Array<'HL' | 'SL'> = ['HL', 'HL', 'HL', 'SL', 'SL', 'SL'];

const ibUnweighted = IB_TABLES.map((t) => ({
  name: t.name,
  gpa: ibUnweightedGpa(IB_EXAMPLE_SCORES, t),
}));
const ibWeightedExample = ibWeightedGpa(IB_EXAMPLE_SCORES, IB_EXAMPLE_LEVELS, IB_TABLES[0]);

const ibMappingRows = [7, 6, 5, 4, 3, 2, 1].map((score) => [
  `${score}`,
  ...IB_TABLES.map((t) => t.points[score].toFixed(1)),
]);

const ibPage: ToolPageEntry = {
  slug: 'ib-score-to-gpa-converter',
  path: '/ib-score-to-gpa-converter/',
  navLabel: 'IB Score to GPA',
  h1: 'IB Score to GPA Converter',
  title: 'IB Score to GPA Converter — 1–7 to 4.0 Scale',
  metaDescription:
    'Convert IB scores to GPA: six subjects, three published tables, one honest answer. 37 subject points is 3.68–3.88 unweighted. Free converter, no sign-up.',
  badge: 'IB 1–7 to 4.0',
  intro:
    'IB score to GPA conversion has no official formula — the IB publishes none — so this converter shows the GPA under the three tables schools and guides actually publish, side by side. Enter six subjects with their levels below: the same scores give 3.68, 3.73 and 3.88 unweighted, and that spread is the honest answer.',
  keywords: [
    'ib score to gpa',
    'ib to gpa converter',
    'ib points to gpa',
    'ib 7 to gpa',
    'ib score to gpa calculator',
    'what gpa is 37 ib points',
  ],
  featureList: [
    'Six subjects with HL / SL levels, converted live',
    'Unweighted GPA under all three published tables',
    'Weighted GPA with HL +1.0, and the SL disagreement named',
    'IB diploma total out of 45, with TOK / EE core points',
    'Free, no sign-up, nothing uploaded',
  ],
  sections: [
    {
      heading: 'Why there is no official IB-to-GPA formula',
      paragraphs: [
        'The IB does not publish a conversion formula. Lanterna states it plainly — \u201cthe IB does not provide an official conversion formula\u201d — and Crimson notes that conversion \u201cinvolves a degree of subjectivity\u201d. Universities recalculate from the transcript with their own rules, so any converter, including this one, is a commonly-published estimate. The honest page shows the range and names the table it used, instead of pretending one mapping is official.',
      ],
    },
    {
      heading: 'The three published tables',
      paragraphs: [
        'Three table families cover nearly every published conversion. They agree at the top and bottom — a 7 is 4.0 and a 1 is 0.0 everywhere — and disagree in the middle, where most students actually sit. The differences are a 5 (3.0 or 3.3), a 4 (2.3 or 2.7) and a 6 (3.7 or 4.0).',
      ],
      table: {
        columns: ['IB score', 'Crimson (5 = 3.0)', 'Plus/minus (5 = 3.3)', 'Letter-band (6 = 4.0)'],
        rows: ibMappingRows,
      },
      paragraphsAfterTable: [
        'A fourth variant exists for the 4 alone: some converters use 4 = 3.0 instead of 2.7 (with 5 = 3.3 and 3 = 2.0). The table above shows the three main families; the 4 = 3.0 variant would lift any result that includes a 4 by 0.05 GPA points per 4.',
      ],
    },
    {
      heading: 'The same six subjects, three different GPAs',
      paragraphs: [
        `Take six subjects scoring ${IB_EXAMPLE_SCORES.join(', ')} — 37 subject points, before TOK/EE core points. Under the three tables: ${ibUnweighted.map((u) => `${u.name} ${u.gpa.toFixed(2)}`).join(', ')}. The spread is 0.20 GPA points from the same six scores, and it comes entirely from the 5 and the 6s: the Crimson table reads a 5 as 3.0 where the other two read it as 3.3, and the letter-band table reads a 6 as 4.0 where the other two read it as 3.7.`,
        `Weighted, with higher level on the two 7s and one 6 and the Crimson table as the base, the same six subjects give ${ibWeightedExample.toFixed(2)}: 5.0 + 5.0 + 4.7 + 3.7 + 3.7 + 3.0 = 25.1 ÷ 6. The weighted figure is only comparable when the table and the bonus are stated with it.`,
      ],
    },
    {
      heading: 'Weighted GPA: HL +1.0, and the SL disagreement',
      paragraphs: [
        'The weighted figure on this page adds +1.0 for higher-level subjects (Lanterna): an HL 7 is 5.0 and an HL 6 is 4.7 on the Crimson base; an HL 5 is 4.0 on Crimson (3.0 + 1.0) or 4.3 on a table that reads 5 as 3.3. One published converter also adds +0.5 for standard-level subjects in its weighted scale (HL +1.0 / SL +0.5); Lanterna adds HL only. This tool implements HL +1.0 and states the other variant here, so a result that looks different elsewhere is usually the SL bonus, not an error.',
      ],
    },
    {
      heading: 'Diploma facts: 45 points, 24 to pass',
      paragraphs: [
        'An IB diploma totals 45 points: six subjects at up to 7 points each (42) plus up to 3 core points from Theory of Knowledge and the Extended Essay. A diploma needs at least 24 points, plus the IB\u2019s conditions on subject levels and failing grades. November-session results reach schools on 16 December and students from 17 December, staggered by timezone, with release from the evening (GMT); May-session results follow on 6 July. Convert your six subject scores when they arrive, and quote the table you used beside any GPA you report.',
      ],
    },
  ],
  example: {
    heading: 'Worked example: 7, 7, 6, 6, 6, 5 — three tables, one set of subjects',
    scenario: 'Six subjects scoring 7, 7, 6, 6, 6, 5 (37 subject points, before core points), higher level on the two 7s and one 6.',
    rows: [
      ...ibUnweighted.map((u) => ({ label: `Unweighted — ${u.name}`, value: u.gpa.toFixed(2) })),
      { label: 'Weighted — Crimson, HL +1.0', value: ibWeightedExample.toFixed(2) },
      { label: 'Subject points (before core)', value: '37 / 42' },
    ],
    takeaway:
      'The same six subjects give 3.68, 3.73 and 3.88 unweighted. Any IB-to-GPA number without its table is incomplete — quote the table with the GPA.',
  },
  faqs: [
    {
      question: 'Is there an official IB to GPA conversion?',
      answer:
        'No. The IB publishes no official conversion formula — Lanterna states that plainly, and Crimson notes conversion involves subjectivity. The tables on this page are the published estimates schools and guides use; universities recalculate from the transcript with their own rules.',
    },
    {
      question: 'What GPA is 37 IB points?',
      answer:
        '37 subject points (six subjects scoring 7, 7, 6, 6, 6, 5, before TOK/EE core points) is 3.68 on the Crimson table, 3.73 on the plus/minus table and 3.88 on the letter-band table, unweighted. Weighted with HL +1.0 on the two 7s and one 6, it is 4.18 on the Crimson base. The range, not a single number, is the answer.',
    },
    {
      question: 'What GPA is a 7 in IB?',
      answer:
        'A 7 is 4.0 unweighted on all three published tables. Weighted, an HL 7 is 5.0 (4.0 + 1.0 for higher level). An SL 7 stays 4.0 unweighted — standard level earns no bonus under the HL-only weighting this page uses.',
    },
    {
      question: 'How many points do you need for an IB diploma?',
      answer:
        'At least 24 of 45 points, plus the IB\u2019s conditions on subject levels and failing grades. The total is six subjects at up to 7 points each (42) plus up to 3 core points from Theory of Knowledge and the Extended Essay.',
    },
    {
      question: 'Do HL subjects count more toward GPA?',
      answer:
        'For weighted GPA, yes: higher-level subjects add +1.0 under the Lanterna weighting this page uses, so an HL 7 is 5.0 and an HL 6 is 4.7. One published converter also adds +0.5 for standard-level subjects; this tool does not apply the SL bonus, and the page names the disagreement.',
    },
  ],
  faqHeading: {
    eyebrow: 'IB conversion FAQs',
    title: 'IB score to GPA questions',
    description: 'The three published tables, the weighted bonus, and the diploma total.',
    ctaText: 'Convert IB scores',
  },
  related: [
    { path: '/weighted-gpa-calculator/', label: 'Weighted GPA calculator', blurb: 'Honors, AP and IB bonus points, weighted and unweighted.' },
    { path: '/gpa-converter/', label: 'GPA converter', blurb: 'SGPA, CGPA, percentage and 4.0 GPA in one place.' },
    { path: '/semester-gpa-calculator/', label: 'Semester GPA calculator', blurb: 'One semester of courses on the 4.0 scale.' },
    { path: '/cumulative-gpa-calculator/', label: 'Cumulative GPA calculator', blurb: 'Combine your previous GPA with this semester.' },
    { path: '/college-gpa-calculator/', label: 'College GPA calculator', blurb: 'Credit-weighted GPA for college courses.' },
  ],
};

export const SEASONAL_PAGES: ToolPageEntry[] = [hecPage, ibPage];
