import React, { useMemo, useRef, useState } from 'react';
import { Plus, Printer, Trash2 } from 'lucide-react';
import { parseStrictNumber, percentToLetter, SCALE_STANDARD } from '../../utils/academicMath';
import {
  rubricLevelResult,
  rubricResult,
  type RubricCriterion,
  type RubricStatus,
} from '../../utils/teacherMath';
import { BTN_PRIMARY, CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX, SWITCH_ROW } from './ui';

type Mode = 'weighted' | 'total' | 'levels';

interface Row {
  id: number;
  name: string;
  earned: string;
  maximum: string;
  weight: string;
  status: RubricStatus;
}

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2457F5]/30 focus-visible:ring-offset-2';
const START: Row[] = [
  { id: 1, name: 'Thesis', earned: '16', maximum: '20', weight: '40', status: 'included' },
  { id: 2, name: 'Evidence', earned: '27', maximum: '30', weight: '30', status: 'included' },
  { id: 3, name: 'Organisation', earned: '12', maximum: '15', weight: '20', status: 'included' },
  { id: 4, name: 'Mechanics', earned: '9', maximum: '10', weight: '10', status: 'included' },
];

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

export const RubricTool: React.FC = () => {
  const [mode, setMode] = useState<Mode>('weighted');
  const [rows, setRows] = useState<Row[]>(START);
  const [nextId, setNextId] = useState(5);
  const [cap, setCap] = useState(true);
  const [lowest, setLowest] = useState('1');
  const [highest, setHighest] = useState('4');
  const [floor, setFloor] = useState('50');
  const nameRefs = useRef(new Map<number, HTMLInputElement>());

  const parsed: RubricCriterion[] = rows.map((row) => ({
    name: row.name.trim() || `Criterion ${row.id}`,
    earned: parseStrictNumber(row.earned) ?? NaN,
    maximum: parseStrictNumber(row.maximum) ?? NaN,
    weight: parseStrictNumber(row.weight) ?? NaN,
    status: row.status,
  }));
  const points = useMemo(() => rubricResult(parsed, cap), [rows, cap]);
  const levels = useMemo(
    () =>
      rubricLevelResult(
        parsed,
        parseStrictNumber(lowest) ?? NaN,
        parseStrictNumber(highest) ?? NaN,
        parseStrictNumber(floor) ?? NaN,
      ),
    [rows, lowest, highest, floor],
  );
  const headline =
    mode === 'levels'
      ? levels?.scaledFromFloorPercent
      : mode === 'total'
        ? points?.totalPointsPercent
        : points?.weightedPercent;

  const update = (id: number, patch: Partial<Row>) =>
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  const add = () => {
    const id = nextId;
    setRows((prev) => [
      ...prev,
      { id, name: '', earned: '', maximum: mode === 'levels' ? highest : '10', weight: '10', status: 'included' },
    ]);
    setNextId((n) => n + 1);
    window.setTimeout(() => nameRefs.current.get(id)?.focus(), 0);
  };
  const remove = (id: number) =>
    setRows((prev) => (prev.length <= 1 ? prev : prev.filter((row) => row.id !== id)));
  const loadLevels = () => {
    setMode('levels');
    setRows([
      { id: 1, name: 'Ideas', earned: '4', maximum: '4', weight: '1', status: 'included' },
      { id: 2, name: 'Evidence', earned: '3', maximum: '4', weight: '1', status: 'included' },
      { id: 3, name: 'Organisation', earned: '3', maximum: '4', weight: '1', status: 'included' },
      { id: 4, name: 'Conventions', earned: '2', maximum: '4', weight: '1', status: 'included' },
    ]);
    setNextId(5);
  };

  return (
    <div className="space-y-6">
      <section aria-label="Rubric calculator inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="m-0 text-sm text-slate-600">
          Score each criterion, give it a maximum and a weight, and mark excused work honestly.
          Weighted mode converts every criterion to a percentage before weighting it; total-points
          mode adds the raw points. Levels mode compares three level conversions side by side.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Rubric calculation mode">
          {([
            ['weighted', 'Weighted criteria'],
            ['total', 'Total points'],
            ['levels', 'Levels'],
          ] as [Mode, string][]).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              onClick={() => (value === 'levels' ? loadLevels() : setMode(value))}
              className={`inline-flex min-h-[48px] items-center rounded-full px-5 py-3 text-sm font-bold cursor-pointer ${FOCUS} ${
                mode === value
                  ? 'bg-[#2457F5] text-white'
                  : 'bg-white text-[#2C3550] border border-[#E3E8F6]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === 'levels' && (
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={LABEL} htmlFor="rubric-lowest">Lowest level</label>
              <input id="rubric-lowest" className={INPUT} inputMode="decimal" value={lowest} onChange={(e) => setLowest(e.target.value)} />
            </div>
            <div>
              <label className={LABEL} htmlFor="rubric-highest">Highest level</label>
              <input id="rubric-highest" className={INPUT} inputMode="decimal" value={highest} onChange={(e) => setHighest(e.target.value)} />
            </div>
            <div>
              <label className={LABEL} htmlFor="rubric-floor">Lowest level counts as %</label>
              <input id="rubric-floor" className={INPUT} inputMode="decimal" value={floor} onChange={(e) => setFloor(e.target.value)} />
            </div>
          </div>
        )}

        <div className="space-y-3">
          {rows.map((row) => (
            <fieldset key={row.id} className="m-0 grid gap-3 rounded-2xl border border-slate-200 p-4 sm:grid-cols-[1.5fr_0.8fr_0.8fr_0.8fr_1fr_auto] sm:items-end">
              <legend className="sr-only">{row.name || `Criterion ${row.id}`}</legend>
              <div>
                <label className={LABEL} htmlFor={`rubric-name-${row.id}`}>Criterion</label>
                <input
                  id={`rubric-name-${row.id}`}
                  ref={(el) => {
                    if (el) nameRefs.current.set(row.id, el);
                    else nameRefs.current.delete(row.id);
                  }}
                  className={INPUT}
                  value={row.name}
                  onChange={(e) => update(row.id, { name: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor={`rubric-earned-${row.id}`}>{mode === 'levels' ? 'Level' : 'Earned'}</label>
                <input id={`rubric-earned-${row.id}`} className={INPUT} inputMode="decimal" value={row.earned} onChange={(e) => update(row.id, { earned: e.target.value })} />
              </div>
              {mode !== 'levels' && (
                <div>
                  <label className={LABEL} htmlFor={`rubric-max-${row.id}`}>Maximum</label>
                  <input id={`rubric-max-${row.id}`} className={INPUT} inputMode="decimal" value={row.maximum} onChange={(e) => update(row.id, { maximum: e.target.value })} />
                </div>
              )}
              <div>
                <label className={LABEL} htmlFor={`rubric-weight-${row.id}`}>Weight</label>
                <input id={`rubric-weight-${row.id}`} className={INPUT} inputMode="decimal" value={row.weight} onChange={(e) => update(row.id, { weight: e.target.value })} />
              </div>
              <div>
                <label className={LABEL} htmlFor={`rubric-status-${row.id}`}>Status</label>
                <select
                  id={`rubric-status-${row.id}`}
                  className={`${INPUT} text-base ${FOCUS}`}
                  value={row.status}
                  onChange={(e) => update(row.id, { status: e.target.value as RubricStatus })}
                >
                  <option value="included">Included</option>
                  <option value="excused">Excused</option>
                  <option value="not-assessed">Not assessed</option>
                </select>
              </div>
              <button
                type="button"
                aria-label={`Remove ${row.name || 'criterion'}`}
                onClick={() => remove(row.id)}
                className={`justify-self-end rounded-xl border border-slate-200 p-3 text-slate-500 hover:text-rose-600 ${FOCUS}`}
              >
                <Trash2 className="h-5 w-5" aria-hidden="true" />
              </button>
            </fieldset>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className={`${BTN_PRIMARY} ${FOCUS}`} onClick={add} disabled={rows.length >= 50}>
            <Plus className="h-4 w-4" aria-hidden="true" /> Add a criterion
          </button>
          {mode !== 'levels' && (
            <label className={SWITCH_ROW}>
              <input type="checkbox" checked={cap} onChange={(e) => setCap(e.target.checked)} className="h-6 w-6 accent-[#2457F5]" />
              <span>Cap each criterion at its maximum</span>
            </label>
          )}
        </div>
        {headline === undefined && (
          <p className={ERROR_TEXT} role="alert">
            Check the included rows: scores need numbers, maxima must be above zero, at least one
            weight must be above zero, and level scores must sit inside the level range. Blank is
            incomplete, not zero.
          </p>
        )}
      </section>

      {headline !== undefined && (
        <section aria-label="Rubric result" className={`${CARD} space-y-5`}>
          <div className={RESULT_BOX} role="status" aria-live="polite">
            <p className="m-0 text-lg font-bold text-slate-900">
              Rubric score: {headline.toFixed(1)}% — {percentToLetter(Math.round(headline * 10) / 10, SCALE_STANDARD).letter}
              {mode === 'levels' ? ' by the scaled-from-floor method' : mode === 'total' ? ' by total points' : ' by weighted criteria'}.
            </p>
            <p className="m-0 mt-2 text-sm text-slate-600">
              {mode === 'levels' && levels
                ? `Weighted average level ${levels.weightedLevel.toFixed(2)} from ${levels.includedCount} included criteria; ${levels.excludedCount} excluded.`
                : points
                  ? `${points.earnedTotal} of ${points.possibleTotal} points across ${points.includedCount} included criteria; ${points.excludedCount} excluded and removed from the denominator.`
                  : ''}
            </p>
          </div>

          {mode === 'levels' && levels ? (
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full border-collapse bg-white text-left text-sm">
                <caption className="sr-only">Three ways to convert the same rubric levels</caption>
                <thead className="bg-slate-50"><tr><th scope="col" className="px-4 py-2.5">Method</th><th scope="col" className="px-4 py-2.5">Result</th><th scope="col" className="px-4 py-2.5">Letter</th></tr></thead>
                <tbody>
                  {[
                    ['Straight: level ÷ highest', levels.straightPercent],
                    [`Scaled from a ${floor}% floor`, levels.scaledFromFloorPercent],
                    ['From the minimum', levels.fromMinimumPercent],
                  ].map(([label, value]) => (
                    <tr key={label as string} className="border-t border-slate-200">
                      <th scope="row" className="px-4 py-2">{label}</th>
                      <td className="px-4 py-2 font-mono">{(value as number).toFixed(1)}%</td>
                      <td className="px-4 py-2 font-bold">{percentToLetter(Math.round((value as number) * 10) / 10, SCALE_STANDARD).letter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : points ? (
            <>
              <p className="m-0 text-sm text-slate-700">
                Weighted criteria give <strong>{points.weightedPercent.toFixed(1)}%</strong>; straight
                total points give <strong>{points.totalPointsPercent.toFixed(1)}%</strong>. The gap is
                the weighting doing its job, not an arithmetic error.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full border-collapse bg-white text-left text-sm">
                  <caption className="sr-only">Criterion contributions to the weighted rubric score</caption>
                  <thead className="bg-slate-50"><tr><th scope="col" className="px-4 py-2.5">Criterion</th><th scope="col" className="px-4 py-2.5">Score</th><th scope="col" className="px-4 py-2.5">Criterion %</th><th scope="col" className="px-4 py-2.5">Normalised weight</th><th scope="col" className="px-4 py-2.5">Contribution</th></tr></thead>
                  <tbody>
                    {points.criteria.map((criterion) => (
                      <tr key={criterion.name} className="border-t border-slate-200">
                        <th scope="row" className="px-4 py-2">{criterion.name}</th>
                        <td className="px-4 py-2 font-mono">{fmt(criterion.earned)} / {fmt(criterion.maximum)}</td>
                        <td className="px-4 py-2 font-mono">{criterion.percent.toFixed(1)}%</td>
                        <td className="px-4 py-2 font-mono">{criterion.normalisedWeight.toFixed(1)}%</td>
                        <td className="px-4 py-2 font-mono">{criterion.contribution.toFixed(1)} pts</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
          <button type="button" onClick={() => window.print()} className={`${BTN_PRIMARY} ${FOCUS} print:hidden`}>
            <Printer className="h-4 w-4" aria-hidden="true" /> Print or save as PDF
          </button>
        </section>
      )}
    </div>
  );
};

export default RubricTool;
