import React, { useMemo, useState } from 'react';
import { Link } from '../SlashLink';
import { roundTo } from '../../utils/academicMath';
import { IB_TABLES, ibTotalPoints, ibUnweightedGpa, ibWeightedGpa } from '../../utils/seasonalMath';
import { CARD, INPUT, LABEL, RESULT_BOX } from './ui';

const SUBJECT_LABELS = ['Subject 1', 'Subject 2', 'Subject 3', 'Subject 4', 'Subject 5', 'Subject 6'];

/** The worked example from the page: 7, 7, 6, 6, 6, 5 — HL on the two 7s and one 6. */
const DEFAULT_SCORES = [7, 7, 6, 6, 6, 5];
const DEFAULT_LEVELS: Array<'HL' | 'SL'> = ['HL', 'HL', 'HL', 'SL', 'SL', 'SL'];

/**
 * IB Diploma score to GPA converter. The IB publishes no official
 * conversion formula, so the tool shows the GPA under all three published
 * table families side by side — the same six subjects give 3.68, 3.73 and
 * 3.88 unweighted, and that spread is the honest answer. Weighted GPA adds
 * +1.0 for higher-level subjects (Lanterna); some converters also add +0.5
 * for standard level, which the page names but does not apply.
 */
export const IbScoreTool: React.FC = () => {
  const [scores, setScores] = useState<number[]>(DEFAULT_SCORES);
  const [levels, setLevels] = useState<Array<'HL' | 'SL'>>(DEFAULT_LEVELS);
  const [corePoints, setCorePoints] = useState(0);

  const setScore = (i: number, v: string) => {
    const n = parseInt(v, 10);
    setScores((prev) => prev.map((s, j) => (j === i ? (Number.isFinite(n) ? n : s) : s)));
  };
  const setLevel = (i: number, v: 'HL' | 'SL') => {
    setLevels((prev) => prev.map((l, j) => (j === i ? v : l)));
  };

  const results = useMemo(() => {
    const unweighted = IB_TABLES.map((t) => ({ table: t, gpa: ibUnweightedGpa(scores, t) }));
    return {
      total: ibTotalPoints(scores, corePoints),
      unweighted,
      weighted: ibWeightedGpa(scores, levels, IB_TABLES[0]),
      hlCount: levels.filter((l) => l === 'HL').length,
    };
  }, [scores, levels, corePoints]);

  return (
    <div className="space-y-6">
      <div className={CARD}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECT_LABELS.map((label, i) => (
            <div key={label} className="flex items-end gap-2">
              <div className="flex-1">
                <label className={LABEL} htmlFor={`ib-score-${i}`}>{label} (1–7)</label>
                <select
                  id={`ib-score-${i}`}
                  className={INPUT}
                  value={scores[i]}
                  onChange={(e) => setScore(i, e.target.value)}
                >
                  {[7, 6, 5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={LABEL} htmlFor={`ib-level-${i}`}>Level</label>
                <select
                  id={`ib-level-${i}`}
                  className={INPUT}
                  value={levels[i]}
                  onChange={(e) => setLevel(i, e.target.value as 'HL' | 'SL')}
                >
                  <option value="HL">HL</option>
                  <option value="SL">SL</option>
                </select>
              </div>
            </div>
          ))}
          <div>
            <label className={LABEL} htmlFor="ib-core">TOK / EE core points (0–3)</label>
            <select
              id="ib-core"
              className={INPUT}
              value={corePoints}
              onChange={(e) => setCorePoints(parseInt(e.target.value, 10))}
            >
              {[0, 1, 2, 3].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          <div className={`${RESULT_BOX} space-y-2`}>
            <p className="m-0 text-sm font-bold text-slate-900">IB diploma total</p>
            <p className="m-0 text-4xl font-bold text-slate-900">{results.total} / 45</p>
            <p className="m-0 text-sm text-slate-700">
              Six subjects (max 42) plus {corePoints} core point{corePoints === 1 ? '' : 's'} from Theory of
              Knowledge and the Extended Essay. A diploma needs at least 24 points, plus the IB&apos;s
              conditions.
            </p>
          </div>
          <div className={`${RESULT_BOX} space-y-2`}>
            <p className="m-0 text-sm font-bold text-slate-900">Weighted GPA (HL +1.0)</p>
            <p className="m-0 text-4xl font-bold text-slate-900">{roundTo(results.weighted, 2).toFixed(2)}</p>
            <p className="m-0 text-sm text-slate-700">
              Crimson table with +1.0 on your {results.hlCount} higher-level subject{results.hlCount === 1 ? '' : 's'}.
              Some converters also add +0.5 for standard level — this tool does not.
            </p>
          </div>
        </div>

        <div className={`${RESULT_BOX} mt-4 space-y-2`}>
          <p className="m-0 text-sm font-bold text-slate-900">Unweighted GPA — all three published tables</p>
          <dl className="m-0 grid sm:grid-cols-3 gap-x-6 gap-y-2">
            {results.unweighted.map(({ table, gpa }) => (
              <div key={table.id} className="flex items-baseline justify-between gap-3 border-b border-slate-200/70 py-1.5">
                <dt className="text-sm text-slate-700">{table.name}</dt>
                <dd className="m-0 font-bold font-mono text-slate-900">{roundTo(gpa, 2).toFixed(2)}</dd>
              </div>
            ))}
          </dl>
          <p className="m-0 text-sm text-slate-600">
            The same six subjects give {results.unweighted.map((u) => roundTo(u.gpa, 2).toFixed(2)).join(', ')}{' '}
            depending on the table. No table is official — the IB publishes no conversion formula — so report
            the table you used alongside the number.
          </p>
        </div>
      </div>
      <p className="text-sm text-slate-500 m-0">
        A weighted GPA with HL bonuses is what US applications usually ask for. To build a weighted GPA from
        letter grades and credits, use the{' '}
        <Link to="/weighted-gpa-calculator/" className="underline">weighted GPA calculator</Link>.
      </p>
    </div>
  );
};

export default IbScoreTool;
