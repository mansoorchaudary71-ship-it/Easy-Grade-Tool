import React from 'react';
import { ToolKey } from '../types';
import { FaqAccordion, FaqHeading } from './FaqAccordion';
import { TOOL_FAQS } from '../data/toolFaqs';

export type { FAQItem, ToolFaqConfig, FaqHeading } from './FaqAccordion';
export { PAGE_FAQ_HEADINGS } from './FaqAccordion';
export { WEIGHTED_COURSE_FAQS, GENERIC_GRADE_FAQS } from '../data/gradeFaqs';

interface FAQProps {
  tool?: ToolKey;
  items?: import('./FaqAccordion').FAQItem[];
  className?: string;
  /** Optional per-page heading (eyebrow, title, description, CTA) layered over the tool's default. */
  heading?: FaqHeading;
}

/**
 * Calculator-page FAQ: resolves the tool's FAQ set and heading, then renders
 * the shared accordion. Keyed by tool so open/search state resets on tool
 * change, exactly as the former in-component effect did.
 */
export const FAQ: React.FC<FAQProps> = ({ tool = 'quick', items, className = '', heading }) => {
  const baseConfig = TOOL_FAQS[tool] || TOOL_FAQS.quick;
  const mergedHeading: FaqHeading = heading
    ? { eyebrow: baseConfig.eyebrow, title: baseConfig.title, description: baseConfig.description, ctaText: baseConfig.ctaText, ...heading }
    : { eyebrow: baseConfig.eyebrow, title: baseConfig.title, description: baseConfig.description, ctaText: baseConfig.ctaText };
  return (
    <FaqAccordion
      key={tool}
      items={items || baseConfig.items}
      className={className}
      heading={mergedHeading}
    />
  );
};

/**
 * Returns formatted Schema.org FAQPage JSON-LD object for a specific calculator tool.
 */
export function getFaqSchema(tool: ToolKey) {
  const config = TOOL_FAQS[tool] || TOOL_FAQS.quick;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
