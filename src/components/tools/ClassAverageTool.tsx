import React, { useMemo, useState } from 'react';
import { Plus, Printer, Trash2 } from 'lucide-react';
import { parseStrictNumber } from '../../utils/academicMath';
import { classAverageResult, weightedSectionAverage } from '../../utils/teacherMath';
import { BTN_PRIMARY, CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX, WARN_TEXT } from './ui';

type Mode = 'scores' | 'sections';
interface SectionRow {
  id: number;
  name: string;
  average: string;
  students: string;
}

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2457F5]/30 focus-visible:ring-offset-2';
const EXCLUDED = new Set(['x', 'absent', 'excused', 'missing', 'exempt']);

function parseClassScores(raw: string, possible: number) {
  const scores: number[] = [];
  const rejected: string[] = [];
  let excluded = 0;
  const tokens = raw.split(/[\s,;]+/).filter(Boolean);
  for (const token of tokens) {
    const lower = token.toLowerCase();
    if (EXCLUDED.has(lower)) {
      excluded += 1;
      continue;
    }
    const frequency = /^(\d+(?:\.\d+)?)[x×](\d+)$/i.exec(token);
    if (frequency) {
      const score = Number(frequency[1]);
      const count = Number(frequency[2]);
      if (score > possible || count < 1 || count > 1000 || scores.length + count > 1000) {
        rejected.push(token);
      } else {
        for (let i = 0; i < count; i += 1) scores.push((score / possible) * 100);
      }
      continue;
    }
    const score = parseStrictNumber(token.replace(/%$/, ''));
    if (score === null || score < 0 || score > possible || scores.length >= 1000) {
      rejected.push(token);
    } else {
      scores.push((score / possible) * 100);
    }
  }
  return { scores, rejected, excluded };
}

export const ClassAverageTool: React.FC = () => {
  const [mode, setMode] = useState<Mode>('scores');
  const [raw, setRaw] = useState('55, 62, 70, 72, 78, 85, 88, 90, x');
  const [possibleInput, setPossibleInput] = useState('100');
  const [passInput, setPassInput] = useState('60');
  const [dropLowest, setDropLowest] = useState('0');
  const [dropHighest, setDropHighest] = useState('0');
  const [sampleSd, setSampleSd] = useState(false);
  const [sections, setSections] = useState<SectionRow[]>([
    { id: 1, name: 'Section A', average: '80', students: '20' },
    { id: 2, name: 'Section B', average: '90', students: '10' },
    { id: 3, name: 'Section C', average: '60', students: '10' },
  ]);
  const [nextId, setNextId] = useState(4);

  const possible = parseStrictNumber(possibleInput);
  const possibleValid = possible !== null && possible > 0;
  const parsed = useMemo(
    () => parseClassScores(raw, possibleValid ? (possible as number) : 100),
    [raw, possible, possibleValid],
  );
  const result = useMemo(
    () =>
      possibleValid
        ? classAverageResult(
            parsed.scores,
            passInput.trim() ? parseStrictNumber(passInput) : null,
            parseStrictNumber(dropLowest) ?? NaN,
            parseStrictNumber(dropHighest) ?? NaN,
          )
        : null,
    [parsed, possibleValid, passInput, dropLowest, dropHighest],
  );
  const sectionAverage = useMemo(
    () =>
      weightedSectionAverage(
        sections.map((section) => ({
          average: parseStrictNumber(section.average) ?? NaN,
          weight: parseStrictNumber(section.students) ?? NaN,
        })),
      ),
    [sections],
  );
  const maxBand = result ? Math.max(1, ...result.bands.map((band) => band.count)) : 1;

  const updateSection = (id: number, patch: Partial<SectionRow>) =>
    setSections((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));

  return (
    <div className="space-y-6">
      <section aria-label="Class average inputs" className={`${CARD} space-y-5 print:hidden`}>
        <p className="m-0 text-sm text-slate-600">
          Paste one score per student for the whole class. Use <span className="font-mono">x</span>,
          absent or excused for students who should not enter the denominator, and a frequency such
          as <span className="font-mono">70x3</span> when three students scored 70.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Class average mode">
          {([
            ['scores', 'Student scores'],
            ['sections', 'Combine sections'],
          ] as [Mode, string][]).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              onClick={() => setMode(value)}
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

        {mode === 'scores' ? (
          <>
            <div>
              <label className={LABEL} htmlFor="class-scores">Class scores</label>
              <textarea
                id="class-scores"
                rows={4}
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                inputMode="decimal"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                className={`w-full rounded-2xl border-[1.5px] border-[#E3E8F6] bg-[#F5F7FF] px-4 py-3 font-mono text-base text-[#0E1424] focus:bg-white focus:border-[#2457F5] focus:ring-4 focus:ring-[#2457F5]/15 ${FOCUS}`}
              />
              <p className="m-0 mt-1 text-sm text-slate-600" role="status">
                Recognised {parsed.scores.length} included score{parsed.scores.length === 1 ? '' : 's'}
                {parsed.excluded ? ` and ${parsed.excluded} excluded` : ''}.
              </p>
              {parsed.rejected.length > 0 && (
                <p className={WARN_TEXT}>Left out: {parsed.rejected.join(', ')}.</p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className={LABEL} htmlFor="class-possible">Each score out of</label>
                <input id="class-possible" className={INPUT} inputMode="decimal" value={possibleInput} onChange={(e) => setPossibleInput(e.target.value)} />
              </div>
              <div>
                <label className={LABEL} htmlFor="class-pass">Pass threshold %</label>
                <input id="class-pass" className={INPUT} inputMode="decimal" placeholder="Optional" value={passInput} onChange={(e) => setPassInput(e.target.value)} />
              </div>
              <div>
                <label className={LABEL} htmlFor="class-drop-low">Drop lowest</label>
                <input id="class-drop-low" className={INPUT} inputMode="numeric" value={dropLowest} onChange={(e) => setDropLowest(e.target.value)} />
              </div>
              <div>
                <label className={LABEL} htmlFor="class-drop-high">Drop highest</label>
                <input id="class-drop-high" className={INPUT} inputMode="numeric" value={dropHighest} onChange={(e) => setDropHighest(e.target.value)} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Standard deviation type">
              {([
                [false, 'Population SD (whole class)'],
                [true, 'Sample SD'],
              ] as [boolean, string][]).map(([value, label]) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={sampleSd === value}
                  onClick={() => setSampleSd(value)}
                  className={`inline-flex min-h-[48px] items-center rounded-full px-5 py-3 text-sm font-bold cursor-pointer ${FOCUS} ${
                    sampleSd === value
                      ? 'bg-[#2457F5] text-white'
                      : 'bg-white text-[#2C3550] border border-[#E3E8F6]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {!result && (
              <p className={ERROR_TEXT} role="alert">
                Enter at least one included score, a points-possible value above zero, and drop
                counts that leave at least one score.
              </p>
            )}
          </>
        ) : (
          <>
            <div className="space-y-3">
              {sections.map((section) => (
                <fieldset key={section.id} className="m-0 grid gap-3 rounded-2xl border border-slate-200 p-4 sm:grid-cols-[1.4fr_1fr_1fr_auto] sm:items-end">
                  <legend className="sr-only">{section.name}</legend>
                  <div>
                    <label className={LABEL} htmlFor={`section-name-${section.id}`}>Section</label>
                    <input id={`section-name-${section.id}`} className={INPUT} value={section.name} onChange={(e) => updateSection(section.id, { name: e.target.value })} />
                  </div>
                  <div>
                    <label className={LABEL} htmlFor={`section-average-${section.id}`}>Section average %</label>
                    <input id={`section-average-${section.id}`} className={INPUT} inputMode="decimal" value={section.average} onChange={(e) => updateSection(section.id, { average: e.target.value })} />
                  </div>
                  <div>
                    <label className={LABEL} htmlFor={`section-students-${section.id}`}>Students</label>
                    <input id={`section-students-${section.id}`} className={INPUT} inputMode="decimal" value={section.students} onChange={(e) => updateSection(section.id, { students: e.target.value })} />
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${section.name}`}
                    onClick={() => setSections((prev) => (prev.length <= 1 ? prev : prev.filter((row) => row.id !== section.id)))}
                    className={`justify-self-end rounded-xl border border-slate-200 p-3 text-slate-500 hover:text-rose-600 ${FOCUS}`}
                  >
                    <Trash2 className="h-5 w-5" aria-hidden="true" />
                  </button>
                </fieldset>
              ))}
            </div>
            <button
              type="button"
              className={`${BTN_PRIMARY} ${FOCUS}`}
              onClick={() => {
                setSections((prev) => [...prev, { id: nextId, name: '', average: '', students: '' }]);
                setNextId((n) => n + 1);
              }}
            >
              <Plus className="h-4 w-4" aria-hidden="true" /> Add a section
            </button>
            {sectionAverage === null && (
              <p className={ERROR_TEXT} role="alert">Every section needs an average and a student count; at least one count must be above zero.</p>
            )}
          </>
        )}
      </section>

      {mode === 'sections' && sectionAverage !== null && (
        <section aria-label="Combined section average" className={`${CARD} space-y-4`}>
          <div className={RESULT_BOX} role="status" aria-live="polite">
            <p className="m-0 text-lg font-bold text-slate-900">
              Combined class average: {sectionAverage.toFixed(1)}%.
            </p>
            <p className="m-0 mt-2 text-sm text-slate-600">
              Each section average is weighted by its number of students. Averaging the section
              averages without those weights would give a different, incorrect combined mean when
              section sizes differ.
            </p>
          </div>
        </section>
      )}

      {mode === 'scores' && result && (
        <section aria-label="Class average result" className={`${CARD} space-y-5`}>
          <div className={RESULT_BOX} role="status" aria-live="polite">
            <p className="m-0 text-lg font-bold text-slate-900">
              Class average (mean): {result.mean.toFixed(1)}% across {result.count} included students.
              Median {result.median.toFixed(1)}%.
            </p>
            <p className="m-0 mt-2 text-sm text-slate-600">
              {parsed.excluded} excluded record{parsed.excluded === 1 ? '' : 's'} did not enter the
              denominator. Range {result.minimum.toFixed(1)}–{result.maximum.toFixed(1)}%;
              interquartile range {result.firstQuartile.toFixed(1)}–{result.thirdQuartile.toFixed(1)}%
              by Tukey halves.
            </p>
          </div>
          <dl className="m-0 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Mean', `${result.mean.toFixed(1)}%`],
              ['Median', `${result.median.toFixed(1)}%`],
              ['Mode', result.modes.length ? result.modes.map((m) => `${m.toFixed(1)}%`).join(', ') : 'No repeat'],
              [sampleSd ? 'Sample SD' : 'Population SD', result.sampleSd === null && sampleSd ? 'Needs 2 scores' : `${(sampleSd ? result.sampleSd : result.populationSd)?.toFixed(2)}`],
              ['Lowest', `${result.minimum.toFixed(1)}%`],
              ['Highest', `${result.maximum.toFixed(1)}%`],
              ['Pass rate', result.passRate === null ? 'No threshold' : `${result.passCount}/${result.count} (${result.passRate.toFixed(1)}%)`],
              ['Trimmed mean', result.trimmedMean === null ? 'Not trimmed' : `${result.trimmedMean.toFixed(1)}% (${result.trimmedCount} kept)`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-[#F0F2F5] p-3 text-center">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-700">{label}</dt>
                <dd className="m-0 text-lg font-extrabold font-mono text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-2">
            <h2 className="m-0 text-xl font-bold text-slate-900">Score distribution</h2>
            {result.bands.map((band) => (
              <div key={band.label} className="grid grid-cols-[5.5rem_1fr_5rem] items-center gap-3 text-sm">
                <span className="font-semibold text-slate-700">{band.label}</span>
                <span className="h-4 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                  <span
                    className="block h-full rounded-full bg-[#2457F5]"
                    style={{ width: `${(band.count / maxBand) * 100}%` }}
                  />
                </span>
                <span className="font-mono text-slate-700">{band.count} ({band.percent.toFixed(1)}%)</span>
              </div>
            ))}
            <p className="m-0 text-sm text-slate-600">
              Letter breakdown:{' '}
              {result.letterDistribution.map((item) => `${item.letter} ${item.count}`).join(' · ')}.
              {result.meanWithoutLowest !== null && result.meanWithoutHighest !== null
                ? ` Sensitivity check: without the lowest score the mean is ${result.meanWithoutLowest.toFixed(1)}%; without the highest it is ${result.meanWithoutHighest.toFixed(1)}%.`
                : ''}
            </p>
          </div>
          <button type="button" onClick={() => window.print()} className={`${BTN_PRIMARY} ${FOCUS} print:hidden`}>
            <Printer className="h-4 w-4" aria-hidden="true" /> Print or save as PDF
          </button>
        </section>
      )}
    </div>
  );
};

export default ClassAverageTool;
