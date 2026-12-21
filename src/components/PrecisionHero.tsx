import React from 'react';

/**
 * 2C Precision Instrument hero system (user pick 2026-12-16), applied to
 * EVERY tool/page: glass laboratory card + gauge dial, deep blue + amber,
 * with the instrument adapted per category/tool from the page's own data
 * (slug / badge / title / worked-example rows). Math + Finance tools keep
 * their bespoke instruments; everything else gets its category instrument
 * here instead of the old flat banner card. Decorative: aria-hidden.
 */

export type InstrumentKind =
  | 'grade' | 'gpa' | 'scale' | 'target' | 'curve'
  | 'teacher' | 'money' | 'password' | 'guide' | 'trust';

export function instrumentKindFor(text: string): InstrumentKind {
  const t = text.toLowerCase();
  if (/password/.test(t)) return 'password';
  if (/privacy|terms|cookie|disclaimer|legal|contact|about|editorial|methodology|verify/.test(t)) return 'trust';
  if (/loan|mortgage|tip|salary|paycheck|heloc|finance|money|interest/.test(t)) return 'money';
  if (/cgpa|gpa/.test(t)) return 'gpa';
  if (/curve|distribution|class average|average/.test(t)) return 'curve';
  if (/rubric|standards|teacher|late penalty|grading scale generator/.test(t)) return 'teacher';
  if (/final|what.if|needed|target|points needed|raise|semester grade|extra credit|drop lowest|zero impact/.test(t)) return 'target';
  if (/scale|letter|percentage|convert|chart|questions/.test(t)) return 'scale';
  if (/blog|guide|how to|explained|affect/.test(t)) return 'guide';
  return 'grade';
}

const DIAL: Record<InstrumentKind, string> = {
  grade: 'A', gpa: '4.0', scale: '%', target: '90', curve: 'B+',
  teacher: '✓', money: '$', password: '•••', guide: '§', trust: '✓',
};

const NOTE: Record<InstrumentKind, string> = {
  grade: 'Score in · percentage and letter out',
  gpa: 'Grade points weighted by credit hours',
  scale: 'Percentage ⇄ letter grade, both ways',
  target: 'Current grade → exact score still needed',
  curve: 'Raw scores reshaped to the class curve',
  teacher: 'Criteria weighted · levels checked',
  money: 'Inputs in · exact payment out',
  password: 'Generated locally · never sent anywhere',
  guide: 'Worked examples · checked formulas',
  trust: 'Who we are · how results are verified',
};

function Bars({ values, labels }: { values: number[]; labels: string[] }) {
  return (
    <div className="ph-bars">
      {values.map((v, i) => (
        <div key={labels[i]} className="ph-bar-col">
          <div className={i === values.length - 1 ? 'ph-bar ph-bar-amber' : 'ph-bar'} style={{ height: `${v}%` }} />
          <span>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function InstrumentBody({ kind, ladder }: { kind: InstrumentKind; ladder?: [string, string][] }) {
  switch (kind) {
    case 'gpa':
      return <Bars values={[45, 62, 78, 96]} labels={['Sem 1', 'Sem 2', 'Sem 3', 'Goal']} />;
    case 'curve':
      return <Bars values={[22, 48, 92, 64, 30]} labels={['F', 'D', 'C', 'B', 'A']} />;
    case 'scale':
      return (
        <div className="ph-ladder">
          {(ladder ?? [['A', '90–100'], ['B', '80–89'], ['C', '70–79'], ['D', '60–69'], ['F', '<60']]).map(([l, r], i) => (
            <span key={l} className={i === 0 ? 'ph-rung ph-rung-top' : 'ph-rung'}><b>{l}</b>{r}</span>
          ))}
        </div>
      );
    case 'target':
      return (
        <div className="ph-target">
          <div className="ph-ring ph-ring-1" /><div className="ph-ring ph-ring-2" /><div className="ph-ring ph-ring-3" />
          <span className="ph-target-dot" />
        </div>
      );
    case 'teacher':
      return (
        <div className="ph-grid">
          {['Criteria', 'Weight', 'Level', 'Points', 'Total', 'Grade'].map((c, i) => (
            <span key={c} className={i % 3 === 2 ? 'ph-cell ph-cell-amber' : 'ph-cell'}>{c}</span>
          ))}
        </div>
      );
    case 'money':
      return <Bars values={[88, 72, 58, 44, 30]} labels={['Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5']} />;
    case 'password':
      return (
        <div className="ph-pass">
          <div className="ph-pass-row">K7#mQ2$xLp9!</div>
          <div className="ph-strength"><i /><i /><i /><i className="ph-strength-off" /></div>
        </div>
      );
    case 'guide':
      return (
        <div className="ph-book">
          <i /><i /><i className="ph-book-short" /><i /><i className="ph-book-short" />
        </div>
      );
    case 'trust':
      return (
        <div className="ph-shield">
          <svg viewBox="0 0 80 92" role="presentation">
            <path d="M40 4 72 14v30c0 22-14 36-32 44C22 80 8 66 8 44V14Z" fill="#eff6ff" stroke="#2563eb" strokeWidth="3" />
            <polyline points="26,46 37,57 55,34" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
    default:
      return <Bars values={[38, 55, 70, 84, 100]} labels={['60', '70', '80', '90', '100']} />;
  }
}

export const PrecisionInstrument: React.FC<{ kind: InstrumentKind; note?: string; ladder?: [string, string][] }> = ({ kind, note, ladder }) => (
  <div className="mh-lab ph-lab" aria-hidden="true">
    <div className="mh-dial"><div>{DIAL[kind]}</div></div>
    <InstrumentBody kind={kind} ladder={ladder} />
    <p className="mh-lab-note">{note ?? NOTE[kind]}</p>
  </div>
);
