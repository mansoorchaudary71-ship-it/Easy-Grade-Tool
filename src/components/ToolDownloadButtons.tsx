import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ExcelIcon, PdfIcon } from './DownloadIcons';

/**
 * Excel + PDF download buttons for a tool. Files are generated in the
 * browser from the current inputs/results (utils/toolDownloads, lazy-loaded
 * so tool pages stay light until a download is requested).
 */
export const ToolDownloadButtons: React.FC<{ title: string }> = ({ title }) => {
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

  return (
    <div
      className="print:hidden"
      style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}
      aria-label={`Download ${title} results`}
    >
      <button type="button" onClick={() => run('xlsx')} disabled={busy}
        className="egt-download-btn" style={{ cursor: busy ? 'wait' : 'pointer' }}>
        {done === 'xlsx' ? <Check aria-hidden="true" /> : <ExcelIcon />}
        {done === 'xlsx' ? 'Excel downloaded' : 'Download Excel'}
      </button>
      <button type="button" onClick={() => run('pdf')} disabled={busy}
        className="egt-download-btn" style={{ cursor: busy ? 'wait' : 'pointer' }}>
        {done === 'pdf' ? <Check aria-hidden="true" /> : <PdfIcon />}
        {done === 'pdf' ? 'PDF downloaded' : 'Download PDF'}
      </button>
      <span style={{ fontSize: 13, color: '#64748b' }}>
        {`Save this result: ${title}`}
      </span>
    </div>
  );
};

