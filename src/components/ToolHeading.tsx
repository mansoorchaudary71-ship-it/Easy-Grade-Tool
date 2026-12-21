import React from 'react';
import { PrecisionInstrument, instrumentKindFor } from './PrecisionHero';

interface ToolHeadingProps {
  badge?: string;
  eyebrow?: string;
  title: React.ReactNode;
  /** Banner sub-heading. Accepts rich text (renderRichText) so body links can live here. */
  description?: React.ReactNode;
  copy?: string;
  action?: React.ReactNode;
  /** Optional extra content under the description (call-to-action buttons, quick facts). */
  children?: React.ReactNode;
  headingTag?: 'h1' | 'h2';
  /** Hide the "how it works" journey stepper (info/legal pages). Calculators show it. */
  hideSteps?: boolean;
  /** Page-specific journey steps. When omitted, the generic calculator steps are used.
      ToolPage passes its own steps so the banner text stays unique per page (CHK-08). */
  steps?: { title: string; sub: string }[];
  /** Page slug, used to pick the per-tool precision instrument. */
  slug?: string;
  /** Worked-example chips (label/value) shown under the intro. */
  chips?: { label: string; value: string }[];
  /** Page-specific instrument note under the hero dial. */
  instrumentNote?: string;
  instrumentLadder?: [string, string][];
}

/**
 * Page hero used by every tool and info page: 2C Precision Instrument
 * (user pick 2026-12-16) — glass laboratory card + gauge dial, deep blue
 * + amber, instrument adapted per category/tool. Replaces the old flat
 * banner card everywhere; math/finance tools keep bespoke heroes via
 * ToolPageShell's hero prop. Styles: styles/math-hero.css + precision-hero.css.
 */
export const ToolHeading: React.FC<ToolHeadingProps> = ({
  badge,
  eyebrow,
  title,
  description,
  copy,
  action,
  children,
  headingTag = 'h1',
  hideSteps = false,
  steps,
  slug,
  chips,
  instrumentNote,
  instrumentLadder,
}) => {
  const journeySteps = steps ?? [
    { title: 'Enter your numbers', sub: 'Type scores, grades or credits.' },
    { title: 'See the answer instantly', sub: 'Results update as you type.' },
    { title: 'Keep it, no sign-up', sub: 'Print it, save it as PDF, come back any time.' },
  ];
  const descText = description || copy;
  const eyebrowText = badge || eyebrow;
  const HeadingTag = headingTag;
  const kind = instrumentKindFor(
    `${slug ?? ''} ${eyebrowText ?? ''} ${typeof title === 'string' ? title : ''}`,
  );

  return (
    <div className="mh-hero mb-6 sm:mb-8">
      <div className="mh-copy">
        {eyebrowText && <p className="mh-eyebrow">{eyebrowText}</p>}
        <HeadingTag className="mh-title">{title}</HeadingTag>
        {descText && <p className="mh-sub">{descText}</p>}
        {chips && chips.length > 0 && (
          <div className="mh-chips">
            {chips.slice(0, 3).map((c, i) => (
              <span key={c.label} className={i === 0 ? 'mh-chip mh-chip-amber' : 'mh-chip'}>
                {c.label} <b>{c.value}</b>
              </span>
            ))}
          </div>
        )}
        {children}
        {!hideSteps && (
          <ol className="nova-steps mh-steps" aria-label="How it works">
            {journeySteps.map((s) => (
              <li key={s.title}><strong>{s.title}</strong><span>{s.sub}</span></li>
            ))}
          </ol>
        )}
        {action}
      </div>
      <PrecisionInstrument kind={kind} note={instrumentNote} ladder={instrumentLadder} />
    </div>
  );
};
