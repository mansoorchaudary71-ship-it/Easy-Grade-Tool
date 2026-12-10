import React, { useMemo, useState } from 'react';
import { parseStrictNumber } from '../../utils/academicMath';
import { requiredScore, zeroImpact } from '../../utils/whatIfMath';
import { CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX } from './ui';

/**
 * Zero-impact calculator: a zero on work worth w% of the course costs
 * current × w ÷ 100 points of the final grade. The tool also shows the
 * impact at other common weights and the score needed on the next piece of
 * work to get back to a target.
 */
export const ZeroImpactTool: React.FC = () => {
  const [current, setCurrent] = useState('88');
  const [weight, setWeight] = useState('15');
  const [nextWeight, setNextWeight] = useState('15');
  const [target, setTarget] = useState('85');

  const currentNum = parseStrictNumber(current);
  const weightNum = parseStrictNumber(weight);
  const nextWeightNum = parseStrictNumber(nextWeight);
  const targetNum = parseStrictNumber(target);
  const valid =
    currentNum !== null && weightNum !== null && nextWeightNum !== null && targetNum !== null &&
    currentNum >= 0 && currentNum <= 100 && weightNum >= 0 && weightNum <= 100 &&
    nextWeightNum > 0 && nextWeightNum <= 100 && targetNum >= 0 && targetNum <= 100;

  const result = useMemo(
    () => (valid ? zeroImpact(currentNum as number, weightNum as number) : null),
    [valid, currentNum, weightNum],
  );
  const recovery = useMemo(() => {
    if (!valid || !result) return null;
    return requiredScore(result.after, nextWeightNum as number, targetNum as number);
  }, [valid, result, nextWeightNum, targetNum]);

  const impactRows = useMemo(() => {
    if (currentNum === null || currentNum < 0 || currentNum > 100) return [];
    return [5, 10, 15, 20, 25, 30].map((w) => {
      const r = zeroImpact(currentNum, w);
      return { weight: w, after: r?.after ?? NaN, drop: r?.drop ?? NaN };
    });
  }, [currentNum]);

  return (
    <div className="space-y-6">
      <section aria-label="Zero impact inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="text-sm text-slate-600 m-0">
          Enter the average you have now and how much the missed work counts. A zero does not
          erase your grade — it costs a fixed share of it, set by the weight.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL} htmlFor="zero-current">Current average %</label>
            <input id="zero-current" className={INPUT} inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="zero-weight">Missed work weight %</label>
            <input id="zero-weight" className={INPUT} inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="zero-next-weight">Next assignment weight %</label>
            <input id="zero-next-weight" className={INPUT} inputMode="decimal" value={nextWeight} onChange={(e) => setNextWeight(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="zero-target">Target average to get back to %</label>
            <input id="zero-target" className={INPUT} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
          </div>
        </div>
        {!valid && (
          <p className={ERROR_TEXT}>Use numbers only: averages 0–100, weights 0–100 (next assignment above 0).</p>
        )}
        {valid && weightNum === 0 && (
          <p className="m-0 text-sm text-slate-600">At 0% weight the missed work does not count, so the average is unchanged.</p>
        )}
      </section>

      {valid && result && (
        <section aria-label="Zero impact result" className={RESULT_BOX}>
          <p className="m-0 text-lg font-bold text-slate-900">
            A zero on work worth {weightNum}% drops {currentNum}% to {result.after.toFixed(1)}% — a loss of{' '}
            {result.drop.toFixed(1)} points.
          </p>
          {recovery !== null && recovery <= 100 && recovery > 0 && (
            <p className="m-0 mt-2 text-sm text-slate-600">
              To get back to {targetNum}% with the next assignment worth {nextWeightNum}%, you need{' '}
              {recovery.toFixed(1)}% on it.
            </p>
          )}
          {recovery !== null && recovery <= 0 && (
            <p className="m-0 mt-2 text-sm text-slate-600">
              You are already at or above {targetNum}% even after the zero — no recovery score is needed.
            </p>
          )}
          {recovery !== null && recovery > 100 && (
            <p className="m-0 mt-2 text-sm text-slate-600">
              Getting back to {targetNum}% on the next assignment alone is not possible — even 100% on it
              only reaches {(((result.after * (1 - (nextWeightNum as number) / 100)) + (nextWeightNum as number))).toFixed(1)}%.
              Spread the recovery over more assignments, or aim for a lower target.
            </p>
          )}
        </section>
      )}

      {impactRows.length > 0 && (
        <section aria-label="Zero impact at different weights" className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 m-0">How much a zero costs at each weight</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm border-collapse bg-white">
              <thead>
                <tr className="bg-slate-50 text-slate-800">
                  <th scope="col" className="px-4 py-2.5 font-bold">Missed work weight</th>
                  <th scope="col" className="px-4 py-2.5 font-bold">Grade after the zero</th>
                  <th scope="col" className="px-4 py-2.5 font-bold">Points lost</th>
                </tr>
              </thead>
              <tbody>
                {impactRows.map((row) => (
                  <tr key={row.weight} className="border-t border-slate-200 text-slate-900">
                    <th scope="row" className="px-4 py-2 font-bold">{row.weight}%</th>
                    <td className="px-4 py-2 font-mono tabular-nums">{row.after.toFixed(1)}%</td>
                    <td className="px-4 py-2 font-mono tabular-nums">−{row.drop.toFixed(1)}</td>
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

export default ZeroImpactTool;
