import React from 'react';
import { SITE_OWNER } from '../data/siteIdentity';
import { getPageLastModified } from '../data/pageDates';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

/**
 * Visible author/date byline for the flagship component pages (homepage,
 * grade, GPA, CGPA hub, final exam), which do not render through ToolPage
 * and so missed the byline the registry pages already carry (mass audit
 * 2026-12-12). Same wording and same honest per-page date source
 * (pageDates.ts) as the ToolPage byline; the date is omitted, never faked,
 * when no date is recorded for the page.
 */
export const PageByline: React.FC<{ path: string; className?: string }> = ({ path, className }) => {
  const modified = getPageLastModified(path);
  if (!SITE_OWNER && !modified) return null;
  return (
    <p className={className ?? 'max-w-4xl text-sm text-slate-500 m-0'}>
      {SITE_OWNER ? (
        <>
          By <span className="font-semibold text-slate-700">{SITE_OWNER.name}</span>,{' '}
          {SITE_OWNER.jobTitle.toLowerCase()}
          {modified ? ' · ' : null}
        </>
      ) : null}
      {modified ? <>Last updated {formatDate(modified)}</> : null}
    </p>
  );
};

export default PageByline;
