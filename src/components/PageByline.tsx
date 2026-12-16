import React from 'react';

/**
 * Visible author/date byline removed at the owner's request (2026-12-16):
 * the "By Muhammad Mansoor Haidar, founder & lead operator · Last updated
 * <date>" line no longer renders below hero cards on any page.
 *
 * Author attribution is unchanged where it matters for trust/SEO: author
 * structured data (SEO.tsx / siteIdentity.ts), the About/Contact founder
 * cards, and the footer trust line all still name the owner. Per-page
 * last-modified dates also still feed the sitemap lastmod and schema
 * dateModified via pageDates.ts — only the visible line is gone.
 *
 * The component is kept (rendering nothing) so existing call sites on the
 * flagship pages (homepage, grade, GPA, CGPA hub, final exam) need no
 * changes.
 */
export const PageByline: React.FC<{ path: string; className?: string }> = () => null;

export default PageByline;
