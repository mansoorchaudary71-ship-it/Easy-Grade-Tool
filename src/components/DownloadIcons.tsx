import React from 'react';

/**
 * Hand-drawn PDF / Excel style marks for the premium download buttons.
 * Inline SVG only — no logo files, no external assets.
 */

export const PdfIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    {/* document sheet */}
    <path
      d="M6.5 2.5h7L18.5 7.5v12a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z"
      fill="#ffffff"
    />
    {/* folded corner */}
    <path d="M13.5 2.5v5h5l-5-5Z" fill="#fecaca" />
    {/* red PDF band */}
    <path d="M4.5 14.5h15v5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-5Z" fill="#dc2626" />
    <text
      x="12"
      y="19.4"
      textAnchor="middle"
      fontSize="5.2"
      fontWeight="800"
      letterSpacing="0.4"
      fill="#ffffff"
      fontFamily="inherit"
    >
      PDF
    </text>
    {/* text lines above the band */}
    <path d="M7.5 8h6M7.5 10.8h9" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const ExcelIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    {/* spreadsheet sheet */}
    <path
      d="M6.5 2.5h7L18.5 7.5v12a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z"
      fill="#107c41"
    />
    {/* folded corner */}
    <path d="M13.5 2.5v5h5l-5-5Z" fill="#33c481" />
    {/* white X mark */}
    <path
      d="M8.2 10.2l6.6 8M14.8 10.2l-6.6 8"
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);
