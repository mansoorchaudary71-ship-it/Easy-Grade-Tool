import React from 'react';
import { Link } from './SlashLink';
import { SEO } from './SEO';
import { ToolHeading } from './ToolHeading';
import { AmbientAura } from './AmbientAura';
import { SEO_STATIC_PAGES } from '../data/seoConfig';
import { FounderCard, TrustFaq, trustSchema, TRUST } from './TrustShared';

const FAQS = [
  { q: 'Does Easy Grade Tool use advertising cookies?', a: 'No. There are no ads and no advertising or cross-site tracking cookies on Easy Grade Tool today. If advertising is ever added, this policy will be updated first, including any Google AdSense / DoubleClick DART cookie disclosure and opt-out controls.' },
  { q: 'What happens if I clear cookies and site data?', a: 'Saved calculator entries and your theme preference stored in this browser are removed, and Google Analytics cookies are deleted. Every calculator still works; you simply start with empty fields.' },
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
        description="Exactly which cookies and browser storage Easy Grade Tool uses, and how to clear them." hideSteps />
      <div className="relative tool-layout font-sans">
        <AmbientAura />
        <div className="w-full max-w-4xl mx-auto space-y-8 min-w-0 [overflow-wrap:anywhere]">
          <article className="seo-article bg-white/80 rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-10 space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">What Are Cookies &amp; Local Storage</h2>
              <p className="text-slate-600 leading-relaxed">Cookies are small files a website asks your browser to store. HTML5 <code>localStorage</code> is similar browser storage that stays on your own device until you clear it. Easy Grade Tool uses both, only as listed below — calculator inputs are never uploaded to a server.</p>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Exact Cookies &amp; Storage Used on Easy Grade Tool</h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 leading-relaxed">
                <li><strong>Essential / functional local storage:</strong> saved calculator entries (for example a GPA course list or Quick Grader state), your light/dark theme preference, and recently used tools — stored locally on your device only.</li>
                <li><strong>Analytics cookies:</strong> Google Analytics (measurement ID G-H9RJ2Q89XF) may set cookies to count visits and see which calculators are used, under Google&apos;s privacy policy. It never receives the grades or names you type.</li>
                <li><strong>Advertising cookies:</strong> none today. Easy Grade Tool carries no ads and no advertising identifiers. If advertising (for example Google AdSense) is added later, this page will disclose the cookies, including DoubleClick DART cookies, and the opt-out controls before they are used.</li>
                <li><strong>Offline cache:</strong> a service worker caches the site&apos;s static files on your device so calculators work offline.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">How to Manage or Clear Cookies</h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 leading-relaxed">
                <li><strong>Chrome:</strong> Settings → Privacy and security → Third-party cookies → See all site data, search easygradetool.com, then delete.</li>
                <li><strong>Edge:</strong> Settings → Cookies and site permissions → Manage and delete cookies and site data.</li>
                <li><strong>Safari:</strong> Settings → Privacy → Manage Website Data, then remove easygradetool.com.</li>
                <li><strong>Mobile browsers:</strong> open site settings for easygradetool.com and choose Clear data / Clear cookies.</li>
              </ul>
              <p className="text-slate-600 leading-relaxed">See also our <Link to="/privacy" className="text-teal-700 font-semibold underline">Privacy Policy</Link>. Questions: <a className="underline font-semibold break-all" href={`mailto:${TRUST.email}`}>{TRUST.email}</a>.</p>
            </div>
            <p className="pt-4 border-t border-slate-200/60 text-xs font-mono text-slate-500">Last updated: {TRUST.updated}</p>
          </article>
          <TrustFaq faqs={FAQS} />
          <FounderCard />
        </div>
      </div>
    </>
  );
};
export default CookiePolicy;
