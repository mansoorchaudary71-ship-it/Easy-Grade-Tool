import React, { useMemo, useState } from 'react';
import { Plus, Printer, Trash2 } from 'lucide-react';
import { parseStrictNumber } from '../../utils/academicMath';
import {
  convertProficiency,
  standardsResult,
  type StandardsRule,
} from '../../utils/teacherMath';
import { BTN_PRIMARY, CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX, SWITCH_ROW } from './ui';

interface Row {
  id: number;
  name: string;
  weight: string;
  evidence: string;
}

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2457F5]/30 focus-visible:ring-offset-2';
const START: Row[] = [
  { id: 1, name: 'Equivalent fractions', weight: '1', evidence: '2, 3, 4' },
  { id: 2, name: 'Adding fractions', weight: '1', evidence: '3, 3' },
  { id: 3, name: 'Fraction word problems', weight: '1', evidence: '2' },
  { id: 4, name: 'Data handling', weight: '1', evidence: '' },
];
const RULES: { value: StandardsRule; label: string }[] = [
  { value: 'most-recent', label: 'Most recent' },
  { value: 'decaying', label: 'Decaying average' },
  { value: 'mean', label: 'Mean' },
  { value: 'median', label: 'Median' },
  { value: 'highest', label: 'Highest' },
  { value: 'mode', label: 'Mode' },
];

function parseEvidence(raw: string): number[] | null {
  if (!raw.trim()) return [];
  const values = raw.split(/[\s,;]+/).filter(Boolean).map((token) => parseStrictNumber(token));
  return values.every((value) => value !== null) ? (values as number[]) : null;
}

export const StandardsBasedTool: React.FC = () => {
  const [rows, setRows] = useState<Row[]>(START);
  const [nextId, setNextId] = useState(5);
  const [rule, setRule] = useState<StandardsRule>('most-recent');
  const [scaleMin, setScaleMin] = useState('1');
  const [scaleMax, setScaleMax] = useState('4');
  const [decay, setDecay] = useState('65');
  const [minimumEvidence, setMinimumEvidence] = useState('1');
  const [useConversion, setUseConversion] = useState(false);
  const [conversion, setConversion] = useState<Record<string, string>>({
    '1': '55',
    '2': '70',
    '3': '85',
    '4': '95',
  });

  const min = parseStrictNumber(scaleMin) ?? NaN;
  const max = parseStrictNumber(scaleMax) ?? NaN;
  const parsedRows = rows.map((row) => ({
    name: row.name.trim() || `Standard ${row.id}`,
    weight: parseStrictNumber(row.weight) ?? NaN,
    evidence: parseEvidence(row.evidence),
  }));
  const evidenceValid = parsedRows.every((row) => row.evidence !== null);
  const result = useMemo(
    () =>
      evidenceValid
        ? standardsResult(
            parsedRows.map((row) => ({ ...row, evidence: row.evidence as number[] })),
            rule,
            (parseStrictNumber(decay) ?? NaN) / 100,
            parseStrictNumber(minimumEvidence) ?? NaN,
            min,
            max,
          )
        : null,
    [rows, rule, decay, minimumEvidence, scaleMin, scaleMax],
  );
  const conversionTable = Object.entries(conversion).map(([level, percent]) => ({
    level: Number(level),
    percent: parseStrictNumber(percent) ?? NaN,
  }));
  const converted =
    useConversion && result?.combined !== null && result?.combined !== undefined
      ? convertProficiency(result.combined, conversionTable)
      : null;

  const update = (id: number, patch: Partial<Row>) =>
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  const add = () => {
    setRows((prev) => [...prev, { id: nextId, name: '', weight: '1', evidence: '' }]);
    setNextId((n) => n + 1);
  };
  const remove = (id: number) =>
    setRows((prev) => (prev.length <= 1 ? prev : prev.filter((row) => row.id !== id)));

  return (
    <div className="space-y-6">
      <section aria-label="Standards-based grading inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="m-0 text-sm text-slate-600">
          Enter evidence for each standard in chronological order. The calculator summarises the
          proficiency profile first; a percentage appears only if you switch on your own editable
          conversion table. There is no universal standards-based conversion.
        </p>
        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className={LABEL} htmlFor="sbg-min">Scale minimum</label>
            <input id="sbg-min" className={INPUT} inputMode="decimal" value={scaleMin} onChange={(e) => setScaleMin(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="sbg-max">Scale maximum</label>
            <input id="sbg-max" className={INPUT} inputMode="decimal" value={scaleMax} onChange={(e) => setScaleMax(e.target.value)} />
          </div>
          <div>
            <label className={LABEL} htmlFor="sbg-min-evidence">Minimum evidence</label>
            <input id="sbg-min-evidence" className={INPUT} inputMode="numeric" value={minimumEvidence} onChange={(e) => setMinimumEvidence(e.target.value)} />
          </div>
          {rule === 'decaying' && (
            <div>
              <label className={LABEL} htmlFor="sbg-decay">Newest evidence weight %</label>
              <input id="sbg-decay" className={INPUT} inputMode="decimal" value={decay} onChange={(e) => setDecay(e.target.value)} />
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Evidence summary rule">
          {RULES.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={rule === option.value}
              onClick={() => setRule(option.value)}
              className={`inline-flex min-h-[48px] items-center rounded-full px-5 py-3 text-sm font-bold cursor-pointer ${FOCUS} ${
                rule === option.value
                  ? 'bg-[#2457F5] text-white'
                  : 'bg-white text-[#2C3550] border border-[#E3E8F6]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {rows.map((row) => (
            <fieldset key={row.id} className="m-0 grid gap-3 rounded-2xl border border-slate-200 p-4 sm:grid-cols-[1.4fr_0.7fr_1.4fr_auto] sm:items-end">
              <legend className="sr-only">{row.name || `Standard ${row.id}`}</legend>
              <div>
                <label className={LABEL} htmlFor={`sbg-name-${row.id}`}>Standard</label>
                <input id={`sbg-name-${row.id}`} className={INPUT} value={row.name} onChange={(e) => update(row.id, { name: e.target.value })} />
              </div>
              <div>
                <label className={LABEL} htmlFor={`sbg-weight-${row.id}`}>Weight</label>
                <input id={`sbg-weight-${row.id}`} className={INPUT} inputMode="decimal" value={row.weight} onChange={(e) => update(row.id, { weight: e.target.value })} />
              </div>
              <div>
                <label className={LABEL} htmlFor={`sbg-evidence-${row.id}`}>Evidence, oldest first</label>
                <input
                  id={`sbg-evidence-${row.id}`}
                  className={INPUT}
                  inputMode="decimal"
                  placeholder="2, 3, 4 — blank if not assessed"
                  value={row.evidence}
                  onChange={(e) => update(row.id, { evidence: e.target.value })}
                />
              </div>
              <button
                type="button"
                aria-label={`Remove ${row.name || 'standard'}`}
                onClick={() => remove(row.id)}
                className={`justify-self-end rounded-xl border border-slate-200 p-3 text-slate-500 hover:text-rose-600 ${FOCUS}`}
              >
                <Trash2 className="h-5 w-5" aria-hidden="true" />
              </button>
            </fieldset>
          ))}
        </div>
        <button type="button" className={`${BTN_PRIMARY} ${FOCUS}`} onClick={add} disabled={rows.length >= 50}>
          <Plus className="h-4 w-4" aria-hidden="true" /> Add a standard
        </button>

        <div className="rounded-2xl border border-slate-200 p-4 space-y-4">
          <label className={SWITCH_ROW}>
            <input type="checkbox" checked={useConversion} onChange={(e) => setUseConversion(e.target.checked)} className="h-6 w-6 accent-[#2457F5]" />
            <span>Also convert with my school table</span>
          </label>
          {useConversion && (
            <>
              <p className="m-0 text-sm text-amber-800">
                Example values only — replace every percentage with your school’s published table.
                Fractional summaries are linearly interpolated between the levels you enter.
              </p>
              <div className="grid gap-3 sm:grid-cols-4">
                {['4', '3', '2', '1'].map((level) => (
                  <div key={level}>
                    <label className={LABEL} htmlFor={`sbg-convert-${level}`}>Level {level} = %</label>
                    <input
                      id={`sbg-convert-${level}`}
                      className={INPUT}
                      inputMode="decimal"
                      value={conversion[level]}
                      onChange={(e) => setConversion((prev) => ({ ...prev, [level]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        {!result && (
          <p className={ERROR_TEXT} role="alert">
            Check the scale, weights and evidence. Evidence must be plain numbers inside the scale;
            blank means not yet assessed, never zero.
          </p>
        )}
      </section>

      {result && (
        <section aria-label="Standards-based result" className={`${CARD} space-y-5`}>
          <div className={RESULT_BOX} role="status" aria-live="polite">
            <p className="m-0 text-lg font-bold text-slate-900">
              {result.combined === null
                ? 'No combined summary yet — more scored evidence is needed.'
                : `Combined proficiency summary: ${result.combined.toFixed(2)} on your ${scaleMin}–${scaleMax} scale.`}
            </p>
            <p className="m-0 mt-2 text-sm text-slate-600">
              {result.evidencedCount} of {result.totalCount} standards have a usable summary;
              weighted coverage is {result.weightedCoverage.toFixed(1)}%. Rule: {RULES.find((r) => r.value === rule)?.label}
              {rule === 'decaying' ? ` with newest evidence weighted ${decay}%` : ''}.
            </p>
            {useConversion && (
              <p className="m-0 mt-2 text-sm font-semibold text-slate-800">
                {converted === null
                  ? 'No converted percentage: the summary sits outside your conversion table.'
                  : `Converted with your editable table: ${converted.toFixed(1)}%. This is not a universal standards-based conversion; check it against your school’s reporting policy.`}
              </p>
            )}
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full border-collapse bg-white text-left text-sm">
              <caption className="sr-only">Proficiency profile by standard</caption>
              <thead className="bg-slate-50"><tr><th scope="col" className="px-4 py-2.5">Standard</th><th scope="col" className="px-4 py-2.5">Evidence</th><th scope="col" className="px-4 py-2.5">Summary</th><th scope="col" className="px-4 py-2.5">Trend</th></tr></thead>
              <tbody>
                {result.standards.map((standard) => (
                  <tr key={standard.name} className="border-t border-slate-200">
                    <th scope="row" className="px-4 py-2">{standard.name}</th>
                    <td className="px-4 py-2 font-mono">{standard.evidence.length ? standard.evidence.join(' → ') : 'Not yet assessed'}</td>
                    <td className="px-4 py-2 font-bold">
                      {standard.summary !== null
                        ? standard.summary.toFixed(2)
                        : standard.modes.length > 1
                          ? `Tie: ${standard.modes.join(' and ')}`
                          : 'Insufficient evidence'}
                    </td>
                    <td className="px-4 py-2 font-mono">
                      {standard.trend === null ? '—' : `${standard.trend > 0 ? '+' : ''}${standard.trend.toFixed(1)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {result.distribution.length > 0 && (
            <p className="m-0 text-sm text-slate-700">
              Rounded summary distribution:{' '}
              {result.distribution.map((item) => `${item.count} at level ${item.level}`).join(', ')}.
            </p>
          )}
          <button type="button" onClick={() => window.print()} className={`${BTN_PRIMARY} ${FOCUS} print:hidden`}>
            <Printer className="h-4 w-4" aria-hidden="true" /> Print or save as PDF
          </button>
        </section>
      )}
    </div>
  );
};

export default StandardsBasedTool;
