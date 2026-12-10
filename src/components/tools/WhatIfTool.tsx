import React, { useMemo, useState } from 'react';
import { parseStrictNumber, percentToLetter, SCALE_STANDARD } from '../../utils/academicMath';
import { whatIfGrade, whatIfTable } from '../../utils/whatIfMath';
import { CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX } from './ui';

/**
 * What-if grade calculator: "what happens to my grade if I score X on the
 * work that is still to come?" The current grade and the weight of the
 * remaining work are fixed; the hypothetical score is the variable.
 */
export const WhatIfTool: React.FC = () => {
  const [current, setCurrent] = useState('84');
  const [remaining, setRemaining] = useState('25');
  const [hypothetical, setHypothetical] = useState('90');

  const currentNum = parseStrictNumber(current);
  const remainingNum = parseStrictNumber(remaining);
  const hypoNum = parseStrictNumber(hypothetical);
  const valid =
    currentNum !== null && remainingNum !== null && hypoNum !== null &&
    currentNum >= 0 && currentNum <= 100 && remainingNum >= 0 && remainingNum <= 100 &&
    hypoNum >= 0 && hypoNum <= 100;

  const table = useMemo(
    () => (valid ? whatIfTable(currentNum as number, remainingNum as number) : []),
    [valid, currentNum, remainingNum],
  );
  const customResult = valid ? whatIfGrade(currentNum as number, remainingNum as number, hypoNum as number) : null;

  return (
    <div className="space-y-6">
      <section aria-label="What-if grade inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="text-sm text-slate-600 m-0">
          Enter the grade you have now and how much of the course is still to be graded. Then try
          any score on that remaining work — the calculator shows the course grade each score
          would leave you with.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={LABEL} htmlFor="whatif-current">Current grade %</label>
            <input id="whatif-current" className={INPUT} inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="whatif-remaining">Remaining work weight %</label>
            <input id="whatif-remaining" className={INPUT} inputMode="decimal" value={remaining} onChange={(e) => setRemaining(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="whatif-hypo">Try this score %</label>
            <input id="whatif-hypo" className={INPUT} inputMode="decimal" value={hypothetical} onChange={(e) => setHypothetical(e.target.value)} />
          </div>
        </div>
        {!valid && (
          <p className={ERROR_TEXT}>Use numbers only: grades 0–100, remaining weight 0–100.</p>
        )}
        {valid && remainingNum === 0 && (
          <p className="m-0 text-sm text-slate-600">
            With no work left to grade, the course grade is already decided — it stays at {currentNum}%.
          </p>
        )}
      </section>

      {valid && customResult !== null && (
        <section aria-label="What-if result" className={RESULT_BOX}>
          <p className="m-0 text-lg font-bold text-slate-900">
            If you score {hypoNum}% on the remaining {remainingNum}% of the course, you finish at{' '}
            {customResult.toFixed(1)}% — {percentToLetter(customResult, SCALE_STANDARD).letter}.
          </p>
          <p className="m-0 mt-2 text-sm text-slate-600">
            Your current {currentNum}% already banks {(currentNum as number) * (1 - (remainingNum as number) / 100)} points
            of the final grade; the remaining {remainingNum}% can add at most {remainingNum} more points.
          </p>
        </section>
      )}

      {valid && table.length > 0 && (
        <section aria-label="What-if scenario table" className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 m-0">Every scenario at a glance</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm border-collapse bg-white">
              <thead>
                <tr className="bg-slate-50 text-slate-800">
                  <th scope="col" className="px-4 py-2.5 font-bold">If you score</th>
                  <th scope="col" className="px-4 py-2.5 font-bold">Course grade</th>
                  <th scope="col" className="px-4 py-2.5 font-bold">Letter</th>
                </tr>
              </thead>
              <tbody>
                {table.map((row) => (
                  <tr key={row.hypothetical} className="border-t border-slate-200 text-slate-900">
                    <th scope="row" className="px-4 py-2 font-bold">{row.hypothetical}%</th>
                    <td className="px-4 py-2 font-mono tabular-nums">{row.result.toFixed(1)}%</td>
                    <td className="px-4 py-2 font-mono tabular-nums">{row.letter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};

export default WhatIfTool;
