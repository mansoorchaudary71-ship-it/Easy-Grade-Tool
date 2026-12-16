import React, { useState, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from './SlashLink';
import { Plus, X, RotateCcw, Target, Download, Printer, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { gradeTone } from '../utils/gradeTone';
import { SegmentedControl } from './ui/SegmentedControl';
import { ToolHeading } from './ToolHeading';
import { PageByline } from './PageByline';
import { SEO } from './SEO';
import { AssessmentItem, CalculationMode, GradingScaleType } from '../types';
import { INITIAL_ASSESSMENTS } from '../data/constants';
import { QuickGrader } from './QuickGrader';
import { calculateMultiAssessmentGrade } from '../utils/gradeCalculations';
import { solveFinalExam } from '../utils/finalExam';
import { parseStrictNumber } from '../utils/academicMath';
import { GradeVisualProgressBar } from './GradeVisualProgressBar';
import { AmbientAura } from './AmbientAura';
import { triggerHapticFeedback, DEFAULT_HAPTIC_DURATION } from '../utils/haptics';
import { SEO_HOME, SEO_ROUTES } from '../data/seoConfig';
import { EducationalGuide } from './EducationalGuide';
import { HomeSections } from './HomeSections';
import { ToolDownloadButtons } from './ToolDownloadButtons';
import { GRADING_SCALE_SIZES, gradingScalePath } from '../data/gradingScaleSizes';

export interface GradeCalculatorProps {
  setToast: (msg: string) => void;
  /** Opens the command palette. Wired from App so the homepage escape hatch can search every tool. */
  onOpenCommandPalette?: () => void;
  initialItems?: AssessmentItem[];
  initialMode?: CalculationMode;
  initialScale?: GradingScaleType;
  initialCourseName?: string;
  /** Target-final simulator defaults (final-exam page passes its solver's 90 / 25 so both tools agree). */
  initialTargetGrade?: string;
  initialFinalWeight?: string;
  hideHeading?: boolean;
  /**
   * Set when a parent already renders <SEO> for this page. On / and /grade-calculator this component
   * is the single SEO owner (SEOHead skips those routes), so it stays false there.
   */
  hideSeo?: boolean;
}

/* UI overhaul 2026-11-30: pure-white high-contrast inputs in rounded
   containers (1px #c1cbdb edge, Coursera-blue focus ring) — replaces the
   old grey #F0F2F5 fill. Calculator logic untouched. */
const ROW_INPUT =
  'w-full min-h-[48px] bg-white border-2 border-[#c1cbdb] text-stone-900 rounded-full px-4 py-3 focus:bg-white focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/30 transition-all font-bold text-base sm:text-sm font-mono text-center placeholder:text-slate-500 ';
const ROW_LABEL = 'block sm:hidden text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1 text-center';
const BTN_SOLID =
  'bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold shadow-sm px-6 py-3 min-h-[48px] transition-all inline-flex items-center justify-center gap-2 text-sm cursor-pointer active:scale-95';
const BTN_SOFT =
  'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50 rounded-full font-semibold shadow-sm text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors py-3 px-5 min-h-[48px] active:scale-95';
const REMOVE_BTN =
  'w-12 h-12 min-w-[48px] min-h-[48px] rounded-2xl text-slate-600 hover:text-rose-700 bg-slate-100/90 hover:bg-rose-50 border border-slate-200/70 transition-colors flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';

/** Semantic grade colours (A/B green, C amber, D/F rose). Shared with the Quick Chart; see utils/gradeTone.ts. */
const letterTone = (letter: string) => `${gradeTone(letter).surface} border`;
const letterBadge = (letter: string) => `${gradeTone(letter).badge} border`;

const fmt1 = (v: number) => String(Math.round(v * 10) / 10);

/**
 * Mini final-exam planner embedded in the home banner (Intercom pattern:
 * a calculator as marketing content, not just a link to one). It reuses the
 * verified solveFinalExam maths — including its honest "unreachable" case —
 * and links to the full final-exam calculator for the detailed version.
 * Prefilled with an example so the banner answers on first paint; every
 * field is editable. Server-render safe (plain useState defaults).
 */
const HomeFinalPlanner: React.FC = () => {
  const [current, setCurrent] = useState('84');
  const [weight, setWeight] = useState('30');
  const [target, setTarget] = useState('85');
  const result = useMemo(
    () => solveFinalExam({ current, target, weight }),
    [current, target, weight],
  );
  return (
    <div className="nova2-planner print:hidden" aria-label="What do I need on the final exam?">
      <p className="nova2-planner-title">What do I need on the final? Try it here:</p>
      <div className="nova2-planner-fields">
        <div className="nova2-planner-field">
          <label htmlFor="nova2-current">Current grade (%)</label>
          <input id="nova2-current" type="number" inputMode="decimal" min={0} max={200} value={current} onChange={(e) => setCurrent(e.target.value)} />
        </div>
        <div className="nova2-planner-field">
          <label htmlFor="nova2-weight">Final exam weight (%)</label>
          <input id="nova2-weight" type="number" inputMode="decimal" min={0} max={100} value={weight} onChange={(e) => setWeight(e.target.value)} />
        </div>
        <div className="nova2-planner-field">
          <label htmlFor="nova2-target">Grade you want (%)</label>
          <input id="nova2-target" type="number" inputMode="decimal" min={0} max={200} value={target} onChange={(e) => setTarget(e.target.value)} />
        </div>
      </div>
      <p className="nova2-planner-result" role="status">
        {result.status === 'invalid' && (result.errors[0] ?? 'Enter all three numbers.')}
        {result.status === 'secured' && (<>Already there — even a 0 on the final keeps you at or above <strong>{fmt1(Number(target))}%</strong>.</>)}
        {result.status === 'unreachable' && (<><span className="warn">Not possible, honestly:</span> even 100% on the final only reaches <strong>{fmt1(result.maxPossible)}%</strong>. Lower the target, or raise your current grade first.</>)}
        {result.status === 'ok' && (<>You need <strong>{fmt1(result.required)}%</strong> on the final to finish at {fmt1(Number(target))}%.</>)}
        {' '}
        <Link to="/final-exam-grade-calculator/" className="font-bold no-underline hover:underline">Open the full planner →</Link>
      </p>
    </div>
  );
};

export const GradeCalculator: React.FC<GradeCalculatorProps> = ({
  setToast,
  onOpenCommandPalette,
  initialItems,
  initialMode,
  initialScale = 'standard',
  initialCourseName,
  initialTargetGrade,
  initialFinalWeight,
  hideHeading = false,
  hideSeo = false,
}) => {
  const location = useLocation();
  const isWeightedRoute = location.pathname.replace(/\/+$/, '') === '/grade-calculator';
  const activeSeo = isWeightedRoute ? SEO_ROUTES.quick : SEO_HOME;
  const isHomeRoute = location.pathname.replace(/\/+$/, '') === '';

  // Quick Grade (/) and Weighted Grade (/grade-calculator) are separate tools; the view is derived from the route.
  const calcTab: 'quick-chart' | 'calculator' =
    initialMode === 'points' || initialMode === 'weighted' || isWeightedRoute ? 'calculator' : 'quick-chart';

  const [mode, setMode] = useState<'weighted' | 'points'>(() => (initialMode === 'points' ? 'points' : 'weighted'));
  const [scaleType, setScaleType] = useState<GradingScaleType>(initialScale);
  const [courseName] = useState<string>(initialCourseName || '');
  const [targetGrade, setTargetGrade] = useState<string>(initialTargetGrade ?? '90');
  const [finalWeight, setFinalWeight] = useState<string>(initialFinalWeight ?? '20');

  const [items, setItems] = useState<AssessmentItem[]>(() => {
    if (initialItems && initialItems.length > 0) return initialItems;
    return INITIAL_ASSESSMENTS;
  });

  // Unique, monotonic row ids. Date.now() could repeat when two taps land in the same millisecond.
  const nextId = useRef<number>(
    Math.max(0, ...(initialItems && initialItems.length > 0 ? initialItems : INITIAL_ASSESSMENTS).map((i) => i.id)) + 1
  );

  const handleUpdateItem = (id: number, field: keyof AssessmentItem, val: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: val } : item)));
  };

  const handleAddItem = () => {
    triggerHapticFeedback(DEFAULT_HAPTIC_DURATION);
    const newItem: AssessmentItem = {
      id: nextId.current++,
      name: '',
      score: '',
      max: '100',
      weight: mode === 'weighted' ? '20' : '0',
    };
    setItems((prev) => [...prev, newItem]);
    setToast?.('New grade row added');
  };

  const handleRemoveItem = (id: number) => {
    triggerHapticFeedback(DEFAULT_HAPTIC_DURATION);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    triggerHapticFeedback(DEFAULT_HAPTIC_DURATION);
    setItems(INITIAL_ASSESSMENTS);
    nextId.current = Math.max(nextId.current, Math.max(0, ...INITIAL_ASSESSMENTS.map((i) => i.id)) + 1);
    setToast?.('Reset to sample assessments');
  };

  /* UI overhaul 2026-11-30: one-click Copy Result — copies the live result
     as plain text ("Current grade: 89.5% (Grade B)"). Clipboard API with a
     textarea fallback; click-only, so prerender/SSR are unaffected. */
  const handleCopyResult = async () => {
    if (!hasResult) return;
    const text = `Current grade: ${gradeResult.formattedPercentage}% (Grade ${gradeResult.letterGrade})`;
    try {
      await navigator.clipboard.writeText(text);
      setToast?.('Result copied');
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setToast?.('Result copied');
      } catch {
        setToast?.('Could not copy the result.');
      }
    }
  };

  const gradeResult = useMemo(
    () =>
      calculateMultiAssessmentGrade(items, mode, {
        scale: scaleType === 'plus' ? 'plus-minus' : 'standard',
        decimalPrecision: 1,
      }),
    [items, mode, scaleType]
  );

  const hasResult = gradeResult.validItemCount > 0;
  const issueById = useMemo(() => {
    const map = new Map<number | string, string>();
    gradeResult.issues.forEach((i) => map.set(i.id, i.message));
    return map;
  }, [gradeResult.issues]);
  const countedIds = useMemo(() => {
    const ids = new Set<number>();
    items.forEach((it) => {
      if (it.score.trim() !== '' && !issueById.has(it.id)) ids.add(it.id);
    });
    return ids;
  }, [items, issueById]);

  // Target final exam simulator: always the EXACT current grade, never the rounded display value.
  const targetSimulation = useMemo(() => {
    if (!hasResult) return null;
    return solveFinalExam({ current: gradeResult.rawPercentage, target: targetGrade, weight: finalWeight });
  }, [hasResult, gradeResult.rawPercentage, targetGrade, finalWeight]);

  const weightsTotal = Math.round(gradeResult.totalWeight * 100) / 100;
  const ignoredCount = gradeResult.issues.length + gradeResult.blankRowCount;

  /* Home simplify 2026-12-15: one clear heading, one-line purpose and three
     secondary links above the tool. The final-exam planner, byline and all
     SEO sections moved below the chart (content preserved, just lower). */
  const isHero = calcTab === 'quick-chart' && isHomeRoute;
  const bannerChildren = isHero ? (
    <nav className="home-hero-links" aria-label="Other popular calculators">
      <span className="home-hero-links-label">Also:</span>
      <Link to="/grade-calculator/" className="home-hero-link">Weighted grade calculator</Link>
      <Link to="/gpa-calculator/" className="home-hero-link">GPA calculator</Link>
      <Link to="/final-exam-grade-calculator/" className="home-hero-link">Final exam calculator</Link>
    </nav>
  ) : null;
  const heading = (
    <ToolHeading
      badge={calcTab === 'quick-chart' ? 'Quick Grade' : 'Grade Calculator'}
      title={calcTab === 'quick-chart' ? 'EZ Grader Chart & Easy Grade Calculator' : 'Grade Calculator'}
      description={
        calcTab === 'quick-chart'
          ? 'Easy grade calculator and EZ grader chart online: enter the number of questions to see the percentage and letter grade for every number of wrong answers, then print the chart or save it as a PDF.'
          : 'Work out your course grade from weighted categories or total points: enter each score with its weight to see your current percentage, letter grade and what you need on the final.'
      }
      hideSteps={isHero}
    >
      {bannerChildren}
    </ToolHeading>
  );

  return (
    <>
      {!hideSeo && (
        <SEO
          title={activeSeo.title}
          description={activeSeo.description}
          canonicalUrl={activeSeo.canonicalUrl}
          ogImage={activeSeo.ogImagePlaceholder}
          applicationCategory={activeSeo.applicationCategory}
          featureList={activeSeo.featureList}
          name={isWeightedRoute ? 'Grade Calculator' : 'Easy Grade Calculator & Quick Grade Chart'}
          breadcrumbLabel={isWeightedRoute ? 'Grade Calculator' : 'Quick Grade Calculator'}
        />
      )}

      {!hideHeading && (isHero ? (
        <section className="hero3" aria-label="EZ Grader Chart and Easy Grade Calculator">
          <div className="hero3-copy">
            <span className="hero3-badge"><span className="hero3-dot" />EZ Grader Chart</span>
            <h1 className="hero3-h1">Grade a whole test<br />in <em>seconds.</em></h1>
            <p className="hero3-sub">Type the total questions — every score and letter grade appears instantly.</p>
            <p className="sr-only">Easy grade calculator and EZ grader chart online: enter the number of questions to see the percentage and letter grade for every number of wrong answers, then print the chart or save it as a PDF.</p>
            <form className="hero3-pill" onSubmit={(e) => { e.preventDefault(); const v = (e.currentTarget.elements.namedItem('hero-questions') as HTMLInputElement)?.value || '20'; window.dispatchEvent(new CustomEvent('egt:set-questions', { detail: v })); document.getElementById('panel-quick-chart')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
              <label htmlFor="hero-questions">Questions</label>
              <input id="hero-questions" name="hero-questions" type="number" min={1} max={1000} defaultValue={20} inputMode="numeric" aria-label="Number of questions" />
              <button type="submit">Grade it</button>
            </form>
            <div className="hero3-trust">
              <div><strong>116</strong><small>Free pages</small></div>
              <div><strong>0</strong><small>Sign-up</small></div>
              <div><strong>100%</strong><small>In browser</small></div>
            </div>
          </div>
          <div className="hero3-scene" aria-hidden="true">
            <div className="hero3-floor" />
            <div className="hero3-back" />
            <div className="hero3-chart">
              <p>20 questions · sample</p>
              <div className="hero3-row hot"><span>0 wrong · 100%</span><b className="ga">A+</b></div>
              <div className="hero3-row"><span>2 wrong · 90%</span><b className="ga">A</b></div>
              <div className="hero3-row"><span>4 wrong · 80%</span><b className="gb">B</b></div>
              <div className="hero3-row"><span>6 wrong · 70%</span><b className="gc">C</b></div>
              <div className="hero3-row"><span>8 wrong · 60%</span><b className="gd">D</b></div>
            </div>
            <div className="hero3-cube c1">A+<small>100%</small></div>
            <div className="hero3-cube c2">90%<small>A grade</small></div>
            <div className="hero3-cube c3">GPA<small>4.0</small></div>
          </div>
        </section>
      ) : heading)}

      {!hideHeading && !isHomeRoute && (
        <PageByline
          path="/grade-calculator/"
          className="max-w-4xl text-sm text-slate-500 mb-6 m-0"
        />
      )}


      {calcTab === 'quick-chart' ? (
        <div id="panel-quick-chart" className="w-full max-w-full pt-1">
          <QuickGrader setToast={setToast} />
          {!hideSeo && <div className="mt-6"><ToolDownloadButtons title="Grade Calculator" /></div>}
          <nav aria-label="Grading scale charts by test size" className="mt-8 rounded-[28px] bg-white border border-white/80 p-5 sm:p-6 print:hidden">
            <h2 className="text-lg font-bold text-slate-800 m-0">Ready-made grading scale charts</h2>
            <p className="text-sm text-slate-700 mt-1 mb-4">Pick your test size for the percentage and letter grade of every score.</p>
            <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
              {GRADING_SCALE_SIZES.map((n) => (
                <li key={n}>
                  <Link
                    to={gradingScalePath(n)}
                    className="inline-flex items-center justify-center min-h-[48px] min-w-[48px] px-4 rounded-full border border-stone-200 bg-white text-sm font-semibold text-stone-800 hover:border-teal-600 no-underline"
                  >
                    {n}
                    <span className="sr-only">-question grading scale</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/grading-scale/" className="inline-flex items-center min-h-[48px] px-4 rounded-full text-sm font-bold text-teal-800 hover:underline no-underline">
                  All charts &rarr;
                </Link>
              </li>
            </ul>
          </nav>
          {isHomeRoute && (
            <>
              <section aria-label="What do I need on the final exam?" className="home-final-planner print:hidden">
                <HomeFinalPlanner />
              </section>
              <PageByline path="/" className="max-w-4xl text-sm text-slate-500 mt-8 m-0" />
              <HomeSections onOpenCommandPalette={onOpenCommandPalette} />
            </>
          )}
        </div>
      ) : (
        <div
          id="panel-calculator"
          data-print-area
          data-print-title="Weighted Grade Report"
          className="relative tool-layout font-sans pt-1 focus:outline-none"
        >
          <AmbientAura />

          {/* Left: assessments */}
          <section aria-label="Assessments Table" className="bg-white rounded-[32px] border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative p-6 sm:p-8 space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/60 ">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-1">Assessments</span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight m-0">
                  {courseName ? courseName : 'Weighted & Points Calculator'}
                </h2>
                <p className="text-slate-700 font-medium text-sm mt-1 m-0">
                  Add assignments, quizzes, and exams to calculate your current standing. Leave the score empty for work that is not graded yet.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <SegmentedControl
                  ariaLabel="Grading scale"
                  value={scaleType}
                  onChange={(v) => setScaleType(v)}
                  options={[
                    { value: 'standard', label: 'A–F', onSelect: () => { triggerHapticFeedback(DEFAULT_HAPTIC_DURATION); setToast?.('Grading scale: Standard (A–F)'); } },
                    { value: 'plus', label: '+/−', ariaLabel: 'Plus and minus grading', onSelect: () => { triggerHapticFeedback(DEFAULT_HAPTIC_DURATION); setToast?.('Grading scale: Plus/Minus'); } },
                  ]}
                />

                <SegmentedControl
                  ariaLabel="Calculation mode"
                  value={mode}
                  onChange={(v) => setMode(v)}
                  options={[
                    { value: 'weighted', label: 'Weighted (%)', onSelect: () => { triggerHapticFeedback(DEFAULT_HAPTIC_DURATION); setToast?.('Switched to Weighted grading'); } },
                    { value: 'points', label: 'Points', onSelect: () => { triggerHapticFeedback(DEFAULT_HAPTIC_DURATION); setToast?.('Switched to Points-based grading'); } },
                  ]}
                />
              </div>
            </div>

            {/* Desktop column headers */}
            <div className="hidden sm:grid grid-cols-12 gap-2 text-xs font-semibold tracking-wider text-slate-700 uppercase px-1">
              <span className={mode === 'weighted' ? 'col-span-5' : 'col-span-6'}>Assignment</span>
              <span className="col-span-2 text-center">Score</span>
              <span className="col-span-2 text-center">Out Of</span>
              {mode === 'weighted' && <span className="col-span-2 text-center">Weight %</span>}
              <span className="col-span-1" />
            </div>

            {/* Rows. Padding keeps the focus ring visible inside the clipping box. */}
            <div className="space-y-3 sm:space-y-2.5 overflow-x-auto p-1 -m-1">
              <AnimatePresence initial={false}>
                {items.map((item, index) => {
                  const rowName = item.name.trim() || `Row ${index + 1}`;
                  const issue = issueById.get(item.id);
                  const ignored = item.score.trim() === '';
                  return (
                    <motion.div
                      key={item.id}
                      layout="position"
                      initial={{ opacity: 0, x: -18, y: -4 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      exit={{ opacity: 0, x: 18, height: 0, overflow: 'hidden', transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="bg-white/80 sm:bg-transparent border border-slate-200/90 sm:border-0 rounded-2xl sm:rounded-none p-3.5 sm:p-0 shadow-xs sm:shadow-none sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center sm:py-1 space-y-2.5 sm:space-y-0"
                    >
                      <div className={mode === 'weighted' ? 'sm:col-span-5' : 'sm:col-span-6'}>
                        <div className="flex items-end gap-2">
                          <div className="flex-1 min-w-0">
                            <label htmlFor={`assess-name-${item.id}`} className="block sm:hidden text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                              Assignment
                            </label>
                            <input
                              aria-label={`Assignment name, row ${index + 1}`}
                              placeholder="e.g. Midterm Exam"
                              id={`assess-name-${item.id}`}
                              type="text"
                              enterKeyHint="next"
                              className="w-full min-h-[48px] bg-white border-2 border-[#c1cbdb] text-stone-900 rounded-full px-5 py-3 focus:bg-white focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/30 transition-all font-bold text-base sm:text-sm placeholder:text-slate-500 "
                              value={item.name}
                              onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                            />
                          </div>
                          <div className="sm:hidden flex-shrink-0">
                            <button
                              type="button"
                              className={REMOVE_BTN}
                              aria-label={`Remove ${rowName}`}
                              disabled={items.length <= 1}
                              onClick={() => handleRemoveItem(item.id)}
                            >
                              <X className="w-5 h-5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className={`grid ${mode === 'weighted' ? 'grid-cols-3' : 'grid-cols-2'} gap-2 sm:contents`}>
                        <div className="sm:col-span-2">
                          <label htmlFor={`assess-score-${item.id}`} className={ROW_LABEL}>Score</label>
                          <input
                            aria-label={`Score earned, ${rowName}`}
                            placeholder="85"
                            id={`assess-score-${item.id}`}
                            type="text"
                            inputMode="decimal"
                            enterKeyHint="next"
                            aria-invalid={issue ? true : undefined}
                            className={ROW_INPUT}
                            value={item.score}
                            onChange={(e) => handleUpdateItem(item.id, 'score', e.target.value)}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor={`assess-max-${item.id}`} className={ROW_LABEL}>Out Of</label>
                          <input
                            aria-label={`Total possible points, ${rowName}`}
                            placeholder="100"
                            id={`assess-max-${item.id}`}
                            type="text"
                            inputMode="decimal"
                            enterKeyHint="next"
                            aria-invalid={issue ? true : undefined}
                            className={ROW_INPUT}
                            value={item.max}
                            onChange={(e) => handleUpdateItem(item.id, 'max', e.target.value)}
                          />
                        </div>
                        {mode === 'weighted' && (
                          <div className="sm:col-span-2">
                            <label htmlFor={`assess-weight-${item.id}`} className={ROW_LABEL}>Weight %</label>
                            <input
                              aria-label={`Category weight percentage, ${rowName}`}
                              placeholder="20"
                              id={`assess-weight-${item.id}`}
                              type="text"
                              inputMode="decimal"
                              enterKeyHint="done"
                              aria-invalid={issue ? true : undefined}
                              className={ROW_INPUT}
                              value={item.weight}
                              onChange={(e) => handleUpdateItem(item.id, 'weight', e.target.value)}
                            />
                          </div>
                        )}
                      </div>

                      <div className="hidden sm:flex sm:col-span-1 justify-center">
                        <button
                          type="button"
                          className={REMOVE_BTN}
                          aria-label={`Remove ${rowName}`}
                          disabled={items.length <= 1}
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          <X className="w-5 h-5" aria-hidden="true" />
                        </button>
                      </div>

                      {(issue || ignored) && (
                        <p className={`sm:col-span-12 text-sm m-0 ${issue ? 'text-rose-700 font-semibold' : 'text-slate-600 '}`} role={issue ? 'alert' : undefined}>
                          {issue || `${rowName} is not counted yet because the score is empty.`}
                        </p>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {mode === 'weighted' && hasResult && (
              <p className={`text-sm m-0 font-medium ${weightsTotal === 100 ? 'text-emerald-800 ' : 'text-amber-800 '}`}>
                Weights total {weightsTotal}%.{' '}
                {weightsTotal === 100
                  ? 'Your weights add up to 100%.'
                  : 'They do not add up to 100%, so the result is scaled to the weights you entered.'}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button type="button" className={BTN_SOLID} onClick={handleAddItem}>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add grade row</span>
              </button>
              <button type="button" className={BTN_SOFT} onClick={handleReset}>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset rows</span>
              </button>
            </div>
          </section>

          {/* Right: results and target simulator */}
          <section aria-label="Grade Results and Target Calculator" className="result-panel bg-white rounded-[32px] border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className={`${hasResult ? letterTone(gradeResult.letterGrade) : 'bg-stone-100 border border-stone-200/60 '} rounded-[24px] p-4 space-y-3`}>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 block">Current Grade</span>

                {/* The only live region in the results: one short line. */}
                <div
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className="bg-white border border-stone-100 rounded-xl px-3.5 py-2.5 shadow-sm flex items-center justify-between gap-3"
                >
                  {hasResult ? (
                    <>
                      <div className={`text-5xl sm:text-6xl font-extrabold leading-none font-mono tracking-tight tabular-nums ${gradeTone(gradeResult.letterGrade).text}`}>
                        {gradeResult.formattedPercentage}%
                      </div>
                      <span className={`inline-flex items-center gap-1.5 text-base sm:text-lg font-bold font-mono px-4 py-2 rounded-full ${letterBadge(gradeResult.letterGrade)}`}>
                        Grade {gradeResult.letterGrade}
                      </span>
                    </>
                  ) : (
                    <p className="m-0 text-sm font-semibold text-slate-700 ">Enter at least one score to see your grade.</p>
                  )}
                </div>

                {hasResult && (
                  <div className="bg-white border border-stone-100 rounded-xl p-3 shadow-sm">
                    <GradeVisualProgressBar percent={Math.min(100, gradeResult.percentage)} letter={gradeResult.letterGrade} />
                    <p className="text-sm text-slate-700 font-medium mt-2 m-0 text-center sm:text-left">
                      Based on {gradeResult.validItemCount} counted row{gradeResult.validItemCount === 1 ? '' : 's'} ({mode === 'weighted' ? 'weighted' : 'points-based'}).
                      {ignoredCount > 0 ? ` ${ignoredCount} row${ignoredCount === 1 ? ' is' : 's are'} not counted.` : ''}
                    </p>
                  </div>
                )}
              </div>

              {/* Target Final Exam Simulator */}
              <div className="bg-white rounded-[24px] border border-stone-200/80 shadow-sm p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-700 " aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 ">Target Final Exam Simulator</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="target-grade-input" className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-1">
                      Desired Grade (%)
                    </label>
                    <input
                      id="target-grade-input"
                      type="text"
                      inputMode="decimal"
                      enterKeyHint="next"
                      placeholder="90"
                      className="w-full min-h-[48px] bg-white border-2 border-[#c1cbdb] text-stone-900 rounded-full px-4 py-3 focus:bg-white focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/30 transition-all font-extrabold text-2xl text-center font-mono placeholder:text-slate-500"
                      value={targetGrade}
                      onChange={(e) => setTargetGrade(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="final-weight-input" className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-1">
                      Final Exam Weight (%)
                    </label>
                    <input
                      id="final-weight-input"
                      type="text"
                      inputMode="decimal"
                      enterKeyHint="done"
                      placeholder="20"
                      className="w-full min-h-[48px] bg-white border-2 border-[#c1cbdb] text-stone-900 rounded-full px-4 py-3 focus:bg-white focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/30 transition-all font-extrabold text-2xl text-center font-mono placeholder:text-slate-500"
                      value={finalWeight}
                      onChange={(e) => setFinalWeight(e.target.value)}
                    />
                  </div>
                </div>

                <div role="status" aria-live="polite" aria-atomic="true">
                  {!hasResult ? (
                    <p className="m-0 text-sm text-slate-700 ">Add at least one scored row first, then the simulator can work out what you need.</p>
                  ) : targetSimulation && targetSimulation.status === 'invalid' ? (
                    <ul className="m-0 pl-5 list-disc text-sm text-rose-700 ">
                      {targetSimulation.errors.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  ) : targetSimulation ? (
                    <div className="bg-[#f0f6ff] border border-[#bfd7ff] rounded-[24px] p-4 space-y-2">
                      <div className="bg-white border border-stone-100 rounded-xl px-3.5 py-2.5 shadow-sm flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-slate-700 ">Required on Final:</span>
                        <strong className="text-2xl font-extrabold text-teal-950 font-mono">
                          {targetSimulation.status === 'secured' ? '0%' : `${(Math.round(targetSimulation.required * 10) / 10).toFixed(1)}%`}
                        </strong>
                      </div>
                      <p className="text-sm text-slate-800 m-0 px-1">
                        {targetSimulation.status === 'secured'
                          ? 'Already secured: you reach this target even with 0% on the final.'
                          : targetSimulation.status === 'unreachable'
                          ? `Out of reach without extra credit: the most you can reach is ${targetSimulation.maxPossible.toFixed(1)}%.`
                          : 'Achievable on the final exam.'}
                      </p>
                    </div>
                  ) : null}
                </div>

                <div className="pt-1">
                  <Link
                    to="/final-exam-grade-calculator/"
                    className="inline-flex items-center min-h-[48px] gap-1.5 text-sm font-bold text-teal-800 hover:text-teal-900 hover:underline transition-colors"
                  >
                    <span>Need more detail? Open the Final Exam Grade Calculator &rarr;</span>
                  </Link>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex flex-wrap items-center gap-2 print:hidden">
                  <button
                    type="button"
                    onClick={() => {
                      triggerHapticFeedback(DEFAULT_HAPTIC_DURATION);
                      try {
                        window.print();
                      } catch {
                        setToast?.('Use Export PDF to save a printable report.');
                      }
                    }}
                    className={`flex-1 ${BTN_SOLID}`}
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    <span>Print Result</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Copy current grade result"
                    disabled={!hasResult}
                    onClick={handleCopyResult}
                    className={`${BTN_SOFT} disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Result</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Export grade report as PDF"
                    disabled={!hasResult}
                    onClick={async () => {
                      triggerHapticFeedback(DEFAULT_HAPTIC_DURATION);
                      try {
                        setToast?.('Generating PDF grade report...');
                        const { exportGradeReportPdf } = await import('../utils/pdfExport');
                        // Export exactly the rows the screen counted, so the PDF matches the on-screen result.
                        await exportGradeReportPdf({
                          courseName: courseName || 'Course Grade Report',
                          mode,
                          scale: scaleType,
                          percent: gradeResult.percentage,
                          letter: gradeResult.letterGrade,
                          targetGrade,
                          assessments: items
                            .filter((it) => countedIds.has(it.id))
                            .map((it) => ({
                              ...it,
                              scoreNum: parseStrictNumber(it.score) ?? 0,
                              maxNum: parseStrictNumber(it.max) ?? 1,
                              weightNum: parseStrictNumber(it.weight) ?? 0,
                              invalid: false,
                            })),
                        });
                        setToast?.('Grade report PDF downloaded!');
                      } catch {
                        setToast?.('Could not generate PDF report.');
                      }
                    }}
                    className={`${BTN_SOFT} disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Export PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {calcTab !== 'quick-chart' && !hideSeo && <div className="mt-6"><ToolDownloadButtons title="Grade Calculator" /></div>}
      {!hideSeo && <EducationalGuide activeTool="quick" />}
    </>
  );
};
