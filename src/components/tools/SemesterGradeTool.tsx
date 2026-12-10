import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { parseStrictNumber } from '../../utils/academicMath';
import { semesterGrade } from '../../utils/whatIfMath';
import { BTN_PRIMARY, CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX } from './ui';

interface TermRow {
  id: number;
  name: string;
  grade: string;
  weight: string;
}

const MAX_ROWS = 8;

const START_ROWS: TermRow[] = [
  { id: 1, name: 'Quarter 1', grade: '88', weight: '25' },
  { id: 2, name: 'Quarter 2', grade: '91', weight: '25' },
  { id: 3, name: 'Quarter 3', grade: '84', weight: '25' },
  { id: 4, name: 'Quarter 4', grade: '', weight: '25' },
];

/**
 * Semester / quarter grade calculator: the weighted mean of the terms that
 * have a grade. A term with no grade yet is left out (its weight is
 * renormalised away), so a half-finished semester shows the grade so far —
 * never a grade dragged down by ungraded work counted as zero. The tool also
 * shows the score the remaining terms need for each target grade.
 */
export const SemesterGradeTool: React.FC = () => {
  const [rows, setRows] = useState<TermRow[]>(START_ROWS);
  const [nextId, setNextId] = useState(5);

  const parsed = rows.map((r) => ({
    row: r,
    grade: r.grade.trim() === '' ? null : parseStrictNumber(r.grade),
    weight: parseStrictNumber(r.weight),
  }));
  const allValid = parsed.every(
    (p) => p.weight !== null && p.weight >= 0 && (p.grade === null || (p.grade >= 0 && p.grade <= 100)),
  );

  const result = useMemo(() => {
    if (!allValid) return null;
    return semesterGrade(
      parsed.map((p) => ({ name: p.row.name, grade: p.grade, weight: p.weight as number })),
    );
  }, [allValid, parsed]);

  const targetRows = useMemo(() => {
    if (!result || result.ungradedWeight <= 0) return [];
    return [90, 85, 80].map((t) => ({ target: t, required: result.requiredOnRemaining(t) }));
  }, [result]);

  const update = (id: number, patch: Partial<TermRow>) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const remove = (id: number) => setRows((prev) => (prev.length <= 1 ? prev : prev.filter((r) => r.id !== id)));
  const add = () => {
    if (rows.length >= MAX_ROWS) return;
    setRows((prev) => [...prev, { id: nextId, name: '', grade: '', weight: '' }]);
    setNextId((n) => n + 1);
  };

  return (
    <div className="space-y-6">
      <section aria-label="Semester grade inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="text-sm text-slate-600 m-0">
          One row per quarter or semester: that term’s grade and the share of the final grade it carries. Leave
          the grade blank for a term that has not happened yet — blank terms are left out of the average
          instead of counting as a zero.
        </p>
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.id} className="grid gap-3 sm:grid-cols-[1.3fr_1fr_1fr_auto] sm:items-end border border-slate-200 rounded-2xl p-4">
              <div>
                <label className={LABEL} htmlFor={`sem-name-${row.id}`}>Term</label>
                <input id={`sem-name-${row.id}`} className={INPUT} placeholder="Quarter 1" value={row.name} onChange={(e) => update(row.id, { name: e.target.value })} />
              </div>
              <div>
                <label className={LABEL} htmlFor={`sem-grade-${row.id}`}>Grade % (blank if not yet graded)</label>
                <input id={`sem-grade-${row.id}`} className={INPUT} inputMode="decimal" value={row.grade} onChange={(e) => update(row.id, { grade: e.target.value })} />
              </div>
              <div>
                <label className={LABEL} htmlFor={`sem-weight-${row.id}`}>Weight %</label>
                <input id={`sem-weight-${row.id}`} className={INPUT} inputMode="decimal" value={row.weight} onChange={(e) => update(row.id, { weight: e.target.value })} />
              </div>
              <button
                type="button"
                aria-label={`Remove ${row.name || 'term'}`}
                className="justify-self-end rounded-xl border border-slate-200 px-3 py-2 text-slate-500 hover:text-rose-600"
                onClick={() => remove(row.id)}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button type="button" className={BTN_PRIMARY} onClick={add} disabled={rows.length >= MAX_ROWS}>
          <Plus className="w-4 h-4" /> Add a term
        </button>
        {!allValid && (
          <p className={ERROR_TEXT}>Use numbers only: grades 0–100 (or blank), weights 0 or above.</p>
        )}
        {allValid && result === null && (
          <p className="m-0 text-sm text-amber-800">
            No term has a grade yet, or every weight is zero — enter at least one graded term with a weight above 0.
          </p>
        )}
      </section>

      {allValid && result && (
        <section aria-label="Semester grade result" className={RESULT_BOX}>
          <p className="m-0 text-lg font-bold text-slate-900">
            Semester grade so far: {result.grade.toFixed(1)}% — {result.letter}.
          </p>
          <p className="m-0 mt-2 text-sm text-slate-600">
            Based on {result.gradedWeight}% of the course weight graded
            {result.ungradedWeight > 0 ? `; ${result.ungradedWeight}% is still ungraded and not counted.` : '.'}
          </p>
          {targetRows.length > 0 && (
            <ul className="m-0 mt-3 space-y-2 list-none p-0">
              {targetRows.map((r) => (
                <li key={r.target} className="text-base text-slate-700">
                  <span className="font-semibold text-slate-900">To finish at {r.target}%: </span>
                  {r.required === null || r.required <= 0
                    ? 'already secured — even a 0 on the remaining work keeps it.'
                    : r.required <= 100
                      ? `average ${r.required.toFixed(1)}% on the remaining ${result.ungradedWeight}% of the course.`
                      : `not possible — even 100% on the remaining work only reaches ${((result.grade * result.gradedWeight + 100 * result.ungradedWeight) / (result.gradedWeight + result.ungradedWeight)).toFixed(1)}%.`}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
};

export default SemesterGradeTool;
