import React, { useState, useId, useEffect } from 'react';
import { Plus } from 'lucide-react';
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

  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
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

  const topic = config.title
    .replace(/\s*:.*$/, '')
    .replace(/\s*(FAQs?|questions?|Frequently Asked Questions.*)$/i, '')
    .trim();
  const headingText = /^frequently asked questions/i.test(config.title)
    ? config.title
    : `Frequently asked questions about ${/^[A-Z][A-Z]/.test(topic) ? topic : `the ${topic}`}`;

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
        <h2 id={`${baseId}-faq-title`} className="faq-title">{headingText}</h2>
        <div className="mb-faq-list" role="region" aria-label="Questions and Answers List">
          {activeItems.map((item) => {
            const isOpen = openIds.has(item.id);
            const questionId = `${baseId}-q-${item.id}`;
            const answerId = `${baseId}-a-${item.id}`;
            return (
              <div key={item.id} itemScope itemProp="mainEntity" itemType="https://schema.org/Question" className={`mb-faq-item ${isOpen ? 'is-open' : ''}`}>
                <button type="button" id={questionId} aria-expanded={isOpen} aria-controls={answerId} onClick={() => toggleItem(item.id)} className="mb-faq-button">
                  <span itemProp="name" className="faq-q">{item.question}</span>
                  <span className="mb-faq-toggle" aria-hidden="true"><Plus aria-hidden="true" /></span>
                </button>
                <div id={answerId} role="region" aria-labelledby={questionId} itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer" className={isOpen ? 'block' : 'hidden'}>
                  <div itemProp="text" className="faq-a">{item.answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
