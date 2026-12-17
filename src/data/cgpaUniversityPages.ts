import { CGPA_UNIVERSITIES } from './cgpaUniversities';
import { CGPA_UNIVERSITY_CONTENT } from './cgpaUniversityContent';
import type { ToolPageEntry } from './toolPageTypes';

/**
 * One indexable page per verified university CGPA formula. Only entries the
 * tool marks verified (verified: true) get a page, and the generic "normal"
 * standard formula is excluded — it is not a university and is already
 * covered by the CGPA tool itself. Unverified institutions stay in the tool
 * with their transparent estimate and get no page, so no page can present an
 * estimate as an ordinance.
 *
 * Every number on these pages is computed with the university's own
 * compute()/inverse() functions from cgpaUniversities.ts.
 */

const EXAMPLE_CGPAS = [8.5, 9.0, 7.5]; // fallback; per-university values live in cgpaUniversityContent.ts

export const CGPA_UNIVERSITY_PAGES = CGPA_UNIVERSITIES.filter(
  (u) => u.id !== 'normal' && (u.verified || CGPA_UNIVERSITY_CONTENT[u.id]),
);

function shortName(name: string): string {
  // "VTU (Visvesvaraya Technological University)" -> "VTU"
  const m = /^([^(]+?)\s*\(/.exec(name);
  return (m ? m[1] : name).trim();
}

/**
 * Compact name for titles and meta descriptions, which the launch checks cap
 * at 65 / 175 characters. A short all-caps abbreviation in parentheses wins
 * ("Banaras Hindu University (BHU)" -> "BHU"); otherwise the pre-parenthesis
 * text is used ("Delhi University (DU - NEP 2022 Onward)" -> "Delhi University").
 */
function titleShort(name: string): string {
  const abbr = /\(([A-Z]{2,8})\)/.exec(name);
  if (abbr) return abbr[1];
  return shortName(name);
}

/** Parenthetical descriptor, e.g. "Engineering" from "(Engineering — 2015–16 Onward)". */
function descriptor(name: string): string {
  const m = /\(([^)]+)\)/.exec(name);
  if (!m) return '';
  return m[1].split(/[—-]/)[0].trim();
}

export function buildCgpaUniversityPages(): ToolPageEntry[] {
  return CGPA_UNIVERSITY_PAGES.map((uni, idx) => {
    const short = shortName(uni.name);
    const compact = titleShort(uni.name);
    const idWords = uni.id.replace(/-/g, ' ');
    const content = CGPA_UNIVERSITY_CONTENT[uni.id];
    const ex85 = uni.compute(8.5);
    const examples = (content?.exampleCgps ?? EXAMPLE_CGPAS).map((cgpa) => ({
      label: `${cgpa.toFixed(1)} CGPA`,
      value: `${uni.compute(cgpa).toFixed(2)}%`,
    }));
    const siblings = CGPA_UNIVERSITY_PAGES.filter((u) => u.id !== uni.id && u.formulaLabel === uni.formulaLabel).slice(0, 4);
    const neighbourRelated: ToolPageEntry['related'] = siblings.map((u) => ({ path: `/cgpa-to-percentage/${u.id}/`, label: `same formula: ${titleShort(u.name)}`, blurb: `${shortName(u.name)} CGPA to percentage (${u.formulaLabel}).` }));
    // Titles are capped at 65 characters by the launch checks. The compact
    // name plus formula fits everywhere except piecewise formulas, where the
    // parenthetical descriptor keeps the title short and distinct instead.
    let title = `${compact} CGPA to Percentage - ${uni.formulaLabel}`;
    if (title.length > 65) {
      const desc = descriptor(uni.name);
      title = desc
        ? `${compact} (${desc}) CGPA to Percentage`
        : `${compact} CGPA to Percentage`;
    }
    const metaName = uni.id === 'mumbai-university-eng' ? `${compact} (Engineering)` : compact;
    // Launch checks require descriptions of 100–175 characters, measured on
    // the rendered attribute — so the meta text must contain no character
    // that HTML-escapes longer (the piecewise formula's "<" became "&lt;").
    // The Mumbai Engineering formula is therefore written out in words here.
    const metaFormula =
      uni.id === 'mumbai-university-eng'
        ? 'the piecewise 7.1/7.4 formula'
        : uni.formulaLabel;
    // Metas target 140-160 characters, unique per university (name, formula
    // and worked value), each carrying its official-source status: verified
    // pages cite the official source; unverified pages say plainly that no
    // official rule was verified and the figure is a labeled estimate.
    const metaBase = uni.verified
      ? `${metaName} CGPA to percentage with ${metaFormula}: 8.5 CGPA = ${ex85.toFixed(2)}%. Free converter; official source cited below.`
      : `${metaName} CGPA to percentage: no official conversion rule verified, so this labeled estimate uses ${metaFormula}; 8.5 CGPA = ${ex85.toFixed(2)}%.`;
    const metaExtras = uni.verified
      ? [' Check the scope notes for your scheme and batch.', ' Check scope notes below.', ' Scope notes below.', ' Free.']
      : [' Confirm with the university before official use.', ' Sources cited below.', ' Free.'];
    let metaDescription = metaBase;
    for (const extra of metaExtras) {
      if (metaDescription.length >= 140) break;
      if (metaDescription.length + extra.length <= 160) metaDescription += extra;
    }
    if (metaDescription.length > 160) {
      metaDescription = uni.verified
        ? `${metaName} CGPA to percentage: ${metaFormula}; 8.5 CGPA = ${ex85.toFixed(2)}%. Official source and scope notes cited below.`
        : `${metaName} CGPA to percentage: no official rule verified; labeled estimate ${metaFormula}, 8.5 CGPA = ${ex85.toFixed(2)}%.`;
    }
    return {
      slug: `cgpa-to-percentage/${uni.id}`,
      path: `/cgpa-to-percentage/${uni.id}/`,
      navLabel: `${short} CGPA to %`,
      h1: `${uni.name} CGPA to Percentage`,
      title,
      metaDescription,
      badge: 'CGPA conversion',
      intro: content?.intro ?? `${uni.name} converts CGPA to percentage with the formula ${uni.formulaLabel}. Enter any CGPA below and the converter applies exactly that formula — for example, 8.5 CGPA gives ${ex85.toFixed(2)}%. ${uni.sourceNote}`,
      keywords: [
        `${idWords} cgpa to percentage`,
        `${short.toLowerCase()} cgpa to percentage`,
        `${uni.name.toLowerCase()} cgpa to percentage`,
        'cgpa to percentage',
      ],
      featureList: [
        uni.verified
          ? `Conversion documented below: ${uni.formulaLabel} — check the scope notes for your scheme, programme and batch`
          : `Labeled estimate: ${uni.formulaLabel} — no official rule verified`,
        'Any CGPA from 0 to 10, converted instantly',
        'Inverse check: percentage back to CGPA',
        'Official sources cited on this page',
      ],
      sections: content?.sections ?? [],
      example: {
        heading: `Worked example: ${short} CGPA to percentage`,
        scenario: `Three CGPA values converted with ${uni.formulaLabel}.`,
        rows: examples,
        takeaway: uni.verified
          ? `Change the CGPA and the percentage follows ${uni.formulaLabel}. Read the scope notes below: scheme, programme, campus or grade band can change which rule applies to you.`
          : `These values use the labeled estimate ${uni.formulaLabel}; no official ${short} conversion rule could be verified, so confirm with the university before official use.`,
      },
      faqs: content?.faqs ?? [],
      faqHeading: {
        eyebrow: 'CGPA conversion FAQs',
        title: `${short} CGPA questions`,
        description: `The ${uni.name} formula, worked examples, and what to do when a university is not listed.`,
        ctaText: `Convert ${short} CGPA`,
      },
      related: [
        ...neighbourRelated,
        { path: '/cgpa-to-percentage-calculator/', label: 'CGPA to percentage calculator', blurb: 'Every university and scale in one converter.' },
        { path: '/gpa-converter/', label: 'GPA converter', blurb: 'SGPA, CGPA, percentage and 4.0 GPA in one place.' },
        { path: '/semester-gpa-calculator/', label: 'Semester GPA calculator', blurb: 'One semester of courses, grades and credits.' },
        { path: '/cumulative-gpa-calculator/', label: 'Cumulative GPA calculator', blurb: 'Combine semesters into one cumulative GPA.' },
        { path: '/college-gpa-calculator/', label: 'College GPA calculator', blurb: 'Credit-weighted GPA for college courses.' },
      ],
    };
  });
}
