import React, { useMemo, useState } from 'react';
import { CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX } from './ui';

/**
 * Schoology grade simulator: one grading category, 2-6 assignments.
 * Shows Total Points and Percent side by side for the same scores, with
 * Missing counted as zero and Excused/Incomplete left out, matching the
 * verified Schoology rules explained in the guide below. Browser-local:
 * nothing is uploaded.
 */

type Status = 'graded' | 'missing' | 'excused';

interface Row {
  earned: string;
  possible: string;
  status: Status;
}

const PRESET: Row[] = [
  { earned: '9', possible: '10', status: 'graded' },
  { earned: '85', possible: '100', status: 'graded' },
];

function num(v: string): number | null {
  if (v.trim() === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export const SchoologySimulator: React.FC = () => {
  const [rows, setRows] = useState<Row[]>(PRESET);

  const update = (i: number, patch: Partial<Row>) =>
    setRows((r) => r.map((row, j) => (j === i ? { ...row, ...patch } : row)));
  const addRow = () => setRows((r) => (r.length < 6 ? [...r, { earned: '', possible: '', status: 'graded' }] : r));
  const removeRow = (i: number) => setRows((r) => (r.length > 2 ? r.filter((_, j) => j !== i) : r));

  const result = useMemo(() => {
    let earnedSum = 0;
    let possibleSum = 0;
    const percents: number[] = [];
    for (const row of rows) {
      if (row.status === 'excused') continue;
      const possible = num(row.possible);
      if (possible === null || possible <= 0) return null;
      const earned = row.status === 'missing' ? 0 : num(row.earned);
      if (earned === null || earned < 0) return null;
      earnedSum += earned;
      possibleSum += possible;
      percents.push((earned / possible) * 100);
    }
    if (possibleSum === 0 || percents.length === 0) return null;
    return {
      totalPoints: (earnedSum / possibleSum) * 100,
      percent: percents.reduce((a, b) => a + b, 0) / percents.length,
      earnedSum,
      possibleSum,
      counted: percents.length,
    };
  }, [rows]);

  return (
    <div className="space-y-6">
      <section aria-label="Schoology simulator inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="text-sm text-slate-600 m-0">
          Enter the scores from one Schoology grading category. The same scores are calculated both
          ways — Total Points and Percent — so you can see which setting your class is using.
          Missing counts as zero; Excused is left out.
        </p>
        <div className="space-y-3">
          {rows.map((row, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] sm:grid-cols-[1fr_1fr_1fr_auto] gap-2 items-end">
              <div>
                <label className={LABEL} htmlFor={`sch-earned-${i}`}>Score {i + 1}</label>
                <input
                  id={`sch-earned-${i}`}
                  className={INPUT}
                  inputMode="decimal"
                  value={row.status === 'missing' ? '0' : row.earned}
                  disabled={row.status !== 'graded'}
                  onChange={(e) => update(i, { earned: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor={`sch-possible-${i}`}>Out of</label>
                <input
                  id={`sch-possible-${i}`}
                  className={INPUT}
                  inputMode="decimal"
                  value={row.possible}
                  disabled={row.status === 'excused'}
                  onChange={(e) => update(i, { possible: e.target.value })}
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className={LABEL} htmlFor={`sch-status-${i}`}>Status</label>
                <select
                  id={`sch-status-${i}`}
                  className={INPUT}
                  value={row.status}
                  onChange={(e) => update(i, { status: e.target.value as Status })}
                >
                  <option value="graded">Graded</option>
                  <option value="missing">Missing (zero)</option>
                  <option value="excused">Excused / Incomplete</option>
                </select>
              </div>
              <button
                type="button"
                aria-label={`Remove assignment ${i + 1}`}
                disabled={rows.length <= 2}
                onClick={() => removeRow(i)}
                className="min-h-[48px] px-3 rounded-full border border-[#E3E8F6] bg-white font-bold text-slate-600 disabled:opacity-40 cursor-pointer"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addRow}
          disabled={rows.length >= 6}
          className="min-h-[48px] px-5 rounded-full border border-[#E3E8F6] bg-white font-semibold text-[#2457F5] disabled:opacity-40 cursor-pointer"
        >
          + Add assignment
        </button>
        {!result && <p className={ERROR_TEXT}>Enter a score and a points-possible value above zero for each counted assignment.</p>}
      </section>

      {result && (
        <section aria-label="Schoology simulator result" className={RESULT_BOX}>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="m-0 text-xs font-semibold tracking-[0.12em] uppercase text-[#5A6480]">Total Points</p>
              <p className="m-0 text-3xl font-bold text-slate-900">{result.totalPoints.toFixed(2)}%</p>
              <p className="m-0 text-sm text-slate-600">
                {result.earnedSum} ÷ {result.possibleSum} points
              </p>
            </div>
            <div>
              <p className="m-0 text-xs font-semibold tracking-[0.12em] uppercase text-[#5A6480]">Percent</p>
              <p className="m-0 text-3xl font-bold text-slate-900">{result.percent.toFixed(2)}%</p>
              <p className="m-0 text-sm text-slate-600">Average of {result.counted} assignment percentages</p>
            </div>
          </div>
          <p className="m-0 mt-3 text-sm text-slate-700">
            Whichever figure matches the category grade Schoology shows you is the setting your
            teacher chose for this category.
          </p>
        </section>
      )}
    </div>
  );
};
