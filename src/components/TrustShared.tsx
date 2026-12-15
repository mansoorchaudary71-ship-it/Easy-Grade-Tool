import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, MapPin, Clock, User } from 'lucide-react';
import { BASE_CANONICAL_ORIGIN, CONTACT_EMAIL } from '../data/seoConfig';

/** Company & Trust entity data (user brief 2026-12-15, adapted for Easy Grade Tool). */
export const TRUST = {
  founder: 'Muhammad Mansoor Haider',
  role: 'Founder & Lead Operator',
  address: 'H3, Johar Town, Lahore, Pakistan',
  phoneDisplay: '03409290101',
  phoneIntl: '+92 340 9290101',
  tel: 'tel:+923409290101',
  whatsapp: 'https://wa.me/923409290101',
  email: CONTACT_EMAIL,
  hours: 'Monday – Saturday, 9:00 AM – 6:00 PM PKT',
  updated: 'December 2026',
};

export function trustSchema(pageType: string, path: string, name: string, description: string, faqs?: { q: string; a: string }[]) {
  const url = `${BASE_CANONICAL_ORIGIN}${path}`;
  const org = {
    '@type': 'Organization',
    '@id': `${BASE_CANONICAL_ORIGIN}/#organization`,
    name: 'Easy Grade Tool',
    url: `${BASE_CANONICAL_ORIGIN}/`,
    email: TRUST.email,
    telephone: '+92-340-9290101',
    logo: { '@type': 'ImageObject', url: `${BASE_CANONICAL_ORIGIN}/pwa-512x512.png`, width: 512, height: 512 },
    address: { '@type': 'PostalAddress', streetAddress: 'H3, Johar Town', addressLocality: 'Lahore', addressCountry: 'PK' },
    founder: { '@type': 'Person', name: TRUST.founder, jobTitle: TRUST.role },
    sameAs: ['https://github.com/mansoorchaudary71-ship-it'],
    contactPoint: {
      '@type': 'ContactPoint', contactType: 'customer support', email: TRUST.email,
      telephone: '+92-340-9290101', areaServed: 'Worldwide', availableLanguage: ['English', 'Urdu'],
    },
  };
  const graph: Record<string, unknown>[] = [
    { '@type': pageType, '@id': `${url}#webpage`, url, name, description, inLanguage: 'en', isPartOf: { '@id': `${BASE_CANONICAL_ORIGIN}/#organization` }, about: org },
    org,
  ];
  if (faqs && faqs.length) {
    graph.push({
      '@type': 'FAQPage', '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

const card = 'bg-white/80 rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-8 space-y-4';
const btn = 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors shadow-xs active:scale-95';

export const FounderCard: React.FC = () => (
  <section aria-labelledby="founder-title" className={card}>
    <h2 id="founder-title" className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2 m-0">
      <User className="w-5 h-5 text-teal-600" aria-hidden="true" /><span>Founder &amp; Editorial Transparency</span>
    </h2>
    <p className="text-sm sm:text-base leading-[1.7] text-slate-600 m-0">
      <strong>{TRUST.founder}</strong>, {TRUST.role} of Easy Grade Tool, builds the calculators,
      checks the grading formulas against published scales and university ordinances, and answers
      correction emails personally. He brings 10 years of hands-on experience in Pakistani
      utility billing systems, civic and municipal portals, and consumer digital e-services to
      the verification standards behind this site. Easy Grade Tool is independent and is not affiliated with any
      school, college, university, examination board or education department.
    </p>
    <ul className="space-y-2 text-sm sm:text-base text-slate-600 list-none p-0 m-0">
      <li className="flex gap-2"><MapPin className="w-4 h-4 mt-1 shrink-0 text-teal-600" aria-hidden="true" />{TRUST.address}</li>
      <li className="flex gap-2"><Phone className="w-4 h-4 mt-1 shrink-0 text-teal-600" aria-hidden="true" /><a className="underline font-semibold" href={TRUST.tel}>{TRUST.phoneDisplay}</a></li>
      <li className="flex gap-2"><Mail className="w-4 h-4 mt-1 shrink-0 text-teal-600" aria-hidden="true" /><a className="underline font-semibold break-all" href={`mailto:${TRUST.email}`}>{TRUST.email}</a></li>
      <li className="flex gap-2"><Clock className="w-4 h-4 mt-1 shrink-0 text-teal-600" aria-hidden="true" />Support hours: {TRUST.hours}</li>
    </ul>
    <div className="flex flex-wrap gap-3">
      <a href={TRUST.tel} className={`${btn} bg-[#0056D2] text-white hover:bg-[#0b408b]`}><Phone className="w-4 h-4" aria-hidden="true" />Call now</a>
      <a href={TRUST.whatsapp} target="_blank" rel="noopener noreferrer" className={`${btn} bg-emerald-600 text-white hover:bg-emerald-700`}><MessageCircle className="w-4 h-4" aria-hidden="true" />WhatsApp</a>
      <a href={`mailto:${TRUST.email}`} className={`${btn} bg-slate-100 text-slate-800 hover:bg-slate-200`}><Mail className="w-4 h-4" aria-hidden="true" />Email</a>
    </div>
    <p className="text-xs font-mono text-slate-500 m-0">Last updated: {TRUST.updated}</p>
  </section>
);

export const TrustFaq: React.FC<{ faqs: { q: string; a: string }[] }> = ({ faqs }) => (
  <section aria-labelledby="trust-faq" className={card}>
    <h2 id="trust-faq" className="mb-faq-heading text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">Frequently asked questions</h2>
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="mb-faq-item">
          <summary className="flex items-center justify-between gap-4 cursor-pointer font-semibold text-slate-800 text-sm sm:text-base px-4 sm:px-5 py-4">
            <span>{f.q}</span>
            <span className="mb-faq-toggle" aria-hidden="true">+</span>
          </summary>
          <p className="text-sm sm:text-base leading-[1.7] text-slate-600 px-4 sm:px-5 pb-5 mt-0 mb-0">{f.a}</p>
        </details>
      ))}
    </div>
  </section>
);

/** Honest mailto form: static site, no backend — opens the visitor's email app. */
export const MailtoForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Calculator question');
  const [message, setMessage] = useState('');
  const href = `mailto:${TRUST.email}?subject=${encodeURIComponent(`[Easy Grade Tool] ${subject}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
  const input = 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm sm:text-base text-slate-800';
  return (
    <section aria-labelledby="contact-form-title" className={card}>
      <h2 id="contact-form-title" className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight m-0">Send a message</h2>
      <p className="text-sm sm:text-base leading-[1.7] text-slate-600 m-0">
        This form opens your own email app with the message prefilled to {TRUST.email} — nothing is
        sent until you press send there, and no account is needed.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="text-sm font-semibold text-slate-700">Name<input aria-label="Name" className={input} value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="text-sm font-semibold text-slate-700">Email<input aria-label="Email" type="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      </div>
      <label className="block text-sm font-semibold text-slate-700">Subject
        <select aria-label="Subject" className={input} value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option>Calculator question</option><option>Formula correction</option><option>Broken link</option>
          <option>Privacy request</option><option>Feature idea</option><option>General inquiry</option>
        </select>
      </label>
      <label className="block text-sm font-semibold text-slate-700">Message
        <textarea aria-label="Message" rows={5} className={input} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <a href={href} className={`${btn} bg-[#0056D2] text-white hover:bg-[#0b408b]`}><Mail className="w-4 h-4" aria-hidden="true" />Open email app to send</a>
    </section>
  );
};
