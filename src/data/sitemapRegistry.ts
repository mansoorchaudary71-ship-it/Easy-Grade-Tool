/**
 * Sitemap route registry + XML/robots generators, split out of seoConfig.ts
 * (route-splitting tranche, 2026-12-12). Building the sitemap list needs
 * every page's entry, so this module is imported only by build scripts and
 * the dev server — never by the client bundle. seoConfig.ts stays light
 * (route SEO for the core calculators) and is safe to import anywhere.
 */
import { SITE_URL, SITE_LAST_MODIFIED, SEO_HOME, SEO_ROUTES, SEO_STATIC_PAGES } from './seoConfig.ts';
import { PROGRAMMATIC_SEO_REGISTRY } from './programmaticSeoData.ts';
import { TOOL_PAGE_LIST } from './toolPages.ts';

export interface SitemapRouteEntry {
  path: string;
  name: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

export const SITEMAP_VARIATIONS: SitemapRouteEntry[] = [
  {
    path: '/',
    name: SEO_HOME.title,
    changefreq: 'daily',
    priority: 1.0,
  },
  {
    path: '/grade-calculator/',
    name: SEO_ROUTES.quick.title,
    changefreq: 'daily',
    priority: 0.9,
  },
  {
    path: '/gpa-calculator/',
    name: SEO_ROUTES.gpa.title,
    changefreq: 'weekly',
    priority: 0.9,
  },
  {
    path: '/cgpa-to-percentage-calculator/',
    name: SEO_ROUTES.cgpa.title,
    changefreq: 'weekly',
    priority: 0.9,
  },
  {
    path: '/tip-calculator/',
    name: SEO_ROUTES.tip.title,
    changefreq: 'weekly',
    priority: 0.8,
  },
  {
    path: '/percentage-calculator/',
    name: SEO_ROUTES.percentage.title,
    changefreq: 'weekly',
    priority: 0.8,
  },
  {
    path: '/loan-calculator/',
    name: SEO_ROUTES.loan.title,
    changefreq: 'weekly',
    priority: 0.8,
  },
  {
    path: '/mortgage-calculator/',
    name: SEO_ROUTES.mortgage.title,
    changefreq: 'weekly',
    priority: 0.8,
  },
  {
    path: '/password-generator/',
    name: SEO_ROUTES.password.title,
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/about/',
    name: SEO_STATIC_PAGES.about.title,
    changefreq: 'monthly',
    priority: 0.7,
  },
  {
    path: '/privacy/',
    name: SEO_STATIC_PAGES.privacy.title,
    changefreq: 'yearly',
    priority: 0.3,
  },
  {
    path: '/terms/',
    name: SEO_STATIC_PAGES.terms.title,
    changefreq: 'yearly',
    priority: 0.3,
  },
  /* UI overhaul 2026-11-30: /contact/ + /disclaimer/ (staged Phase 1 fix
     subsumed). Priority/changefreq mirror /privacy/ and /terms/. */
  {
    path: '/contact/',
    name: SEO_STATIC_PAGES.contact.title,
    changefreq: 'yearly',
    priority: 0.3,
  },
  {
    path: '/disclaimer/',
    name: SEO_STATIC_PAGES.disclaimer.title,
    changefreq: 'yearly',
    priority: 0.3,
  },
  {
    path: '/cookie-policy/',
    name: SEO_STATIC_PAGES.cookie.title,
    changefreq: 'yearly',
    priority: 0.3,
  },
  ...Object.values(PROGRAMMATIC_SEO_REGISTRY).map((entry) => ({
    path: entry.path,
    name: entry.title,
    changefreq: 'weekly' as const,
    priority: 0.8,
  })),
  ...TOOL_PAGE_LIST.map((entry) => ({
    path: entry.path,
    name: entry.title,
    changefreq: 'weekly' as const,
    priority: 0.8,
  })),
];

/**
 * Dynamically builds a valid XML sitemap string based on current routes and calculator variations.
 */
export function generateSitemapXml(
  origin: string = SITE_URL,
  perUrlLastmod?: Record<string, string>
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const fallbackLastMod = SITE_LAST_MODIFIED.split('T')[0];

  const urlElements = SITEMAP_VARIATIONS.map((entry) => {
    const loc = `${cleanOrigin}${entry.path.startsWith('/') ? entry.path : `/${entry.path}`}`;
    const lastmod = (perUrlLastmod && perUrlLastmod[entry.path]) || fallbackLastMod;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>
`;
}

/**
 * Generates an optimized robots.txt specifically configured for an interactive web tool application.
 * Grants search engine crawlers (Googlebot, Bingbot, etc.) unrestricted access to all essential
 * JavaScript bundles, CSS stylesheets, web fonts, and static assets needed for accurate DOM rendering.
 */
export function generateRobotsTxt(origin: string = SITE_URL): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const sitemapUrl = `${cleanOrigin}/sitemap.xml`;
  const domainHost = cleanOrigin.replace(/^https?:\/\//, '');

  return `# robots.txt for Easy Grade Tool (${domainHost})
User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${sitemapUrl}
`;
}
