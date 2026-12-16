/**
 * Client-side Excel (.xlsx) + PDF report generation for every tool.
 * Collects the CURRENT inputs, result rows and tables from the tool's
 * print area in the DOM, so downloads always match what the user sees.
 * No backend, no data leaves the browser.
 */
export interface ReportTable { title: string; headers: string[]; rows: string[][] }
export interface ToolReport {
  title: string;
  url: string;
  generatedAt: string;
  inputs: [string, string][];
  results: [string, string][];
  tables: ReportTable[];
  notes: string[];
}

const clean = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();

export function collectToolReport(title: string): ToolReport {
  const root: ParentNode =
    document.querySelector('[data-print-area]') ?? document.querySelector('main') ?? document.body;

  const inputs: [string, string][] = [];
  root.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((el) => {
    if (el instanceof HTMLInputElement && ['hidden', 'checkbox', 'radio', 'file', 'submit', 'button'].includes(el.type)) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    let label = '';
    if (el.id) label = clean(document.querySelector(`label[for="${CSS.escape(el.id)}"]`)?.textContent);
    if (!label) label = clean(el.getAttribute('aria-label'));
    if (!label) label = clean(el.closest('label')?.textContent).replace(clean((el as HTMLInputElement).value), '').trim();
    if (!label && el instanceof HTMLInputElement) label = clean(el.placeholder);
    if (!label) label = 'Input';
    const value = el instanceof HTMLSelectElement
      ? clean(el.options[el.selectedIndex]?.textContent)
      : clean((el as HTMLInputElement | HTMLTextAreaElement).value);
    if (value) inputs.push([label, value]);
  });

  const results: [string, string][] = [];
  const seen = new Set<string>();
  const addPair = (k: string, v: string) => {
    k = clean(k); v = clean(v);
    if (!k || !v || k === v || k.length > 90 || v.length > 120) return;
    const key = `${k}|${v}`;
    if (seen.has(key)) return;
    seen.add(key);
    results.push([k, v]);
  };
  root.querySelectorAll('dl > div, dl > *').forEach((div) => {
    const dt = div.querySelector?.('dt'); const dd = div.querySelector?.('dd');
    if (dt && dd) addPair(dt.textContent ?? '', dd.textContent ?? '');
  });
  // Label/value rows: flex space-between with exactly two text children (finance/math result rows).
  root.querySelectorAll('p, div, li').forEach((el) => {
    const style = (el as HTMLElement).style;
    const cls = typeof el.className === 'string' ? el.className : '';
    if (!(style.justifyContent === 'space-between' || cls.includes('justify-between'))) return;
    const kids = Array.from(el.children).filter((c) => clean(c.textContent));
    if (kids.length === 2 && !el.querySelector('input, select, button')) {
      addPair(kids[0].textContent ?? '', kids[1].textContent ?? '');
    }
  });

  const tables: ReportTable[] = [];
  root.querySelectorAll('table').forEach((table, i) => {
    const rows = Array.from(table.querySelectorAll('tr')).slice(0, 501)
      .map((tr) => Array.from(tr.querySelectorAll('th, td')).map((c) => clean(c.textContent)))
      .filter((r) => r.some(Boolean));
    if (rows.length < 2) return;
    const caption = clean(table.querySelector('caption')?.textContent);
    tables.push({ title: caption || `Table ${i + 1}`, headers: rows[0], rows: rows.slice(1) });
  });

  const notes: string[] = [];
  root.querySelectorAll('p').forEach((p) => {
    const t = clean(p.textContent);
    if (t.length >= 50 && t.length <= 400 && !p.querySelector('input, button') && notes.length < 6 && !notes.includes(t)) {
      // Skip paragraphs already captured as label/value rows.
      if (!results.some(([k]) => t.startsWith(k))) notes.push(t);
    }
  });

  return {
    title,
    url: window.location.href,
    generatedAt: new Date().toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' }),
    inputs: inputs.slice(0, 60),
    results: results.slice(0, 60),
    tables,
    notes,
  };
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'easy-grade-tool';
export const reportFilename = (title: string, ext: string) =>
  `${slugify(title)}-${new Date().toISOString().slice(0, 10)}.${ext}`;

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ---------------- Excel (.xlsx, real OOXML) ---------------- */
const xmlEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const colName = (i: number) => { let n = i + 1, s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };

type Cell = { v: string; style?: number };
function sheetXml(rows: Cell[][], widths: number[]): string {
  const body = rows.map((row, r) => {
    const cells = row.map((c, i) => {
      if (c.v === '') return '';
      const ref = `${colName(i)}${r + 1}`;
      const num = /^-?\$?[\d,]+(\.\d+)?%?$/.test(c.v.trim()) ? Number(c.v.replace(/[$,%]/g, '')) : NaN;
      const style = c.style ? ` s="${c.style}"` : '';
      return Number.isFinite(num) && /\d/.test(c.v)
        ? `<c r="${ref}"${style}><v>${num}</v></c>`
        : `<c r="${ref}" t="inlineStr"${style}><is><t xml:space="preserve">${xmlEsc(c.v)}</t></is></c>`;
    }).join('');
    return `<row r="${r + 1}">${cells}</row>`;
  }).join('');
  const cols = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>${cols}</cols><sheetData>${body}</sheetData></worksheet>`;
}

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function zipStore(files: { name: string; data: Uint8Array }[]): Blob {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = []; const central: Uint8Array[] = [];
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name); const crc = crc32(f.data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true);
    local.setUint32(14, crc, true); local.setUint32(18, f.data.length, true); local.setUint32(22, f.data.length, true);
    local.setUint16(26, name.length, true);
    chunks.push(new Uint8Array(local.buffer), name, f.data);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true);
    cen.setUint32(16, crc, true); cen.setUint32(20, f.data.length, true); cen.setUint32(24, f.data.length, true);
    cen.setUint16(28, name.length, true); cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), name);
    offset += 30 + name.length + f.data.length;
  }
  const centralSize = central.reduce((a, c) => a + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true); end.setUint32(16, offset, true);
  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)] as BlobPart[],
    { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

export function buildExcelBlob(report: ToolReport): Blob {
  const TITLE = 1, HEAD = 2, LABEL = 3, VALUE = 4, NOTE = 5;
  const rows: Cell[][] = [
    [{ v: report.title, style: TITLE }],
    [{ v: `Easy Grade Tool · ${report.url}` }],
    [{ v: `Generated ${report.generatedAt}` }],
    [],
  ];
  const section = (name: string, pairs: [string, string][]) => {
    if (!pairs.length) return;
    rows.push([{ v: name, style: HEAD }, { v: 'Value', style: HEAD }]);
    pairs.forEach(([k, v]) => rows.push([{ v: k, style: LABEL }, { v: v, style: VALUE }]));
    rows.push([]);
  };
  section('Your inputs', report.inputs);
  section('Results', report.results);
  if (report.notes.length) {
    rows.push([{ v: 'Notes', style: HEAD }]);
    report.notes.forEach((n) => rows.push([{ v: n, style: NOTE }]));
  }
  rows.push([], [{ v: 'Generated free at easygradetool.com — estimates only, not financial, tax or academic advice.' }]);

  const sheets: { name: string; xml: string }[] = [{ name: 'Report', xml: sheetXml(rows, [52, 28]) }];
  report.tables.forEach((t, i) => {
    const trows: Cell[][] = [
      t.headers.map((h) => ({ v: h, style: HEAD })),
      ...t.rows.map((r) => r.map((c, ci) => ({ v: c, style: ci === 0 ? LABEL : VALUE }))),
    ];
    sheets.push({ name: (t.title || `Table ${i + 1}`).replace(/[\\/?*[\]:]/g, '').slice(0, 31) || `Table ${i + 1}`,
      xml: sheetXml(trows, t.headers.map((_, ci) => (ci === 0 ? 36 : 20))) });
  });

  const enc = new TextEncoder();
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="16"/><color rgb="FF1E3A8A"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF2563EB"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="2" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const workbook = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s, i) => `<sheet name="${xmlEsc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`;
  const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`;
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
  return zipStore([
    { name: '[Content_Types].xml', data: enc.encode(contentTypes) },
    { name: '_rels/.rels', data: enc.encode(rels) },
    { name: 'xl/workbook.xml', data: enc.encode(workbook) },
    { name: 'xl/_rels/workbook.xml.rels', data: enc.encode(wbRels) },
    { name: 'xl/styles.xml', data: enc.encode(styles) },
    ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, data: enc.encode(s.xml) })),
  ]);
}

/* ---------------- PDF (jsPDF, branded) ---------------- */
const ascii = (s: string) => s.replace(/[−–—]/g, '-').replace(/[·•]/g, '-').replace(/[^\x20-\x7E]/g, '');

export async function buildPdfBlob(report: ToolReport): Promise<Blob> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth(); const H = doc.internal.pageSize.getHeight();
  const M = 16; const CW = W - M * 2;
  let y = M;
  const footer = () => {
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(100, 116, 139);
    doc.text('Easy Grade Tool - easygradetool.com', M, H - 10);
    doc.text(`Page ${doc.getNumberOfPages()}`, W - M, H - 10, { align: 'right' });
  };
  const need = (h: number) => { if (y + h > H - 16) { footer(); doc.addPage(); y = M; } };

  doc.setFillColor(37, 99, 235); doc.roundedRect(M, y, CW, 26, 3, 3, 'F');
  doc.setFillColor(245, 158, 11); doc.roundedRect(M, y + 22, CW, 4, 1, 1, 'F');
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(15);
  doc.text(ascii(report.title).slice(0, 58), M + 7, y + 11);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(219, 234, 254);
  doc.text(`Easy Grade Tool  |  Generated ${ascii(report.generatedAt)}`, M + 7, y + 18);
  y += 34;
  doc.setTextColor(71, 85, 105); doc.setFontSize(8.5);
  doc.text(ascii(report.url), M, y); y += 8;

  const pairSection = (name: string, pairs: [string, string][]) => {
    if (!pairs.length) return;
    need(14);
    doc.setFillColor(30, 58, 138); doc.roundedRect(M, y, CW, 8, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(10.5);
    doc.text(name, M + 4, y + 5.6); y += 11;
    pairs.forEach(([k, v], i) => {
      const kLines = doc.splitTextToSize(ascii(k), CW * 0.58);
      const vLines = doc.splitTextToSize(ascii(v), CW * 0.36);
      const h = Math.max(kLines.length, vLines.length) * 4.6 + 3;
      need(h);
      if (i % 2 === 0) { doc.setFillColor(241, 245, 249); doc.rect(M, y - 3.4, CW, h, 'F'); }
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(51, 65, 85);
      doc.text(kLines, M + 4, y);
      doc.setFont('helvetica', 'bold'); doc.setTextColor(15, 23, 42);
      doc.text(vLines, W - M - 4, y, { align: 'right' });
      y += h;
    });
    y += 5;
  };
  pairSection('Your inputs', report.inputs);
  pairSection('Results', report.results);

  report.tables.forEach((t) => {
    need(16);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(30, 58, 138);
    doc.text(ascii(t.title), M, y); y += 6;
    const cols = t.headers.length || 1; const colW = CW / cols;
    const drawRow = (cells: string[], head: boolean) => {
      const wrapped = cells.map((c) => doc.splitTextToSize(ascii(c), colW - 4));
      const h = Math.max(...wrapped.map((w: string[]) => w.length), 1) * 4.4 + 2.6;
      need(h + 2);
      if (head) { doc.setFillColor(37, 99, 235); doc.rect(M, y - 4, CW, h, 'F'); doc.setTextColor(255, 255, 255); }
      else doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', head ? 'bold' : 'normal'); doc.setFontSize(9);
      wrapped.forEach((w: string[], ci: number) => doc.text(w, M + ci * colW + 2, y));
      y += h;
    };
    drawRow(t.headers, true);
    t.rows.forEach((r) => drawRow(r, false));
    y += 6;
  });

  if (report.notes.length) {
    need(14);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(30, 58, 138);
    doc.text('Notes', M, y); y += 6;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(71, 85, 105);
    report.notes.forEach((n) => {
      const lines = doc.splitTextToSize(ascii(n), CW);
      need(lines.length * 4.6 + 3);
      doc.text(lines, M, y); y += lines.length * 4.6 + 3;
    });
  }
  need(12);
  doc.setFontSize(8.5); doc.setTextColor(100, 116, 139);
  doc.text(doc.splitTextToSize('Generated free at easygradetool.com. Estimates only - not financial, tax or academic advice. Check official sources before acting.', CW), M, y);
  footer();
  return doc.output('blob');
}

export function downloadExcel(title: string) {
  const report = collectToolReport(title);
  saveBlob(buildExcelBlob(report), reportFilename(title, 'xlsx'));
}
export async function downloadPdf(title: string) {
  const report = collectToolReport(title);
  saveBlob(await buildPdfBlob(report), reportFilename(title, 'pdf'));
}
