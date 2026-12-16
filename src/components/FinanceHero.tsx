import React from 'react';
/** 2C Precision Balance hero adapted per finance tool (2026-12-16):
 * glass instrument card + gauge dial, deep blue + amber, per-tool visual.
 * Decorative instrument aria-hidden; H1/intro/steps carry meaning. */
const STEPS: Record<string, { title: string; sub: string }[]> = {
  'heloc-calculator': [
    { title: 'Enter home value and mortgage', sub: 'Plus your lender CLTV cap.' },
    { title: 'See limit and both payments', sub: 'Interest-only, then repayment.' },
    { title: 'Check the payment jump', sub: 'Before you draw a dollar.' },
  ],
  'texas-paycheck-calculator': [
    { title: 'Enter salary and pay frequency', sub: 'Weekly to monthly.' },
    { title: 'See every deduction line', sub: 'Federal, FICA, Texas $0.' },
    { title: 'Check take-home pay', sub: 'Per paycheck and per year.' },
  ],
  'future-value-calculator': [
    { title: 'Enter start and monthly amount', sub: 'Either one can be zero.' },
    { title: 'Set rate, years, compounding', sub: 'Monthly is the default.' },
    { title: 'See growth split from deposits', sub: 'What compounding added.' },
  ],
};
const CHIPS: Record<string, { label: string; value: string; amber?: boolean }[]> = {
  'heloc-calculator': [
    { label: 'Credit limit', value: '$125,000', amber: true },
    { label: 'Interest-only', value: '$333/mo' },
    { label: 'Repayment', value: '$418/mo' },
  ],
  'texas-paycheck-calculator': [
    { label: 'Take-home', value: '$2,369', amber: true },
    { label: 'Texas tax', value: '$0' },
    { label: 'On $75,000', value: 'every 2 weeks' },
  ],
  'future-value-calculator': [
    { label: 'Future value', value: '$54,714', amber: true },
    { label: 'You put in', value: '$34,000' },
    { label: 'Growth', value: '$20,714' },
  ],
};
const bar = (label: string, pct: number, color: string, val: string) => (
  <div key={label} style={{ display: 'grid', gridTemplateColumns: '92px 1fr 74px', gap: 8, alignItems: 'center', margin: '9px 0', fontSize: 13, fontWeight: 700, color: '#334155' }}>
    <span style={{ textAlign: 'left' }}>{label}</span>
    <span style={{ height: 14, borderRadius: 99, background: '#e8eefc', overflow: 'hidden' }}>
      <span style={{ display: 'block', height: '100%', width: `${pct}%`, borderRadius: 99, background: color }} />
    </span>
    <span style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{val}</span>
  </div>
);
function HelocInstrument() {
  return (<div className="mh-lab" aria-hidden="true">
    <div className="mh-dial"><div style={{ fontSize: 15 }}>$125k</div></div>
    <div style={{ marginTop: 16 }}>
      {bar('Home equity', 40, 'linear-gradient(90deg,#2563eb,#60a5fa)', '$200k')}
      {bar('Credit limit', 62, 'linear-gradient(90deg,#f59e0b,#fbbf24)', '$125k')}
      {bar('Drawn', 25, 'linear-gradient(90deg,#1d4ed8,#2563eb)', '$50k')}
    </div>
    <p className="mh-lab-note">Draw $333/mo interest-only → repay $418/mo</p>
  </div>);
}
function TexasInstrument() {
  return (<div className="mh-lab" aria-hidden="true">
    <div className="mh-dial"><div style={{ fontSize: 14 }}>$2,369</div></div>
    <div style={{ marginTop: 16 }}>
      {bar('Gross', 100, 'linear-gradient(90deg,#2563eb,#60a5fa)', '$2,885')}
      {bar('Federal + FICA', 18, 'linear-gradient(90deg,#f59e0b,#fbbf24)', '−$516')}
      {bar('Texas tax', 2, '#cbd5e1', '$0')}
      {bar('Take-home', 82, 'linear-gradient(90deg,#1d4ed8,#2563eb)', '$2,369')}
    </div>
    <p className="mh-lab-note">$75,000 salary · every 2 weeks · single</p>
  </div>);
}
function FutureValueInstrument() {
  const pts = '8,150 58,142 108,128 158,108 208,82 262,48';
  return (<div className="mh-lab" aria-hidden="true">
    <div className="mh-dial"><div style={{ fontSize: 14 }}>$54.7k</div></div>
    <svg viewBox="0 0 280 170" style={{ width: '100%', maxWidth: 320, display: 'block', margin: '8px auto 0' }} role="presentation">
      <defs><linearGradient id="fvFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.28" /><stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
      </linearGradient></defs>
      <polygon points={`${pts} 262,162 8,162`} fill="url(#fvFill)" />
      <polyline points={pts} fill="none" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="8" cy="150" r="5" fill="#2563eb" /><circle cx="262" cy="48" r="6" fill="#f59e0b" />
      <text x="8" y="132" fontSize="13" fontWeight="800" fill="#1d4ed8">$10k start</text>
      <text x="196" y="34" fontSize="13" fontWeight="900" fill="#b45309">$54,714</text>
    </svg>
    <p className="mh-lab-note">$200/mo · 7% · 10 years · monthly compounding</p>
  </div>);
}
const INSTRUMENTS: Record<string, React.ComponentType> = {
  'heloc-calculator': HelocInstrument,
  'texas-paycheck-calculator': TexasInstrument,
  'future-value-calculator': FutureValueInstrument,
};
export const FinanceHero: React.FC<{ slug: string; badge: string; title: string; description: string }> =
  ({ slug, badge, title, description }) => {
    const Instrument = INSTRUMENTS[slug];
    return (<div className="mh-hero"><div className="mh-copy">
      <p className="mh-eyebrow">{badge}</p>
      <h1 className="mh-title">{title}</h1>
      <p className="mh-sub">{description.replace(/^[^:]{3,60}Calculator:\s*/i, '')}</p>
      <div className="mh-chips">{(CHIPS[slug] ?? []).map((c) => (
        <span key={c.label} className={c.amber ? 'mh-chip mh-chip-amber' : 'mh-chip'}>{c.label} <b>{c.value}</b></span>))}
      </div>
      <ol className="nova-steps mh-steps" aria-label="How it works">
        {(STEPS[slug] ?? []).map((s) => <li key={s.title}><strong>{s.title}</strong><span>{s.sub}</span></li>)}
      </ol>
    </div>{Instrument && <Instrument />}</div>);
  };
