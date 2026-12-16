import React from 'react';
import type { FigureSpec } from '../data/pageFigures';

interface FigureGalleryProps { heading: string; figures: FigureSpec[]; }

const KIND_LABEL: Record<string, string> = {
  example: 'Worked example', checklist: 'Key points', table: 'Lookup table',
  formula: 'Formula', map: 'Related tools',
};

function num(v: string): number | null {
  const m = v.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  return m ? Math.abs(parseFloat(m[0])) : null;
}

/** Premium per-topic visuals rendered inline (SVG/CSS) from the figure spec —
 *  no external image files, so they can never 404 or break on any tool page. */
export const FigureGallery: React.FC<FigureGalleryProps> = ({ heading, figures }) => {
  if (figures.length === 0) return null;
  return (
    <section aria-label={heading} className="max-w-5xl space-y-3 print:hidden">
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 m-0">{heading}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {figures.map((fig, i) => {
          const rows = fig.rows ?? [];
          const max = Math.max(1, ...rows.map((r) => num(r.value) ?? 0));
          const h = 215 + (rows.length ? Math.min(rows.length,4)*54 : fig.items ? Math.min(fig.items.length,4)*58 : fig.table ? (Math.min(fig.table.rows.length,5)+1)*38 : 200);
          return (
            <figure key={fig.file + i} className="m-0">
              <svg viewBox={`0 0 360 ${h}`} className="fg-svg" role="img" aria-label={fig.alt}>
              <foreignObject x="0" y="0" width="360" height={h}>
              <div className={`fg-card fg-${fig.kind}`}>
              <div className="fg-head">
                <span className="fg-orbits" aria-hidden="true" />
                <span className="fg-badge">✦ {KIND_LABEL[fig.kind] ?? 'Guide'}</span>
                <p className="fg-title">{fig.title}</p>
                {fig.subtitle ? <p className="fg-sub">{fig.subtitle}</p> : null}
              </div>
              <div className="fg-body">
                {rows.length > 0 && (
                  <ul className="fg-rows">
                    {rows.slice(0, 4).map((r) => {
                      const n = num(r.value);
                      return (
                        <li key={r.label}>
                          <span className="fg-row-top"><span>{r.label}</span><strong>{r.value}</strong></span>
                          <span className="fg-bar"><span style={{ width: `${n ? Math.max(8, Math.min(100, (n / max) * 100)) : 30}%` }} /></span>
                        </li>
                      );
                    })}
                  </ul>
                )}
                {fig.items && fig.items.length > 0 && (
                  <ul className="fg-checks">
                    {fig.items.slice(0, 4).map((it) => (
                      <li key={it}><span className="fg-check">✓</span>{it}</li>
                    ))}
                  </ul>
                )}
                {fig.table && (
                  <table className="fg-table">
                    <thead><tr>{fig.table.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                    <tbody>{fig.table.rows.slice(0, 4).map((r, ri) => (
                      <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>))}
                    </tbody>
                  </table>
                )}
                {fig.kind === 'map' && (
                  <div className="fg-map">
                    <span className="fg-center">{fig.center}</span>
                    <span className="fg-links">{(fig.around ?? []).slice(0, 5).map((a) => <span key={a}>{a}</span>)}</span>
                  </div>
                )}
                {fig.lines && fig.lines.length > 0 && (
                  <ul className="fg-lines">{fig.lines.slice(0, 6).map((l) => <li key={l}>{l}</li>)}</ul>
                )}
                
              </div>
              <figcaption className="fg-cap">{fig.title} — visual summary</figcaption>
              </div>
              </foreignObject>
              </svg>
            </figure>
          );
        })}
      </div>
    </section>
  );
};
export default FigureGallery;
