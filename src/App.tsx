import React, { useState, useEffect, useCallback, useMemo, useRef, Suspense } from 'react';
import {
  Routes,
  Route,
  useNavigate,
  useLocation,
  Navigate,
  useParams,
  BrowserRouter,
  MemoryRouter,
} from 'react-router-dom';
import { HelmetProvider } from './utils/helmet';
import { SiteHeader } from './components/SiteHeader';
import { UpdatePrompt } from './components/UpdatePrompt';
import { CookieConsent } from './components/CookieConsent';
import { Toast } from './components/Toast';
import { ThemeProvider } from './context/ThemeContext';
import { TOOLS_LIST, TOOL_PATHS, getToolKeyFromPath } from './data/constants';
import { ToolKey } from './types';
import { NotFound } from './components/NotFound';
import { isSelfManagedSeoPath } from './data/selfManagedSeo';
import { isGradingScaleParam } from './data/gradingScaleSizes';
import { CGPA_UNIVERSITY_INDEX } from './data/cgpaUniversityIndex';
import { LEGACY_REDIRECTS } from './data/legacyRedirects';
import { Footer } from './components/Footer';
import { PageExtras } from './components/PageExtras';
import { SEOHead } from './components/SEOHead';
import { preloadAllTools } from './utils/toolPreloader';
import { normalizePath } from './utils/paths';
import {
  LazyGrade, LazyGpa, LazyCgpa, LazyTip, LazyPercentage, LazyLoan, LazyMortgage, LazyPassword,
  LazyPrivacy, LazyTerms, LazyAbout, LazyContact, LazyDisclaimer, LazyCookie, LazyProgrammatic,
  LazyCoreToolPage, LazyScaleToolPage, LazyGpaToolPage, LazyWhatIfToolPage, LazyBlogToolPage,
  LazyCgpaToolPage, LazyGapToolPage, LazyTeacherToolPage, LazyMathToolPage, LazyFinanceToolPage, LazyPalette,
} from './utils/lazyRoutes';

// Zero CLS loading placeholder for lazy routes
const CalculatorSkeleton: React.FC = () => (
  <div className="w-full max-w-5xl mx-auto py-8 px-4 animate-pulse" aria-hidden="true">
    <div className="h-8 w-60 bg-slate-200 rounded-2xl mb-3" />
    <div className="h-4 w-96 max-w-full bg-slate-200/70 rounded-lg mb-8" />
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <div className="md:col-span-7 min-h-[32rem] bg-slate-200/50 rounded-3xl border border-slate-200/80 " />
      <div className="md:col-span-5 min-h-[32rem] bg-slate-200/50 rounded-3xl border border-slate-200/80 " />
    </div>
  </div>
);

export interface AppSyncComponents {
  GradeCalculator?: React.ComponentType<any>;
  GpaCalculator?: React.ComponentType<any>;
  CgpaToPercentage?: React.ComponentType<any>;
  TipCalculator?: React.ComponentType<any>;
  PercentageCalculator?: React.ComponentType<any>;
  LoanCalculator?: React.ComponentType<any>;
  MortgageCalculator?: React.ComponentType<any>;
  PasswordGenerator?: React.ComponentType<any>;
  PrivacyPolicy?: React.ComponentType<any>;
  TermsOfService?: React.ComponentType<any>;
  AboutMethodology?: React.ComponentType<any>;
  ContactPage?: React.ComponentType<any>;
  DisclaimerPage?: React.ComponentType<any>;
  CookiePolicy?: React.ComponentType<any>;
  ProgrammaticCalculatorView?: React.ComponentType<any>;
  CoreToolPage?: React.ComponentType<any>;
  ScaleToolPage?: React.ComponentType<any>;
  GpaToolPage?: React.ComponentType<any>;
  WhatIfToolPage?: React.ComponentType<any>;
  BlogToolPage?: React.ComponentType<any>;
  CgpaToolPage?: React.ComponentType<any>;
  GapToolPage?: React.ComponentType<any>;
  TeacherToolPage?: React.ComponentType<any>;
  MathToolPage?: React.ComponentType<any>;
  FinanceToolPage?: React.ComponentType<any>;
}

/** /grading-scale/25-questions/ -> the page for that test size; unknown sizes go to the index. */
const GradingScaleRoute: React.FC<{ ToolPage: React.ComponentType<{ slug: string }> }> = ({ ToolPage }) => {
  const { size } = useParams();
  if (!isGradingScaleParam(size)) return <Navigate to="/grading-scale/" replace />;
  return <ToolPage slug={`grading-scale/${size}`} />;
};

const CgpaUniversityRoute: React.FC<{ ToolPage: React.ComponentType<{ slug: string }> }> = ({ ToolPage }) => {
  const { uni } = useParams();
  if (!uni || !CGPA_UNIVERSITY_INDEX.some((u) => u.id === uni)) {
    return <Navigate to="/cgpa-to-percentage-calculator/" replace />;
  }
  return <ToolPage slug={`cgpa-to-percentage/${uni}`} />;
};

function AppMain({ syncComponents }: { syncComponents?: AppSyncComponents }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState<string>('');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  // Component resolution: prioritize sync components for SSR/prerender, with direct component fallbacks
  const CompGrade = syncComponents?.GradeCalculator || LazyGrade;
  const CompGpa = syncComponents?.GpaCalculator || LazyGpa;
  const CompCgpa = syncComponents?.CgpaToPercentage || LazyCgpa;
  const CompTip = syncComponents?.TipCalculator || LazyTip;
  const CompPct = syncComponents?.PercentageCalculator || LazyPercentage;
  const CompLoan = syncComponents?.LoanCalculator || LazyLoan;
  const CompMortgage = syncComponents?.MortgageCalculator || LazyMortgage;
  const CompPassword = syncComponents?.PasswordGenerator || LazyPassword;
  const CompPrivacy = syncComponents?.PrivacyPolicy || LazyPrivacy;
  const CompTerms = syncComponents?.TermsOfService || LazyTerms;
  const CompAbout = syncComponents?.AboutMethodology || LazyAbout;
  const CompContact = syncComponents?.ContactPage || LazyContact;
  const CompDisclaimer = syncComponents?.DisclaimerPage || LazyDisclaimer;
  const CompCookie = syncComponents?.CookiePolicy || LazyCookie;
  const CompCoreToolPage = syncComponents?.CoreToolPage || LazyCoreToolPage;
  const CompScaleToolPage = syncComponents?.ScaleToolPage || LazyScaleToolPage;
  const CompGpaToolPage = syncComponents?.GpaToolPage || LazyGpaToolPage;
  const CompWhatIfToolPage = syncComponents?.WhatIfToolPage || LazyWhatIfToolPage;
  const CompBlogToolPage = syncComponents?.BlogToolPage || LazyBlogToolPage;
  const CompCgpaToolPage = syncComponents?.CgpaToolPage || LazyCgpaToolPage;
  const CompGapToolPage = syncComponents?.GapToolPage || LazyGapToolPage;
  const CompTeacherToolPage = syncComponents?.TeacherToolPage || LazyTeacherToolPage;
  const CompMathToolPage = syncComponents?.MathToolPage || LazyMathToolPage;
  const CompFinanceToolPage = syncComponents?.FinanceToolPage || LazyFinanceToolPage;
  const CompProgrammatic = syncComponents?.ProgrammaticCalculatorView || LazyProgrammatic;

  // Embed mode (?embed=1): chrome-free view used by the free school embeds (/for-schools/).
  // The tool section stays; header, footer and in-page content are hidden (see .embed-mode in index.css).
  const isEmbed = useMemo(() => new URLSearchParams(location.search).get('embed') === '1', [location.search]);

  // Derive active tool dynamically from URL pathname with immediate local state sync
  const activeTool: ToolKey = useMemo(() => getToolKeyFromPath(location.pathname), [location.pathname]);

  // Segment-boundary match: '/about' and '/about/x' qualify, '/about-us-fake' does not.
  const isProgrammaticRoute = useMemo(() => {
    const path = normalizePath(location.pathname);
    const underPrefix = (prefix: string) => path === prefix || path.startsWith(`${prefix}/`);
    return (
      isSelfManagedSeoPath(location.pathname) ||
      ['/easy-grade-calculator', '/calculator', '/about', '/privacy', '/terms', '/methodology', '/contact', '/disclaimer', '/cookie-policy'].some(underPrefix)
    );
  }, [location.pathname]);

  // Restore deep link route from GitHub Pages SPA 404 redirect if present
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const redirectTarget = sessionStorage.getItem('spa_redirect_target');
      if (redirectTarget) {
        sessionStorage.removeItem('spa_redirect_target');
        const base = getClientBasename();
        let targetRoute = redirectTarget;
        if (base && targetRoute.startsWith(base)) {
          targetRoute = targetRoute.slice(base.length);
        }
        if (targetRoute && !targetRoute.startsWith('/')) {
          targetRoute = `/${targetRoute}`;
        }
        if (targetRoute && targetRoute !== location.pathname) {
          navigate(targetRoute, { replace: true });
        }
      }
    } catch (_) {}
  }, [navigate, location.pathname]);

  // On every client-side route change: scroll to top, move focus to <main> and announce the new page
  // to screen readers. The first render is skipped so a fresh page load does not steal focus.
  const mainRef = useRef<HTMLElement | null>(null);
  const firstRoute = useRef(true);
  const [routeAnnouncement, setRouteAnnouncement] = useState<string>('');
  useEffect(() => {
    // First render: skip scrollTo. It forces a synchronous layout right after hydration (Lighthouse "Forced reflow"),
    // and a fresh load already starts at the top (or at the browser's restored scroll position).
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    const frame = window.requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
      const heading = document.querySelector('main h1');
      setRouteAnnouncement(`${(heading?.textContent || document.title || 'Page').trim()} page loaded`);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  // Warm up all calculator tool chunks during idle time for 0ms instantaneous switching
  useEffect(() => {
    preloadAllTools();
  }, []);

  // Auto-dismiss toast after 2.6 seconds
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage('');
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Global keyboard shortcut listener for Ctrl+K, Cmd+K, and '/'
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        e.stopPropagation();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      if (e.key === '/' && !isCommandPaletteOpen) {
        const target = e.target as HTMLElement | null;
        const isInput =
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable);
        if (!isInput) {
          e.preventDefault();
          setIsCommandPaletteOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isCommandPaletteOpen]);

  const handleSelectTool = useCallback(
    (tool: ToolKey) => {
      const targetPath = TOOL_PATHS[tool] || '/grade-calculator';
      navigate(targetPath);
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [navigate]
  );

  return (
    <div className={`app-shell tool-theme-${activeTool}${isEmbed ? ' embed-mode' : ''} w-full max-w-full overflow-x-clip`}>
      {!isProgrammaticRoute && <SEOHead tool={activeTool} />}
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{routeAnnouncement}</div>
      {!isEmbed && (
      <SiteHeader
        activeTool={activeTool}
        onSelectTool={handleSelectTool}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />
      )}

      <main id="main-content" ref={mainRef} tabIndex={-1} className={`main-wrap premium-surface tool-theme-${activeTool} w-full max-w-full overflow-x-clip px-4 sm:px-6 focus:outline-none`}>
        <div className="tool-transition-container w-full max-w-full">
          {isEmbed && (
            <p className="text-center text-sm text-slate-500 pt-3 m-0">
              Free grading tools by{' '}
              <a href="https://www.easygradetool.com/" target="_top" rel="noopener" className="font-semibold underline">
                Easy Grade Tool
              </a>
            </p>
          )}
          <Suspense fallback={<CalculatorSkeleton />}>
            <Routes>
              <Route path="/" element={<CompGrade setToast={setToastMessage} onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />} />
              <Route path="/grade-calculator" element={<CompGrade setToast={setToastMessage} onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />} />
              <Route path="/gpa-calculator" element={<CompGpa setToast={setToastMessage} />} />
              <Route path="/cgpa-to-percentage-calculator" element={<CompCgpa setToast={setToastMessage} />} />
              <Route path="/tip-calculator" element={<CompTip setToast={setToastMessage} />} />
              <Route path="/percentage-calculator" element={<CompPct setToast={setToastMessage} />} />
              <Route path="/loan-calculator" element={<CompLoan setToast={setToastMessage} />} />
              <Route path="/mortgage-calculator" element={<CompMortgage setToast={setToastMessage} />} />
              <Route path="/password-generator" element={<CompPassword setToast={setToastMessage} />} />
              <Route path="/privacy" element={<CompPrivacy />} />
              <Route path="/terms" element={<CompTerms />} />
              <Route path="/about" element={<CompAbout />} />
              {/* UI overhaul 2026-11-30: /contact/ + /disclaimer/ land with this
                  package (staged Phase 1 fix subsumed). */}
              <Route path="/contact" element={<CompContact />} />
              <Route path="/disclaimer" element={<CompDisclaimer />} />
              <Route path="/cookie-policy" element={<CompCookie />} />

              {/* Flat, hub-and-spoke academic pages */}
              <Route path="/final-exam-grade-calculator" element={<CompProgrammatic presetSlug="final-exam-grade-calculator" setToast={setToastMessage} />} />
              <Route path="/test-grade-calculator" element={<CompCoreToolPage slug="test-grade-calculator" />} />
              <Route path="/grade-curve-calculator" element={<CompCoreToolPage slug="grade-curve-calculator" />} />
              <Route path="/letter-grade-calculator" element={<CompCoreToolPage slug="letter-grade-calculator" />} />
              <Route path="/average-grade-calculator" element={<CompScaleToolPage slug="average-grade-calculator" />} />
              <Route path="/weighted-gpa-calculator" element={<CompGpaToolPage slug="weighted-gpa-calculator" />} />
              <Route path="/semester-gpa-calculator" element={<CompGpaToolPage slug="semester-gpa-calculator" />} />
              <Route path="/cumulative-gpa-calculator" element={<CompGpaToolPage slug="cumulative-gpa-calculator" />} />
              <Route path="/for-schools" element={<CompGapToolPage slug="for-schools" />} />
              <Route path="/blog" element={<CompBlogToolPage slug="blog" />} />
              <Route path="/blog/how-to-grade-30-tests-in-15-minutes" element={<CompBlogToolPage slug="blog/how-to-grade-30-tests-in-15-minutes" />} />
              <Route path="/blog/when-to-curve-grades" element={<CompBlogToolPage slug="blog/when-to-curve-grades" />} />
              <Route path="/blog/grading-systems-explained" element={<CompBlogToolPage slug="blog/grading-systems-explained" />} />
              <Route path="/blog/high-school-vs-college-gpa" element={<CompBlogToolPage slug="blog/high-school-vs-college-gpa" />} />
              <Route path="/blog/easy-grade-calculator-guide" element={<CompBlogToolPage slug="blog/easy-grade-calculator-guide" />} />
              <Route path="/blog/gpa-scale-explained" element={<CompBlogToolPage slug="blog/gpa-scale-explained" />} />
              <Route path="/blog/what-is-a-good-gpa" element={<CompBlogToolPage slug="blog/what-is-a-good-gpa" />} />
              <Route path="/blog/how-to-raise-your-gpa" element={<CompBlogToolPage slug="blog/how-to-raise-your-gpa" />} />
              <Route path="/blog/percentage-to-letter-grade-guide" element={<CompBlogToolPage slug="blog/percentage-to-letter-grade-guide" />} />
              <Route path="/blog/how-final-exams-affect-your-grade" element={<CompBlogToolPage slug="blog/how-final-exams-affect-your-grade" />} />
              <Route path="/blog/how-grade-curving-works" element={<CompBlogToolPage slug="blog/how-grade-curving-works" />} />
              <Route path="/blog/how-to-calculate-grades-in-canvas" element={<CompBlogToolPage slug="blog/how-to-calculate-grades-in-canvas" />} />
              <Route path="/blog/how-to-calculate-grades-in-google-classroom" element={<CompBlogToolPage slug="blog/how-to-calculate-grades-in-google-classroom" />} />
              <Route path="/blog/how-to-calculate-grades-in-blackboard" element={<CompBlogToolPage slug="blog/how-to-calculate-grades-in-blackboard" />} />
              <Route path="/blog/how-to-calculate-grades-in-moodle" element={<CompBlogToolPage slug="blog/how-to-calculate-grades-in-moodle" />} />
              <Route path="/blog/how-to-calculate-grades-in-schoology" element={<CompBlogToolPage slug="blog/how-to-calculate-grades-in-schoology" />} />
              <Route path="/blog/late-work-policies-explained" element={<CompBlogToolPage slug="blog/late-work-policies-explained" />} />
              <Route path="/blog/how-to-calculate-cgpa-from-sgpa" element={<CompBlogToolPage slug="blog/how-to-calculate-cgpa-from-sgpa" />} />
              <Route path="/blog/how-to-calculate-percentage-from-marks" element={<CompBlogToolPage slug="blog/how-to-calculate-percentage-from-marks" />} />
              <Route path="/blog/how-to-calculate-sgpa" element={<CompBlogToolPage slug="blog/how-to-calculate-sgpa" />} />
              <Route path="/blog/converting-cgpa-to-percentage" element={<CompBlogToolPage slug="blog/converting-cgpa-to-percentage" />} />
              <Route path="/blog/cgpa-to-percentage-conversion-guide" element={<CompBlogToolPage slug="blog/cgpa-to-percentage-conversion-guide" />} />
              <Route path="/blog/gpa-to-cgpa" element={<CompBlogToolPage slug="blog/gpa-to-cgpa" />} />
              <Route path="/blog/sgpa-to-cgpa-conversion" element={<CompBlogToolPage slug="blog/sgpa-to-cgpa-conversion" />} />
              <Route path="/blog/what-is-cgpa" element={<CompBlogToolPage slug="blog/what-is-cgpa" />} />
              <Route path="/blog/how-to-improve-cgpa" element={<CompBlogToolPage slug="blog/how-to-improve-cgpa" />} />
              <Route path="/how-we-verify-calculations" element={<CompBlogToolPage slug="how-we-verify-calculations" />} />
              <Route path="/editorial-policy" element={<CompBlogToolPage slug="editorial-policy" />} />
              <Route path="/gpa-to-letter-grade" element={<CompGpaToolPage slug="gpa-to-letter-grade" />} />
              <Route path="/letter-grade-to-gpa" element={<CompGpaToolPage slug="letter-grade-to-gpa" />} />
              <Route path="/high-school-gpa-calculator" element={<CompGpaToolPage slug="high-school-gpa-calculator" />} />
              <Route path="/college-gpa-calculator" element={<CompGpaToolPage slug="college-gpa-calculator" />} />
              <Route path="/final-grade-planner" element={<CompGpaToolPage slug="final-grade-planner" />} />
              <Route path="/what-if-grade-calculator" element={<CompWhatIfToolPage slug="what-if-grade-calculator" />} />
              <Route path="/extra-credit-calculator" element={<CompWhatIfToolPage slug="extra-credit-calculator" />} />
              <Route path="/drop-lowest-score-calculator" element={<CompWhatIfToolPage slug="drop-lowest-score-calculator" />} />
              <Route path="/zero-impact-calculator" element={<CompWhatIfToolPage slug="zero-impact-calculator" />} />
              <Route path="/points-needed-for-an-a-calculator" element={<CompWhatIfToolPage slug="points-needed-for-an-a-calculator" />} />
              <Route path="/semester-grade-calculator" element={<CompWhatIfToolPage slug="semester-grade-calculator" />} />
              <Route path="/gcf-calculator" element={<CompMathToolPage slug="gcf-calculator" />} />
              <Route path="/pythagorean-theorem-calculator" element={<CompMathToolPage slug="pythagorean-theorem-calculator" />} />
              <Route path="/mean-median-mode-calculator" element={<CompMathToolPage slug="mean-median-mode-calculator" />} />
              <Route path="/heloc-calculator" element={<CompFinanceToolPage slug="heloc-calculator" />} />
              <Route path="/texas-paycheck-calculator" element={<CompFinanceToolPage slug="texas-paycheck-calculator" />} />
              <Route path="/future-value-calculator" element={<CompFinanceToolPage slug="future-value-calculator" />} />
              <Route path="/rubric-calculator" element={<CompTeacherToolPage slug="rubric-calculator" />} />
              <Route path="/standards-based-grading-calculator" element={<CompTeacherToolPage slug="standards-based-grading-calculator" />} />
              <Route path="/late-penalty-calculator" element={<CompTeacherToolPage slug="late-penalty-calculator" />} />
              <Route path="/class-average-calculator" element={<CompTeacherToolPage slug="class-average-calculator" />} />
              <Route path="/target-gpa-calculator" element={<CompGapToolPage slug="target-gpa-calculator" />} />
              <Route path="/quiz-grade-calculator" element={<CompGapToolPage slug="quiz-grade-calculator" />} />
              <Route path="/assignment-grade-calculator" element={<CompGapToolPage slug="assignment-grade-calculator" />} />
              <Route path="/points-grade-calculator" element={<CompGapToolPage slug="points-grade-calculator" />} />
              <Route path="/category-grade-calculator" element={<CompGapToolPage slug="category-grade-calculator" />} />
              <Route path="/gpa-converter" element={<CompGapToolPage slug="gpa-converter" />} />
              <Route path="/ib-score-to-gpa-converter" element={<CompCgpaToolPage slug="ib-score-to-gpa-converter" />} />
              <Route path="/cgpa-to-percentage/hec-pakistan" element={<CompCgpaToolPage slug="cgpa-to-percentage/hec-pakistan" />} />
              <Route path="/cgpa-to-percentage/:uni" element={<CgpaUniversityRoute ToolPage={CompCgpaToolPage} />} />
              <Route path="/weighted-vs-unweighted-gpa" element={<CompGpaToolPage slug="weighted-vs-unweighted-gpa" />} />
              <Route path="/how-many-questions-can-i-miss" element={<CompGpaToolPage slug="how-many-questions-can-i-miss" />} />
              <Route path="/grading-scale" element={<CompScaleToolPage slug="grading-scale" />} />
              <Route path="/grading-scale/:size" element={<GradingScaleRoute ToolPage={CompScaleToolPage} />} />

              {/* Legacy and alias URLs. Generated from the SAME table as the build-time redirect stubs. */}
              {Object.entries(LEGACY_REDIRECTS).map(([from, to]) => (
                <Route key={from} path={from} element={<Navigate to={to} replace />} />
              ))}
              <Route path="/easy-grade-calculator/:slug" element={<Navigate to="/grade-calculator/" replace />} />
              <Route path="/calculator/:slug" element={<Navigate to="/grade-calculator/" replace />} />

              {/* Fallback for unknown routes: render true 404 page, never home shell */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            {!isEmbed && <PageExtras pathname={location.pathname} />}
          </Suspense>
        </div>
      </main>
      {!isEmbed && <UpdatePrompt />}
      {!isEmbed && <CookieConsent />}

      {!isEmbed && (
      <Footer
        activeTool={activeTool}
        onSelectTool={handleSelectTool}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        setToast={setToastMessage}
      />
      )}

      {isCommandPaletteOpen && (
        <Suspense fallback={null}>
          <LazyPalette
            isOpen={isCommandPaletteOpen}
            onClose={() => setIsCommandPaletteOpen(false)}
            activeTool={activeTool}
            onSelectTool={handleSelectTool}
            setToast={setToastMessage}
          />
        </Suspense>
      )}

      <Toast message={toastMessage} />
    </div>
  );
}

/**
 * Resolves the client application router basename dynamically,
 * ensuring seamless routing both on root domains and GitHub Pages subpaths.
 */
export function getClientBasename(): string {
  if (typeof window === 'undefined') return '';
  const viteBase = typeof import.meta !== 'undefined' && import.meta?.env?.BASE_URL;
  if (viteBase && viteBase !== '/' && viteBase !== './') {
    return viteBase.replace(/\/+$/, '');
  }
  // Auto-detect GitHub Pages repository subpath: e.g. /Easy-Grade-Tool
  if (window.location.hostname.endsWith('github.io')) {
    const parts = window.location.pathname.split('/').filter(Boolean);
    if (parts.length > 0 && !parts[0].includes('.')) {
      return `/${parts[0]}`;
    }
  }
  return '';
}

export interface AppProps {
  initialUrl?: string;
  syncComponents?: AppSyncComponents;
}

export default function App({ initialUrl, syncComponents }: AppProps) {
  const isServer = typeof window === 'undefined' || !!initialUrl;
  const basename = getClientBasename();

  const RouterWrapper = isServer
    ? ({ children }: { children: React.ReactNode }) => (
        <MemoryRouter initialEntries={[initialUrl || '/']}>{children}</MemoryRouter>
      )
    : ({ children }: { children: React.ReactNode }) => (
        <BrowserRouter basename={basename}>{children}</BrowserRouter>
      );

  return (
    <HelmetProvider>
      <RouterWrapper>
        <ThemeProvider>
          <AppMain syncComponents={syncComponents} />
        </ThemeProvider>
      </RouterWrapper>
    </HelmetProvider>
  );
}
