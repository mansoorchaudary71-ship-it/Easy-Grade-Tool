import React, { useState, useId, useEffect } from 'react';
import { ChevronDown, Search, HelpCircle, Sparkles } from 'lucide-react';
import { Helmet } from '../utils/helmet';

/**
 * FAQ accordion UI with no FAQ content of its own (route-splitting tranche,
 * 2026-12-12). Callers pass items explicitly, so programmatic tool pages and
 * guides never download the core calculators' FAQ data (data/toolFaqs.ts).
 * Markup, classes and behaviour are unchanged from the former FAQ component.
 */

export interface FAQItem {
  id: string;
  category?: string;
  question: string;
  answer: string;
}

export interface ToolFaqConfig {
  eyebrow: string;
  title: string;
  description: string;
  ctaText: string;
  items: FAQItem[];
}

/** Default heading (the former TOOL_FAQS.quick heading) when a page sets none. */
export const DEFAULT_FAQ_HEADING: Required<FaqHeading> = {
  eyebrow: 'Grading & Weighting FAQs',
  title: 'Grade Calculator & Scoring FAQs',
  description:
    'Clear, mathematically verified answers to common questions about weighted grade averages, grading scales, and final exam target scores.',
  ctaText: 'Test a hypothetical score with our Target Grade Simulator above!',
};

/**
 * Per-page FAQ headings so each academic calculator gets its own eyebrow, title, intro and call to action
 * while sharing the exact same FAQ UI as every other tool. Keys match the page slugs.
 */
export type FaqHeading = Partial<Omit<ToolFaqConfig, 'items'>>;

export const PAGE_FAQ_HEADINGS: Record<string, FaqHeading> = {
  'grade-calculator': {
    eyebrow: 'Grade Calculator FAQs',
    title: 'Grade Calculator FAQs',
    description:
      'Straight answers on turning points into a percentage and a letter grade, the EZ grader chart, grading scales and what to do next.',
    ctaText: 'Enter your points earned and points possible above to see your percentage and letter grade instantly.',
  },
  'weighted-grade-calculator': {
    eyebrow: 'Weighted Grade FAQs',
    title: 'Weighted Grade Calculator FAQs',
    description:
      'Straight answers on syllabus weights, points vs percentages, extra credit, college credits, the score needed on the final, and Excel or Google Sheets formulas.',
    ctaText: 'Enter your categories, scores and weights above to see your weighted course grade update instantly.',
  },
  'final-exam-grade-calculator': {
    eyebrow: 'Final Exam Target FAQs',
    title: 'Final Exam Grade Calculator FAQs',
    description:
      'Clear answers about the score you need on a final exam, by percent or points: passing, midterms, quarters, replaced or missing finals, curves, GPA and spreadsheet formulas.',
    ctaText: 'Enter your current grade, target grade and final exam weight above to see the exact score you need.',
  },
  'test-grade-calculator': {
    eyebrow: 'Test & Quiz Scoring FAQs',
    title: 'Test Grade Calculator FAQs',
    description:
      'Quick answers on turning points into a percentage, partial credit and extra credit, late penalties, the points needed to pass, dropping the lowest test and how one test affects your overall grade.',
    ctaText: 'Enter your points earned and points possible above to get your test percentage and letter grade.',
  },
  'grade-curve-calculator': {
    eyebrow: 'Curving & Class Stats FAQs',
    title: 'Grade Curve Calculator FAQs',
    description:
      'Answers on the four curving methods, class mean and median, capping at 100 and how a curve changes each student’s letter grade.',
    ctaText: 'Paste your class scores above and compare all four curving methods side by side.',
  },
  'letter-grade-calculator': {
    eyebrow: 'Grade Scale FAQs',
    title: 'Letter Grade Calculator FAQs',
    description:
      'Answers on percentage cutoffs, plus/minus scales, GPA points per letter and why your school’s scale may differ from the common one.',
    ctaText: 'Enter a percentage or pick a letter above to see its range, GPA points and full scale table.',
  },
  'average-grade-calculator': {
    eyebrow: 'Average Grade FAQs',
    title: 'Average Grade Calculator FAQs',
    description:
      'Answers on the overall average grade formula, averaging scores out of different totals, weights and credits, the average needed on remaining tests, mean versus median, C grades and GPA.',
    ctaText: 'Paste your scores above to see your average, median and letter grade update instantly.',
  },
  'grading-scale': {
    eyebrow: 'Grading Scale FAQs',
    title: 'Grading Scale Chart FAQs',
    description:
      'Answers on how each question is worth a share of 100%, how many answers you can miss for an A, and how rounding works.',
    ctaText: 'Pick your test size above to open the score chart for every number of wrong answers.',
  },
};

interface FaqAccordionProps {
  items: FAQItem[];
  className?: string;
  /** Optional per-page heading (eyebrow, title, description, CTA) layered over the default. */
  heading?: FaqHeading;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, className = '', heading }) => {
  const config: Required<FaqHeading> = heading ? { ...DEFAULT_FAQ_HEADING, ...heading } : DEFAULT_FAQ_HEADING;
  const activeItems = items;

  // Open first two items by default
  const defaultOpen = new Set(activeItems.slice(0, 2).map((item) => item.id));
  const [openIds, setOpenIds] = useState<Set<string>>(defaultOpen);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const baseId = useId();


  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => {
    setOpenIds(new Set(filteredItems.map((item) => item.id)));
  };

  const collapseAll = () => {
    setOpenIds(new Set());
  };

  // Filter items based on search query
  const filteredItems = activeItems.filter((item) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query)
    );
  });

  // Schema.org FAQPage JSON-LD structured data for rich SEO snippets
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: activeItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  // Direct DOM synchronization to ensure document.head contains the updated FAQPage JSON-LD schema
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let scriptTag = document.querySelector('script#schema-org-faq') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      scriptTag.setAttribute('id', 'schema-org-faq');
      document.head.appendChild(scriptTag);
    } else {
      scriptTag.removeAttribute('data-rh');
    }
    scriptTag.textContent = JSON.stringify(faqSchema, null, 2);
    return () => {
      document.querySelector('script#schema-org-faq')?.remove();
    };
  }, [faqSchema]);

  return (
    <>
      {/* Schema.org FAQPage structured data injected into <head> for Google 'People Also Ask' rich snippets */}
      {typeof window === 'undefined' && (
        <Helmet>
          <script id="schema-org-faq" type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        </Helmet>
      )}

      <section
        className={`faq-section guide-shell ${className}`.trim()}
        aria-labelledby={`${baseId}-faq-title`}
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="guide-card font-sans">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-600 font-mono mb-1">
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span>{config.eyebrow}</span>
            </div>
            <h2
              id={`${baseId}-faq-title`}
              className="faq-title"
            >
              {config.title}
            </h2>
            <p className="faq-desc">
              {config.description}
            </p>
          </div>

          {/* Expand / Collapse Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={expandAll}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100/90 hover:bg-slate-200/90 rounded-full transition-all border border-slate-200/60 shadow-xs cursor-pointer"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100/90 hover:bg-slate-200/90 rounded-full transition-all border border-slate-200/60 shadow-xs cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search frequently asked questions"
            placeholder={`Search ${config.title.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 text-stone-900 focus:bg-white focus:ring-2 focus:ring-teal-600 focus:border-teal-600 rounded-2xl pl-11 pr-4 py-3.5 shadow-inner text-base sm:text-sm placeholder-slate-400 font-medium transition-all duration-200"
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-3" role="region" aria-label="Questions and Answers List">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center bg-white/70 backdrop-blur-md rounded-2xl border border-dashed border-slate-300 ">
              <p className="text-sm text-slate-500 ">
                No questions found matching &ldquo;{searchQuery}&rdquo;. Try another search term.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100/90 rounded-full hover:bg-slate-200 transition-all border border-slate-200/60 shadow-xs cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            filteredItems.map((item) => {
              const isOpen = openIds.has(item.id);
              const questionId = `${baseId}-q-${item.id}`;
              const answerId = `${baseId}-a-${item.id}`;

              return (
                <div
                  key={item.id}
                  itemScope
                  itemProp="mainEntity"
                  itemType="https://schema.org/Question"
                  className={`overflow-hidden bg-slate-50/70 border border-slate-200/80 shadow-xs rounded-2xl mb-3 transition-all hover:shadow-md ${
                    isOpen
                      ? 'ring-2 ring-teal-500/20 border-teal-500/30 '
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 cursor-pointer"
                  >
                    <span
                      itemProp="name"
                      className="faq-q tracking-tight"
                    >
                      {item.question}
                    </span>
                    <span
                      className={`flex items-center justify-center w-8 h-8 rounded-full transition-transform duration-200 shrink-0 ${
                        isOpen
                          ? 'rotate-180 bg-[#2457F5] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-500 '
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                    className={`overflow-hidden ${isOpen ? 'block' : 'hidden'}`}
                  >
                    <div
                      itemProp="text"
                      className="faq-a px-5 pb-5 pt-3 border-t border-slate-100 "
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Helpful User Support Footer Card */}
        <div className="mt-8 p-5 sm:p-6 bg-slate-50/70 border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2457F5] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#2457F5]/20">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 ">
                Interactive Tools Available
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                {config.ctaText}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-5 py-2.5 text-xs font-bold text-slate-900 bg-slate-100/90 border border-slate-200/60 rounded-full hover:bg-slate-200/90 transition-all shrink-0 shadow-xs cursor-pointer"
          >
            Back to Top Calculator ↑
          </button>
        </div>
        </div>
      </section>
    </>
  );
};
