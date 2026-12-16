import { ToolKey } from '../types.ts';
export type { ToolKey };
export { CONTACT_EMAIL, SITE_URL, BASE_CANONICAL_ORIGIN } from './constants.ts';
import { SITE_URL, BASE_CANONICAL_ORIGIN } from './constants.ts';
import { CONTENT_REVIEWED_ON } from './siteIdentity.ts';
// NOTE: the sitemap registry lives in sitemapRegistry.ts (build scripts only).
// Importing it here would pull every page's content into the client bundle.

export interface RouteSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  canonicalUrl: string;
  ogImagePlaceholder: string;
  ogType: 'website' | 'article';
  keywords: string[];
  schemaType: 'WebApplication' | 'SoftwareApplication' | 'AboutPage' | 'WebPage';
  applicationCategory: string;
  featureList: string[];
}

/**
 * Platform launch timestamp (ISO 8601). Used as the homepage's schema
 * `datePublished`; per-page publish dates live in pageDates.ts.
 *
 * SITE_LAST_MODIFIED is the content/formula review date derived from
 * CONTENT_REVIEWED_ON (siteIdentity.ts). It is NO LONGER stamped on every
 * page: schema `dateModified` and the visible byline use each page's real
 * last-change date from pageDates.ts (the same date the sitemap publishes).
 * This constant remains only as the sitemap fallback for a route with no
 * recorded per-page date.
 */
export const SITE_LAUNCH_DATE: string = '2026-10-01T00:00:00Z';
export const SITE_LAST_MODIFIED: string = `${CONTENT_REVIEWED_ON}T00:00:00Z`;

/**
 * Returns the resolved canonical origin.
 */
export function getBaseOrigin(): string {
  return SITE_URL;
}

/**
 * 1200x630px social share card image assets.
 */
export const OG_IMAGES: Record<ToolKey | 'default', string> = {
  quick: `${BASE_CANONICAL_ORIGIN}/og-cards/grade-calculator-1200x630.png`,
  gpa: `${BASE_CANONICAL_ORIGIN}/og-cards/gpa-calculator-1200x630.png`,
  cgpa: `${BASE_CANONICAL_ORIGIN}/og-cards/cgpa-calculator-1200x630.png`,
  tip: `${BASE_CANONICAL_ORIGIN}/og-cards/tip-calculator-1200x630.png`,
  percentage: `${BASE_CANONICAL_ORIGIN}/og-cards/percentage-calculator-1200x630.png`,
  loan: `${BASE_CANONICAL_ORIGIN}/og-cards/loan-calculator-1200x630.png`,
  mortgage: `${BASE_CANONICAL_ORIGIN}/og-cards/mortgage-calculator-1200x630.png`,
  password: `${BASE_CANONICAL_ORIGIN}/og-cards/password-generator-1200x630.png`,
  default: `${BASE_CANONICAL_ORIGIN}/og-cards/grade-calculator-1200x630.png`,
};
export const OG_IMAGE_PLACEHOLDERS = OG_IMAGES;

export const SEO_HOME: RouteSeoConfig = {
  title: 'EZ Grader: Free Grade Calculator for Teachers Online',
  description:
    'Free EZ grader for teachers: enter questions and wrong answers to get every percentage and letter grade. Custom scale, printable chart, no sign-up.',
  canonicalPath: '/',
  canonicalUrl: `${BASE_CANONICAL_ORIGIN}/`,
  ogImagePlaceholder: `${BASE_CANONICAL_ORIGIN}/og-image.png`,
  ogType: 'website',
  keywords: [
    'easy grade calculator',
    'easy grader tool',
    'easy grader for teachers',
    'ez grader chart',
    'printable grader chart',
    'free grading tools for teachers',
    'online grader for classroom tests',
    'quick grade calculator',
    'test score calculator',
    'grade calculator',
  ],
  schemaType: 'WebApplication',
  applicationCategory: 'EducationalApplication',
  featureList: [
    'Instant Quick Grade & EZ Grader Test Chart',
    'Customizable Standard and Plus/Minus Grading Scales',
    'Grade Any Test: Points, Percent & Letter Grade',
    'Printable & Downloadable PDF Grading Charts',
    'Offline PWA Utility Support',
  ],
};

export const SEO_STATIC_PAGES: Record<'about' | 'privacy' | 'terms' | 'contact' | 'disclaimer' | 'cookie', RouteSeoConfig> = {
  about: {
    title: 'About Easy Grade Tool — Free Grading Tools for Teachers',
    description:
      'About Easy Grade Tool: free EZ Grader charts, GPA and grade calculators built by Muhammad Mansoor Haidar, with transparent formulas and verification.',
    canonicalPath: '/about/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/about/`,
    ogImagePlaceholder: OG_IMAGES.default,
    ogType: 'website',
    keywords: [
      'grading methodology',
      'gpa formula',
      'weighted grade formula',
      'cgpa to percentage formula',
      '4.0 scale explained',
      'ects credit conversion',
    ],
    schemaType: 'AboutPage',
    applicationCategory: 'EducationalApplication',
    featureList: [
      'Standard 4.0 US GPA Scale Documentation',
      'Normalized Weighted Grade Formula Breakdown',
      '10.0, 5.0 & 4.0 CGPA University Conversion Ordinances',
      'International Grading Equivalencies (ECTS, UK, Canada)',
    ],
  },
  privacy: {
    title: 'Privacy Policy — Easy Grade Tool',
    description:
      'Easy Grade Tool privacy policy: calculations run locally in your browser, saved entries stay on your device, and Google Analytics counts visits today.',
    canonicalPath: '/privacy/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/privacy/`,
    ogImagePlaceholder: OG_IMAGES.default,
    ogType: 'website',
    keywords: [
      'privacy policy',
      'client side calculations',
      'student privacy',
      'secure grade calculator',
      'data retention policy',
    ],
    schemaType: 'WebPage',
    applicationCategory: 'EducationalApplication',
    featureList: [
      'Private Client-Side Browser Calculations',
      'Transparent Voluntary Form Data Handling',
      'No Behavioral Tracking or Third-Party Ad Cookies',
    ],
  },
  terms: {
    title: 'Terms of Use — Easy Grade Tool',
    description:
      'Terms of use for Easy Grade Tool: free personal and classroom use of grade and GPA calculators, estimate accuracy, acceptable use and governing law.',
    canonicalPath: '/terms/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/terms/`,
    ogImagePlaceholder: OG_IMAGES.default,
    ogType: 'website',
    keywords: [
      'terms of service',
      'educational license',
      'grade calculation disclaimer',
      'easy grade calculator terms',
    ],
    schemaType: 'WebPage',
    applicationCategory: 'EducationalApplication',
    featureList: [
      'Free Educational Use License',
      'Transparent Calculation Disclaimers',
      'No Third-Party Advertising Trackers',
    ],
  },
  /* UI overhaul 2026-11-30: /contact/ + /disclaimer/ land with this package
     (staged Phase 1 fix subsumed). Same shape as privacy/terms. */
  contact: {
    title: 'Contact Easy Grade Tool — Support & Corrections',
    description:
      'Contact Easy Grade Tool for calculator help, formula corrections and feedback. Email, call or WhatsApp Muhammad Mansoor Haidar, Mon–Sat 9 AM–6 PM PKT.',
    canonicalPath: '/contact/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/contact/`,
    ogImagePlaceholder: OG_IMAGES.default,
    ogType: 'website',
    keywords: [
      'contact easy grade tool',
      'easy grade tool support',
      'grade calculator help',
      'gpa calculator support',
    ],
    schemaType: 'WebPage',
    applicationCategory: 'EducationalApplication',
    featureList: [
      'Direct email, call and WhatsApp support',
      'Footer contact form',
      'Corrections and feedback channel',
    ],
  },
  disclaimer: {
    title: 'Disclaimer — Easy Grade Tool',
    description:
      'Easy Grade Tool disclaimer: grade, GPA and CGPA results are planning estimates, not official grades. Verify with your teacher, school or registrar.',
    canonicalPath: '/disclaimer/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/disclaimer/`,
    ogImagePlaceholder: OG_IMAGES.default,
    ogType: 'website',
    keywords: [
      'easy grade tool disclaimer',
      'grade calculator disclaimer',
      'gpa estimates disclaimer',
    ],
    schemaType: 'WebPage',
    applicationCategory: 'EducationalApplication',
    featureList: [
      'Estimates, not official grades',
      'Verify with your registrar',
      'No warranties',
    ],
  },
  cookie: {
    title: 'Cookie Policy — Easy Grade Tool',
    description:
      'Cookie policy for Easy Grade Tool: Google Analytics cookies, browser local storage for saved calculator entries and theme, and how to clear them.',
    canonicalPath: '/cookie-policy/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/cookie-policy/`,
    ogImagePlaceholder: OG_IMAGES.default,
    ogType: 'website',
    keywords: ['cookie policy', 'easy grade tool cookies', 'local storage'],
    schemaType: 'WebPage',
    applicationCategory: 'EducationalApplication',
    featureList: ['Google Analytics cookies disclosed', 'Local storage only for saved entries', 'No advertising cookies'],
  },
};

export const SEO_ROUTES: Record<ToolKey, RouteSeoConfig> = {
  quick: {
    title: 'Grade Calculator — EZ Grader Chart for Teachers',
    description:
      'Free grade calculator for weighted categories and points: enter scores and weights to see your current course percentage, letter grade and what you need next.',
    canonicalPath: '/grade-calculator/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/grade-calculator/`,
    ogImagePlaceholder: OG_IMAGE_PLACEHOLDERS.quick,
    ogType: 'website',
    keywords: [
      'grade calculator',
      'ez grader',
      'easy grader',
      'grade calculator for teachers',
      'ez grader chart',
      'easy grade calculator',
      'test grade calculator',
      'grade calculator online',
      'free grade calculator',
      'grading calculator',
    ],
    schemaType: 'WebApplication',
    applicationCategory: 'EducationalApplication',
    featureList: [
      'Points & Percent Grade Calculation',
      'EZ Grader Chart for Any Test Size',
      'Customizable Standard and Plus/Minus Grading Scales',
      'Comprehensive Grade History & Trajectory Tracking',
      'PDF Grade Report Export',
    ],
  },
  gpa: {
    title: 'GPA Calculator — Projected GPA, 4.0 Scale & Quality Points',
    description:
      'Free projected GPA calculator: enter courses, grades and credit hours to see your semester and overall GPA on the 4.0 scale, with quality points shown.',
    canonicalPath: '/gpa-calculator/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/gpa-calculator/`,
    ogImagePlaceholder: OG_IMAGE_PLACEHOLDERS.gpa,
    ogType: 'website',
    keywords: [
      'gpa calculator',
      'projected gpa calculator',
      'overall gpa calculator',
      'high school gpa calculator',
      'college gpa calculator',
      'cumulative gpa calculator',
      'semester gpa calculator',
      'quality points calculator',
      'what gpa is a 73',
      'gpa quality points chart',
      '4.0 scale gpa',
      'credit hours quality points',
    ],
    schemaType: 'WebApplication',
    applicationCategory: 'EducationalApplication',
    featureList: [
      '4.0 and 4.33 Scale GPA Calculation',
      'Weighted Credit Hours & Quality Points',
      'Prior Cumulative GPA & Credits Integration',
      'Dynamic Course List Management',
      'PDF Transcript Summary Export',
    ],
  },
  cgpa: {
    title: 'CGPA to Percentage Calculator — 10.0, 5.0 & 4.0 Scales',
    description:
      'Convert CGPA to percentage and SGPA to CGPA on 10.0, 5.0, and 4.0 scales using verified CBSE, UGC, VTU, Mumbai University, GTU, and SPPU formulas.',
    canonicalPath: '/cgpa-to-percentage-calculator/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/cgpa-to-percentage-calculator/`,
    ogImagePlaceholder: OG_IMAGE_PLACEHOLDERS.cgpa,
    ogType: 'website',
    keywords: [
      'cgpa to percentage calculator',
      'cgpa to percentage converter',
      'convert cgpa to percentage',
      '10 point cgpa to percentage',
      'vtu cgpa to percentage',
      'mumbai university cgpa to percentage',
      'gtu cgpa to percentage',
      'makaut cgpa to percentage',
      'sppu cgpa to percentage',
      'sgpa to cgpa calculator',
    ],
    schemaType: 'WebApplication',
    applicationCategory: 'EducationalApplication',
    featureList: [
      '10.0, 5.0, and 4.0 Grading Scale CGPA to Percentage Conversion',
      'Verified University Formulas (VTU, Mumbai University, MAKAUT, GTU, SPPU, CBSE, Anna University, BHU, AKTU)',
      'Reverse Percentage to CGPA Calculator',
      'Multi-Semester SGPA to CGPA & Percentage Calculator',
      'Printable & Downloadable PDF Conversion Report',
    ],
  },
  tip: {
    title: 'Tip Calculator & Split Bill Calculator — Gratuity Per Person',
    description:
      'Free tip calculator and split bill calculator: pick a tip percentage, enter the bill and number of people, and see the tip, total and per-person amount.',
    canonicalPath: '/tip-calculator/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/tip-calculator/`,
    ogImagePlaceholder: OG_IMAGE_PLACEHOLDERS.tip,
    ogType: 'website',
    keywords: [
      'tip calculator',
      'split bill calculator',
      'bill splitter',
      'restaurant tip calculator',
      'split the bill',
      'gratuity calculator',
      'per person bill split',
    ],
    schemaType: 'WebApplication',
    applicationCategory: 'UtilityApplication',
    featureList: [
      'Instant Tip Percentage Computation',
      'Multi-Person Bill Splitting',
      'Custom Tip Presets (10%, 15%, 18%, 20%, 25%)',
      'Per-Person and Total Gratuity Breakdown',
    ],
  },
  percentage: {
    title: 'Percentage Calculator & Percent Change Calculator',
    description:
      'Free percentage calculator and percent change calculator: find X% of Y, what percent one number is of another, and the percentage increase or decrease.',
    canonicalPath: '/percentage-calculator/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/percentage-calculator/`,
    ogImagePlaceholder: OG_IMAGE_PLACEHOLDERS.percentage,
    ogType: 'website',
    keywords: [
      'percentage calculator',
      'percent change calculator',
      'percent of number',
      'percent difference',
      'percentage increase calculator',
    ],
    schemaType: 'WebApplication',
    applicationCategory: 'UtilityApplication',
    featureList: [
      'Percent of a Number Calculation (X% of Y)',
      'Proportion Percentage Computation (X is what % of Y)',
      'Percentage Increase & Decrease (Percent Change)',
      'Instant Real-Time Formula Results',
    ],
  },
  loan: {
    title: 'Loan Calculator — Monthly Payment & Amortization Table',
    description:
      'Estimate monthly loan payments, total interest costs, and year-by-year amortization schedules for personal, auto, and student loans in seconds.',
    canonicalPath: '/loan-calculator/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/loan-calculator/`,
    ogImagePlaceholder: OG_IMAGE_PLACEHOLDERS.loan,
    ogType: 'website',
    keywords: [
      'loan calculator',
      'monthly payment calculator',
      'loan interest calculator',
      'amortization schedule',
      'auto and student loan calculator',
    ],
    schemaType: 'WebApplication',
    applicationCategory: 'UtilityApplication',
    featureList: [
      'Monthly Loan Payment Estimation',
      'Principal vs. Total Interest Breakdown',
      'Annual Amortization Payoff Schedule',
      'PDF Loan Report Export',
    ],
  },
  mortgage: {
    title: 'Mortgage Calculator — Monthly Home Loan & Interest Cost',
    description:
      'Calculate your monthly home mortgage payment, principal and interest split, and total loan cost over 15-year or 30-year fixed mortgage terms.',
    canonicalPath: '/mortgage-calculator/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/mortgage-calculator/`,
    ogImagePlaceholder: OG_IMAGE_PLACEHOLDERS.mortgage,
    ogType: 'website',
    keywords: [
      'mortgage calculator',
      'home loan calculator',
      'monthly mortgage payment',
      'mortgage interest calculator',
      'fixed rate mortgage payment',
    ],
    schemaType: 'WebApplication',
    applicationCategory: 'UtilityApplication',
    featureList: [
      'Monthly Mortgage Payment Estimation',
      'Principal & Total Interest Breakdown',
      'Fixed-Rate Term Comparison',
      'PDF Mortgage Summary Export',
    ],
  },
  password: {
    title: 'Password Generator — Create Strong, Random Passwords',
    description:
      'Generate high-entropy, cryptographically secure random passwords locally in your browser with customizable length, numbers, and symbols.',
    canonicalPath: '/password-generator/',
    canonicalUrl: `${BASE_CANONICAL_ORIGIN}/password-generator/`,
    ogImagePlaceholder: OG_IMAGE_PLACEHOLDERS.password,
    ogType: 'website',
    keywords: [
      'password generator',
      'secure password generator',
      'random password generator',
      'strong password creator',
      'client side password tool',
    ],
    schemaType: 'WebApplication',
    applicationCategory: 'UtilityApplication',
    featureList: [
      'Cryptographically Secure Random Generation (Web Crypto API)',
      'Configurable Character Sets (Letters, Digits, Symbols)',
      'Look-Alike Character Filtering (Excludes I, O, l, 1, 0)',
      '100% In-Browser Cryptographic Generation',
    ],
  },
};
