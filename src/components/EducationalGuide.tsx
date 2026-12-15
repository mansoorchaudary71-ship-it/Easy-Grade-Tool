import React, { Suspense, lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FaqAccordion, PAGE_FAQ_HEADINGS } from './FaqAccordion';
import { GENERIC_GRADE_FAQS } from '../data/gradeFaqs';
import { ManualGradeHowTo } from './ManualGradeHowTo';
import { QuickGradeGuide } from './QuickGradeGuide';
import { ToolKey } from '../types';
import { BASE_CANONICAL_ORIGIN, SITE_LAUNCH_DATE, CONTACT_EMAIL } from '../data/seoConfig';
import { getPageDatePublishedIso, getPageLastModifiedIso } from '../data/pageDates';
import { GUIDE_IMAGES } from '../data/guideImages';
import { ToolContentGuide } from './ToolContentGuide';

export const LazyToolFaq = lazy(() => import('./FAQ').then((m) => ({ default: m.FAQ })));

interface EducationalGuideProps {
  activeTool?: ToolKey;
}

/**
 * Generates Schema.org Article structured data for the Educational Guide.
 */
export function getEducationalGuideSchema(
  canonicalOrigin: string = BASE_CANONICAL_ORIGIN,
  routePath: string = '/'
) {
  const cleanOrigin = canonicalOrigin.replace(/\/+$/, '');
  const isWeighted = routePath.replace(/\/+$/, '') === '/grade-calculator';
  const normalizedPath = isWeighted ? '/grade-calculator/' : '/';
  const url = `${cleanOrigin}${normalizedPath}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#educational-guide`,
    headline: isWeighted
      ? 'Weighted Grade Calculator: Course Grade from Weighted Categories'
      : 'Easy Grade Calculator: Grading Percentage & Grade Calculator Guide',
    name: isWeighted
      ? 'Weighted Grade Calculator: Course Grade from Weighted Categories'
      : 'Easy Grade Calculator: Grading Percentage & Grade Calculator Guide',
    description: isWeighted
      ? 'How a weighted course grade is calculated from syllabus categories, with a worked example, missing-work rules and common weighting mistakes.'
      : 'Complete educational guide explaining test score percentages, wrong-answer deductions, EZ grader charts, and institutional grading scales.',
    inLanguage: 'en-US',
    // Honest per-page dates (pageDates.ts); homepage keeps the launch date.
    ...(() => {
      const published = normalizedPath === '/' ? SITE_LAUNCH_DATE : getPageDatePublishedIso(normalizedPath);
      const modified = getPageLastModifiedIso(normalizedPath);
      return {
        ...(published ? { datePublished: published } : {}),
        ...(modified ? { dateModified: modified } : {}),
      };
    })(),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    image: `${cleanOrigin}/images/easy-grade-calculator-guide.webp`,
    author: {
      '@type': 'Organization',
      name: 'Easy Grade Tool',
      url: `${cleanOrigin}/`,
      email: CONTACT_EMAIL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Easy Grade Tool',
      url: `${cleanOrigin}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${cleanOrigin}/pwa-512x512.png`,
      },
    },
  };
}

export const EducationalGuide: React.FC<EducationalGuideProps> = ({ activeTool = 'quick' }) => {
  const location = useLocation();
  const isWeightedRoute = location.pathname.replace(/\/+$/, '') === '/grade-calculator';

  // The Article JSON-LD for this guide is now written by the build (seoHtmlInjector) and by <SEO>.
  // Remove the tag an older client build may have left behind so it never duplicates.
  useEffect(() => {
    document.querySelector('script#schema-org-guide-article')?.remove();
  }, []);

  if (activeTool === 'quick' && isWeightedRoute) {
    return (
      <>
        <ToolContentGuide guide="weighted" />
        <FaqAccordion items={GENERIC_GRADE_FAQS} heading={PAGE_FAQ_HEADINGS['grade-calculator']} />
      </>
    );
  }

  // Homepage: lean, teacher-first guide (long student-oriented copy lives on /grade-calculator/)
  if (activeTool === 'quick') {
    return <QuickGradeGuide />;
  }

  // For other tool pages, render the tool-specific FAQ accordion in an accessible SEO container.
  // Lazy so the homepage chunk never carries every tool's FAQ data; this
  // branch is not taken on the homepage/weighted routes.
  return (
    <Suspense fallback={null}>
      <LazyToolFaq tool={activeTool} />
    </Suspense>
  );
};
