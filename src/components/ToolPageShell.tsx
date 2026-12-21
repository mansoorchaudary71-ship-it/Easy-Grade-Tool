import React from 'react';
import { ShieldCheck, ArrowRight, Calculator } from 'lucide-react';
import { Link } from './SlashLink';
import { ToolHeading } from './ToolHeading';
import { SEO } from './SEO';
import type { ToolPageEntry, ToolPageSection, ToolPageTable } from '../data/toolPageTypes';
import { toolPageCanonical } from '../data/toolPageFinalize';
import { renderRichText } from '../utils/richText';
import { OG_IMAGES } from '../data/seoConfig';
import { ACADEMIC_REVIEWER, CONTENT_REVIEWED_ON, SITE_OWNER } from '../data/siteIdentity';
import { FaqAccordion, PAGE_FAQ_HEADINGS } from './FaqAccordion';
import { FigureGallery } from './FigureGallery';
import { ToolDownloadButtons } from './ToolDownloadButtons';
import { getRegistryFigures } from '../data/pageFigures';

/**
 * Shared programmatic tool-page renderer (route-splitting tranche,
 * 2026-12-12). Formerly ToolPage.tsx, which imported every page's content
 * and every tool widget; now each lazy route group supplies its own entry,
 * widget and guide, so a page downloads only its group's code and content.
 * Markup is unchanged.
 */

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** Journey steps per tool page, worded distinctly per page so banner text stays
    unique across programmatic pages (CHK-08 uniqueness). */
const JOURNEY_STEPS: Record<string, { title: string; sub: string }[]> = {
  'test-grade-calculator': [
    { title: 'Enter total and wrong answers', sub: 'One test, any size.' },
    { title: 'See the percentage and letter grade', sub: 'Instant, for every score.' },
    { title: 'Print the chart or save as PDF', sub: 'Take it to class.' },
  ],
  'grade-curve-calculator': [
    { title: 'Enter your raw scores', sub: 'A list, or one score.' },
    { title: 'See the curved grades instantly', sub: 'Flat, scale-top, or root curve.' },
    { title: 'Print or save the curve', sub: 'Share it with your class.' },
  ],
  'letter-grade-calculator': [
    { title: 'Enter a percentage score', sub: 'Any value from 0 to 100.' },
    { title: 'See the matching letter grade', sub: 'Standard or plus/minus scale.' },
    { title: 'Use it straight in your gradebook', sub: 'No account, no wait.' },
  ],
  'average-grade-calculator': [
    { title: 'Enter your scores', sub: 'As many as you like.' },
    { title: 'See the average instantly', sub: 'Mean, median, and range.' },
    { title: 'Print or save the result', sub: 'Keep it for your records.' },
  ],
  'weighted-gpa-calculator': [
    { title: 'Enter assessments and weights', sub: 'Tests, homework, projects.' },
    { title: 'See the weighted grade', sub: 'Updated as you type.' },
    { title: 'Simulate your final-exam score', sub: 'Know exactly what you need.' },
  ],
  'semester-gpa-calculator': [
    { title: 'Enter your semester courses', sub: 'Grades and credit hours.' },
    { title: 'See your semester GPA', sub: 'On the 4.0 scale.' },
    { title: 'Set next semester\u2019s target', sub: 'Plan the grades you need.' },
  ],
  'cumulative-gpa-calculator': [
    { title: 'Enter your completed semesters', sub: 'GPA and credits each term.' },
    { title: 'See your cumulative GPA', sub: 'Across every semester.' },
    { title: 'Track progress toward graduation', sub: 'Watch it move each term.' },
  ],
  'high-school-gpa-calculator': [
    { title: 'Enter your high-school classes', sub: 'AP, honors, and regular.' },
    { title: 'See your weighted high-school GPA', sub: 'With level weighting applied.' },
    { title: 'Plan for college applications', sub: 'Know where you stand.' },
  ],
  'college-gpa-calculator': [
    { title: 'Enter your college courses', sub: 'Grades and credit hours.' },
    { title: 'See your college GPA', sub: 'On the 4.0 scale.' },
    { title: 'Keep your degree plan on track', sub: 'Spot trouble a term early.' },
  ],
  'final-grade-planner': [
    { title: 'Enter your classes and targets', sub: 'Up to 10 classes at once.' },
    { title: 'See what each class needs', sub: 'Per-class required scores.' },
    { title: 'Spot impossible targets early', sub: 'Flagged honestly, not hidden.' },
  ],
  'what-if-grade-calculator': [
    { title: 'Enter your current grade', sub: 'And how much weight is left.' },
    { title: 'Try any score on the rest', sub: '70, 80, 90 or 100 — or your own.' },
    { title: 'See the final grade for each', sub: 'With the letter, side by side.' },
  ],
  'extra-credit-calculator': [
    { title: 'Enter points earned and possible', sub: 'Plus the bonus points.' },
    { title: 'See the new grade and the gain', sub: 'Capped at 100 if your teacher caps.' },
    { title: 'Check the points to the next letter', sub: 'So you know if the bonus is enough.' },
  ],
  'drop-lowest-score-calculator': [
    { title: 'Enter your scores', sub: 'One equally-weighted set.' },
    { title: 'Pick drop one or drop two', sub: 'Compare the gain either way.' },
    { title: 'See the average before and after', sub: 'With the gain in points.' },
  ],
  'zero-impact-calculator': [
    { title: 'Enter your current average', sub: 'And the missed work’s weight.' },
    { title: 'See the grade after the zero', sub: 'And the points it costs.' },
    { title: 'Find the recovery score', sub: 'What the next assignment needs.' },
  ],
  'points-needed-for-an-a-calculator': [
    { title: 'Enter the points you have banked', sub: 'Earned and possible so far.' },
    { title: 'Enter the next assessment’s points', sub: 'How much is still to come.' },
    { title: 'See the exact score for an A', sub: 'And for B, C and D too.' },
  ],
  'semester-grade-calculator': [
    { title: 'Enter each term’s grade and weight', sub: 'Quarters, semesters or trimesters.' },
    { title: 'Leave future terms blank', sub: 'They are left out, never zero.' },
    { title: 'See the grade so far', sub: 'And what the rest needs for an A.' },
  ],
  'rubric-calculator': [
    { title: 'Enter weighted criteria', sub: 'Names, marks, maxima and weights.' },
    { title: 'See every contribution', sub: 'Weighted and total-points results.' },
    { title: 'Check levels or excused rows', sub: 'Three conversions, no hidden zero.' },
  ],
  'standards-based-grading-calculator': [
    { title: 'Enter evidence by standard', sub: 'Oldest attempt to newest.' },
    { title: 'Choose the reporting rule', sub: 'Recent, highest, mean or decaying.' },
    { title: 'Read profile and coverage', sub: 'Convert only with a local table.' },
  ],
  'late-penalty-calculator': [
    { title: 'Enter score and lateness', sub: 'Earned, possible and days late.' },
    { title: 'State the written policy', sub: 'Basis, grace, cap, floor or cutoff.' },
    { title: 'See the adjusted grade', sub: 'And the cost of one more day.' },
  ],
  'class-average-calculator': [
    { title: 'Paste the class list', sub: 'Mark absent or excused records.' },
    { title: 'See mean and median', sub: 'With spread and distribution.' },
    { title: 'Check pass rate and sections', sub: 'Weighted by student count.' },
  ],
  'how-many-questions-can-i-miss': [
    { title: 'Pick your test size', sub: 'Any number of questions.' },
    { title: 'See how many you can miss', sub: 'For every grade boundary.' },
    { title: 'Print the chart for class', sub: 'One page, every row.' },
  ],
  'grading-scale': [
    { title: 'Pick a test size', sub: 'From 5 to 200 questions.' },
    { title: 'See every score\u2019s grade', sub: 'Percentage and letter, row by row.' },
    { title: 'Save the chart as a PDF', sub: 'Or print it for the wall.' },
  ],
  'gpa-to-letter-grade': [
    { title: 'Enter a GPA value', sub: 'Any 4.0-scale number.' },
    { title: 'See the matching letter grade', sub: 'Converted instantly.' },
    { title: 'Use it for applications', sub: 'Forms, resumes, transcripts.' },
  ],
  'letter-grade-to-gpa': [
    { title: 'Enter a letter grade', sub: 'From A+ down to F.' },
    { title: 'See the GPA value', sub: 'Converted instantly.' },
    { title: 'Use it on applications and forms', sub: 'Transcripts, jobs, admissions.' },
  ],
  'for-schools': [
    { title: 'Pick a calculator to embed', sub: 'Any tool on the site.' },
    { title: 'Copy one line of code', sub: 'Paste it on your school page.' },
    { title: 'It runs free on your site', sub: 'No account, no branding deals.' },
  ],
  'target-gpa-calculator': [
    { title: 'Enter your current GPA and credits', sub: 'Where you stand today.' },
    { title: 'Set the target and remaining credits', sub: 'Where you want to finish.' },
    { title: 'See the average you must hit', sub: 'Or the honest impossible flag.' },
  ],
  'quiz-grade-calculator': [
    { title: 'Enter questions and misses', sub: 'Any quiz size, halves allowed.' },
    { title: 'See the percent and letter grade', sub: 'Plus the miss allowance table.' },
    { title: 'Check what one more miss costs', sub: 'Before the next quiz.' },
  ],
  'assignment-grade-calculator': [
    { title: 'Enter points earned and possible', sub: 'Any assignment size.' },
    { title: 'Add the late penalty and bonus', sub: 'Both applied at once.' },
    { title: 'See the adjusted grade', sub: 'With the unadjusted score beside it.' },
  ],
  'points-grade-calculator': [
    { title: 'Enter points earned and possible', sub: 'Any total, any subject.' },
    { title: 'See the percent and letter grade', sub: 'Instant, no setup.' },
    { title: 'Find the points for the next grade', sub: 'A concrete revision target.' },
  ],
  'category-grade-calculator': [
    { title: 'Enter each category average', sub: 'Homework, quizzes, tests.' },
    { title: 'Set the syllabus weights', sub: 'Copied from your course outline.' },
    { title: 'See the course grade and contributions', sub: 'Which category drags it down.' },
  ],
  'gpa-converter': [
    { title: 'Pick a conversion direction', sub: 'SGPA, CGPA, percent, or 4.0 GPA.' },
    { title: 'Enter the value to convert', sub: 'One field, one answer.' },
    { title: 'Check the university formula', sub: 'Before using it officially.' },
  ],
  'ib-score-to-gpa-converter': [
    { title: 'Enter six subjects with levels', sub: 'Scores 1–7, HL or SL each.' },
    { title: 'See the GPA under three tables', sub: 'The range is the honest answer.' },
    { title: 'Quote the table with the GPA', sub: 'No table is official.' },
  ],
};

const CGPA_STEPS: { title: string; sub: string }[] = [
  { title: 'Enter your CGPA', sub: 'On your university\u2019s scale.' },
  { title: 'See the percentage instantly', sub: 'By the verified formula.' },
  { title: 'Use it for applications and forms', sub: 'Jobs, admissions, visas.' },
];

/** Same generic steps ToolHeading falls back to, for slugs with no journey entry. */
const GENERIC_STEPS: { title: string; sub: string }[] = [
  { title: 'Enter your numbers', sub: 'Type scores, grades or credits.' },
  { title: 'See the answer instantly', sub: 'Results update as you type.' },
  { title: 'Keep it, no sign-up', sub: 'Print it, save it as PDF, come back any time.' },
];

/**
 * Mobile above-the-fold split (Phase 4, 2026-12-17): the hero shows at most
 * ~40 words of intro so the tool starts in the first screen; the remaining
 * sentences render verbatim below the tool, so no copy is lost from the
 * prerendered HTML. Splits on sentence boundaries only — a first sentence
 * longer than 40 words stays whole rather than breaking mid-sentence.
 */
function splitIntro(intro: string): { lead: string; rest: string } {
  // Split after sentence punctuation + space + capital, so decimals in
  // formulas (8.20, 74.5%) never become false sentence boundaries.
  const sentences = intro.split(/(?<=[.!?]["'”’)]?)\s+(?=[A-Z"“(])/);
  if (sentences.length < 2) return { lead: intro, rest: '' };
  const words = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim().split(/\s+/).filter(Boolean).length;
  let lead = '';
  let i = 0;
  while (i < sentences.length && (lead === '' || words(lead) + words(sentences[i]) <= 40)) {
    lead = lead === '' ? sentences[i] : `${lead} ${sentences[i]}`;
    i += 1;
  }
  return { lead: lead.trim(), rest: sentences.slice(i).join(' ').trim() };
}

/** Shared table markup (same classes as the lookup tables): a real <table> for snippet-style answers. */
function renderTable(table: Pick<ToolPageTable, 'columns' | 'rows'>): React.ReactNode {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 ">
      <table className="lookup-table w-full text-left text-sm border-collapse bg-white ">
        <thead>
          <tr className="bg-slate-50 text-slate-800 ">
            {table.columns.map((c) => (
              <th key={c} scope="col" className="px-4 py-2.5 font-bold">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join('|')} className="border-t border-slate-200 text-slate-900 ">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-2 font-bold">{cell}</th>
                ) : (
                  <td key={i} className="px-4 py-2 font-mono tabular-nums">{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** One content section (H2 + paragraphs, optional table, bullets, H3 subsections). */
function SectionBlock({ section }: { section: ToolPageSection }): React.ReactNode {
  return (
    <section className="space-y-3">
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 m-0">{section.heading}</h2>
      {section.paragraphs.map((para) => (
        <p key={para} className="text-base text-slate-700 leading-relaxed m-0">{renderRichText(para)}</p>
      ))}
      {section.table && renderTable(section.table)}
      {section.paragraphsAfterTable?.map((para) => (
        <p key={para} className="text-base text-slate-700 leading-relaxed m-0">{renderRichText(para)}</p>
      ))}
      {section.bullets && (
        <ul className="m-0 pl-5 list-disc text-base text-slate-700 space-y-1">
          {section.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {section.subsections?.map((sub) => (
        <div key={sub.heading} className="space-y-2 pt-2">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900 m-0">{sub.heading}</h3>
          {sub.paragraphs.map((para) => (
            <p key={para} className="text-base text-slate-700 leading-relaxed m-0">{renderRichText(para)}</p>
          ))}
          {sub.bullets && (
            <ul className="m-0 pl-5 list-disc text-base text-slate-700 space-y-1">
              {sub.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}

export interface ToolPageShellProps {
  entry: ToolPageEntry;
  slug: string;
  /** Interactive tool widget for this page, supplied by the route group. */
  tool?: React.ReactNode;
  /** Long-form guide block (core pages); sections render when absent. */
  guide?: React.ReactNode;
  /** Custom hero (math tools 2C Precision Balance); replaces ToolHeading. Must carry the H1 + intro. */
  hero?: React.ReactNode;
}

export const ToolPageShell: React.FC<ToolPageShellProps> = ({ entry, slug, tool, guide, hero }) => {
  // Same ids the prerender step uses for the FAQPage schema, so visible FAQs and structured data always match.
  const faqItems = entry.faqs.map((f, i) => ({ id: `${slug}-faq-${i}`, category: slug, question: f.question, answer: f.answer }));
  // Custom heroes (math/finance) carry their own intro/steps; only the
  // ToolHeading path gets the <=40-word lead + steps-below-tool treatment.
  const { lead: introLead, rest: introRest } = hero ? { lead: entry.intro, rest: '' } : splitIntro(entry.intro);
  const steps = entry.steps ?? JOURNEY_STEPS[slug] ?? (slug.startsWith('cgpa-to-percentage/') ? CGPA_STEPS : GENERIC_STEPS);

  return (
    <article className="w-full max-w-5xl mx-auto py-3 sm:py-8 font-sans space-y-6 sm:space-y-14">
      <SEO
        title={entry.title}
        description={entry.metaDescription}
        canonicalUrl={toolPageCanonical(entry)}
        ogImage={entry.ogImage ?? OG_IMAGES.quick}
        keywords={entry.keywords}
        featureList={entry.featureList}
        applicationCategory="EducationalApplication"
        schemaType={entry.schemaType}
        name={entry.h1}
        breadcrumbLabel={entry.navLabel}
      />

      {hero ?? (
        <ToolHeading
          badge={entry.navLabel}
          title={entry.h1}
          slug={slug}
          chips={entry.example.rows.slice(0, 3)}
          description={introLead}
          steps={steps}
          hideSteps={!!tool}
          instrumentNote={entry.instrumentNote}
          instrumentLadder={entry.instrumentLadder}
        />
      )}

      {tool && (
        <>
          <section aria-label={`${entry.h1} tool`} data-print-area data-print-title={entry.h1}>
            {tool}
          </section>
          <ToolDownloadButtons title={entry.h1} />
          {/* Journey steps sit below the tool (Phase 4): the calculator is
              reachable in the first mobile screen, steps stay on-page. */}
          {!hero && (
            <section aria-label="How it works" className="egt-steps-below print:hidden">
              <ol className="nova-steps" aria-label="How it works">
                {steps.map((s) => (
                  <li key={s.title}><strong>{s.title}</strong><span>{s.sub}</span></li>
                ))}
              </ol>
            </section>
          )}
        </>
      )}

      {introRest && (
        <p className="max-w-4xl text-base text-slate-700 leading-relaxed m-0">{renderRichText(introRest)}</p>
      )}

      {entry.lookupTables?.map((table) => (
        <section key={table.heading} aria-label={table.heading} className="max-w-4xl space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 m-0">{table.heading}</h2>
          {table.intro && <p className="text-base text-slate-700 leading-relaxed m-0">{table.intro}</p>}
          {renderTable(table)}
        </section>
      ))}

      {guide ? (
        guide
      ) : (
        <div className="max-w-4xl space-y-8">
          {entry.sections.map((section) => (
            <SectionBlock key={section.heading} section={section} />
          ))}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 m-0">{entry.example.heading}</h2>
            <p className="text-sm text-slate-700 m-0">{entry.example.scenario}</p>
            <dl className="m-0 grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {entry.example.rows.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-3 border-b border-slate-200/70 py-1.5">
                  <dt className="text-sm text-slate-700 ">{row.label}</dt>
                  <dd className="m-0 font-bold font-mono text-slate-900 ">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-slate-700 m-0">{entry.example.takeaway}</p>
          </section>
          {entry.sectionsAfterExample?.map((section) => (
            <SectionBlock key={section.heading} section={section} />
          ))}
        </div>
      )}

      <FigureGallery heading={entry.figureHeading ?? `Charts and examples: ${entry.h1}`} figures={getRegistryFigures(entry)} />

      <section aria-label="Related calculators" className="space-y-3 print:hidden content-auto">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 m-0">{entry.relatedHeading ?? 'Related tools and guides'}</h2>
        <ul className="grid sm:grid-cols-2 gap-3 list-none p-0 m-0">
          {entry.related.map((r) => (
            <li key={r.path}>
              <Link
                to={r.path}
                className="uo-tool-card cat-grades no-underline"
              >
                <span className="uo-tool-row">
                  <span className="uo-tool-title">{r.label}</span>
                  <span className="uo-tool-icon" aria-hidden="true"><Calculator className="size-4" strokeWidth={2} /></span>
                </span>
                <span className="uo-tool-desc">{r.blurb}</span>
                <span className="uo-tool-tag">{entry.relatedTag ?? 'Open'} <ArrowRight className="size-4" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="max-w-4xl content-auto">
        <FaqAccordion items={faqItems} heading={entry.faqHeading ?? PAGE_FAQ_HEADINGS[slug] ?? { title: entry.h1 }} />
      </div>

      <footer className="max-w-3xl text-xs text-slate-500 flex items-start gap-2 print:hidden">
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-teal-700 " aria-hidden="true" />
        <p className="m-0">
          {SITE_OWNER ? `Built and maintained by ${SITE_OWNER.name}, Easy Grade Tool.` : 'Built and maintained by the Easy Grade Tool team.'}
          {ACADEMIC_REVIEWER ? ` Academic review: ${ACADEMIC_REVIEWER.name}, ${ACADEMIC_REVIEWER.credential}.` : ''}{' '}
          Formulas last checked {formatDate(CONTENT_REVIEWED_ON)}. See the <Link to="/about/" className="underline">methodology and corrections policy</Link>.
          Results are estimates; your teacher’s or school’s grading policy decides your official grade.
        </p>
      </footer>
    </article>
  );
};

