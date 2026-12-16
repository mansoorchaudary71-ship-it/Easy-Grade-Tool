import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from './SlashLink';
import { ToolHeading } from './ToolHeading';
import { PageByline } from './PageByline';
import { Target, GraduationCap } from 'lucide-react';
import {
  resolveProgrammaticSeo,
  ProgrammaticSeoEntry,
  ProgrammaticLookupTable,
  WorkedExampleData,
} from '../data/programmaticSeoData';
import { SEO } from './SEO';
import { GradeCalculator } from './GradeCalculator';
import { BASE_CANONICAL_ORIGIN } from '../data/constants';
import { FaqAccordion, PAGE_FAQ_HEADINGS } from './FaqAccordion';
import { ToolContentGuide } from './ToolContentGuide';
import { ToolDownloadButtons } from './ToolDownloadButtons';
import { renderRichText } from '../utils/richText';
import { solveFinalExam } from '../utils/finalExam';

export interface ProgrammaticCalculatorViewProps {
  setToast: (msg: string) => void;
  presetSlug?: string;
}

const SOLVER_INPUT =
  'w-full min-h-[48px] bg-[#F4F6F9] border border-stone-200/80 text-stone-900 rounded-[20px] px-4 py-3 focus:bg-white focus:ring-2 focus:ring-stone-900 focus:border-stone-900 transition-all font-bold text-lg font-mono text-center shadow-inner placeholder:text-slate-500 ';
const SOLVER_LABEL =
  'text-xs font-semibold text-slate-800 uppercase tracking-wider block';

const FinalExamTargetSolver: React.FC<{ setToast: (msg: string) => void }> = ({ setToast: _setToast }) => {
  const [currentGrade, setCurrentGrade] = useState<string>('84');
  const [targetGrade, setTargetGrade] = useState<string>('90');
  const [finalWeight, setFinalWeight] = useState<string>('25');
  const [extraCredit, setExtraCredit] = useState<boolean>(false);

  // Real validation: a blank or zero field never turns into a hidden default.
  const result = solveFinalExam({
    current: currentGrade,
    target: targetGrade,
    weight: finalWeight,
    maxFinal: extraCredit ? 120 : 100,
  });

  const valid = result.status !== 'invalid';
  const tone =
    result.status === 'unreachable'
      ? 'bg-[#F9D6E1] border-[#EDA3BB] '
      : 'bg-[#E4EDFB] border-[#D5DEFF] shadow-sm';

  let headline = '—';
  let message = 'Fill in all three boxes to see the score you need.';
  if (result.status === 'ok') {
    headline = `${result.required.toFixed(1)}%`;
    message = `Score at least ${result.required.toFixed(1)}% on the final exam to reach ${parseFloat(targetGrade)}%.`;
  } else if (result.status === 'secured') {
    headline = '0%';
    message = `Already secured: your ${result.banked.toFixed(1)} banked points reach the target even with 0% on the final.`;
  } else if (result.status === 'unreachable') {
    headline = `${result.required.toFixed(1)}%`;
    message = `That is above the ${extraCredit ? '120' : '100'}% the final can earn. The highest course grade you can reach is ${result.maxPossible.toFixed(1)}%.`;
  }

  return (
    <section
      aria-label="Target Final Exam Solver"
      className="bg-white rounded-[32px] border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden p-6 sm:p-8 mb-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-teal-200/60 ">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-teal-800 mb-1">
            <Target className="w-4 h-4" aria-hidden="true" />
            <span>Target Final Exam Solver</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">
            Calculate Needed Final Exam Score
          </h2>
        </div>
        <div className="text-xs font-mono px-3 py-2 rounded-full bg-white border border-teal-200 text-teal-900 font-semibold">
          Formula: (Target − Banked) ÷ Final Weight
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="target-solver-current" className={SOLVER_LABEL}>Current Course Grade (%)</label>
          <input
            id="target-solver-current"
            type="text"
            inputMode="decimal"
            enterKeyHint="next"
            value={currentGrade}
            onChange={(e) => setCurrentGrade(e.target.value)}
            className={SOLVER_INPUT}
            placeholder="84"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="target-solver-target" className={SOLVER_LABEL}>Desired Final Grade (%)</label>
          <input
            id="target-solver-target"
            type="text"
            inputMode="decimal"
            enterKeyHint="next"
            value={targetGrade}
            onChange={(e) => setTargetGrade(e.target.value)}
            className={SOLVER_INPUT}
            placeholder="90"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="target-solver-weight" className={SOLVER_LABEL}>Final Exam Weight (%)</label>
          <input
            id="target-solver-weight"
            type="text"
            inputMode="decimal"
            enterKeyHint="done"
            value={finalWeight}
            onChange={(e) => setFinalWeight(e.target.value)}
            className={SOLVER_INPUT}
            placeholder="25"
          />
          <p className="text-xs text-slate-600 m-0">From 1 to 100. Use 100 if the final is the whole grade.</p>
        </div>
      </div>

      <label className="inline-flex items-center gap-3 min-h-[48px] text-sm font-medium text-slate-800 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={extraCredit}
          onChange={(e) => setExtraCredit(e.target.checked)}
          className="w-6 h-6 accent-teal-600"
        />
        <span>The final has extra credit (allow up to 120%)</span>
      </label>

      {result.status === 'invalid' && (
        <ul className="m-0 pl-5 list-disc text-sm text-rose-700 " role="alert">
          {result.errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}

      <div className={`p-5 rounded-[24px] border transition-all ${tone}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div role="status" aria-live="polite" aria-atomic="true">
            <div className="text-xs font-mono uppercase tracking-wider text-teal-900 ">
              Required Score on Final Exam
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-teal-950 font-mono mt-1">
              {headline}
            </div>
            <p className="text-sm text-teal-950/90 mt-1 font-medium">{message}</p>
          </div>
          {valid && (
            <div className="shrink-0 p-4 rounded-xl bg-white shadow-sm border border-stone-100 text-xs font-mono space-y-1">
              <div className="text-slate-700 ">
                Banked: <strong className="text-slate-900 ">{result.banked.toFixed(1)} pts</strong>
              </div>
              <div className="text-slate-700 ">
                Max Possible: <strong className="text-slate-900 ">{result.maxPossible.toFixed(1)}%</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

/**
 * Worked-example card. Mirrors the example card in ToolPage.tsx (rounded card, H2
 * heading, scenario paragraph, definition-list rows) but renders the
 * WorkedExampleData shape (inputs / steps / outcomes) — ToolPage's entry.example
 * uses heading / rows / takeaway, which this type does not have, so the steps are
 * rendered as an ordered list and each outcome carries its commentary below it.
 */
const WorkedExampleCard: React.FC<{ example: WorkedExampleData }> = ({ example }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
    <h2 className="text-xl font-bold tracking-tight text-slate-900 m-0">{example.title}</h2>
    <p className="text-sm text-slate-700 m-0">{example.scenario}</p>
    <dl className="m-0 grid sm:grid-cols-2 gap-x-6 gap-y-2">
      {example.inputs.map((input) => (
        <div key={input.label} className="flex items-baseline justify-between gap-3 border-b border-slate-200/70 py-1.5">
          <dt className="text-sm text-slate-700 ">{input.label}</dt>
          <dd className="m-0 font-bold font-mono text-slate-900 ">{input.value}</dd>
        </div>
      ))}
    </dl>
    <ol className="m-0 pl-5 list-decimal text-sm text-slate-700 space-y-2">
      {example.steps.map((step) => (
        <li key={step.step} className="space-y-0.5">
          <span className="block font-semibold text-slate-900">{step.step}</span>
          {step.formula && <span className="block font-mono text-xs text-slate-600">{step.formula}</span>}
          <span className="block font-mono text-xs text-slate-900">{step.math}</span>
          <span className="block">{step.explanation}</span>
        </li>
      ))}
    </ol>
    <ul className="m-0 p-0 list-none space-y-2">
      {example.outcomes.map((outcome) => (
        <li key={outcome.label} className="border-b border-slate-200/70 py-1.5 space-y-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm text-slate-700 ">{outcome.label}</span>
            <span className="font-bold font-mono text-sm text-slate-900 ">{outcome.result}</span>
          </div>
          <p className="text-sm text-slate-700 m-0">{outcome.commentary}</p>
        </li>
      ))}
    </ul>
  </section>
);

/** Lookup table. Same H2 + intro + table markup as ToolPage.tsx renders for entry.lookupTables. */
const LookupTableSection: React.FC<{ table: ProgrammaticLookupTable }> = ({ table }) => (
  <section aria-label={table.heading} className="max-w-4xl space-y-3">
    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 m-0">{table.heading}</h2>
    {table.intro && <p className="text-base text-slate-700 leading-relaxed m-0">{table.intro}</p>}
    <div className="overflow-x-auto rounded-2xl border border-slate-200 ">
      <table className="lookup-table w-full text-left text-sm border-collapse bg-white ">
        <thead>
          <tr className="bg-slate-50 text-slate-800 ">
            {table.columns.map((c) => (
              <th key={c} scope="col" className="px-4 py-2.5 font-bold">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join('|')} className="border-t border-slate-200 text-slate-900 ">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-2 font-bold">{cell}</th>
                ) : (
                  <td key={i} className="px-4 py-2 font-mono tabular-nums">{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export const ProgrammaticCalculatorView: React.FC<ProgrammaticCalculatorViewProps> = ({
  setToast,
  presetSlug,
}) => {
  const params = useParams<{ slug?: string }>();
  const rawSlug = presetSlug || params.slug || 'final-exam-grade-calculator';
  const entry: ProgrammaticSeoEntry = resolveProgrammaticSeo(rawSlug);

  const canonicalUrl = `${BASE_CANONICAL_ORIGIN}${entry.path}`;
  return (
    <>
      <SEO
        title={entry.title}
        description={entry.metaDescription}
        canonicalUrl={canonicalUrl}
        applicationCategory="EducationalApplication"
        featureList={[
          `${entry.h1} Engine`,
          'Required Final Exam Score from Current Grade, Exam Weight and Target Grade',
          'Percent and Points Methods with Step-by-Step Worked Examples',
          'Extra Credit, Secured and Out-of-Reach Target Detection',
          'Interactive Target Solver',
          'Print & PDF Friendly Format',
          'Zero Account Needed & 100% Client-Side Privacy',
        ]}
        keywords={[
          entry.h1.toLowerCase(),
          'final exam grade calculator',
          'ez grader online',
          'test scoring chart',
          'target grade simulator',
        ]}
      />

      <div className="programmatic-calc-wrapper w-full max-w-5xl mx-auto space-y-8">
        {/* Hero banner: same slate banner as every other tool page */}
        <ToolHeading badge="Final Grade Calculator" title={entry.h1} description={renderRichText(entry.intentContext)} />
        <PageByline path="/final-exam-grade-calculator/" className="max-w-4xl text-sm text-slate-500 -mt-4 m-0" />

        {/* Interactive Workspace */}
        <section aria-label="Interactive Workspace" className="w-full">
          <>
              {/* Dedicated Required-Final-Score Solver (Top Screen Match) */}
              <FinalExamTargetSolver setToast={setToast} />

              <div className="pt-2 pb-6 flex items-center justify-between text-xs text-slate-500 font-mono">
                <span>Separate tool: break your current grade down by category below. It starts from the same example (84% coursework, 25% final, 90% target) but keeps its own inputs, so edit it independently of the solver above.</span>
              </div>

              <GradeCalculator
                key={entry.slug}
                setToast={setToast}
                initialItems={entry.initialAssessments}
                initialMode={entry.mode}
                initialScale={entry.scale}
                initialCourseName={entry.courseName}
                initialTargetGrade="90"
                initialFinalWeight="25"
                hideHeading={true}
                hideSeo={true}
              />
          </>
        </section>

        <ToolDownloadButtons title="Final Exam Grade Calculator" />

        <ToolContentGuide guide="final-exam" />

        {/* Worked examples, lookup tables and rounding policy from the entry data.
            Each block is optional and guarded, so other programmatic entries render
            unaffected. Order: headline example, tables, rounding policy, second example. */}
        {entry.workedExample && (
          <div className="max-w-4xl space-y-8">
            <WorkedExampleCard example={entry.workedExample} />
          </div>
        )}

        {entry.lookupTables?.map((table) => (
          <LookupTableSection key={table.heading} table={table} />
        ))}

        {entry.roundingPolicy && (
          <p className="max-w-4xl text-base text-slate-700 leading-relaxed m-0">{entry.roundingPolicy}</p>
        )}

        {entry.secondWorkedExample && (
          <div className="max-w-4xl space-y-8">
            <WorkedExampleCard example={entry.secondWorkedExample} />
          </div>
        )}

        {/* FAQ: same component and UI as every other tool; schema comes from the same entry.customFaqs */}
        <FaqAccordion items={entry.customFaqs} heading={PAGE_FAQ_HEADINGS['final-exam-grade-calculator']} />

        {/* Streamlined Internal Linking Cluster */}
        <nav
          aria-label="Related Academic Calculators"
          className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-teal-600" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Academic Calculation Suite:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <Link
              to="/grade-calculator"
              className="inline-flex items-center min-h-[48px] px-5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-600 transition-all shadow-2xs"
            >
              Weighted Grade Calculator
            </Link>
            <Link
              to="/gpa-calculator"
              className="inline-flex items-center min-h-[48px] px-5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-600 transition-all shadow-2xs"
            >
              4.0 GPA Calculator
            </Link>
            <Link
              to="/cgpa-to-percentage-calculator"
              className="inline-flex items-center min-h-[48px] px-5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-600 transition-all shadow-2xs"
            >
              CGPA to Percentage
            </Link>
            <Link
              to="/final-grade-planner"
              className="inline-flex items-center min-h-[48px] px-5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-600 transition-all shadow-2xs"
            >
              Final Grade Planner
            </Link>
            <Link
              to="/"
              className="inline-flex items-center min-h-[48px] px-5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-600 transition-all shadow-2xs"
            >
              Quick Grade Chart
            </Link>
            <Link
              to="/blog/easy-grade-calculator-guide"
              className="inline-flex items-center min-h-[48px] px-5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-600 transition-all shadow-2xs"
            >
              Grade Calculator Guide
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
};

export default ProgrammaticCalculatorView;
