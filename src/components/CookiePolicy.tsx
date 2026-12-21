import React from 'react';
import { Link } from './SlashLink';
import { SEO } from './SEO';
import { ToolHeading } from './ToolHeading';
import { AmbientAura } from './AmbientAura';
import { SEO_STATIC_PAGES } from '../data/seoConfig';
import { FounderCard, TrustFaq, trustSchema, TRUST } from './TrustShared';
import { EmailIcon } from './ContactIcons';

const FAQS = [
  { q: 'Does Easy Grade Tool use advertising cookies?', a: 'No. There are no ads and no advertising or cross-site tracking cookies on Easy Grade Tool today. If advertising is ever added, this policy will be updated first, including any Google AdSense / DoubleClick DART cookie disclosure and opt-out controls.' },
  { q: 'What happens if I clear cookies and site data?', a: 'Saved calculator entries stored in this browser are removed, and Google Analytics cookies are deleted. Every calculator still works; you simply start with empty fields.' },
];

export const CookiePolicy: React.FC = () => {
  const seo = SEO_STATIC_PAGES.cookie;
  return (
    <>
      <SEO title={seo.title} description={seo.description} canonicalUrl={seo.canonicalUrl}
        ogImage={seo.ogImagePlaceholder} keywords={seo.keywords}
        applicationCategory={seo.applicationCategory} featureList={seo.featureList}
        schemaType="WebPage" schemaData={trustSchema('WebPage', '/cookie-policy/', seo.title, seo.description, FAQS)} />
      <ToolHeading badge="Legal & Privacy" title="Cookie Policy — Easy Grade Tool"
        description="Exactly which cookies and browser storage Easy Grade Tool uses, what is never stored, and step-by-step instructions to clear them in any browser." hideSteps />
      <div className="relative tool-layout font-sans">
        <AmbientAura />
        <div className="w-full max-w-4xl mx-auto space-y-8 min-w-0 [overflow-wrap:anywhere]">
          <article className="seo-article bg-white/80 rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-10 space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">What Are Cookies &amp; Local Storage</h2>
              <p className="text-slate-600 leading-[1.7]">Cookies are small files a website asks your browser to store. HTML5 <code>localStorage</code> is similar browser storage that stays on your own device until you clear it. Easy Grade Tool uses both, only as listed below — calculator inputs are never uploaded to a server.</p>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Exact Cookies &amp; Storage Used on Easy Grade Tool</h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 leading-[1.7]">
                <li><strong>Essential / functional local storage:</strong> saved calculator entries only — GPA course lists (including semester, weighted, high-school and college GPA tools) and Quick Grader state — stored locally on your device. The site is light-mode only: no theme preference and no recently-used-tools list are stored.</li>
                <li><strong>Analytics cookies (only with your consent):</strong> Google Analytics (measurement ID G-H9RJ2Q89XF) loads only after you tap Accept on the cookie banner, and then may set cookies to count visits and see which calculators are used, under Google&apos;s privacy policy. If you decline, it never loads. It never receives the grades or names you type. Your choice is stored in this browser (<code>egt-cookie-consent</code>); clearing site data resets it and the banner returns.</li>
                <li><strong>Advertising cookies:</strong> none today. Easy Grade Tool carries no ads and no advertising identifiers. If advertising (for example Google AdSense) is added later, this page will disclose the cookies, including DoubleClick DART cookies, and the opt-out controls before they are used.</li>
                <li><strong>Offline cache:</strong> a service worker caches the site&apos;s static files on your device so calculators work offline.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">How to Manage or Clear Cookies</h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 leading-[1.7]">
                <li><strong>Chrome (desktop):</strong> 1) Open Settings. 2) Privacy and security → Third-party cookies → See all site data and permissions. 3) Search easygradetool.com. 4) Click the delete icon and confirm.</li>
                <li><strong>Edge:</strong> 1) Open Settings. 2) Cookies and site permissions → Manage and delete cookies and site data → See all cookies and site data. 3) Search easygradetool.com and remove it.</li>
                <li><strong>Safari (Mac):</strong> 1) Safari → Settings → Privacy. 2) Manage Website Data. 3) Search easygradetool.com, select it, then Remove.</li>
                <li><strong>Mobile Chrome:</strong> 1) Open easygradetool.com. 2) Tap the tune/lock icon beside the address → Site settings. 3) Clear &amp; reset → Clear data.</li>
                <li><strong>Mobile Safari:</strong> 1) iPhone Settings → Safari → Advanced → Website Data. 2) Search easygradetool.com and swipe to delete.</li>
              </ul>
              <p className="text-slate-600 leading-[1.7]">See also our <Link to="/privacy" className="text-teal-700 font-semibold underline">Privacy Policy</Link>. Questions: <a className="inline-flex items-center gap-1.5 underline font-semibold break-all" href={`mailto:${TRUST.email}`}><EmailIcon className="w-5 h-5 shrink-0 text-[#2563eb]" />{TRUST.email}</a>.</p>
            </div>
            <p className="pt-4 border-t border-slate-200/60 text-xs font-mono text-slate-500">Last updated: {TRUST.updated}</p>
          </article>
          <TrustFaq faqs={FAQS} />
          <FounderCard note="Muhammad Mansoor Haidar runs Easy Grade Tool from Lahore, Pakistan and maintains this cookie disclosure himself. If a cookie described here behaves differently in your browser, tell him which page and browser you used so the disclosure can be corrected." />
        </div>
      </div>
    </>
  );
};
export default CookiePolicy;
