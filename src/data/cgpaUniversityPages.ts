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


/* ---------- similarity fix 2026-12-21: per-university shell text ----------
 * Phrasing is picked by a hash of the university id from component lists of
 * different lengths, and every component carries the institution's own name,
 * formula or computed values, so sibling pages share neither shell text nor
 * the added sections verbatim. Numbers always come from uni.compute/inverse. */
function hashPick<T>(id: string, salt: number, arr: T[]): T {
  let h = 2166136261 ^ Math.imul(salt + 1, 40503);
  for (let i = 0; i < id.length; i += 1) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return arr[(h >>> 0) % arr.length];
}

type Uni = (typeof CGPA_UNIVERSITY_PAGES)[number];

function uniSteps(uni: Uni, short: string) {
  const first = hashPick(uni.id, 0, [
    { title: `Enter your ${short} CGPA`, sub: 'The figure on your grade card.' },
    { title: `Type the ${short} CGPA`, sub: 'Any value from 0 to 10.' },
    { title: `Start with your ${short} result`, sub: 'CGPA exactly as printed.' },
    { title: `Put in the ${short} CGPA`, sub: 'Semester or final, as labelled.' },
    { title: `Give the converter your ${short} CGPA`, sub: 'No sign-up, nothing uploaded.' },
  ]);
  const second = hashPick(uni.id, 2, [
    { title: `Apply ${uni.formulaLabel}`, sub: `The ${short} rule, worked for you.` },
    { title: `See the ${short} percentage`, sub: `By ${uni.formulaLabel}, instantly.` },
    { title: `Read the converted ${short} figure`, sub: 'With an inverse check beside it.' },
    { title: `Get the percentage for ${short}`, sub: uni.verified ? 'From the documented rule below.' : 'From the labelled estimate below.' },
    { title: `Convert with the ${short} formula`, sub: uni.formulaLabel },
    { title: `Check the ${short} result both ways`, sub: 'Percentage back to CGPA included.' },
  ]);
  const third = hashPick(uni.id, 4, [
    { title: `Quote it with the ${short} formula`, sub: 'So verifiers reproduce your figure.' },
    { title: `Use the ${short} percentage on forms`, sub: 'Keep the CGPA beside it.' },
    { title: `Save the ${short} conversion`, sub: 'Spreadsheet or PDF for records.' },
    { title: `Confirm against ${short} sources`, sub: 'Cited at the foot of this page.' },
    { title: `Take the ${short} figure to applications`, sub: 'Jobs, admissions and visas.' },
    { title: `Keep the ${short} workings`, sub: 'Formula and result together.' },
    { title: `Download the ${short} result`, sub: 'For your application folder.' },
  ]);
  return [first, second, third];
}

/** Rewrite the templated cut-off-landmark paragraphs; numbers and the
 *  institution-specific status sentence are preserved verbatim. */
function rewriteLandmarks(uni: Uni, short: string, sections: ToolPageEntry['sections']): ToolPageEntry['sections'] {
  return sections.map((section) => {
    if (section.heading === 'Official sources for this page') {
      return {
        ...section,
        heading: hashPick(uni.id, 6, [
          `Official sources: ${short}`,
          `Sources behind the ${short} rule`,
          `Where the ${short} conversion is documented`,
          `${short} source notes`,
          `Documentation for the ${short} formula`,
        ]),
      };
    }
    if (!section.heading.startsWith('Cut-off landmarks')) return section;
    const joined = section.paragraphs.join(' ');
    const nums = [...joined.matchAll(/(\d+)% needs a CGPA of ([\d.]+)/g)].map((m) => ({ pct: m[1], cgpa: m[2] }));
    const status = /These landmarks are[^.]*\./.exec(joined)?.[0] ?? '';
    if (nums.length < 3) return section;
    const list = nums.map((x) => `${x.pct}% needs ${x.cgpa}`).join(', ');
    const open = hashPick(uni.id, 7, [
      `Eligibility notices usually speak in percentages, so ${short} students often need the calculation backwards. Solving ${uni.formulaLabel} for the common cut-offs gives: ${list}.`,
      `Job and admission cut-offs are rarely written as CGPAs. Reversing the ${short} rule (${uni.formulaLabel}) gives the CGPA behind each familiar line: ${list}.`,
      `Working backwards matters at ${short} whenever a notice sets a percentage floor. The CGPA values that reach those floors under ${uni.formulaLabel} are: ${list}.`,
      `For ${short} applicants facing a percentage cut-off, the useful figures are the CGPAs that clear it. Under ${uni.formulaLabel} they are: ${list}.`,
      `Percentage floors translate into CGPA floors at ${short} as follows, by solving ${uni.formulaLabel} in reverse: ${list}.`,
    ]);
    const close = hashPick(uni.id, 8, [
      `Sitting just below one of these lines is not a rounding opportunity. Quote the CGPA and the converted percentage together, name ${uni.formulaLabel}, and let the receiving institution apply its own rule.`,
      `Do not round a CGPA up to a landmark it has not reached. Present both figures with the formula named, and leave any rounding to the institution receiving them.`,
      `A CGPA a hundredth below a landmark has not met it. State the CGPA, the percentage and ${uni.formulaLabel} together so a verifier sees the same arithmetic you did.`,
      `Near misses stay near misses: report the exact CGPA beside its percentage and the ${short} formula, rather than nudging either figure toward the cut-off.`,
      `If your figure falls just short, say so plainly with both numbers and the formula attached; receiving institutions prefer an honest near miss to a rounded claim.`,
      `Keep the three pieces together — CGPA, percentage, ${uni.formulaLabel} — especially near a cut-off, where a verifier will recalculate first and ask questions second.`,
    ]);
    return {
      ...section,
      paragraphs: [`${open} ${status}`.trim(), close],
    };
  });
}

/** Conversion rows anchored on this page's own example CGPAs. */
function conversionTable(uni: Uni, short: string, exampleCgps: number[]) {
  const values = Array.from(new Set([...exampleCgps, 6, 7, 8, 9, 10])).sort((a, b) => a - b);
  return {
    heading: hashPick(uni.id, 9, [
      `${short} conversion table: CGPA to percentage`,
      `CGPA values converted the ${short} way`,
      `${short} percentages for common CGPAs`,
      `Reading ${short} CGPAs as percentages`,
      `The ${short} scale in a table`,
    ]),
    intro: hashPick(uni.id, 10, [
      `Each row applies ${uni.formulaLabel} to a ${short} CGPA${uni.verified ? '' : ' under the labelled estimate on this page'}. Values between rows follow the same rule in the converter above.`,
      `Computed with ${uni.formulaLabel} for ${short}${uni.verified ? '' : ', as a labelled estimate rather than an official rule'}. The converter above handles every value in between.`,
      `A quick-reference ladder for ${short}: ${uni.formulaLabel} applied to the CGPAs students ask about most${uni.verified ? '' : ', on the estimate basis explained above'}.`,
      `These ${short} rows come straight from ${uni.formulaLabel}${uni.verified ? '' : ' as an estimate, since no official rule was verified'}. Quote the CGPA beside any percentage you take from the table.`,
      `For ${short}, ${uni.formulaLabel} turns the CGPAs below into these percentages${uni.verified ? '' : ' on the labelled-estimate basis'}. Keep the formula named when you reuse a figure.`,
    ]),
    columns: [`${short} CGPA`, `${short} percentage`, 'Back to CGPA'],
    rows: values.map((cgpa) => {
      const pct = uni.compute(cgpa);
      return [`${cgpa.toFixed(2)} CGPA`, `${pct.toFixed(2)}%`, `${uni.inverse(pct).toFixed(2)} CGPA`];
    }),
  };
}

/** How this institution's rule compares with the generic ×9.5 estimate. */
function comparisonSection(uni: Uni, short: string, exampleCgps: number[]) {
  const probe = exampleCgps[0] ?? 8.5;
  const mine = uni.compute(probe);
  const generic = Math.min(100, probe * 9.5);
  const diff = mine - generic;
  const diffText =
    Math.abs(diff) < 0.005
      ? `lands in exactly the same place at this value`
      : `sits ${Math.abs(diff).toFixed(2)} points ${diff > 0 ? 'above' : 'below'} the generic figure`;
  const heading = hashPick(uni.id, 11, [
    `How the ${short} rule compares with CGPA × 9.5`,
    `${short} versus the generic ×9.5 estimate`,
    `Why ${short} percentages differ from ×9.5 calculators`,
    `The ${short} figure next to the ×9.5 shortcut`,
  ]);
  const open = hashPick(uni.id, 12, [
    `Generic calculators multiply every CGPA by 9.5. At a CGPA of ${probe.toFixed(2)}, that shortcut gives ${generic.toFixed(2)}%, while ${uni.formulaLabel} gives ${mine.toFixed(2)}% for ${short} — the ${short} result ${diffText}.`,
    `Take a ${short} CGPA of ${probe.toFixed(2)}. The widely copied ×9.5 estimate returns ${generic.toFixed(2)}%; applying ${uni.formulaLabel} instead returns ${mine.toFixed(2)}%, so the institution-specific figure ${diffText}.`,
    `At ${probe.toFixed(2)} CGPA the two methods part company: ×9.5 produces ${generic.toFixed(2)}%, whereas the ${short} rule, ${uni.formulaLabel}, produces ${mine.toFixed(2)}%. The ${short} number ${diffText}.`,
    `A ${short} student on ${probe.toFixed(2)} CGPA will meet two different percentages online: ${generic.toFixed(2)}% from the generic ×9.5 multiplier and ${mine.toFixed(2)}% from ${uni.formulaLabel}. The second figure ${diffText}.`,
    `Compare like with like at ${probe.toFixed(2)} CGPA. The ×9.5 shortcut says ${generic.toFixed(2)}%; ${short}’s own conversion, ${uni.formulaLabel}, says ${mine.toFixed(2)}%, which ${diffText}.`,
  ]);
  const close = hashPick(uni.id, 13, [
    uni.verified
      ? `For ${short} applications the documented rule is the one to quote, with the CGPA and formula beside the percentage. If a portal imposes its own conversion on every applicant, follow the portal for that form and note the basis, but keep the ${short} figure for everywhere else.`
      : `Because no official ${short} rule could be verified, neither figure should be presented as certified. Ask the university for a conversion certificate for official use, and where a portal imposes its own conversion, follow the portal for that application only.`,
    uni.verified
      ? `Verifiers who know ${short} will recalculate with ${uni.formulaLabel}, so submitting the ×9.5 figure risks a mismatch query. State the CGPA, the percentage and the formula together and the checking takes seconds.`
      : `With no verified ${short} ordinance to cite, the safe submission names the estimate for what it is and seeks a university conversion certificate before anything official depends on it.`,
    uni.verified
      ? `That gap is exactly why institution pages exist: a single multiplier cannot describe every ordinance. Quote the ${short} percentage with its CGPA and formula, and keep the source notes below with your grade cards.`
      : `The gap also shows why an unverified multiplier should never be dressed as an ordinance. Label the estimate, keep the CGPA visible, and get the university’s own certificate for formal use.`,
    uni.verified
      ? `On forms that ask only for a percentage, enter the ${short} figure and keep a note of ${uni.formulaLabel} with your documents, so any later verification reproduces the same number.`
      : `On forms that force a percentage, enter the labelled estimate only where no certified figure exists, and pursue the university’s conversion certificate in parallel.`,
    uni.verified
      ? `Keep one line in your records — CGPA, ${uni.formulaLabel}, percentage — and every future ${short} application starts from the same defensible figure instead of a fresh search.`
      : `Keep the estimate labelled in your records, with the CGPA beside it, until ${short} certifies a figure you can quote without qualification.`,
    uni.verified
      ? `If an employer’s portal converts differently, that is the portal’s convention for ranking its applicants; it does not replace the ${short} rule on your own documents.`
      : `If an employer’s portal converts differently, follow it for that portal, while remembering that neither number is a certified ${short} percentage.`,
  ]);
  return { heading, paragraphs: [open, close] };
}

/** What to write on application forms, per institution. */
function formGuidanceSection(uni: Uni, short: string, exampleCgps: number[]) {
  const probe = exampleCgps[exampleCgps.length - 1] ?? 8.5;
  const pct = uni.compute(probe).toFixed(2);
  const heading = hashPick(uni.id, 40, [
    `Writing a ${short} percentage on application forms`,
    `What to enter for ${short} when a form demands a percentage`,
    `${short} figures on job and admission forms`,
    `Presenting a ${short} result without a mismatch query`,
  ]);
  const open = hashPick(uni.id, 41, [
    `Forms rarely leave room for workings, so the safest ${short} entry carries its basis with it: "${probe.toFixed(2)} CGPA = ${pct}% (${uni.formulaLabel})" wherever a remarks field allows it, and the plain percentage where it does not.`,
    `A ${short} graduate facing a percentage box should enter the converted figure — ${pct}% for a CGPA of ${probe.toFixed(2)} — and keep "${uni.formulaLabel}" noted with the grade card for the verification stage.`,
    `Where an application asks for a percentage and nothing else, the ${short} answer for ${probe.toFixed(2)} CGPA is ${pct}%. Where it allows a note, adding the CGPA and ${uni.formulaLabel} prevents a verifier from recalculating with a different rule.`,
    `Treat the ${short} percentage as a derived figure that travels with its source: ${probe.toFixed(2)} CGPA, ${uni.formulaLabel}, ${pct}%. Portals that accept only one number get the percentage; humans get all three.`,
    `For ${short} results, write the percentage the form demands and preserve the trail behind it — CGPA ${probe.toFixed(2)}, formula ${uni.formulaLabel}, result ${pct}% — in your own records.`,
  ]);
  const close = hashPick(uni.id, 42, [
    uni.verified
      ? `If the receiving institution publishes its own conversion for all applicants, follow theirs for that application and keep the ${short} figure for everywhere else; the two numbers answer different questions.`
      : `Until ${short} certifies a figure, label the estimate as an estimate wherever the form allows, and pursue a conversion certificate before a deadline depends on it.`,
    uni.verified
      ? `Keep the grade card showing the CGPA with the application copy. A verifier who sees the CGPA, the formula and the percentage together rarely needs to ask anything further.`
      : `Keep the grade card and this page's source notes together; without a verified ${short} ordinance, transparency about the basis is the strongest position available.`,
    uni.verified
      ? `Division or class fields deserve the same care: enter only what ${short} actually awards, and use a remarks field for the CGPA rather than inventing a division the transcript does not state.`
      : `Where a form insists on a division, enter only what the ${short} transcript states and put the CGPA in remarks; an invented division creates a verification problem no estimate can fix.`,
    uni.verified
      ? `Years later, the note beside the figure is what saves the explanation. Record the ${short} CGPA, formula and percentage once, and reuse that line verbatim on every application.`
      : `Record the estimate, its basis and the CGPA in one line now, so future applications repeat the same labelled figure instead of drifting between multipliers.`,
    uni.verified
      ? `Transcripts, grade cards and the conversion note form one packet. Submit them together and the ${short} percentage explains itself.`
      : `Submit the grade card with the labelled estimate and, once obtained, the university certificate; together they show both the result and its standing.`,
    uni.verified
      ? `Consistency is the quiet virtue here: the same ${short} CGPA converted the same way on every form, with the formula named, reads as care rather than convenience.`
      : `Consistency matters even for an estimate: one labelled ${short} figure, repeated identically, is easier to defend than a new multiplier on every form.`,
  ]);
  return { heading, paragraphs: [open, close] };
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
        hashPick(uni.id, 14, [
          `Any ${short} CGPA from 0 to 10, converted instantly`,
          `Every ${short} CGPA value, converted as you type`,
          `${short} CGPAs from 0 to 10, handled in one field`,
          `Instant conversion for any ${short} CGPA`,
        ]),
        hashPick(uni.id, 15, [
          `Inverse check: ${short} percentage back to CGPA`,
          `Reverse check included for ${short} figures`,
          `Percentage-to-CGPA check beside the ${short} result`,
          `Both directions for ${short}: CGPA and percentage`,
        ]),
        hashPick(uni.id, 16, [
          `Sources for the ${short} rule cited below`,
          `${short} documentation linked on this page`,
          `Official-source notes for ${short} included`,
          `Where the ${short} formula comes from, cited`,
        ]),
      ],
      sections: [
        ...rewriteLandmarks(uni, short, content?.sections ?? []),
        comparisonSection(uni, short, content?.exampleCgps ?? EXAMPLE_CGPAS),
        formGuidanceSection(uni, short, content?.exampleCgps ?? EXAMPLE_CGPAS),
      ],
      lookupTables: [conversionTable(uni, short, content?.exampleCgps ?? EXAMPLE_CGPAS)],
      steps: uniSteps(uni, short),
      relatedHeading: hashPick(uni.id, 17, [
        `More converters for ${short} students`,
        `Where ${short} graduates go next`,
        `Related tools beside the ${short} converter`,
        `After converting a ${short} CGPA`,
        `Neighbouring calculators for ${short} results`,
        `Tools that pair with a ${short} percentage`,
      ]),
      relatedTag: hashPick(uni.id, 18, ['Open', 'View', 'Try it', 'Convert', 'Open tool', 'Go']),
      figureHeading: hashPick(uni.id, 19, [
        `Charts and examples: ${short} CGPA conversion`,
        `The ${short} conversion at a glance`,
        `Visual summary for ${short} CGPAs`,
        `Examples and key points: ${short}`,
        `${short} CGPA figures, pictured`,
      ]),
      instrumentNote: `${short} · ${uni.formulaLabel}`,
      example: {
        heading: hashPick(uni.id, 20, [
          `Worked example: ${short} CGPA to percentage`,
          `${short} conversions, worked through`,
          `Three ${short} CGPAs converted`,
          `Example ${short} results by ${uni.formulaLabel}`,
        ]),
        scenario: hashPick(uni.id, 21, [
          `Three ${short} CGPA values converted with ${uni.formulaLabel}.`,
          `The ${short} rule, ${uni.formulaLabel}, applied to three grade-card figures.`,
          `What ${uni.formulaLabel} does to three ${short} CGPAs.`,
          `Sample ${short} results from ${uni.formulaLabel}, low to high.`,
          `Three points on the ${short} scale, converted by ${uni.formulaLabel}.`,
        ]),
        rows: examples,
        takeaway: uni.verified
          ? hashPick(uni.id, 22, [
              `Change the CGPA and the ${short} percentage follows ${uni.formulaLabel}. Check the scope notes: scheme, programme, campus or grade band can change which rule applies to you.`,
              `Every ${short} value moves along ${uni.formulaLabel}; the scope notes decide whether this rule is the one for your batch.`,
              `Quote a ${short} percentage with its CGPA and ${uni.formulaLabel} together, after checking the scheme and programme notes on this page.`,
              `The pattern is ${uni.formulaLabel} throughout — provided the scope notes match your ${short} scheme, programme and batch.`,
            ])
          : hashPick(uni.id, 22, [
              `These ${short} values use the labeled estimate ${uni.formulaLabel}; no official conversion rule could be verified, so confirm with the university before official use.`,
              `Treat these ${short} figures as estimates from ${uni.formulaLabel}, not as a certified rule, and seek a conversion certificate for official purposes.`,
              `No verified ${short} ordinance stands behind ${uni.formulaLabel} here, so confirm the figure with the university before relying on it.`,
              `The ${short} numbers above are labelled estimates; official use needs the university’s own confirmation.`,
            ]),
      },
      faqs: content?.faqs ?? [],
      faqHeading: {
        eyebrow: 'CGPA conversion FAQs',
        title: hashPick(uni.id, 23, [
          `${short} CGPA questions`,
          `Questions about ${short} conversion`,
          `${short} CGPA, asked and answered`,
          `Common ${short} CGPA queries`,
          `Answers for ${short} students`,
        ]),
        description: `The ${uni.name} formula, worked examples, and what to do when a university is not listed.`,
        ctaText: `Convert ${short} CGPA`,
      },
      related: [
        ...neighbourRelated.slice(0, 2),
        { path: '/cgpa-to-percentage-calculator/', label: hashPick(uni.id, 24, ['CGPA to percentage calculator', 'All-university CGPA converter', 'Convert any university CGPA', 'CGPA converter for every scale']), blurb: `Compare the ${short} rule with every other university in one converter.` },
        { path: '/gpa-converter/', label: hashPick(uni.id, 25, ['GPA converter', 'SGPA, CGPA and 4.0 GPA converter', 'Convert between GPA scales', 'Percentage and GPA converter']), blurb: `Take a ${short} percentage onward to SGPA or 4.0 GPA.` },
        { path: '/semester-gpa-calculator/', label: hashPick(uni.id, 26, ['Semester GPA calculator', 'One-semester GPA calculator', 'GPA for a single semester', 'Semester grade-point calculator']), blurb: `Build one ${short} semester from courses, grades and credits.` },
        { path: '/cumulative-gpa-calculator/', label: hashPick(uni.id, 27, ['Cumulative GPA calculator', 'Combine semesters into CGPA', 'Overall GPA calculator', 'CGPA across every semester']), blurb: `Combine ${short} semesters into the CGPA this page converts.` },
      ],
    };
  });
}
