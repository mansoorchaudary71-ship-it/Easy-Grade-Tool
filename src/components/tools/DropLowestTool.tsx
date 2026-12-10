import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { parseStrictNumber } from '../../utils/academicMath';
import { dropLowestResult } from '../../utils/whatIfMath';
import { BTN_PRIMARY, CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX } from './ui';

interface ScoreRow {
  id: number;
  name: string;
  score: string;
}

const MAX_ROWS = 12;

const START_ROWS: ScoreRow[] = [
  { id: 1, name: 'Quiz 1', score: '78' },
  { id: 2, name: 'Quiz 2', score: '85' },
  { id: 3, name: 'Quiz 3', score: '92' },
  { id: 4, name: 'Quiz 4', score: '67' },
  { id: 5, name: 'Quiz 5', score: '88' },
];

/**
 * Drop-lowest calculator: the mean of an equal-weight set of scores with the
 * lowest one (or two) removed. Dropping only helps when the lowest score is
 * below the average of the rest — the tool shows the gain, or the honest
 * "no change" when every score is the same.
 */
export const DropLowestTool: React.FC = () => {
  const [rows, setRows] = useState<ScoreRow[]>(START_ROWS);
  const [nextId, setNextId] = useState(6);
  const [dropCount, setDropCount] = useState<1 | 2>(1);

  const scores = rows.map((r) => parseStrictNumber(r.score));
  const allValid = scores.every((s) => s !== null && s >= 0 && s <= 100);
  const result = useMemo(
    () => (allValid ? dropLowestResult(scores as number[], dropCount) : null),
    [allValid, scores, dropCount],
  );

  const update = (id: number, patch: Partial<ScoreRow>) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const remove = (id: number) => setRows((prev) => (prev.length <= 2 ? prev : prev.filter((r) => r.id !== id)));
  const add = () => {
    if (rows.length >= MAX_ROWS) return;
    setRows((prev) => [...prev, { id: nextId, name: '', score: '' }]);
    setNextId((n) => n + 1);
  };

  return (
    <div className="space-y-6">
      <section aria-label="Drop lowest inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="text-sm text-slate-600 m-0">
          Enter your scores in one equally-weighted set — quizzes, homework, or lab marks. The
          calculator drops the lowest {dropCount === 1 ? 'score' : 'two scores'} and averages the rest.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="How many scores to drop">
          {([1, 2] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setDropCount(n)}
              aria-pressed={dropCount === n}
              className={`inline-flex min-h-[48px] items-center rounded-full px-5 py-3 text-sm font-bold cursor-pointer ${
                dropCount === n ? 'bg-[#2457F5] text-white' : 'bg-white text-[#2C3550] border border-[#E3E8F6]'
              }`}
            >
              Drop lowest {n}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.id} className="grid gap-3 sm:grid-cols-[1.4fr_1fr_auto] sm:items-end border border-slate-200 rounded-2xl p-4">
              <div>
                <label className={LABEL} htmlFor={`drop-name-${row.id}`}>Assignment</label>
                <input id={`drop-name-${row.id}`} className={INPUT} placeholder="Quiz 1" value={row.name} onChange={(e) => update(row.id, { name: e.target.value })} />
              </div>
              <div>
                <label className={LABEL} htmlFor={`drop-score-${row.id}`}>Score %</label>
                <input id={`drop-score-${row.id}`} className={INPUT} inputMode="decimal" value={row.score} onChange={(e) => update(row.id, { score: e.target.value })} />
              </div>
              <button
                type="button"
                aria-label={`Remove ${row.name || 'score'}`}
                className="justify-self-end rounded-xl border border-slate-200 px-3 py-2 text-slate-500 hover:text-rose-600"
                onClick={() => remove(row.id)}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button type="button" className={BTN_PRIMARY} onClick={add} disabled={rows.length >= MAX_ROWS}>
          <Plus className="w-4 h-4" /> Add a score
        </button>
        {!allValid && (
          <p className={ERROR_TEXT}>Use numbers only: every score 0–100.</p>
        )}
        {allValid && result === null && (
          <p className="m-0 text-sm text-amber-800">
            Dropping {dropCount} of {rows.length} {rows.length === 1 ? 'score' : 'scores'} leaves nothing to average — add
            more scores, or drop fewer.
          </p>
        )}
      </section>

      {allValid && result && (
        <section aria-label="Drop lowest result" className={RESULT_BOX}>
          <p className="m-0 text-lg font-bold text-slate-900">
            Average before: {result.before.toFixed(1)}%. After dropping {result.dropped.map((d) => `${d}%`).join(' and ')}:{' '}
            {result.after.toFixed(1)}% — a gain of {result.gain >= 0 ? '+' : ''}{result.gain.toFixed(1)} points.
          </p>
          <p className="m-0 mt-2 text-sm text-slate-600">
            {result.gain === 0
              ? 'Every score is the same, so dropping the lowest changes nothing.'
              : `The dropped ${result.dropped.length === 1 ? 'score was' : 'scores were'} below the average of the rest, which is why the average rose. The gain is largest when one score is far below the others.`}
          </p>
        </section>
      )}
    </div>
  );
};

export default DropLowestTool;
