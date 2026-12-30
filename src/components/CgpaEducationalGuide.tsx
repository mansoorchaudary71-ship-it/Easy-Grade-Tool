import React, { useState, useMemo, useEffect, useDeferredValue } from 'react';
import { Link } from './SlashLink';
import { Helmet } from '../utils/helmet';
import {
  CheckCircle2,
  Info,
  Search,
  GraduationCap,
  Calculator,
  Percent,
  ArrowRight,
} from 'lucide-react';
import {
  CGPA_UNIVERSITIES,
  computeCgpaToPercentage,
} from '../data/cgpaUniversities';
import { CGPA_UNIVERSITY_INDEX } from '../data/cgpaUniversityIndex';
import { FAQ } from './FAQ';
import { ContentSection } from './GuideShell';
import { BASE_CANONICAL_ORIGIN, CONTACT_EMAIL } from '../data/seoConfig';
import { getPageDatePublishedIso, getPageLastModifiedIso } from '../data/pageDates';
import { preloadTool } from '../utils/toolPreloader';
import { GUIDE_IMAGES } from '../data/guideImages';
import { SemanticGuideImage } from './SemanticGuideImage';

export function getCgpaHowToSchema(canonicalOrigin: string = BASE_CANONICAL_ORIGIN) {
  const cleanOrigin = canonicalOrigin.replace(/\/+$/, '');
  const url = `${cleanOrigin}/cgpa-to-percentage-calculator/`;

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: 'How to Convert CGPA to Percentage Across 10.0, 5.0, and 4.0 Grading Scales',
    description:
      'Step-by-step academic instructions for converting Cumulative Grade Point Average (CGPA) into an equivalent percentage using standard UGC/CBSE multipliers or university-specific ordinances.',
    totalTime: 'PT1M',
    // Honest per-page dates (pageDates.ts).
    ...(() => {
      const published = getPageDatePublishedIso('/cgpa-to-percentage-calculator/');
      const modified = getPageLastModifiedIso('/cgpa-to-percentage-calculator/');
      return {
        ...(published ? { datePublished: published } : {}),
        ...(modified ? { dateModified: modified } : {}),
      };
    })(),
    author: {
      '@type': 'Organization',
      name: 'Easy Grade Tool',
      url,
      email: CONTACT_EMAIL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Easy Grade Tool',
      url: `${cleanOrigin}/`,
    },
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Identify Your Grading Scale (10.0, 5.0, or 4.0)',
        text: 'Check your official university transcript or marksheet to confirm whether your institution grades on a 10.0-point, 5.0-point, or 4.0-point scale.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Select Your University or Conversion Rule',
        text: 'For a 10.0 scale, select your university (such as VTU, Mumbai University, MAKAUT, GTU, SPPU, Anna University, AKTU, or BHU) or choose Normal Calculation (CGPA × 9.5).',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Enter Your Cumulative Grade Point Average (CGPA)',
        text: 'Type your exact CGPA up to two decimal places (for example, 8.45 on a 10.0 scale or 3.60 on a 4.0 scale).',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Review Equivalent Percentage & Academic Division',
        text: 'Read the calculated percentage, step-by-step formula substitution, and academic division (Distinction, First Class, or Second Class), then export a PDF report if needed.',
      },
    ],
  };
}

const REFERENCE_CGPAS_10 = [10.0, 9.5, 9.0, 8.5, 8.0, 7.5, 7.0, 6.5, 6.0, 5.5, 5.0];
const QUICK_ANSWER_CGPAS = [9.9, 9.0, 8.5, 8.0, 7.77, 7.61, 7.5, 7.45, 7.0, 6.5];
const REFERENCE_SCALE_4_5 = [
  { cgpa4: 4.0, pct4: 100.0, cgpa5: 5.0, pct5: 100.0, division: 'Distinction' },
  { cgpa4: 3.7, pct4: 92.5, cgpa5: 4.5, pct5: 90.0, division: 'Distinction' },
  { cgpa4: 3.5, pct4: 87.5, cgpa5: 4.25, pct5: 85.0, division: 'Distinction' },
  { cgpa4: 3.3, pct4: 82.5, cgpa5: 4.0, pct5: 80.0, division: 'Distinction' },
  { cgpa4: 3.0, pct4: 75.0, cgpa5: 3.75, pct5: 75.0, division: 'Distinction' },
  { cgpa4: 2.7, pct4: 67.5, cgpa5: 3.5, pct5: 70.0, division: 'First Class' },
  { cgpa4: 2.4, pct4: 60.0, cgpa5: 3.0, pct5: 60.0, division: 'First Class' },
  { cgpa4: 2.0, pct4: 50.0, cgpa5: 2.5, pct5: 50.0, division: 'Second Class' },
];

export const CgpaEducationalGuide: React.FC = () => {
  const [uniFilter, setUniFilter] = useState('');
  const deferredUniFilter = useDeferredValue(uniFilter);
  const howToSchema = useMemo(() => getCgpaHowToSchema(), []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    let scriptTag = document.querySelector('script#schema-org-cgpa-howto') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      scriptTag.setAttribute('id', 'schema-org-cgpa-howto');
      document.head.appendChild(scriptTag);
    } else {
      scriptTag.removeAttribute('data-rh');
    }
    scriptTag.textContent = JSON.stringify(howToSchema, null, 2);
    return () => {
      document.querySelector('script#schema-org-cgpa-howto')?.remove();
    };
  }, [howToSchema]);

  const filteredUniversities = useMemo(() => {
    const q = deferredUniFilter.trim().toLowerCase();
    if (!q) return CGPA_UNIVERSITIES;
    return CGPA_UNIVERSITIES.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.formulaLabel.toLowerCase().includes(q) ||
        u.sourceNote.toLowerCase().includes(q)
    );
  }, [deferredUniFilter]);

  // HEC Pakistan is a 4.0-scale band-table page, not a 10-point university
  // ordinance, so it is listed explicitly under the directory rather than
  // generated from the university data. Shown when the filter is empty or
  // matches HEC / Pakistan.
  const showHecDirectoryRow = useMemo(() => {
    const q = deferredUniFilter.trim().toLowerCase();
    return !q || q.includes('hec') || q.includes('pakistan') || q.includes('band');
  }, [deferredUniFilter]);

  return (
    <>
      {typeof window === 'undefined' && (
        <Helmet>
          <script id="schema-org-cgpa-howto" type="application/ld+json">
            {JSON.stringify(howToSchema)}
          </script>
        </Helmet>
      )}

      {/* Related Tools Cross-Navigation Banner */}
      <section
        aria-label="Related Academic and Percentage Calculators"
        className="w-full max-w-4xl mx-auto mt-10 px-4 print:hidden"
      >
        <div className="bg-gradient-to-r from-slate-50/90 to-blue-50/80 backdrop-blur-md border border-slate-200/70 rounded-3xl p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-600 block">
                Connected Academic Suite
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 m-0 mt-0.5">
                Related Grade &amp; GPA Calculators
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Instant zero-reload switching
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              to="/gpa-calculator"
              onMouseEnter={() => preloadTool('gpa')}
              onFocus={() => preloadTool('gpa')}
              className="group p-4 rounded-2xl bg-white/90 border border-slate-200/70 hover:border-blue-400 transition-all flex flex-col justify-between no-underline shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 m-0">
                  4.0 Scale GPA Calculator
                </h3>
                <p className="text-xs text-slate-500 mt-1 m-0 leading-relaxed">
                  Calculate semester &amp; cumulative college GPA from letter grades (A, B+, C) and credit hours.
                </p>
              </div>
            </Link>

            <Link
              to="/grade-calculator"
              onMouseEnter={() => preloadTool('quick')}
              onFocus={() => preloadTool('quick')}
              className="group p-4 rounded-2xl bg-white/90 border border-slate-200/70 hover:border-teal-400 transition-all flex flex-col justify-between no-underline shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 m-0">
                  Weighted Grade Calculator
                </h3>
                <p className="text-xs text-slate-500 mt-1 m-0 leading-relaxed">
                  Compute weighted course averages, points totals, and required final exam target scores.
                </p>
              </div>
            </Link>

            <Link
              to="/percentage-calculator"
              onMouseEnter={() => preloadTool('percentage')}
              onFocus={() => preloadTool('percentage')}
              className="group p-4 rounded-2xl bg-white/90 border border-slate-200/70 hover:border-rose-400 transition-all flex flex-col justify-between no-underline shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <Percent className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 m-0">
                  Percentage Calculator
                </h3>
                <p className="text-xs text-slate-500 mt-1 m-0 leading-relaxed">
                  Find X% of Y, raw marks to percentage, and percentage increase or decrease.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Educational & Reference Article */}
      <ContentSection labelledBy="cgpa-guide-heading">
          <h2
            id="cgpa-guide-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight mb-4"
          >
            How Do I Convert CGPA to Percentage? Formulas and University Rules
          </h2>

          <div className="my-6">
            <SemanticGuideImage
              toolKey="cgpa"
              alt="A hand holds a calculator over a paper with course grade points and percentage conversions visible."
            />
          </div>

          <p className="text-slate-600 leading-relaxed mb-4">
            Whether you are filling out a campus placement portal, applying for postgraduate admissions abroad, or registering for competitive examinations like GATE, CAT, UPSC, or PSU recruitments, applications frequently ask for your marks as a <strong>percentage</strong> even when your transcript lists a <strong>Cumulative Grade Point Average (CGPA)</strong>. Because universities across India, Pakistan, the UAE, Europe, and North America grade on different point scales and apply distinct mathematical ordinances, using the right conversion formula is essential.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            To convert CGPA to percentage online, pick your grading scale, choose your university rule, and enter your CGPA in the calculator above. The tool applies the right formula, shows each step, and can work backwards from a percentage to a CGPA. It also converts a CGPA to an approximate 4.0 GPA, so you can use the same result for engineering, B.Tech, degree, MBA and postgraduate forms, and for CBSE Class 10 and Class 12 results.
          </p>

          {/* 10-Point Side-by-Side Comparison Table */}
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            10-Point CGPA to Percentage Conversion Table
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
            The reference chart below compares equivalent percentages for common 10-point CGPAs across the five most widely used university conversion formulas:
          </p>

          <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
            <strong>Your CGPA under every formula.</strong> The five columns are five different official answers to
            the same question, not five ways of saying the same thing. Read across one row to see how much your
            university&apos;s rule matters: an 8.0 CGPA is 76.00% on the standard × 9.5 rule, 72.50% under VTU /
            MAKAUT / SPPU, 75.00% under GTU / BPUT, 67.80% under Mumbai University, and 80.00% where the rule is CGPA
            × 10 — a spread of 12.2 percentage points for the same CGPA. The spread is widest at the top of the scale
            and narrows as the CGPA falls. Always quote the figure from your own university&apos;s column; the
            standard × 9.5 column is the fallback only where no university rule is published, and it is marked
            Standard estimate in the directory below where that applies.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 mb-8 shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 ">
                <tr>
                  <th className="py-3 px-3.5 font-mono">CGPA (10.0)</th>
                  <th className="py-3 px-3.5">Standard / CBSE (× 9.5)</th>
                  <th className="py-3 px-3.5">VTU / MAKAUT / SPPU ((CGPA − 0.75) × 10)</th>
                  <th className="py-3 px-3.5">GTU / BPUT ((CGPA − 0.5) × 10)</th>
                  <th className="py-3 px-3.5">Mumbai Univ (7.1 × CGPA + 11)</th>
                  <th className="py-3 px-3.5">Anna / DU / VIT (× 10)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 font-mono text-slate-700 ">
                {REFERENCE_CGPAS_10.map((val) => {
                  const normalPct = computeCgpaToPercentage(val, 10, 'normal').percentage;
                  const vtuPct = computeCgpaToPercentage(val, 10, 'vtu').percentage;
                  const gtuPct = computeCgpaToPercentage(val, 10, 'gtu').percentage;
                  const muPct = computeCgpaToPercentage(val, 10, 'mumbai-university').percentage;
                  const directPct = computeCgpaToPercentage(val, 10, 'anna-university').percentage;
                  return (
                    <tr key={val} className="hover:bg-slate-50/80 ">
                      <td className="py-2.5 px-3.5 font-bold text-teal-700 ">
                        {val.toFixed(1)}
                      </td>
                      <td className="py-2.5 px-3.5">{normalPct.toFixed(2)}%</td>
                      <td className="py-2.5 px-3.5">{vtuPct.toFixed(2)}%</td>
                      <td className="py-2.5 px-3.5">{gtuPct.toFixed(2)}%</td>
                      <td className="py-2.5 px-3.5">{muPct.toFixed(2)}%</td>
                      <td className="py-2.5 px-3.5">{directPct.toFixed(2)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Understanding the 3 Major Grading Scales */}
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            Converting CGPA Across 10.0, 5.0, and 4.0 Grading Scales
          </h2>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            1. The 10.0-Point Grading Scale (UGC, CBSE &amp; Indian Universities)
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Under the University Grants Commission (UGC) Choice Based Credit System (CBCS) and Central Board of Secondary Education (CBSE), students receive letter grades mapped to a 10-point scale (where O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4). Because the top grade band spans 91–100 marks with an average midpoint of 95, dividing 95 by 10 yields the standard multiplier of <strong>9.5</strong>:
          </p>
          <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 mb-4">
            Percentage (%) = CGPA × 9.5 &nbsp;&nbsp;|&nbsp;&nbsp; Example: 8.4 CGPA × 9.5 = 79.80%
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            2. The 4.0-Point Grading Scale (US, Canada, UAE &amp; HEC Pakistan)
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Universities in the United States, Canada, the UAE, and Pakistani institutions regulated by the Higher Education Commission (HEC)—including NUST, LUMS, COMSATS, FAST-NUCES, and UET—primarily evaluate cumulative performance on a <strong>4.00 scale</strong>. For linear percentage conversion on a 4.0 scale, each grade point represents 25 percentage points:
          </p>
          <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 mb-4">
            Percentage (%) = CGPA × 25 &nbsp;&nbsp;|&nbsp;&nbsp; Example: 3.36 CGPA × 25 = 84.00%
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            3. The 5.0-Point Grading Scale
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            In institutions and international high schools operating on a 5.0 maximum grade scale, each full grade point corresponds to 20% of the total possible score:
          </p>
          <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 mb-6">
            Percentage (%) = CGPA × 20 &nbsp;&nbsp;|&nbsp;&nbsp; Example: 4.15 CGPA × 20 = 83.00%
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            4. The 4.3 and 7.0 scales the calculator does not cover
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            The calculator supports 10.0, 5.0 and 4.0 scales only. Two scales students ask about are not built in.
            Some schools — including some in Canada, where the scale varies by province and university — value A+ at
            4.33, so a straight-A record reads above 4.0 on a 4.3 scale. A 4.0 on a 4.3 scale is about 93.0% by the
            proportional estimate below, but it is still an A on the letter scale; do not quote the estimate as an
            official conversion. A 7.0 scale works the same way: it is not built into the calculator, and the only
            estimate the guide offers is (CGPA ÷ maximum CGPA) × 100 — so 6.0 on a 7.0 scale is about 85.7%. The same
            estimate applies to 6.0, 8.0 and 9.0 maximums. For anything official, only your board or university can
            confirm the conversion.
          </p>

          {/* 4.0 & 5.0 Scale Reference Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 mb-8 shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 ">
                <tr>
                  <th className="py-2.5 px-4 font-mono">4.0 Scale CGPA</th>
                  <th className="py-2.5 px-4 font-mono">4.0 Scale % (× 25)</th>
                  <th className="py-2.5 px-4 font-mono">5.0 Scale CGPA</th>
                  <th className="py-2.5 px-4 font-mono">5.0 Scale % (× 20)</th>
                  <th className="py-2.5 px-4">Academic Standing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 font-mono text-slate-700 ">
                {REFERENCE_SCALE_4_5.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 ">
                    <td className="py-2 px-4 font-bold text-blue-700 ">
                      {row.cgpa4.toFixed(2)}
                    </td>
                    <td className="py-2 px-4">{row.pct4.toFixed(2)}%</td>
                    <td className="py-2 px-4 font-bold text-teal-700 ">
                      {row.cgpa5.toFixed(2)}
                    </td>
                    <td className="py-2 px-4">{row.pct5.toFixed(2)}%</td>
                    <td className="py-2 px-4 font-sans font-medium">{row.division}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            CGPA conversion by country: what the rules actually are
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>India.</strong> Most conversions on this page are Indian: the 10.0 scale under UGC/CBSE (standard
            × 9.5) and the university ordinances in the directory below — VTU, Mumbai University, GTU, SPPU, MAKAUT,
            Anna University and the rest. Pick your university; its ordinance overrules the generic rule.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>Pakistan.</strong> Institutions regulated by the Higher Education Commission (HEC) — including
            NUST, LUMS, COMSATS, FAST-NUCES and UET — primarily use a 4.00 scale. The linear figure, percentage =
            CGPA × 25 (3.36 CGPA is 84.00%), is an estimate. For official HEC equivalence, use the band table HEC
            recommends in §13.1 of its uniform semester system guidelines instead — 3.00 CGPA is 71% by that table,
            not 75%:{' '}
            <Link to="/cgpa-to-percentage/hec-pakistan/" className="underline">HEC CGPA to percentage calculator</Link>.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>United States and Canada.</strong> Universities in the United States and Canada primarily use a
            4.00 scale, converted the same way: percentage = CGPA × 25. Note that Canadian schools often use a 4.0 or
            4.3 letter scale that varies by province and university, so there is no single Canadian formula beyond the
            4.0 conversion — check the institution&apos;s own table.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>United Arab Emirates.</strong> UAE universities primarily use the 4.00 scale as well (percentage =
            CGPA × 25).
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>Australia.</strong> Many Australian universities do not use A–F letters at all: they grade with
            High Distinction, Distinction, Credit and Pass. There is no percentage conversion on this page for that
            system — use your institution&apos;s published table.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>United Kingdom and Germany.</strong> No UK- or Germany-specific conversion is documented on this
            page, so none is stated here. The guide notes only in general terms that universities across Europe and
            North America grade on different scales and apply distinct ordinances. Do not convert a UK degree class or
            a German 1–6 mark with any formula on this page.
          </p>

          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            Which Number Is Official and Which Is an Estimate?
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Three kinds of answer appear on this page, and they are not interchangeable. A{' '}
            <strong>university rule</strong> — VTU&apos;s (CGPA − 0.75) × 10, Mumbai University&apos;s 7.1 × CGPA + 11,
            GTU&apos;s (CGPA − 0.5) × 10 — is the figure that university itself assigns, so it is the one to quote on
            forms for that university. A <strong>board or national rule</strong>, such as CBSE&apos;s × 9.5 or the
            band table HEC recommends for Pakistan, applies where the board or commission is the authority. Everything
            else is an <strong>estimate</strong>: the standard × 9.5 fallback where no university rule is published,
            the linear × 25 on a 4.0 scale, the × 20 on a 5.0 scale, and the proportional (CGPA ÷ maximum) × 100 for
            scales the calculator does not cover. Estimates are labeled as estimates in the directory below. If your
            transcript prints a percentage, quote that figure over any conversion, including ours.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Worked check: an 8.0 CGPA is 76.00% by the standard estimate, 72.50% under the VTU rule and 67.80% under
            Mumbai University&apos;s rule. Only one of those is official for a given student — the one from their own
            university. Open your university&apos;s page below for its exact rule, or the{' '}
            <Link to="/cgpa-to-percentage/hec-pakistan/" className="underline">HEC Pakistan page</Link> for the 4.0
            band table, before quoting a number on an application.
          </p>

          {/* In-content index of every university page (mass audit 2026-12-12):
              the hub previously linked only 2 of the 26 pages in content and
              the rest hung off a prev/next daisy chain up to depth 22. */}
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            CGPA to Percentage by University
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
            Each university converts CGPA with its own published formula. Open your
            university&apos;s page for its exact rule, worked examples and a converter
            that applies that rule only:
          </p>
          <nav aria-label="CGPA to percentage calculators by university" className="mb-8">
            <ul className="m-0 p-0 list-none grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CGPA_UNIVERSITY_INDEX.map((uni) => (
                <li key={uni.id} className="m-0">
                  <Link
                    to={`/cgpa-to-percentage/${uni.id}/`}
                    className="flex min-h-[48px] items-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-teal-800 no-underline hover:border-teal-600"
                  >
                    {uni.name} CGPA to percentage calculator
                  </Link>
                </li>
              ))}
              <li className="m-0">
                <Link
                  to="/cgpa-to-percentage/hec-pakistan/"
                  className="flex min-h-[48px] items-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-teal-800 no-underline hover:border-teal-600"
                >
                  HEC Pakistan CGPA to percentage calculator (4.0 band table)
                </Link>
              </li>
            </ul>
          </nav>

          {/* Searchable University Formula Directory */}
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            University-Specific CGPA Conversion Directory &amp; Verification Status
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
            Every institution in our database is audited against official examination ordinances. Formulas confirmed from published university notifications are marked <strong>Verified</strong>; universities without a single uniform public circular default transparently to the <strong>Standard estimate (CGPA × 9.5)</strong>.
          </p>

          <div className="relative mb-4">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Filter university conversion formulas"
              placeholder="Search university name or formula (e.g. VTU, Mumbai, BHU, 0.75)..."
              value={uniFilter}
              onChange={(e) => setUniFilter(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 text-stone-900 focus:bg-white focus:ring-2 focus:ring-teal-600 focus:border-teal-600 rounded-2xl pl-10 pr-4 py-3.5 shadow-inner text-base sm:text-sm placeholder:text-slate-400"
            />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 mb-8 max-h-[440px] overflow-y-auto shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-3 px-4">University / Board</th>
                  <th className="py-3 px-4 font-mono">10-Point Formula</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Source / Ordinance Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-slate-700 ">
                {filteredUniversities.length === 0 && !showHecDirectoryRow && (
                  <tr>
                    <td colSpan={4} className="py-6 px-4 text-center text-slate-500">
                      No matching university found. Try a university name or formula.
                    </td>
                  </tr>
                )}
                {filteredUniversities.map((uni) => (
                  <tr key={uni.id} className="hover:bg-slate-50/80 ">
                    <td className="py-2.5 px-4 font-semibold text-slate-900 ">
                      {uni.verified && uni.id !== 'normal' ? (
                        <Link to={`/cgpa-to-percentage/${uni.id}/`} className="underline">
                          {uni.name}
                        </Link>
                      ) : (
                        uni.name
                      )}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs font-bold text-teal-700 whitespace-nowrap">
                      {uni.formulaLabel}
                    </td>
                    <td className="py-2.5 px-4 whitespace-nowrap">
                      {uni.verified ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 ">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          <span>Verified</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/70 ">
                          <Info className="w-3 h-3" aria-hidden="true" />
                          <span>Standard estimate</span>
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600 leading-relaxed">
                      {uni.sourceNote}
                    </td>
                  </tr>
                ))}
                {showHecDirectoryRow && (
                  <tr className="hover:bg-slate-50/80 ">
                    <td className="py-2.5 px-4 font-semibold text-slate-900 ">
                      <Link to="/cgpa-to-percentage/hec-pakistan/" className="underline">HEC Pakistan (4.00 scale)</Link>
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs font-bold text-teal-700 whitespace-nowrap">
                      Band table (§13.1)
                    </td>
                    <td className="py-2.5 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 ">
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        <span>Verified</span>
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600 leading-relaxed">
                      HEC Policy Guidelines for Implementation of Uniform Semester System §13.1: each CGPA takes the minimum percentage of its band (3.00 = 71%).
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Common CGPA Questions: direct-answer headings */}
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            What Percentage Is My CGPA? Quick Answers for 7.0 to 9.9
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
            Students most often search for a specific number, such as 7.5 CGPA in percentage or what percentage is 9.9 CGPA. The table shows the same CGPAs under the four most common rules, so you can see how much the answer changes with your university.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 mb-6 shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 ">
                <tr>
                  <th className="py-3 px-3.5 font-mono">CGPA</th>
                  <th className="py-3 px-3.5">Standard (× 9.5)</th>
                  <th className="py-3 px-3.5">VTU / MAKAUT / SPPU</th>
                  <th className="py-3 px-3.5">GTU</th>
                  <th className="py-3 px-3.5">× 10 (Anna / KTU)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 font-mono text-slate-700 ">
                {QUICK_ANSWER_CGPAS.map((val) => (
                  <tr key={val} className="hover:bg-slate-50/80 ">
                    <td className="py-2.5 px-3.5 font-bold text-teal-700 ">{val.toFixed(2)}</td>
                    <td className="py-2.5 px-3.5">{computeCgpaToPercentage(val, 10, 'normal').percentage.toFixed(2)}%</td>
                    <td className="py-2.5 px-3.5">{computeCgpaToPercentage(val, 10, 'vtu').percentage.toFixed(2)}%</td>
                    <td className="py-2.5 px-3.5">{computeCgpaToPercentage(val, 10, 'gtu').percentage.toFixed(2)}%</td>
                    <td className="py-2.5 px-3.5">{computeCgpaToPercentage(val, 10, 'anna-university').percentage.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            What Is 7.5 CGPA in Percentage? Does 7.5 CGPA Mean 75%?
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Not always. A 7.5 CGPA is <strong>71.25%</strong> on the standard UGC/CBSE × 9.5 rule, <strong>67.50%</strong> for VTU, MAKAUT and SPPU, <strong>70.00%</strong> for GTU, and <strong>75.00%</strong> only where the university uses CGPA × 10, such as Anna University, KTU and Delhi University (NEP). The same logic answers 7.6 CGPA in percentage (72.20% on the standard rule) and 7.61 CGPA (72.30%). Always use the rule printed on your marksheet when one is given.
          </p>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            What Percentage Is 9.9 CGPA, and What Does a 7 CGPA Mean?
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            A 9.9 CGPA is <strong>94.05%</strong> on the standard rule and <strong>99.00%</strong> under CGPA × 10. A 7.0 CGPA is <strong>66.50%</strong> on the standard rule, which is a first class in most Indian universities. Both numbers change if your university uses a different ordinance, so choose it in the calculator before quoting the result on a form.
          </p>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            Is 7.45 or 7.77 CGPA Good? What Is a Good SGPA Score?
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Yes. 7.45 CGPA is about 70.8% and 7.77 CGPA is about 73.8% on the standard rule, which are comfortable first-class results that meet the 60% to 65% cut-offs common in campus placements and postgraduate applications. On a 10-point scale, an SGPA of 8.0 or higher is generally seen as very good, 7.0 to 7.99 as good, and 6.0 or above as first class in most universities.
          </p>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            How Do I Convert CGPA to Percentage in MAKAUT, KTU, VTU or Anna University?
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            MAKAUT and VTU use <code>(CGPA − 0.75) × 10</code>, KTU and Anna University use <code>CGPA × 10</code>, GTU uses <code>(CGPA − 0.5) × 10</code>, and SPPU uses <code>(CGPA − 0.75) × 10</code> for the 2019 pattern. Open the university selector above and pick yours to apply the rule automatically. The directory table further down lists every supported university with its status.
          </p>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            How Do I Convert Percentage to CGPA? How Much Is 60% or 75% in CGPA?
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Reverse the formula. On the standard rule, CGPA = Percentage ÷ 9.5, so <strong>60% is 6.32 CGPA</strong> and <strong>75% is 7.89 CGPA</strong>. Under CGPA × 10 they are 6.00 and 7.50. On a 4.0 scale, 60% is a 2.4 GPA and 75% is a 3.0 GPA. The Percentage to CGPA tab in the tool above does this for any value and any selected university.
          </p>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            How Do I Convert CGPA to GPA, and What Percentage Is a 3.7 GPA or 0.8 GPA?
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            To get a 4.0 GPA from a 10-point CGPA, convert to a percentage first and divide by 25. For 8.5 CGPA that gives 80.75% ÷ 25 = 3.23. In the other direction, a 4.0 GPA is multiplied by 25, so a 3.7 GPA is 92.5%, a 2.7 CGPA on a 4.0 scale is 67.5%, and a 0.8 GPA is 20%. On a 5.0 scale, multiply by 20 instead.
          </p>

          <h3 className="text-lg font-semibold text-slate-900 mt-5 mb-2">
            CGPA to Percentage for Engineering, B.Tech, CBSE Class 10, Diploma and Other Scales
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Engineering and B.Tech programmes usually follow the technical university&apos;s rule (VTU, AKTU, JNTU, GTU, Mumbai University Engineering, Anna University, RGPV or BPUT). For CBSE Class 10 and Class 12, multiply the CGPA by 9.5. Diploma and polytechnic boards, and scales with other maximums such as 6, 7, 8 or 9, are not built into the calculator. A proportional estimate is (CGPA ÷ maximum CGPA) × 100, but only your board or university can confirm that it is accepted.
          </p>

          {/* SGPA to CGPA Section */}
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            How to Calculate CGPA from Semester SGPA (and Convert to Percentage)
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Your <strong>SGPA (Semester Grade Point Average)</strong> reflects your grade point average for a single academic term, while your <strong>CGPA</strong> aggregates performance across all completed semesters weighted by each semester&apos;s total credit hours:
          </p>
          <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 mb-4">
            CGPA = &Sigma;(Semester SGPA &times; Semester Credits) &divide; &Sigma;(Total Semester Credits)
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            For example, if you earned an SGPA of <strong>8.10</strong> in Semester 1 (22 credits) and <strong>8.50</strong> in Semester 2 (24 credits), your cumulative GPA is <code>[(8.10 × 22) + (8.50 × 24)] ÷ (22 + 24) = (178.2 + 204.0) ÷ 46 = 8.31 CGPA</code>. To convert SGPA to percentage, apply your university&apos;s CGPA rule to the SGPA value (for example, 7.5 SGPA × 9.5 = 71.25% on the standard rule). You can use the built-in <strong>SGPA to CGPA &amp; Percentage Calculator</strong> panel above to compute this automatically across up to 12 semesters. Need to compute US 4.0 letter-grade GPA from course credits, calculate weighted syllabus grades, or check raw percentage differences? Explore our <Link to="/gpa-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">4.0 GPA Calculator</Link>, <Link to="/grade-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">Weighted Grade Calculator</Link>, and <Link to="/percentage-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">Percentage Calculator</Link>. The <Link to="/blog/easy-grade-calculator-guide/" className="text-teal-700 font-semibold underline hover:text-teal-600">Easy Grade Calculator Guide</Link> also covers CGPA formulas and what-if grades.
          </p>
        </ContentSection>

      {/* FAQ Section: its own card, identical to every other tool */}
      <FAQ tool="cgpa" />
    </>
  );
};
