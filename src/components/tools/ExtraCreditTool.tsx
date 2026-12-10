import React, { useMemo, useState } from 'react';
import { parseStrictNumber } from '../../utils/academicMath';
import { extraCreditResult } from '../../utils/whatIfMath';
import { CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX, SWITCH_ROW } from './ui';

/**
 * Extra credit calculator: bonus points are added to the points earned and
 * the points possible stay the same, so the percentage rises — sometimes
 * past 100%. The cap switch mirrors the common teacher policy of recording
 * at most 100%.
 */
export const ExtraCreditTool: React.FC = () => {
  const [earned, setEarned] = useState('42');
  const [possible, setPossible] = useState('50');
  const [bonus, setBonus] = useState('3');
  const [cap, setCap] = useState(true);

  const earnedNum = parseStrictNumber(earned);
  const possibleNum = parseStrictNumber(possible);
  const bonusNum = parseStrictNumber(bonus);
  const valid =
    earnedNum !== null && possibleNum !== null && bonusNum !== null &&
    possibleNum > 0 && earnedNum >= 0 && bonusNum >= 0;

  const result = useMemo(
    () => (valid ? extraCreditResult(earnedNum as number, possibleNum as number, bonusNum as number, cap) : null),
    [valid, earnedNum, possibleNum, bonusNum, cap],
  );
  const before = valid ? ((earnedNum as number) / (possibleNum as number)) * 100 : null;

  return (
    <div className="space-y-6">
      <section aria-label="Extra credit inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="text-sm text-slate-600 m-0">
          Enter the points you earned, the points the work was worth, and the extra-credit points.
          The bonus is added to your earned points — the total possible does not change.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={LABEL} htmlFor="ec-earned">Points earned</label>
            <input id="ec-earned" className={INPUT} inputMode="decimal" value={earned} onChange={(e) => setEarned(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="ec-possible">Points possible</label>
            <input id="ec-possible" className={INPUT} inputMode="decimal" value={possible} onChange={(e) => setPossible(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="ec-bonus">Extra credit points</label>
            <input id="ec-bonus" className={INPUT} inputMode="decimal" value={bonus} onChange={(e) => setBonus(e.target.value)} />
          </div>
        </div>
        <label className={SWITCH_ROW}>
          <input type="checkbox" checked={cap} onChange={(e) => setCap(e.target.checked)} className="h-5 w-5 accent-[#2457F5]" />
          Cap the recorded grade at 100%
        </label>
        {!valid && (
          <p className={ERROR_TEXT}>Use numbers only: points possible above 0, earned and bonus at 0 or above.</p>
        )}
      </section>

      {valid && result && before !== null && (
        <section aria-label="Extra credit result" className={RESULT_BOX}>
          <p className="m-0 text-lg font-bold text-slate-900">
            {earnedNum} + {bonusNum} = {result.newEarned} of {possibleNum}: {before.toFixed(1)}% becomes{' '}
            {result.capped.toFixed(1)}%{result.capped < result.uncapped ? ` (uncapped ${result.uncapped.toFixed(1)}%)` : ''}.
          </p>
          <p className="m-0 mt-2 text-sm text-slate-600">
            That is a gain of {result.gain.toFixed(1)} percentage points — each bonus point on a{' '}
            {possibleNum}-point assignment is worth {(100 / (possibleNum as number)).toFixed(1)} points of grade.
          </p>
          {result.pointsToNextLetter !== null && result.nextLetter && (
            <p className="m-0 mt-2 text-sm text-slate-600">
              {result.pointsToNextLetter.toFixed(1)} more bonus {result.pointsToNextLetter === 1 ? 'point' : 'points'} would
              reach {result.nextLetter} ({result.nextLetter === 'A' ? '90' : result.nextLetter === 'B' ? '80' : result.nextLetter === 'C' ? '70' : '60'}%).
            </p>
          )}
          {result.pointsToNextLetter === null && result.uncapped >= 90 && (
            <p className="m-0 mt-2 text-sm text-slate-600">Already at an A — more bonus points cannot raise the letter further.</p>
          )}
        </section>
      )}
    </div>
  );
};

export default ExtraCreditTool;
