import React, { useMemo, useState } from 'react';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Link } from '../SlashLink';
import { parseStrictNumber, roundTo } from '../../utils/academicMath';
import { hecBandFor, hecLinearPercent, hecPercentFor, hecReverse } from '../../utils/seasonalMath';
import { CARD, ERROR_TEXT, INPUT, LABEL, RESULT_BOX } from './ui';

/** Blank -> NaN (invalid), never 0. Decimal commas are accepted. */
const toNum = (v: string): number => {
  const n = parseStrictNumber(v);
  return n === null ? NaN : n;
};

type Mode = 'cgpa' | 'pct';

/**
 * HEC Pakistan CGPA converter. Two answers, shown side by side because they
 * disagree: the HEC band table (§13.1 of the Policy Guidelines for
 * Implementation of Uniform Semester System) assigns each CGPA the minimum
 * percentage of its band, while the everyday linear rule multiplies by 25.
 * The band number is the official one; the linear number is the estimate
 * most people quote. The reverse direction returns a CGPA *range*, because
 * a percentage identifies a band, not a single CGPA.
 */
export const HecCgpaTool: React.FC = () => {
  const [mode, setMode] = useState<Mode>('cgpa');
  const [cgpaInput, setCgpaInput] = useState('3.00');
  const [pctInput, setPctInput] = useState('87.5');

  const cgpa = toNum(cgpaInput);
  const pct = toNum(pctInput);
  const cgpaValid = Number.isFinite(cgpa) && cgpa >= 0 && cgpa <= 4;
  const pctValid = Number.isFinite(pct) && pct >= 0 && pct <= 100;

  const forward = useMemo(() => {
    if (!cgpaValid) return null;
    const band = hecBandFor(cgpa);
    return {
      band,
      hec: hecPercentFor(cgpa),
      linear: hecLinearPercent(cgpa),
    };
  }, [cgpa, cgpaValid]);

  const reverse = useMemo(() => {
    if (!pctValid) return null;
    return hecReverse(pct);
  }, [pct, pctValid]);

  const cgpaError = !cgpaValid
    ? 'Check the number: CGPA on the HEC 4.0 scale runs from 0.00 to 4.00.'
    : null;
  const pctError = !pctValid ? 'Check the number: a percentage runs from 0 to 100.' : null;

  return (
    <div className="space-y-6">
      <div className={CARD}>
        <SegmentedControl
          value={mode}
          onChange={(m) => setMode(m as Mode)}
          ariaLabel="Conversion direction"
          options={[
            { value: 'cgpa', label: 'CGPA → %' },
            { value: 'pct', label: '% → CGPA' },
          ]}
        />
        {mode === 'cgpa' ? (
          <div className="mt-4">
            <label className={LABEL} htmlFor="hec-cgpa">CGPA (HEC 4.0 scale)</label>
            <input
              id="hec-cgpa"
              className={INPUT}
              inputMode="decimal"
              value={cgpaInput}
              onChange={(e) => setCgpaInput(e.target.value)}
              placeholder="3.00"
            />
            {cgpaError && <p className={ERROR_TEXT}>{cgpaError}</p>}
          </div>
        ) : (
          <div className="mt-4">
            <label className={LABEL} htmlFor="hec-pct">Percentage (0–100)</label>
            <input
              id="hec-pct"
              className={INPUT}
              inputMode="decimal"
              value={pctInput}
              onChange={(e) => setPctInput(e.target.value)}
              placeholder="87.5"
            />
            {pctError && <p className={ERROR_TEXT}>{pctError}</p>}
          </div>
        )}

        {mode === 'cgpa' && forward && (
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className={`${RESULT_BOX} space-y-2`}>
              <p className="m-0 text-sm font-bold text-slate-900">HEC official (band table)</p>
              <p className="m-0 text-4xl font-bold text-slate-900">
                {forward.hec !== null ? `${forward.hec}%` : 'Below 50%'}
              </p>
              <p className="m-0 text-sm text-slate-700">
                {forward.band
                  ? `Grade ${forward.band.grade}: CGPA ${forward.band.cgpaMin.toFixed(2)}–${forward.band.cgpaMax.toFixed(2)} takes the band minimum, ${forward.hec !== null ? `${forward.hec}%` : 'below 50%'}.${roundTo(cgpa, 2) !== cgpa ? ` Your CGPA is rounded to ${roundTo(cgpa, 2).toFixed(2)} for the band lookup, because the HEC bands are 2-decimal ranges.` : ''}`
                  : 'No HEC band covers this value — the D band starts at 0.10.'}
              </p>
              <p className="m-0 text-sm text-slate-600">Use this number on official forms, HEC attestation and FPSC/CSS applications.</p>
            </div>
            <div className={`${RESULT_BOX} space-y-2`}>
              <p className="m-0 text-sm font-bold text-slate-900">Linear estimate (CGPA × 25)</p>
              <p className="m-0 text-4xl font-bold text-slate-900">{roundTo(forward.linear, 2)}%</p>
              <p className="m-0 text-sm text-slate-700">
                {cgpa} × 25 = {roundTo(forward.linear, 2)}%. The everyday estimate — not the HEC rule.
              </p>
              <p className="m-0 text-sm text-slate-600">Commonly accepted for job applications and everyday comparison, but it is an estimate.</p>
            </div>
          </div>
        )}

        {mode === 'pct' && reverse && (
          <div className={`${RESULT_BOX} mt-4 space-y-2`}>
            <p className="m-0 text-sm font-bold text-slate-900">CGPA range (HEC band method)</p>
            <p className="m-0 text-4xl font-bold text-slate-900">
              {reverse.cgpaMin.toFixed(2)} – {reverse.cgpaMax.toFixed(2)}
            </p>
            <p className="m-0 text-sm text-slate-700">
              {pct.toFixed(1)}% falls in the {reverse.gradeLabel} band, so the CGPA lies between{' '}
              {reverse.cgpaMin.toFixed(2)} and {reverse.cgpaMax.toFixed(2)}. A percentage cannot pin down a
              single CGPA — the band is a range.
            </p>
            {reverse.interpolated !== undefined && (
              <p className="m-0 text-sm text-slate-700">
                One published interpolation estimate for this band: {roundTo(reverse.interpolated, 2)} CGPA
                (3.25 + ({pct.toFixed(1)} − 80) × 0.037). That is an estimate, not HEC&apos;s rule — and it
                disagrees with the band range above 85%, which is why the range is the honest answer.
              </p>
            )}
          </div>
        )}
      </div>
      <p className="text-sm text-slate-500 m-0">
        HEC&apos;s band table is the official equivalence for Pakistani universities, from HEC&apos;s{' '}
        <a
          href="https://www.hec.gov.pk/english/services/universities/Pages/NCES.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Policy Guidelines for the Implementation of Uniform Semester System
        </a>
        . For any other scale,
        use the{' '}
        <Link to="/cgpa-to-percentage-calculator/" className="underline">CGPA to percentage calculator</Link>{' '}
        — it follows each university&apos;s own published formula.
      </p>
    </div>
  );
};

export default HecCgpaTool;
