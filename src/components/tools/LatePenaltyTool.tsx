import React, { useMemo, useState } from 'react';
import { Printer } from 'lucide-react';
import { parseScoreListDetailed, parseStrictNumber } from '../../utils/academicMath';
import {
  latePenaltyResult,
  type LateMode,
  type LatePolicy,
  type PartDayRule,
} from '../../utils/teacherMath';
import { BTN_PRIMARY, CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX, SWITCH_ROW, WARN_TEXT } from './ui';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2457F5]/30 focus-visible:ring-offset-2';
const MODES: { value: LateMode; label: string }[] = [
  { value: 'percent-possible', label: '% of points possible / day' },
  { value: 'percent-earned-simple', label: '% of earned score / day' },
  { value: 'percent-earned-compound', label: 'Compound % / day' },
  { value: 'flat-points', label: 'Flat points / day' },
];

export const LatePenaltyTool: React.FC = () => {
  const [earned, setEarned] = useState('45');
  const [possible, setPossible] = useState('50');
  const [daysLate, setDaysLate] = useState('3');
  const [grace, setGrace] = useState('0');
  const [mode, setMode] = useState<LateMode>('percent-possible');
  const [rate, setRate] = useState('10');
  const [partDay, setPartDay] = useState<PartDayRule>('round-up');
  const [cap, setCap] = useState('');
  const [floor, setFloor] = useState('');
  const [cutoff, setCutoff] = useState('');
  const [excused, setExcused] = useState(false);
  const [batch, setBatch] = useState('');

  const earnedNum = parseStrictNumber(earned) ?? NaN;
  const possibleNum = parseStrictNumber(possible) ?? NaN;
  const daysNum = parseStrictNumber(daysLate) ?? NaN;
  const policy: LatePolicy = {
    mode,
    rate: parseStrictNumber(rate) ?? NaN,
    graceDays: parseStrictNumber(grace) ?? NaN,
    partDayRule: partDay,
    capPoints: cap.trim() ? parseStrictNumber(cap) : null,
    floorPercent: floor.trim() ? parseStrictNumber(floor) : null,
    cutoffDays: cutoff.trim() ? parseStrictNumber(cutoff) : null,
    excused,
  };
  const result = useMemo(
    () => latePenaltyResult(earnedNum, possibleNum, daysNum, policy),
    [earned, possible, daysLate, mode, rate, grace, partDay, cap, floor, cutoff, excused],
  );
  const oneMoreDay = useMemo(
    () => latePenaltyResult(earnedNum, possibleNum, daysNum + 1, policy),
    [earned, possible, daysLate, mode, rate, grace, partDay, cap, floor, cutoff, excused],
  );
  const chart = useMemo(
    () =>
      [0, 1, 2, 3, 4, 5, 7].map((day) => ({
        day,
        result: latePenaltyResult(earnedNum, possibleNum, day, policy),
      })),
    [earned, possible, mode, rate, grace, partDay, cap, floor, cutoff, excused],
  );
  const batchParsed = useMemo(
    () => parseScoreListDetailed(batch, Number.isFinite(possibleNum) && possibleNum > 0 ? possibleNum : 1000),
    [batch, possible],
  );
  const batchResults = batchParsed.scores.map((score) => ({
    score,
    result: latePenaltyResult(score, possibleNum, daysNum, policy),
  }));

  return (
    <div className="space-y-6">
      <section aria-label="Late penalty inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="m-0 text-sm text-slate-600">
          Enter the score before the penalty and the policy exactly as written. The calculator
          separates percentage of points possible, percentage of the earned score, compound
          percentage and flat points — four policies that are often confused.
        </p>
        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className={LABEL} htmlFor="late-earned">Points earned</label>
            <input id="late-earned" className={INPUT} inputMode="decimal" value={earned} onChange={(e) => setEarned(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="late-possible">Points possible</label>
            <input id="late-possible" className={INPUT} inputMode="decimal" value={possible} onChange={(e) => setPossible(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="late-days">Days late</label>
            <input id="late-days" className={INPUT} inputMode="decimal" value={daysLate} onChange={(e) => setDaysLate(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="late-grace">Grace days</label>
            <input id="late-grace" className={INPUT} inputMode="decimal" value={grace} onChange={(e) => setGrace(e.target.value)} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Late penalty type">
          {MODES.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={mode === option.value}
              onClick={() => setMode(option.value)}
              className={`inline-flex min-h-[48px] items-center rounded-full px-5 py-3 text-sm font-bold cursor-pointer ${FOCUS} ${
                mode === option.value
                  ? 'bg-[#2457F5] text-white'
                  : 'bg-white text-[#2C3550] border border-[#E3E8F6]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className={LABEL} htmlFor="late-rate">{mode === 'flat-points' ? 'Points per day' : 'Percent per day'}</label>
            <input id="late-rate" className={INPUT} inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="late-part-day">Part-day rule</label>
            <select id="late-part-day" className={`${INPUT} text-base ${FOCUS}`} value={partDay} onChange={(e) => setPartDay(e.target.value as PartDayRule)}>
              <option value="round-up">Round up</option>
              <option value="completed">Completed days only</option>
              <option value="exact">Exact fraction</option>
            </select>
          </div>
          <div>
            <label className={LABEL} htmlFor="late-cap">Maximum deduction points</label>
            <input id="late-cap" className={INPUT} inputMode="decimal" placeholder="Optional" value={cap} onChange={(e) => setCap(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="late-floor">Lowest final grade %</label>
            <input id="late-floor" className={INPUT} inputMode="decimal" placeholder="Optional" value={floor} onChange={(e) => setFloor(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="late-cutoff">Zero after chargeable days</label>
            <input id="late-cutoff" className={INPUT} inputMode="decimal" placeholder="Optional" value={cutoff} onChange={(e) => setCutoff(e.target.value)} />
          </div>
          <label className={`${SWITCH_ROW} sm:col-span-2`}>
            <input type="checkbox" checked={excused} onChange={(e) => setExcused(e.target.checked)} className="h-6 w-6 accent-[#2457F5]" />
            <span>Excused — apply no penalty</span>
          </label>
        </div>
        <div>
          <label className={LABEL} htmlFor="late-batch">Optional class list: apply this policy to many scores</label>
          <textarea
            id="late-batch"
            rows={3}
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            placeholder="45, 38, 50, 41"
            className={`w-full rounded-2xl border-[1.5px] border-[#E3E8F6] bg-[#F5F7FF] px-4 py-3 font-mono text-base text-[#0E1424] focus:bg-white focus:border-[#2457F5] focus:ring-4 focus:ring-[#2457F5]/15 ${FOCUS}`}
          />
          {batchParsed.rejected.length > 0 && (
            <p className={WARN_TEXT}>
              Left out {batchParsed.rejected.map((item) => `${item.token} (${item.reason})`).join(', ')}.
            </p>
          )}
        </div>
        {!result && (
          <p className={ERROR_TEXT} role="alert">
            Check the score, points possible, days and policy limits. Percentage rates run from 0
            to 100; optional limits can be left blank.
          </p>
        )}
      </section>

      {result && (
        <section aria-label="Late penalty result" className={`${CARD} space-y-5`}>
          <div className={RESULT_BOX} role="status" aria-live="polite">
            <p className="m-0 text-lg font-bold text-slate-900">
              {earned} / {possible} ({result.originalPercent.toFixed(1)}%, {result.originalLetter}) becomes{' '}
              {result.finalPoints.toFixed(1)} / {possible} ({result.finalPercent.toFixed(1)}%, {result.finalLetter}).
            </p>
            <p className="m-0 mt-2 text-sm text-slate-600">
              {result.excused
                ? 'Marked excused, so no deduction was applied.'
                : `${result.chargeableDays} chargeable day${result.chargeableDays === 1 ? '' : 's'} after grace; raw deduction ${result.rawDeduction.toFixed(1)} points, applied deduction ${result.appliedDeduction.toFixed(1)} points.`}
              {result.capApplied ? ' The maximum-deduction cap applied.' : ''}
              {result.floorApplied ? ' The lowest-grade floor applied.' : ''}
              {result.cutoffApplied ? ' The cutoff applied, so the work counts as zero.' : ''}
            </p>
            {oneMoreDay && !result.excused && (
              <p className="m-0 mt-2 text-sm font-semibold text-slate-800">
                One more day late would leave {oneMoreDay.finalPoints.toFixed(1)} / {possible} (
                {oneMoreDay.finalPercent.toFixed(1)}%, {oneMoreDay.finalLetter}).
              </p>
            )}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full border-collapse bg-white text-left text-sm">
              <caption className="sr-only">This late policy applied at several lateness values</caption>
              <thead className="bg-slate-50"><tr><th scope="col" className="px-4 py-2.5">Days late</th><th scope="col" className="px-4 py-2.5">Chargeable</th><th scope="col" className="px-4 py-2.5">Final points</th><th scope="col" className="px-4 py-2.5">Final grade</th></tr></thead>
              <tbody>
                {chart.map(({ day, result: row }) => (
                  <tr key={day} className="border-t border-slate-200">
                    <th scope="row" className="px-4 py-2">{day}</th>
                    <td className="px-4 py-2 font-mono">{row?.chargeableDays ?? '—'}</td>
                    <td className="px-4 py-2 font-mono">{row ? row.finalPoints.toFixed(1) : '—'}</td>
                    <td className="px-4 py-2 font-mono">{row ? `${row.finalPercent.toFixed(1)}% (${row.finalLetter})` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {batchResults.length > 0 && (
            <div className="space-y-2">
              <h2 className="m-0 text-xl font-bold text-slate-900">Class list under this policy</h2>
              <p className="m-0 font-mono text-sm text-slate-700">
                {batchResults
                  .map(({ score, result: row }) => `${score} → ${row ? row.finalPoints.toFixed(1) : '—'}`)
                  .join(' · ')}
              </p>
            </div>
          )}
          <button type="button" onClick={() => window.print()} className={`${BTN_PRIMARY} ${FOCUS} print:hidden`}>
            <Printer className="h-4 w-4" aria-hidden="true" /> Print or save as PDF
          </button>
        </section>
      )}
    </div>
  );
};

export default LatePenaltyTool;
