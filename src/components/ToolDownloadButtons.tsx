import React, { useState } from 'react';
import { FileSpreadsheet, FileText, Check } from 'lucide-react';

/**
 * Excel + PDF download buttons for a tool. Files are generated in the
 * browser from the current inputs/results (utils/toolDownloads, lazy-loaded
 * so tool pages stay light until a download is requested).
 */
export const ToolDownloadButtons: React.FC<{ title: string; sticky?: boolean }> = ({ title, sticky }) => {
  const [done, setDone] = useState<'xlsx' | 'pdf' | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (kind: 'xlsx' | 'pdf') => {
    if (busy) return;
    setBusy(true);
    try {
      const mod = await import('../utils/toolDownloads');
      if (kind === 'xlsx') mod.downloadExcel(title);
      else await mod.downloadPdf(title);
      setDone(kind);
      setTimeout(() => setDone(null), 2600);
    } finally {
      setBusy(false);
    }
  };

  const btn: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44,
    padding: '10px 18px', borderRadius: 999, fontWeight: 800, fontSize: 14,
    cursor: busy ? 'wait' : 'pointer', border: '1px solid transparent',
    boxShadow: '0 6px 18px rgba(37,99,235,.18)',
  };
  return (
    <div
      className="print:hidden"
      style={sticky
        ? { position: 'fixed', right: 16, bottom: 16, zIndex: 60, display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }
        : { display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}
      aria-label={`Download ${title} results`}
    >
      <button type="button" onClick={() => run('xlsx')} disabled={busy}
        style={{ ...btn, background: '#15803d', color: '#fff' }}>
        {done === 'xlsx' ? <Check className="size-4" aria-hidden="true" /> : <FileSpreadsheet className="size-4" aria-hidden="true" />}
        {done === 'xlsx' ? 'Excel downloaded' : 'Download Excel'}
      </button>
      <button type="button" onClick={() => run('pdf')} disabled={busy}
        style={{ ...btn, background: '#2563eb', color: '#fff' }}>
        {done === 'pdf' ? <Check className="size-4" aria-hidden="true" /> : <FileText className="size-4" aria-hidden="true" />}
        {done === 'pdf' ? 'PDF downloaded' : 'Download PDF'}
      </button>
      {!sticky && (
        <span style={{ fontSize: 13, color: '#64748b' }}>
          Your current inputs and results, as a proper spreadsheet or PDF report.
        </span>
      )}
    </div>
  );
};

/** Standalone calculator routes (not registry/ToolPageShell pages). */
const STANDALONE_TITLES: Record<string, string> = {
  '/': 'Grade Calculator',
  '/grade-calculator': 'Grade Calculator',
  '/gpa-calculator': 'GPA Calculator',
  '/cgpa-to-percentage-calculator': 'CGPA to Percentage Calculator',
  '/tip-calculator': 'Tip Calculator',
  '/percentage-calculator': 'Percentage Calculator',
  '/loan-calculator': 'Loan Calculator',
  '/mortgage-calculator': 'Mortgage Calculator',
  '/password-generator': 'Password Generator',
  '/final-exam-grade-calculator': 'Final Exam Grade Calculator',
};

export const StandaloneDownloadBar: React.FC<{ pathname: string }> = ({ pathname }) => {
  const title = STANDALONE_TITLES[pathname.replace(/\/$/, '') || '/'];
  if (!title) return null;
  return <ToolDownloadButtons title={title} sticky />;
};
