import React, { useMemo, useState } from 'react';
import { parseStrictNumber } from '../../utils/academicMath';
import { pointsNeededForGrade } from '../../utils/whatIfMath';
import { CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX } from './ui';

const TARGETS = [90, 85, 80, 75, 70];

/**
 * Points-needed calculator: with points already banked and one assessment
 * still to come, what score on it reaches each target? The answer comes from
 * the same rearranged weighted-mean formula as the final-exam solver, and
 * the tool says plainly when a target is already secured or out of reach.
 */
export const PointsNeededTool: React.FC = () => {
  const [earned, setEarned] = useState('355');
  const [possible, setPossible] = useState('400');
  const [nextPossible, setNextPossible] = useState('100');
  const [target, setTarget] = useState('90');

  const earnedNum = parseStrictNumber(earned);
  const possibleNum = parseStrictNumber(possible);
  const nextNum = parseStrictNumber(nextPossible);
  const targetNum = parseStrictNumber(target);
  const valid =
    earnedNum !== null && possibleNum !== null && nextNum !== null && targetNum !== null &&
    possibleNum > 0 && nextNum > 0 && earnedNum >= 0 && targetNum >= 0 && targetNum <= 100;

  const result = useMemo(
    () =>
      valid
        ? pointsNeededForGrade(earnedNum as number, possibleNum as number, nextNum as number, targetNum as number)
        : null,
    [valid, earnedNum, possibleNum, nextNum, targetNum],
  );

  const targetRows = useMemo(() => {
    if (!valid) return [];
    return TARGETS.map((t) => {
      const r = pointsNeededForGrade(earnedNum as number, possibleNum as number, nextNum as number, t);
      return { target: t, required: r?.required, status: r?.status ?? 'impossible', max: r?.maxAchievable ?? NaN };
    });
  }, [valid, earnedNum, possibleNum, nextNum]);

  const currentPct = valid ? ((earnedNum as number) / (possibleNum as number)) * 100 : null;

  return (
    <div className="space-y-6">
      <section aria-label="Points needed inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="text-sm text-slate-600 m-0">
          Enter the points you have banked so far, the points they were out of, and how many points
          the next assessment is worth. Pick a target grade to see the exact score that assessment
          needs.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL} htmlFor="pn-earned">Points earned so far</label>
            <input id="pn-earned" className={INPUT} inputMode="decimal" value={earned} onChange={(e) => setEarned(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="pn-possible">Points possible so far</label>
            <input id="pn-possible" className={INPUT} inputMode="decimal" value={possible} onChange={(e) => setPossible(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="pn-next">Next assessment worth (points)</label>
            <input id="pn-next" className={INPUT} inputMode="decimal" value={nextPossible} onChange={(e) => setNextPossible(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="pn-target">Target grade %</label>
            <input id="pn-target" className={INPUT} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
          </div>
        </div>
        {!valid && (
          <p className={ERROR_TEXT}>Use numbers only: points possible above 0, target 0–100.</p>
        )}
        {valid && currentPct !== null && (
          <p className="m-0 text-sm text-slate-600">
            You are at {currentPct.toFixed(1)}% on {(possibleNum as number)} points banked.
          </p>
        )}
      </section>

      {valid && result && (
        <section aria-label="Points needed result" className={RESULT_BOX}>
          {result.status === 'secured' && (
            <p className="m-0 text-lg font-bold text-slate-900">
              Already secured — even 0 on the next {nextNum} points keeps you at or above {targetNum}%.
            </p>
          )}
          {result.status === 'possible' && (
            <p className="m-0 text-lg font-bold text-slate-900">
              You need {result.required!.toFixed(1)}% ({((result.required! / 100) * (nextNum as number)).toFixed(1)} of{' '}
              {nextNum} points) on the next assessment to finish at {targetNum}%.
            </p>
          )}
          {result.status === 'impossible' && (
            <p className="m-0 text-lg font-bold text-slate-900">
              Not possible — even a perfect {nextNum} out of {nextNum} only reaches {result.maxAchievable.toFixed(1)}%.
              Lower the target or earn more points before the next assessment.
            </p>
          )}
        </section>
      )}

      {valid && targetRows.length > 0 && (
        <section aria-label="Points needed for each target" className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 m-0">What each target needs on the next assessment</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm border-collapse bg-white">
              <thead>
                <tr className="bg-slate-50 text-slate-800">
                  <th scope="col" className="px-4 py-2.5 font-bold">Target grade</th>
                  <th scope="col" className="px-4 py-2.5 font-bold">Score needed</th>
                </tr>
              </thead>
              <tbody>
                {targetRows.map((row) => (
                  <tr key={row.target} className="border-t border-slate-200 text-slate-900">
                    <th scope="row" className="px-4 py-2 font-bold">{row.target}%</th>
                    <td className="px-4 py-2 font-mono tabular-nums">
                      {row.status === 'secured' ? 'Already secured' : row.status === 'possible' ? `${row.required!.toFixed(1)}%` : `Not possible (max ${row.max.toFixed(1)}%)`}
                    </td>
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

export default PointsNeededTool;
