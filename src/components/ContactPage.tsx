import React from 'react';
import { Link } from './SlashLink';
import {
  Mail,
  MessageSquare,
  HelpCircle,
  FileText,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { SEO } from './SEO';
import { ToolHeading } from './ToolHeading';
import { AmbientAura } from './AmbientAura';
import { SEO_STATIC_PAGES, CONTACT_EMAIL } from '../data/seoConfig';
import { CORRECTIONS_EMAIL } from '../data/siteIdentity';
import { FounderCard, MailtoForm, TrustFaq, trustSchema } from './TrustShared';
import { EmailIcon } from './ContactIcons';

const FAQS = [
  { q: 'How fast will I get a reply?', a: 'Support hours are Monday to Saturday, 9:00 AM to 6:00 PM PKT. Email, call or WhatsApp 03409290101 and Muhammad Mansoor Haidar will reply within those hours.' },
  { q: 'Can Easy Grade Tool change my official grade?', a: 'No. Easy Grade Tool is an independent calculator site, not your school or university. Results are estimates for planning; only your teacher or registrar can set or change an official grade.' },
  { q: 'What if a link or calculator page is broken?', a: 'Email support@easygradetool.com or WhatsApp 03409290101 with the page address and what happened. Broken links are fixed and re-checked before the next release.' },
  { q: 'How do I report a wrong result?', a: 'Email support@easygradetool.com with the calculator, the numbers you entered, the result shown and the result expected. Verified errors are fixed and covered by tests.' },
];

export const ContactPage: React.FC = () => {
  const seo = SEO_STATIC_PAGES.contact;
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
        schemaType="WebPage"
        schemaData={trustSchema('ContactPage', '/contact/', seo.title, seo.description, FAQS)}
      />

      <ToolHeading
        badge="Contact"
        title="Contact Easy Grade Tool – Support, Corrections & Feedback"
        description="Contact Muhammad Mansoor Haidar, Founder & Lead Operator of Easy Grade Tool — support, corrections and portal inquiries by email, call or WhatsApp."
        hideSteps
      />

      <div className="relative tool-layout font-sans">
        <AmbientAura />

        <div className="w-full max-w-4xl mx-auto space-y-8 min-w-0 [overflow-wrap:anywhere]">
          <FounderCard note="Messages sent from this page reach Muhammad Mansoor Haidar, the founder and lead operator of Easy Grade Tool in Lahore, Pakistan. He answers correction reports personally, so include the page address and the figure you expected when you write." />
          {/* Email card */}
          <div className="bg-gradient-to-r from-slate-50/80 to-blue-50/70 backdrop-blur-md rounded-3xl border border-white/60 shadow-sm p-6 sm:p-8 md:p-10 w-full">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight mb-4 flex items-center gap-2.5">
              <Mail className="w-6 h-6 text-teal-600 " aria-hidden="true" />
              <span>Email us directly</span>
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-slate-600 font-medium">
              The fastest way to reach Muhammad Mansoor Haidar, Founder &amp; Lead Operator, is by email. Write with a
              question about a calculator, a correction to a formula or a university CGPA conversion,
              a privacy request, or general feedback — every message goes to him directly.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              {/* UI overhaul 2026-11-30: new-design tokens — Coursera blue
                  #0056D2, hover #0b408b. The staged draft's hover:bg-black
                  (heavy black) is NOT carried over: light-mode-only. */}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0056D2] text-white text-xs sm:text-sm font-semibold hover:bg-[#0b408b] transition-colors shadow-xs active:scale-95"
              >
                <EmailIcon />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
            <p className="text-xs text-slate-500 mt-4">
              Corrections to a formula or a grading table can also be sent to{' '}
              <a
                href={`mailto:${CORRECTIONS_EMAIL}`}
                className="inline-flex items-center gap-1.5 text-teal-700 underline font-semibold hover:text-teal-600 break-all"
              >
                <EmailIcon className="w-3.5 h-3.5 shrink-0" />{CORRECTIONS_EMAIL}
              </a>
              .
            </p>
          </div>

          {/* Footer form card */}
          <div className="bg-white/80 rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-teal-600 " aria-hidden="true" />
              <span>Or use the contact form</span>
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-slate-600">
              Every page of the site has a <strong>Contact &amp; Feedback</strong> button in the
              footer. It opens a short form — your name, email address, and message — which opens a prefilled email to support@easygradetool.com. No account or sign-up is needed. If the form cannot send, email us
              directly at the address above instead.
            </p>
          </div>

          {/* What to write about */}
          <div className="bg-white/80 rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-teal-600 " aria-hidden="true" />
              <span>What to write about</span>
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base leading-[1.7]">
              <li>
                A question about a formula, a custom university scale, or a discrepancy you found
                in a course calculation.
              </li>
              <li>
                A university CGPA conversion that has changed — conversions follow each
                university&apos;s published ordinance, and corrections are applied when one changes.
              </li>
              <li>
                A privacy question, or a request about your data — for example access or deletion
                of something you submitted through a form.
              </li>
              <li>
                A problem with the site, or a feature you would like to see — the footer also has
                dedicated report-an-issue and suggest-a-feature forms.
              </li>
            </ul>
            <p className="text-sm sm:text-base leading-[1.7] text-slate-600">
              Please only include what is needed to answer your question. There is no need to send
              full transcripts, and never send passwords — this site has no accounts.
            </p>
          </div>

          {/* Related pages */}
          <div className="bg-white/80 rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <FileText className="w-5 h-5 text-teal-600 " aria-hidden="true" />
              <span>Before you write</span>
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base">
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <Link to="/about" className="text-teal-700 font-semibold underline hover:text-teal-600">
                    About &amp; Methodology
                  </Link>{' '}
                  — how the grading formulas work and who runs the site.
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <Link to="/privacy" className="text-teal-700 font-semibold underline hover:text-teal-600">
                    Privacy Policy
                  </Link>{' '}
                  — how calculations and voluntary form submissions are handled.
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <FileText className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <Link to="/disclaimer" className="text-teal-700 font-semibold underline hover:text-teal-600">
                    Disclaimer
                  </Link>{' '}
                  and{' '}
                  <Link to="/terms" className="text-teal-700 font-semibold underline hover:text-teal-600">
                    Terms of Use
                  </Link>{' '}
                  — what Easy Grade Tool results are, and the terms of use.
                </span>
              </li>
            </ul>
          </div>
          <MailtoForm />
          <TrustFaq faqs={FAQS} />
        </div>
      </div>
    </>
  );
};
