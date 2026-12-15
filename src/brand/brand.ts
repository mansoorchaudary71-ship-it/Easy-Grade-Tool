/**
 * Easy Grade Tool brand constants: the single source of truth for the logo.
 *
 * Logo (chosen 2026-12-15, "E Bars"): a geometric E of three rounded bars —
 * near-black top/bottom, Dribbble-pink middle bar — matching the site's
 * Dribbble UI (#0d0c22 ink, #ea4c89 accent, white background, Mona Sans).
 *
 * Consumed by:
 *   - src/components/Logo.tsx      (navbar, footer, command palette)
 *   - scripts/generateIcons.ts     (favicon, PWA icons, apple-touch-icon, logo.svg)
 *
 * To change the look of the logo, edit these values (or the artwork in Logo.tsx) and run
 * `npx tsx scripts/generateIcons.ts` to regenerate every file in /public.
 */

export const BRAND = {
  /** Near-black Dribbble ink (E bars, wordmark). */
  ink: '#0d0c22',
  /** Dribbble pink accent (middle bar, wordmark full stop). */
  accent: '#ea4c89',
  /** App-icon tile background. */
  tile: '#ffffff',
  /** Hairline border on the app-icon tile. */
  tileBorder: '#e7e7e9',
  /** Wordmark colours for static lockups. */
  textLight: '#0d0c22',
  textDark: '#ffffff',
  accentLight: '#ea4c89',
  accentDark: '#ea4c89',
} as const;
