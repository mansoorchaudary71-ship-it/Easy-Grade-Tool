import sitemapHashes from '../../scripts/sitemap-hashes.json';

/**
 * Per-page honest dates.
 *
 * `scripts/sitemap-hashes.json` is the single source of truth for each page's
 * real last-change date: `scripts/generateSitemap.ts` only moves a page's
 * `lastmod` when its rendered content hash actually changes. Schema
 * `dateModified` and the visible "Last updated" byline read the same value
 * here, so the sitemap, the structured data and the byline can never disagree
 * — and unchanged pages never get a fresh date stamped on them.
 *
 * Note the one-build lag this implies: when a page's content changes, the
 * sitemap generation at the end of that build records the new `lastmod` in
 * the hashes file; the byline/schema pick it up from the committed file on
 * the next build. Commit the updated hashes file after local builds.
 */

interface SitemapHashEntry {
  hash: string;
  lastmod: string;
}

const HASHES = sitemapHashes as Record<string, SitemapHashEntry>;

/**
 * True first-publication dates, only where the ship date is actually known
 * (the commit that added the page went live the same day; pushes to main
 * auto-deploy). Pages not listed here get NO `datePublished` in schema —
 * omitting it is honest, inventing one is not. The homepage keeps
 * SITE_LAUNCH_DATE (the platform launch) in seoConfig.ts.
 */
const KNOWN_DATE_PUBLISHED: Record<string, string> = {
  // Shipped 2026-12-07 (commit 1690c1b).
  '/cgpa-to-percentage/hec-pakistan/': '2026-12-07',
  '/ib-score-to-gpa-converter/': '2026-12-07',
  // What-if planning cluster, shipped 2026-12-10 (commit 964b963).
  '/what-if-grade-calculator/': '2026-12-10',
  '/extra-credit-calculator/': '2026-12-10',
  '/drop-lowest-score-calculator/': '2026-12-10',
  '/zero-impact-calculator/': '2026-12-10',
  '/points-needed-for-an-a-calculator/': '2026-12-10',
  '/semester-grade-calculator/': '2026-12-10',
  // Teacher cluster, staged 2026-12-12.
  '/rubric-calculator/': '2026-12-12',
  '/standards-based-grading-calculator/': '2026-12-12',
  '/late-penalty-calculator/': '2026-12-12',
  '/class-average-calculator/': '2026-12-12',
  // Guides engine + trust pages, staged 2026-12-12.
  '/blog/gpa-scale-explained/': '2026-12-12',
  '/blog/what-is-a-good-gpa/': '2026-12-12',
  '/blog/how-to-raise-your-gpa/': '2026-12-12',
  '/blog/percentage-to-letter-grade-guide/': '2026-12-12',
  '/blog/how-final-exams-affect-your-grade/': '2026-12-12',
  '/blog/how-grade-curving-works/': '2026-12-12',
  '/blog/how-to-calculate-grades-in-canvas/': '2026-12-12',
  '/blog/how-to-calculate-grades-in-google-classroom/': '2026-12-12',
  '/blog/how-to-calculate-grades-in-blackboard/': '2026-12-12',
  '/blog/how-to-calculate-grades-in-moodle/': '2026-12-12',
  '/blog/late-work-policies-explained/': '2026-12-30',
  '/how-we-verify-calculations/': '2026-12-12',
  '/editorial-policy/': '2026-12-12',
  // CGPA/SGPA blog guides, shipped 2026-12-24.
  '/blog/how-to-calculate-cgpa-from-sgpa/': '2026-12-24',
  '/blog/how-to-calculate-percentage-from-marks/': '2026-12-24',
  '/blog/how-to-calculate-sgpa/': '2026-12-24',
  '/blog/converting-cgpa-to-percentage/': '2026-12-24',
  '/blog/cgpa-to-percentage-conversion-guide/': '2026-12-24',
  '/blog/gpa-to-cgpa/': '2026-12-24',
  '/blog/sgpa-to-cgpa-conversion/': '2026-12-24',
  '/blog/what-is-cgpa/': '2026-12-24',
  '/blog/how-to-improve-cgpa/': '2026-12-24',
  // Schoology guide, shipped 2026-12-26.
  '/blog/how-to-calculate-grades-in-schoology/': '2026-12-26',
};

/**
 * Number of pages in the sitemap (one hashes entry per sitemap URL).
 * Homepage copy reads this instead of hardcoding a count that goes stale
 * every time a tranche ships.
 */
export const SITEMAP_PAGE_COUNT = Object.keys(HASHES).length;

/** Normalizes a path or absolute URL to the hashes-file key form: `/slug/` (root stays `/`). */
export function normalizePagePath(pathOrUrl: string): string {
  const noOrigin = pathOrUrl.replace(/^https?:\/\/[^/]+/i, '');
  const clean = (noOrigin.split(/[?#]/)[0] || '/').toLowerCase();
  if (clean === '' || clean === '/') return '/';
  const withLead = clean.startsWith('/') ? clean : `/${clean}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

/**
 * The page's real last-change date (YYYY-MM-DD), identical to its sitemap
 * `lastmod`. Undefined when the page has no recorded date — callers must
 * omit the date rather than substitute a site-wide default.
 */
export function getPageLastModified(pathOrUrl: string): string | undefined {
  return HASHES[normalizePagePath(pathOrUrl)]?.lastmod || undefined;
}

/** ISO timestamp form of {@link getPageLastModified}, for schema `dateModified`. */
export function getPageLastModifiedIso(pathOrUrl: string): string | undefined {
  const date = getPageLastModified(pathOrUrl);
  return date ? `${date}T00:00:00Z` : undefined;
}

/**
 * True first-publication date (YYYY-MM-DD) where known; otherwise undefined
 * and callers omit `datePublished` entirely.
 */
export function getPageDatePublished(pathOrUrl: string): string | undefined {
  return KNOWN_DATE_PUBLISHED[normalizePagePath(pathOrUrl)];
}

/** ISO timestamp form of {@link getPageDatePublished}, for schema `datePublished`. */
export function getPageDatePublishedIso(pathOrUrl: string): string | undefined {
  const date = getPageDatePublished(pathOrUrl);
  return date ? `${date}T00:00:00Z` : undefined;
}
