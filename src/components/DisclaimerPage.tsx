import React from 'react';
import { Link } from './SlashLink';
import {
  AlertCircle,
  Scale,
  GraduationCap,
  FileText,
  Mail,
} from 'lucide-react';
import { SEO } from './SEO';
import { ToolHeading } from './ToolHeading';
import { AmbientAura } from './AmbientAura';
import { SEO_STATIC_PAGES, CONTACT_EMAIL, BASE_CANONICAL_ORIGIN } from '../data/seoConfig';
import { CONTENT_REVIEWED_ON } from '../data/siteIdentity';
import { FounderCard, TrustFaq, trustSchema } from './TrustShared';
import { EmailIcon } from './ContactIcons';

const FAQS = [
  { q: 'Is Easy Grade Tool affiliated with my school or university?', a: 'No. Easy Grade Tool is an independent site operated by Muhammad Mansoor Haidar and is not affiliated with, endorsed by, or an official service of any school, college, university, examination board or education department.' },
  { q: 'Can I rely on a GPA or CGPA result for admission?', a: 'Use results for planning only. Admissions and transcripts follow your institution and any credential evaluator, whose conversion policy always wins over an estimate here.' },
];

export const DisclaimerPage: React.FC = () => {
  const seo = SEO_STATIC_PAGES.disclaimer;
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalUrl={seo.canonicalUrl}
        ogImage={seo.ogImagePlaceholder}
        keywords={seo.keywords}
        applicationCategory={seo.applicationCategory}
        featureList={seo.featureList}
        schemaType={seo.schemaType}
        schemaData={trustSchema('WebPage', '/disclaimer/', seo.title, seo.description, FAQS)}
      />

      <ToolHeading
        badge="Legal & Disclaimers"
        title="Official Disclaimer – Easy Grade Tool"
        description="What Easy Grade Tool results are — and what they are not."
        hideSteps
      />

      <div className="relative tool-layout font-sans">
        <AmbientAura />

        <div className="w-full max-w-4xl mx-auto space-y-8 min-w-0 [overflow-wrap:anywhere]">
          {/* Summary card */}
          <div className="bg-gradient-to-r from-slate-50/80 to-blue-50/70 backdrop-blur-md rounded-3xl border border-white/60 shadow-sm p-6 sm:p-8 md:p-10 w-full">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight mb-4 flex items-center gap-2.5">
              <AlertCircle className="w-6 h-6 text-teal-600 " aria-hidden="true" />
              <span>Estimates, not official grades</span>
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-slate-600 font-medium">
              Every calculator here — grade charts, weighted averages, GPA and CGPA converters,
              percentage tools and the loan estimators — works from published formulas and the
              numbers you type in. That makes each result a planning figure, not an official
              record. <strong>Treat every result on this site as an estimate until your
              institution confirms it.</strong>
            </p>
            <p className="text-xs text-slate-500 mt-2 font-mono">
              Last updated: December 2026 • Formulas and tables last reviewed on{' '}
              {new Date(`${CONTENT_REVIEWED_ON}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
            </p>
          </div>

          <article className="space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
                An independent site, not your institution
              </h2>
              <p className="text-slate-600 leading-[1.7] text-sm sm:text-base">
                Easy Grade Tool is run by Muhammad Mansoor Haidar as an independent calculator
                website. No school, college, university, examination board, education department
                or credential-evaluation agency operates, endorses or certifies it, in Pakistan or
                anywhere else. Institution names appear on conversion pages for one reason only:
                to identify whose published scale or ordinance a formula follows, so you can check
                it against the source.
              </p>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
                Where the formulas come from
              </h2>
              <p className="text-slate-600 leading-[1.7] text-sm sm:text-base">
                Grading scales shown here are the widely published conventions — the standard
                90/80/70/60 lines, the common plus/minus bands, and a labelled 7-point version —
                not rules handed down by any single authority. University CGPA pages follow each
                institution&apos;s publicly issued ordinance or notification where one could be
                verified, and say plainly where none could. When an official source publishes a
                different figure, the official source governs and the page is corrected; the
                methodology and correction process are described on the{' '}
                <Link to="/about" className="text-teal-700 font-semibold underline hover:text-teal-600">
                  About page
                </Link>
                .
              </p>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
                1. Your syllabus and registrar outrank this site
              </h2>
              <p className="text-slate-600 leading-[1.7] text-sm sm:text-base">
                Rounding thresholds, dropped-score rules, pass lines and faculty discretion differ
                between institutions, departments and sometimes individual courses. A result that
                is arithmetically correct here can therefore still differ from the grade your
                institution records. Before acting on any figure — enrolling, applying, accepting
                an offer or challenging a mark — confirm it with your teacher, department or
                registrar. Their record is the official one; this site only helps you estimate
                and prepare.
              </p>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-teal-600 " aria-hidden="true" />
                <span>2. Scales, conversions and credential evaluation</span>
              </h2>
              <p className="text-slate-600 leading-[1.7] text-sm sm:text-base">
                A letter grade converted here may not match the letter another school assigns to
                the same percentage, and a CGPA percentage produced by one university&apos;s
                ordinance must not be borrowed for a degree awarded by a different university.
                Admissions offices and credential evaluators apply their own conversion policies,
                which always take precedence over an estimate from this site. If a conversion
                page looks wrong for your batch or scheme, report it through the{' '}
                <Link to="/contact" className="text-teal-700 font-semibold underline hover:text-teal-600">
                  contact page
                </Link>{' '}
                with the ordinance or notification you are reading from, and it will be checked
                against that source.
              </p>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3 flex items-center gap-2">
                <Scale className="w-5 h-5 text-teal-600 " aria-hidden="true" />
                <span>3. Accuracy, warranties and liability</span>
              </h2>
              <p className="text-slate-600 leading-[1.7] text-sm sm:text-base">
                The calculators are provided as they are, without any promise that a result fits
                your institution&apos;s policy or that the site will always be available and free
                of errors in every browser. Deadlines, admission decisions, scholarship
                eligibility and grade disputes remain your responsibility to confirm with the
                institution concerned; a figure from this site is never a substitute for that
                confirmation. The full warranty and liability wording that governs use of the
                site is set out in the{' '}
                <Link to="/terms" className="text-teal-700 font-semibold underline hover:text-teal-600">
                  Terms of Use
                </Link>
                , which prevail if this summary and the Terms ever differ.
              </p>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
                4. Links to universities and other sites
              </h2>
              <p className="text-slate-600 leading-[1.7] text-sm sm:text-base">
                Conversion pages link to official university documents so you can read the source
                yourself. Those documents belong to their publishers, who may revise, move or
                withdraw them without notice; a link here is a citation, not an endorsement of
                everything on the destination site, and this site does not control the content,
                privacy practices or terms of any third-party page. If a source link stops
                working, the formula it supported should be treated as needing re-verification
                until the document is found again.
              </p>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
                5. Financial and planning tools
              </h2>
              <p className="text-slate-600 leading-[1.7] text-sm sm:text-base">
                The loan and payment estimators on this site illustrate arithmetic — how a
                balance, rate and term combine — using the figures you enter. They are not
                financial advice, a lending offer, or a prediction of what any bank will charge.
                Actual repayments depend on the lender&apos;s rate, fees, compounding method and
                contract terms, so confirm any borrowing decision against the lender&apos;s own
                disclosure documents rather than an estimate produced here.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200/80 ">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3 flex items-center gap-2">
                <Mail className="w-5 h-5 text-teal-600 " aria-hidden="true" />
                <span>6. Questions about this disclaimer</span>
              </h2>
              <p className="text-slate-600 leading-[1.7] text-sm sm:text-base">
                Questions about what a result here does or does not guarantee, or about the
                source behind a formula, can be sent to Muhammad Mansoor Haidar at{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 text-teal-700 underline font-semibold hover:text-teal-600"
                >
                  <EmailIcon className="w-3.5 h-3.5 shrink-0" />{CONTACT_EMAIL}
                </a>{' '}
                or through the contact form in the site footer. The canonical version of this page
                is{' '}
                <a
                  href={`${BASE_CANONICAL_ORIGIN}/disclaimer/`}
                  className="text-teal-700 underline font-semibold hover:text-teal-600 break-all"
                >
                  {`${BASE_CANONICAL_ORIGIN}/disclaimer/`}
                </a>
                .
              </p>
              <p className="text-sm sm:text-base leading-[1.7] text-slate-600 mt-3 flex items-start gap-2">
                <FileText className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  This page explains the limits of the results in plain language. The binding
                  wording sits in the Terms of Use, and the Terms govern wherever the two differ.
                </span>
              </p>
            </div>
          </article>
          <TrustFaq faqs={FAQS} />
          <FounderCard note="Muhammad Mansoor Haidar operates Easy Grade Tool independently from Lahore, Pakistan. He maintains the calculators on this site, checks their formulas against published grading scales and university ordinances, and reads correction messages himself. No school, college, university, examination board or education department endorses or runs this service." />
        </div>
      </div>
    </>
  );
};
