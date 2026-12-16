import React from 'react';

/**
 * 2C Precision Balance hero (user pick, 2026-12-16), adapted per math tool:
 * glass laboratory instrument card, gauge dial, deep blue + amber.
 * Mean = weighing pans, GCF = divisor dial + factor sieve,
 * Pythagorean = triangle instrument with squares on the sides.
 * Decorative instrument is aria-hidden; H1/intro/steps carry the meaning.
 */

const STEPS: Record<string, { title: string; sub: string }[]> = {
  'gcf-calculator': [
    { title: 'Enter whole numbers', sub: 'Two or more, comma separated.' },
    { title: 'See the GCF instantly', sub: 'With Euclid steps shown.' },
    { title: 'Check the factor list', sub: 'Verify line by line.' },
  ],
  'pythagorean-theorem-calculator': [
    { title: 'Enter any two sides', sub: 'Legs a, b or hypotenuse c.' },
    { title: 'See the missing side', sub: 'Formula shown with answer.' },
    { title: 'Square it to check', sub: 'a² + b² must equal c².' },
  ],
  'mean-median-mode-calculator': [
    { title: 'Enter your numbers', sub: 'Paste a list, any size.' },
    { title: 'See all three measures', sub: 'Mean, median and mode at once.' },
    { title: 'Check sorted list and range', sub: 'Every value verifiable.' },
  ],
};

const CHIPS: Record<string, { label: string; value: string; amber?: boolean }[]> = {
  'gcf-calculator': [
    { label: 'GCF', value: '12', amber: true },
    { label: 'Numbers', value: '48 · 36 · 60' },
    { label: 'Method', value: 'Euclid' },
  ],
  'pythagorean-theorem-calculator': [
    { label: 'Hypotenuse c', value: '5', amber: true },
    { label: 'Leg a', value: '3' },
    { label: 'Leg b', value: '4' },
  ],
  'mean-median-mode-calculator': [
    { label: 'Mean', value: '16.57' },
    { label: 'Median', value: '15' },
    { label: 'Mode', value: '8', amber: true },
  ],
};

function MeanInstrument() {
  return (
    <div className="mh-lab" aria-hidden="true">
      <div className="mh-dial"><div>16.57</div></div>
      <div className="mh-beamwrap">
        <div className="mh-beam" />
        <div className="mh-pan mh-pan-l"><i /><b>4 · 8 · 8</b></div>
        <div className="mh-pan mh-pan-r"><i /><b>15 · 16 · 23 · 42</b></div>
      </div>
      <div className="mh-pillar" />
      <p className="mh-lab-note">Mean = balance point · median 15 · mode 8</p>
    </div>
  );
}

function GcfInstrument() {
  const factors = [1, 2, 3, 4, 6, 8, 12, 16, 24, 48];
  return (
    <div className="mh-lab" aria-hidden="true">
      <div className="mh-dial"><div>12</div></div>
      <div className="mh-sieve">
        {factors.map((f) => (
          <span key={f} className={[1, 2, 3, 4, 6, 12].includes(f) ? 'mh-factor mh-factor-common' : 'mh-factor'}>{f}</span>
        ))}
      </div>
      <p className="mh-lab-note">Common divisors of 48 · 36 · 60 — greatest is 12</p>
      <p className="mh-euclid">48 = 1 × 36 + 12&nbsp;&nbsp;·&nbsp;&nbsp;36 = 3 × 12 + 0</p>
    </div>
  );
}

function PythagoreanInstrument() {
  return (
    <div className="mh-lab" aria-hidden="true">
      <svg className="mh-triangle" viewBox="0 0 320 210" role="presentation">
        <defs>
          <linearGradient id="mhTriFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        {/* squares on legs a (vertical) and b (horizontal) */}
        <rect x="58" y="52" width="62" height="62" rx="6" fill="#2563eb" opacity="0.10" stroke="#2563eb" strokeOpacity="0.35" />
        <rect x="120" y="166" width="84" height="34" rx="6" fill="#f59e0b" opacity="0.14" stroke="#f59e0b" strokeOpacity="0.45" />
        <polygon points="120,166 120,52 262,166" fill="url(#mhTriFill)" stroke="#1d4ed8" strokeWidth="3" strokeLinejoin="round" />
        <polyline points="120,146 140,146 140,166" fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
        <circle cx="120" cy="52" r="5" fill="#2563eb" />
        <circle cx="120" cy="166" r="5" fill="#0d0c22" />
        <circle cx="262" cy="166" r="5" fill="#f59e0b" />
        <text x="66" y="116" fontSize="17" fontWeight="800" fill="#1d4ed8">a = 3</text>
        <text x="168" y="192" fontSize="17" fontWeight="800" fill="#b45309">b = 4</text>
        <text x="196" y="96" fontSize="18" fontWeight="900" fill="#0d0c22">c = 5</text>
      </svg>
      <p className="mh-lab-note">a² + b² = c²&nbsp;&nbsp;·&nbsp;&nbsp;9 + 16 = 25</p>
    </div>
  );
}

const INSTRUMENTS: Record<string, React.ComponentType> = {
  'gcf-calculator': GcfInstrument,
  'pythagorean-theorem-calculator': PythagoreanInstrument,
  'mean-median-mode-calculator': MeanInstrument,
};

export interface MathHeroProps {
  slug: string;
  badge: string;
  title: string;
  description: string;
}

export const MathHero: React.FC<MathHeroProps> = ({ slug, badge, title, description }) => {
  const Instrument = INSTRUMENTS[slug];
  const steps = STEPS[slug] ?? [];
  const chips = CHIPS[slug] ?? [];
  return (
    <div className="mh-hero">
      <div className="mh-copy">
        <p className="mh-eyebrow">{badge}</p>
        <h1 className="mh-title">{title}</h1>
        <p className="mh-sub">{description.replace(/^[^:]{3,60}Calculator:\s*/i, '')}</p>
        {chips.length > 0 && (
          <div className="mh-chips">
            {chips.map((c) => (
              <span key={c.label} className={c.amber ? 'mh-chip mh-chip-amber' : 'mh-chip'}>
                {c.label} <b>{c.value}</b>
              </span>
            ))}
          </div>
        )}
        {steps.length > 0 && (
          <ol className="nova-steps mh-steps" aria-label="How it works">
            {steps.map((s) => (
              <li key={s.title}><strong>{s.title}</strong><span>{s.sub}</span></li>
            ))}
          </ol>
        )}
      </div>
      {Instrument && <Instrument />}
    </div>
  );
};
