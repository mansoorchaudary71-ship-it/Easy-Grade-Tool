import React from 'react';
import { Link } from './SlashLink';
import {
  ShieldCheck,
  Lock,
  Laptop,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { SEO } from './SEO';
import { ToolHeading } from './ToolHeading';
import { AmbientAura } from './AmbientAura';
import { SEO_STATIC_PAGES, CONTACT_EMAIL } from '../data/seoConfig';
import { FounderCard, trustSchema, TRUST } from './TrustShared';
import { EmailIcon } from './ContactIcons';

export const PrivacyPolicy: React.FC = () => {
  const seo = SEO_STATIC_PAGES.privacy;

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
        schemaData={trustSchema('WebPage', '/privacy/', seo.title, seo.description)}
      />

      <ToolHeading
        badge="Legal & Privacy"
        title="Privacy Policy – Easy Grade Tool"
        description="How the calculators run locally in your browser, how the email contact forms work, and how Google Analytics is used on this site."
        hideSteps
      />

      <div className="relative tool-layout font-sans">
        <AmbientAura />

        <div className="w-full max-w-4xl mx-auto space-y-8 min-w-0 [overflow-wrap:anywhere]">
          {/* Key Privacy Highlights Card */}
          <div className="bg-gradient-to-r from-slate-50/80 to-blue-50/70 backdrop-blur-md rounded-3xl border border-white/60 shadow-sm p-6 sm:p-8 md:p-10 w-full">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight mb-4 flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-teal-600 " aria-hidden="true" />
              <span>Core Privacy Architecture</span>
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-slate-600 font-medium">
              Easy Grade Tool is designed to provide powerful, immediate academic tools while maintaining complete transparency. Calculations execute directly within your browser. The site has no server or database: contact forms open your own email app, and Google Analytics counts visits as disclosed below.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/60 shadow-xs">
                <Laptop className="w-5 h-5 text-teal-600 mb-2" aria-hidden="true" />
                <h3 className="text-sm font-bold text-slate-800 ">In-Browser Calculations</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  Grades, weights, GPA, loan amounts, and test scores run 100% in your device&apos;s local memory and are never transmitted to our servers.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/60 shadow-xs">
                <Database className="w-5 h-5 text-blue-600 mb-2" aria-hidden="true" />
                <h3 className="text-sm font-bold text-slate-800 ">Email-Only Contact</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  The footer forms open a prefilled email in your own mail app. Nothing is sent until you press send there, and we receive only that email.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/60 shadow-xs">
                <Lock className="w-5 h-5 text-amber-600 mb-2" aria-hidden="true" />
                <h3 className="text-sm font-bold text-slate-800 ">Local Cryptography</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  Password generation uses your browser&apos;s native Web Cryptography API locally without any network requests.
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Policy Article */}
          <article className="seo-article bg-gradient-to-r from-slate-50/80 to-blue-50/70 backdrop-blur-md rounded-3xl border border-white/60 shadow-sm p-6 sm:p-10 font-sans space-y-8">
            
            {/* 1. In-Browser Calculator Processing */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-100 text-teal-800 text-sm font-bold">1</span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">Zero Server Storage: Calculators Run Locally in the Browser</h2>
              </div>
              <p className="text-slate-600 leading-[1.7] mb-3">
                All calculation tools provided on this website—including the <Link to="/" className="text-teal-700 font-semibold underline hover:text-teal-600">Quick Grade Chart</Link>, <Link to="/grade-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">Weighted Grade Calculator</Link>, <Link to="/gpa-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">GPA Calculator</Link>, <Link to="/cgpa-to-percentage-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">CGPA to Percentage Calculator</Link>, <Link to="/percentage-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">Percentage Calculator</Link>, <Link to="/tip-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">Tip Calculator</Link>, <Link to="/loan-calculator" className="text-teal-700 font-semibold underline hover:text-teal-600">Loan &amp; Mortgage Calculator</Link>, and <Link to="/password-generator" className="text-teal-700 font-semibold underline hover:text-teal-600">Password Generator</Link>—execute entirely within your device&apos;s web browser using JavaScript and HTML5.
              </p>
              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/60 text-xs sm:text-sm text-slate-600 space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span><strong>No calculation inputs are transmitted to our servers:</strong> Your course names, quiz scores, assignment weights, GPA scales, loan balances, interest rates, and generated passwords remain strictly inside your browser memory.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span><strong>Zero server storage of your records:</strong> grades, scores, course lists and other saved calculator entries are stored only in your own browser (localStorage) — Easy Grade Tool keeps no database of personal academic records.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span><strong>No user accounts or logins:</strong> You are not required to create an account, provide identification, or log in to use any calculator.</span>
                </div>
              </div>
            </div>

            {/* 2. Email forms (static site: no backend) */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-100 text-teal-800 text-sm font-bold">2</span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">Contact Forms: Email Only, No Server</h2>
              </div>
              <p className="text-slate-600 leading-[1.7] mb-4">
                Easy Grade Tool is a static website with no application server and no database.
                The subscribe, contact, report-an-issue and request-a-feature forms in the footer
                do not send anything to a server: they open your own email app with a prefilled
                message addressed to {CONTACT_EMAIL}, and nothing is delivered until you press
                send in that app. What we receive is simply the email you choose to send, kept in
                that mailbox so we can reply and fix reported errors.
              </p>
            </div>

            {/* 3. Analytics */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-100 text-teal-800 text-sm font-bold">3</span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">Information We Collect Automatically: Analytics &amp; Server Logs</h2>
              </div>
              <p className="text-slate-600 leading-[1.7] mb-4">
                This site uses Google Analytics (measurement ID G-H9RJ2Q89XF) to count visits
                and see which calculators are used, but only with your consent: it loads from
                googletagmanager.com only after you tap Accept on the cookie banner, and if
                you decline it never loads and sets no cookies. When it does run, Google
                Analytics may set cookies in your browser and
                receives standard visit data such as the pages you view, your approximate
                location, device and browser type, and IP address, under Google&apos;s own
                privacy policy. It does not receive the grades, scores or names you type into
                the calculators — those never leave your browser. There are no ads and no
                cross-site advertising identifiers on this site. You can block analytics with
                your browser&apos;s tracking protection or an ad blocker and every calculator
                will still work. Like every website, the static hosting provider also keeps
                standard server logs (requested page, time, browser type and IP address) for
                security and reliability, and Google Search Console reports anonymized,
                aggregated search performance — neither is used to identify individual visitors.
              </p>
              <p className="text-slate-600 leading-[1.7] mb-4">
                <strong>Third-party advertising &amp; cookies (Google AdSense):</strong> Easy Grade
                Tool carries no advertising today, so no AdSense or DoubleClick DART cookies are
                set. If advertising is ever added, this policy and the{' '}
                <Link to="/cookie-policy" className="text-teal-700 font-semibold underline">Cookie Policy</Link>{' '}
                will be updated first, disclosing the ad cookies and the opt-out controls
                (including{' '}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 font-semibold underline hover:text-teal-600"
                >
                  Google&apos;s Ads Settings
                </a>
                ) before they are used. You can also review or change your Google ad
                personalisation choices there at any time.
              </p>
            </div>

            {/* 4. Cookies and Local Storage */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-100 text-teal-800 text-sm font-bold">4</span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">Browser Storage &amp; Cookies</h2>
              </div>
              <p className="text-slate-600 leading-[1.7] mb-3">
                Apart from the Google Analytics cookies described above, we use browser{' '}
                <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">localStorage</code>{' '}
                on your own device to remember calculator entries
                (for example a saved GPA course list or Quick Grader state) between visits.
                The site is light-mode only, so no theme preference is stored. That data stays in your
                browser; it is not uploaded. Fonts are self-hosted, so no font requests go to
                Google. A service worker caches the site&apos;s static files on your device so
                the calculators work offline.
              </p>
              <p className="text-slate-600 leading-[1.7] text-xs sm:text-sm mt-3">
                You can clear all browser-stored data at any time through your browser&apos;s
                site settings.
              </p>
            </div>

            {/* 5. Deletion */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-100 text-teal-800 text-sm font-bold">5</span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">Unsubscribe, Access, or Delete Your Data</h2>
              </div>
              <p className="text-slate-600 leading-[1.7] mb-4">
                To unsubscribe from updates, or to have an email you sent us deleted, email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-1.5 font-bold underline"><EmailIcon className="w-3.5 h-3.5 shrink-0" />{CONTACT_EMAIL}</a>{' '}
                with the subject &quot;Unsubscribe&quot; or &quot;Data Deletion Request&quot; and
                the email address concerned. We will delete the matching messages from the
                mailbox and confirm by reply.
              </p>
            </div>

            {/* 6. Contact Information */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-100 text-teal-800 text-sm font-bold">6</span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">Data Privacy Contact</h2>
              </div>
              <p className="text-slate-600 leading-[1.7] mb-4 text-xs sm:text-sm">
                If you have questions regarding this Privacy Policy, wish to exercise your data access or deletion rights, or have inquiries regarding our data handling practices, please contact the data privacy contact directly: Muhammad Mansoor Haidar, H3, Johar Town, Lahore, Pakistan, <a href="tel:+923055728945" className="font-bold underline">03055728945</a> (call or WhatsApp, Monday – Saturday, 9:00 AM – 6:00 PM PKT), or by email:
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2457F5] text-white text-xs sm:text-sm font-semibold hover:bg-black transition-colors shadow-xs active:scale-95"
                >
                  <EmailIcon />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <Link
                  to="/terms"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 text-slate-800 text-xs sm:text-sm font-semibold hover:bg-slate-200 transition-colors"
                >
                  <span>Terms of Use &rarr;</span>
                </Link>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-100 text-teal-800 text-sm font-bold">7</span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">External School, University &amp; Board Links</h2>
              </div>
              <p className="text-slate-600 leading-[1.7] mb-4">
                Some pages link to external school, university, examination-board or reference
                websites so you can check an official scale or ordinance. Clicking such a link
                takes you to that organisation&apos;s own website, which is governed by its own
                privacy policy and terms — Easy Grade Tool does not control, and is not
                responsible for, data those sites collect.
              </p>
            </div>

            {/* Last Updated line updated to today */}
            <div className="pt-6 border-t border-slate-200/60 text-xs font-mono text-slate-600 ">
              Last updated: December 2026. Effective immediately for all visitors worldwide. Data privacy contact: Muhammad Mansoor Haidar, H3, Johar Town, Lahore, Pakistan, 03055728945.
            </div>
          </article>
          <FounderCard note="Privacy questions for Easy Grade Tool go to its operator, Muhammad Mansoor Haidar in Lahore, Pakistan, who also builds and maintains the calculators. Because entries stay in your browser, most privacy requests are answered by explaining what the site never receives in the first place." />
        </div>
      </div>
    </>
  );
};
