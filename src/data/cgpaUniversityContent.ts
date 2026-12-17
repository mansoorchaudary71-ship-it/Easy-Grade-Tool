/**
 * Unique per-university content for the CGPA university pages, researched
 * 2026-12-12 against official university sources (each page cites its
 * sources in an "Official sources" section). Pages whose conversion rule
 * could not be verified from an official source say so plainly in the
 * copy and carry verified: false in cgpaUniversities.ts.
 */
import type { ToolPageFaq, ToolPageSection } from './toolPages';

export interface CgpaUniversityContent {
  intro: string;
  sections: ToolPageSection[];
  faqs: ToolPageFaq[];
  exampleCgps: number[];
}

export const CGPA_UNIVERSITY_CONTENT: Record<string, CgpaUniversityContent> = {
  "vtu": {
    "intro": "For a Visvesvaraya Technological University student, the first question is not the arithmetic but the scheme printed on the grade card. VTU itself publishes Percentage = (CGPA - 0.75) x 10 as the standard formula for the 2015, 2017 and 2018 schemes only, so a 2018-scheme CGPA of 8.20 converts to (8.20 - 0.75) x 10 = 74.5%. Applying that same deduction to a later scheme simply because a calculator page says 'VTU' can understate the result. Check your admission scheme first, then convert, and keep the scheme name beside the percentage whenever you quote it on a form.",
    "sections": [
      {
        "heading": "The scheme year decides whether 0.75 comes off",
        "paragraphs": [
          "VTU’s wording is unusually explicit: its [standard formula notice](https://vtu.ac.in/en/page/16/?s=2018) says the (CGPA - 0.75) x 10 rule is for the 2015, 2017 and 2018 schemes only. That single word 'only' is the most important part of the page. A student admitted under one of those schemes can use the deduction with confidence; a student from a different scheme needs the conversion stated in the regulations governing that admission year, not a borrowed rule from an older batch.",
          "This matters because VTU engineering programmes run across many affiliated colleges in Karnataka, and two graduates with identical CGPAs but different schemes may legitimately report different percentages. When a placement cell, postgraduate application or government form asks for a percentage, write the CGPA, the scheme and the formula together, for example '74.5% (CGPA 8.20, 2018 scheme, (CGPA - 0.75) x 10)'. That annotation prevents a verifier from recalculating with the wrong rule and treating the mismatch as an error."
        ],
        "bullets": [
          "2015, 2017 or 2018 scheme: subtract 0.75, then multiply by 10.",
          "Any other scheme: confirm the conversion in that scheme’s regulations before quoting a percentage.",
          "Never average percentages converted under two different scheme rules."
        ]
      },
      {
        "heading": "What the deduction does to common VTU cut-offs",
        "paragraphs": [
          "Because the deduction is fixed, it shifts every result down by exactly 7.5 percentage points compared with a plain CGPA x 10 calculation. A CGPA of 6.75 becomes 60.0%, 7.25 becomes 65.0% and 7.75 becomes 70.0% under the 2015-2018 rule. Those landmarks are useful when an eligibility notice is written in percentages: a 60% requirement corresponds to CGPA 6.75, not 6.00, for a student on one of those schemes.",
          "The generic CGPA x 9.5 estimate sits between the two: at CGPA 8.20 it gives 77.9%, which is 3.4 points above the VTU 2015-2018 figure of 74.5%. That estimate belongs to a different grading context and should not be substituted on a VTU application. If a recruiter’s portal itself specifies a conversion, follow the portal’s instruction for that application and keep a note of which rule produced the number you submitted."
        ]
      },
      {
        "heading": "Grade cards, transcripts and proof of conversion",
        "paragraphs": [
          "Your semester grade cards and final consolidated record are the primary evidence of the CGPA and the scheme; a self-calculated percentage is only a derived figure. Keep copies that show the scheme year clearly, because that is what justifies the 0.75 deduction to anyone checking later. If an employer or university abroad asks for an official equivalence letter, request it through your college or VTU’s examination section rather than printing a calculator result, and check that the letter names the scheme it applies to.",
          "A practical habit for VTU graduates is to maintain one line in their CV notes for each credential: CGPA, scheme, converted percentage and formula. Years after graduation, when the scheme is no longer obvious from memory, that line stops the most common mistake in this area, which is re-converting an old CGPA with whichever formula a search result happens to show first."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at VTU (2015, 2017 and 2018 schemes)",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving (CGPA - 0.75) x 10 for each common cut-off gives: 60% needs a CGPA of 6.75, 70% needs a CGPA of 7.75, 80% needs a CGPA of 8.75. These landmarks are verified for those schemes only.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[VTU official site search listing containing the CGPA standard formula notice](https://vtu.ac.in/en/page/16/?s=2018) — Percentage = (CGPA - 0.75) x 10 is stated for 2015, 2017 and 2018 schemes only"
        ]
      }
    ],
    "faqs": [
      {
        "question": "I am on the VTU 2018 scheme. How do I convert my CGPA?",
        "answer": "Use VTU’s published standard formula for your scheme: Percentage = (CGPA - 0.75) x 10. Subtract 0.75 first, then multiply by 10, so CGPA 8.20 gives 74.5%. Quote the scheme beside the percentage on applications so a verifier uses the same rule."
      },
      {
        "question": "Does the 0.75 deduction apply to every VTU batch?",
        "answer": "No. VTU’s own notice restricts (CGPA - 0.75) x 10 to the 2015, 2017 and 2018 schemes only. If you were admitted under a different scheme, check the conversion in the regulations for that scheme instead of assuming the deduction applies to you."
      },
      {
        "question": "What CGPA do I need for 60% under the 2015-2018 VTU rule?",
        "answer": "Solve (CGPA - 0.75) x 10 = 60, which gives CGPA = 6.75. Similarly, 65% needs 7.25 and 70% needs 7.75. These landmarks help when a job or admission notice states its eligibility cut-off as a percentage rather than a CGPA."
      },
      {
        "question": "Why is my VTU percentage lower than CGPA x 9.5 calculators show?",
        "answer": "The x 9.5 multiplier is a generic estimate from a different grading context. For VTU’s 2015, 2017 and 2018 schemes the published rule subtracts 0.75 before multiplying by 10, which at CGPA 8.20 gives 74.5% instead of the 77.9% that x 9.5 would produce."
      },
      {
        "question": "What should I submit if an employer asks for proof of my VTU percentage?",
        "answer": "Submit your grade cards showing the CGPA and scheme, and state the formula you used. If the employer wants an official equivalence, ask your college or VTU’s examination section for a conversion letter naming your scheme, rather than relying on a calculator printout."
      }
    ],
    "exampleCgps": [
      7.75,
      6.75,
      5.75
    ]
  },
  "makaut": {
    "intro": "At Maulana Abul Kalam Azad University of Technology, formerly WBUT, the number on your final grade card is a DGPA, and the conversion most students need is Percentage = (DGPA - 0.75) x 10. A DGPA of 8.25 therefore reads as 75.0%, exactly the top row of MAKAUT’s published equivalence table, while 6.75 reads as 60.0%. The same subtraction is applied when a form asks for a CGPA percentage mid-degree. Because MAKAUT awards no class or division, this converted percentage, quoted with the DGPA, is usually the figure employers and admission portals work from.",
    "sections": [
      {
        "heading": "DGPA, YGPA and SGPA: which figure are you converting?",
        "paragraphs": [
          "MAKAUT reports progress at three levels: SGPA for a semester, YGPA for a year and DGPA for the whole degree. The conversion table the university publishes is written for the DGPA, the final degree figure, so that is the safest number to convert for a job application or postgraduate admission. Converting an SGPA with the same arithmetic gives a semester estimate, and it should be labeled as such rather than presented as a degree percentage.",
          "The older WBUT rules still hosted on the [MAKAUT website](https://makautwb.ac.in/datas/users/0-first_degree.pdf) show how central the DGPA was: passing a four-year first-degree programme required at least D grades in theory, practical and sessional items together with a DGPA of 6.0, while a three-year programme required a DGPA of 5.5. Those are historical promotion rules from 2009, quoted here to explain the DGPA’s role, not as current pass criteria for today’s batches."
        ]
      },
      {
        "heading": "Reading MAKAUT’s equivalence table honestly",
        "paragraphs": [
          "MAKAUT publishes five anchor points: 6.25 = 55%, 6.75 = 60%, 7.25 = 65%, 7.75 = 70% and 8.25 = 75%. Every anchor satisfies (grade point - 0.75) x 10, which is why that formula is used for values between the anchors, such as a DGPA of 7.60 giving 68.5%. Students should understand the distinction: the five rows are the university’s published table, while intermediate values are straight-line arithmetic through those rows.",
          "That distinction matters at eligibility boundaries. A DGPA of 6.74 converts to 59.9%, just short of a 60% cut-off, and there is no published MAKAUT rounding rule that lifts it over the line. Likewise, values above 8.25, such as 9.00 giving 82.5%, extend the same line beyond the printed table. For a high-stakes application, ask the examination section for a conversion certificate instead of arguing from arithmetic alone."
        ]
      },
      {
        "heading": "No first class, no division: what to write instead",
        "paragraphs": [
          "Unlike many affiliating universities, MAKAUT does not award a class or division at semester or degree level, so searching your grade card for 'First Class' is futile and inventing one for a form is risky. Where a portal forces a division field, the honest entries are your DGPA and its converted percentage, with a note that the university awards no division. Recruiters familiar with West Bengal technical colleges recognize this pattern.",
          "Compared with the generic CGPA x 9.5 estimate, the MAKAUT conversion is lower: a DGPA of 8.00 gives 72.5% under (DGPA - 0.75) x 10, against 76.0% under x 9.5. Using the generic estimate on a MAKAUT application therefore overstates the figure by several points and can fail document verification. Always convert with the university’s own table-based rule and keep the DGPA visible beside the percentage.",
          "Keeping the DGPA, the converted percentage and the formula together in one line also makes later verification straightforward, because anyone checking the application can reproduce the arithmetic from the grade card without searching for the table again or wondering which rule produced the number."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at MAKAUT",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving (DGPA - 0.75) x 10 for each common cut-off gives: 60% needs a CGPA of 6.75, 70% needs a CGPA of 7.75, 80% needs a CGPA of 8.75. These landmarks are matching the published equivalence table.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[WBUT/MAKAUT rules governing promotion for first-degree programmes (2009)](https://makautwb.ac.in/datas/users/0-first_degree.pdf) — DGPA is the degree figure; historical pass rules required DGPA 6.0 (four-year) and 5.5 (three-year) with at least D grades"
        ]
      }
    ],
    "faqs": [
      {
        "question": "How do I convert my MAKAUT DGPA to a percentage?",
        "answer": "Subtract 0.75 from the DGPA and multiply by 10: Percentage = (DGPA - 0.75) x 10. This matches MAKAUT’s published table at every row, for example 8.25 = 75% and 6.75 = 60%. Quote the DGPA alongside the percentage on applications."
      },
      {
        "question": "Is my MAKAUT DGPA the same as a CGPA for application forms?",
        "answer": "The DGPA is the final degree grade point average printed on your grade card, and it is the figure MAKAUT’s conversion table addresses. If a form asks for CGPA, enter the DGPA value and convert it with the same (value - 0.75) x 10 rule."
      },
      {
        "question": "Does MAKAUT award First Class or Distinction?",
        "answer": "No. MAKAUT awards no class or division at semester or degree level, so your grade card carries a DGPA only. On forms that demand a division, state the DGPA and converted percentage and note that the university does not award divisions."
      },
      {
        "question": "My DGPA is 6.74. Can I round it to 60% for a job cut-off?",
        "answer": "The conversion gives (6.74 - 0.75) x 10 = 59.9%, and MAKAUT publishes no rounding rule that raises it to 60%. Do not round it up yourself; if the employer allows an official equivalence, request a conversion certificate from the examination section."
      },
      {
        "question": "Can I convert a single semester SGPA the same way?",
        "answer": "Arithmetically yes: an SGPA of 7.00 gives 62.5% under the same subtraction. But MAKAUT’s table is written for the DGPA, so label a semester result as an SGPA-based estimate and use the final DGPA for degree-level eligibility checks. Keep the semester label visible."
      }
    ],
    "exampleCgps": [
      8.25,
      6.75,
      6.25
    ]
  },
  "aktu": {
    "intro": "AKTU students should not trust any page that gives one conversion for the whole university, because Dr. A.P.J. Abdul Kalam Technical University’s own ordinances differ by programme. The B.Tech CBCS ordinance states Percentage = CGPA x 10, so a CGPA of 8.20 is 82.0%, while the MBA (Integrated) ordinance states Percentage = (CGPA - 0.75) x 10, under which its own example, CGPA 7.33, becomes 65.80%. Before converting, identify the ordinance governing your programme and admission session; that document, not a generic AKTU calculator, decides whether 0.75 comes off. That one check prevents a seven-and-a-half-point error.",
    "sections": [
      {
        "heading": "Two AKTU ordinances, two different answers",
        "paragraphs": [
          "The [B.Tech/B.Pharmacy/BHMCT/BFAD CBCS Ordinance effective from 2016-17](https://aktu.ac.in/pdf/about-us/B.%20Tech.%20Ordinance_2016-17.pdf) defines CGPA as total credit points divided by total credits across all semesters, expressed to two decimal places, and its clause 15 converts grades into percentage as CGPA Earned x 10, illustrated by 8.2 x 10 = 82.0%. There is no 0.75 deduction anywhere in that clause.",
          "By contrast, the [MBA (Integrated) ordinance effective from 2018-19](https://aktu.ac.in/pdf/syllabus/Syllabus1819/allnew/MBA(Integrated)_Ordinance_2018-19%20on%2028_07_2019.pdf) carries a different clause 14: Percentage = (CGPA - 0.75) x 10, illustrated by (7.33 - 0.75) x 10 = 65.80%. Both documents are official AKTU ordinances hosted on aktu.ac.in. The lesson is not that one is a typo to ignore, but that AKTU conversion follows the programme ordinance, and any page applying the MBA (Integrated) deduction to B.Tech students understates their percentage by 7.5 points."
        ]
      },
      {
        "heading": "How AKTU builds the CGPA you are converting",
        "paragraphs": [
          "Under the B.Tech ordinance, SGPA is the ratio of credit points secured to course credits taken in a semester, and CGPA extends the same ratio across all semesters, each reported to two decimal places. The degree requires a minimum of 192 credits for B.Tech/B.Pharm/BHMCT/BFAD, with a full-time student registering between 16 and 28 credits in a semester. Because credits weight the average, a high grade in a four-credit core course moves the CGPA more than the same grade in a one-credit course.",
          "The MBA (Integrated) ordinance adds a Yearly Grade Point Average and states that the final-year grade sheet displays the CGPA, while yearly grade sheets show both semester SGPAs and the YGPA. Knowing which figure you hold matters: convert the final CGPA for degree eligibility, and label any SGPA or YGPA conversion as a part-programme estimate. In that programme a pass requires grade E or better, with at least 30% in the university examination and 40% aggregate in a theory subject."
        ]
      },
      {
        "heading": "Quoting an AKTU percentage without creating a verification problem",
        "paragraphs": [
          "The safest format on a CV or portal is to give all three pieces of information: CGPA, programme ordinance and converted percentage. A B.Tech graduate might write '82.0% (CGPA 8.20, AKTU B.Tech ordinance, CGPA x 10)', while an MBA (Integrated) graduate writes '65.8% (CGPA 7.33, AKTU MBA Integrated ordinance, (CGPA - 0.75) x 10)'. A verifier holding either ordinance can then reproduce the number exactly.",
          "Avoid the generic CGPA x 9.5 estimate entirely for AKTU: at CGPA 8.20 it gives 77.9%, which matches neither AKTU ordinance. It understates the B.Tech figure by 4.1 points and overstates the MBA (Integrated) figure. If a government or PSU form prescribes its own conversion for all applicants, follow that form’s instruction for that application and keep a record of the rule you used.",
          "That discipline is especially valuable for AKTU graduates applying years after leaving college, when the programme ordinance is no longer at hand and a search result may present another programme’s rule as if it were the university’s only conversion method."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at AKTU B.Tech",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving CGPA x 10 for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks are for the B.Tech ordinance; MBA (Integrated) uses the deduction rule above.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[AKTU B.Tech/B.Pharm/BHMCT/BFAD CBCS Ordinance, effective 2016-17](https://aktu.ac.in/pdf/about-us/B.%20Tech.%20Ordinance_2016-17.pdf) — Clause 15: Percentage = CGPA Earned x 10 (8.2 = 82.0%); CGPA definition; 192-credit minimum",
          "[AKTU MBA (Integrated) Ordinance, effective 2018-19](https://aktu.ac.in/pdf/syllabus/Syllabus1819/allnew/MBA(Integrated)_Ordinance_2018-19%20on%2028_07_2019.pdf) — Clause 14: Percentage = (CGPA - 0.75) x 10 (7.33 = 65.80%); grade E pass rules; final-year grade sheet displays CGPA"
        ]
      }
    ],
    "faqs": [
      {
        "question": "I am an AKTU B.Tech student. Is my percentage (CGPA - 0.75) x 10?",
        "answer": "Not under the B.Tech CBCS ordinance published on aktu.ac.in: its clause 15 states Percentage = CGPA Earned x 10, illustrated as 8.2 x 10 = 82.0%. Check the ordinance for your admission session, but do not apply a 0.75 deduction unless your programme ordinance states it."
      },
      {
        "question": "Where does the AKTU (CGPA - 0.75) x 10 formula come from then?",
        "answer": "It appears in AKTU’s MBA (Integrated) ordinance effective from 2018-19, clause 14, with the example (7.33 - 0.75) x 10 = 65.80%. Calculator pages appear to have generalized that programme-specific rule to all of AKTU, which the B.Tech ordinance contradicts."
      },
      {
        "question": "How is my AKTU CGPA itself calculated?",
        "answer": "It is total credit points earned across all semesters divided by total credits, expressed to two decimal places. Each semester’s SGPA uses the same credit-weighted ratio within that semester, so higher-credit courses influence the CGPA more than lower-credit ones. Credit weighting is the key point."
      },
      {
        "question": "What CGPA equals 60% for an AKTU B.Tech student?",
        "answer": "Under the B.Tech ordinance rule Percentage = CGPA x 10, a CGPA of 6.00 equals 60.0%. Under the MBA (Integrated) deduction rule the same 60% would need CGPA 6.75, which shows why identifying your programme ordinance comes before any cut-off calculation."
      },
      {
        "question": "My marksheet shows SGPA and YGPA. Which should I convert for a job form?",
        "answer": "Convert the final CGPA shown on the final-year grade sheet for degree-level eligibility. SGPA covers one semester and YGPA one academic year; converting either gives only a part-programme estimate and should be labeled that way if a form asks for it."
      }
    ],
    "exampleCgps": [
      8.2,
      7.5,
      6.0
    ]
  },
  "jntu": {
    "intro": "There is no single 'JNTU formula', because Jawaharlal Nehru Technological University exists as separate universities at Hyderabad, Kakinada and Anantapur, each issuing its own academic regulations. The JNTU Kakinada R23 B.Tech regulations, for students admitted from 2023-24, print the conversion as Percentage = (CGPA - 0.5) x 10, so a CGPA of 8.00 becomes 75.0%, not the 72.5% produced by subtracting 0.75. Your university name and regulation code, both printed on your marks memo, decide the constant. Identify those two facts first; only then does the arithmetic mean anything. Guessing the constant risks a needless eligibility mistake.",
    "sections": [
      {
        "heading": "University first, regulation code second, arithmetic last",
        "paragraphs": [
          "JNTUK’s [R23 B.Tech Academic Regulations](https://jntuk.edu.in/universityadmin/uploads/notifications/ntf_6ae310d9b0b147.74681402.pdf) apply to students admitted into first year from 2023-24 onwards, with lateral-entry students joining under them from 2024-25. The document requires 160 credits for the B.Tech degree and prints the conversion formula as (CGPA - 0.5) x 10. A Kakinada student on R23 who subtracts 0.75 understates every percentage by 2.5 points, enough to fall below a 60% or 65% eligibility line on paper.",
          "Hyderabad students face the mirror-image risk. JNTUH publishes its regulations by code on its [Academic Regulations page](https://jntuh.ac.in/rules_regulations), which lists R22 B.Tech Revised Academic Regulations and R25 B.Tech Academic Regulations among others. The regulation code on your memo tells you which document governs you; borrowing a formula from a different JNTU campus, or from a different regulation generation at your own campus, is the most common source of wrong percentages in this family of universities."
        ]
      },
      {
        "heading": "Inside the JNTUK R23 grading structure",
        "paragraphs": [
          "Under R23, a theory or practical subject is assessed out of 100 marks, split into 30 for continuous internal assessment and 70 for the semester-end examination. A student must secure at least 35% in the end examination and at least 40% in the combined internal-plus-end total for theory, practical, design, drawing and project work, with mandatory courses requiring 40% of their total marks. The programme itself is built to 160 credits across humanities, basic sciences, engineering sciences, professional core and electives, skill-enhancement courses, internships and project work.",
          "Honours enrollment under R23 also turns on CGPA: students need a CGPA of 7 without backlog subjects, taken up to the third semester for regular-entry students, to register for the additional 15 Honours credits. That is a reminder that within the university, decisions are made on the CGPA itself. The percentage conversion is mainly for outside audiences, such as employers and admission portals that still ask for marks in percentage form."
        ]
      },
      {
        "heading": "Converting for placements and postgraduate forms",
        "paragraphs": [
          "When a placement or GATE-style form asks for a percentage, convert the final CGPA with your own regulation’s constant and record the basis beside it, for example '75.0% (CGPA 8.00, JNTUK R23, (CGPA - 0.5) x 10)'. If the form instead asks for CGPA, enter the CGPA itself rather than back-converting a percentage, which introduces rounding error in both directions.",
          "The generic CGPA x 9.5 estimate matches none of this: at CGPA 8.00 it gives 76.0%, one point above the JNTUK R23 figure and 3.5 points above the -0.75 figure. Small gaps like these decide shortlists at fixed cut-offs, so the estimate should never be substituted for the regulation formula. Where an employer requires certified equivalence, request it through your college examination section or the university, naming your regulation code.",
          "Graduates who studied under two regulation codes after readmission or detention should be particularly careful, and should confirm with the examination section which regulation governs the final CGPA before converting it for any external application or eligibility declaration."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at JNTUK R23",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving (CGPA - 0.5) x 10 for each common cut-off gives: 60% needs a CGPA of 6.50, 70% needs a CGPA of 7.50, 80% needs a CGPA of 8.50. These landmarks are for JNTU Kakinada R23; JNTUH and JNTUA have their own regulations.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[JNTUK B.Tech R23 Academic Regulations (admissions from 2023-24)](https://jntuk.edu.in/universityadmin/uploads/notifications/ntf_6ae310d9b0b147.74681402.pdf) — Conversion formula (CGPA - 0.5) x 10; 160 credits; 30/70 assessment; 35% end-exam and 40% combined pass minima; Honours CGPA 7 rule",
          "[JNTUH Academic Regulations index](https://jntuh.ac.in/rules_regulations) — JNTUH issues separate coded regulations including R22 and R25 B.Tech regulations"
        ]
      }
    ],
    "faqs": [
      {
        "question": "I am a JNTUK R23 student. How do I convert my CGPA?",
        "answer": "Use the formula printed in the R23 B.Tech regulations: Percentage = (CGPA - 0.5) x 10. A CGPA of 8.00 gives 75.0% and 6.50 gives 60.0%. Subtracting 0.75 instead would understate your percentage by 2.5 points at every CGPA value."
      },
      {
        "question": "Why do some sites say JNTU subtracts 0.75?",
        "answer": "Older JNTU Kakinada regulation generations are reported to have used (CGPA - 0.75) x 10, and calculator pages copied that constant across all JNTU campuses. The JNTUK R23 regulations use -0.5, so always match the formula to your university and regulation code."
      },
      {
        "question": "Does JNTU Hyderabad use the same formula as Kakinada?",
        "answer": "Do not assume so. JNTUH issues its own regulations by code, such as R22 and R25 for B.Tech, listed on its Academic Regulations page. Read the conversion clause in the regulation governing your admission batch rather than borrowing Kakinada’s constant."
      },
      {
        "question": "What are the pass marks under JNTUK R23?",
        "answer": "For theory, practical, design, drawing and project work, R23 requires at least 35% in the end examination and at least 40% in the combined internal and end-examination total. Subjects are assessed out of 100, split 30 internal and 70 end-examination."
      },
      {
        "question": "What CGPA do I need for 65% under JNTUK R23?",
        "answer": "Solve (CGPA - 0.5) x 10 = 65, giving CGPA 7.00. For reference, 60% needs 6.50 and 70% needs 7.50 under the R23 rule. Check the cut-off against your final CGPA, not a single semester SGPA. That check avoids boundary errors."
      }
    ],
    "exampleCgps": [
      8.0,
      7.0,
      6.5
    ]
  },
  "bangalore-university": {
    "intro": "Bangalore University students should be cautious with the widely copied formula Percentage = (CGPA - 0.75) x 10, because the university’s own regulations do not state it. BU declares results by percentage of aggregate marks together with GPA and CGPA, and its classification bands place CGPA 7.00 to below 8.00 alongside 70% to below 80%, so a CGPA of 7.50 sits in the First Class Distinction band rather than converting to 67.5%. Where your marks card already shows aggregate percentage, that printed percentage, not a borrowed deduction formula, is the figure to quote.",
    "sections": [
      {
        "heading": "BU reports aggregate percentage and CGPA side by side",
        "paragraphs": [
          "In the [M.Sc. Food Technology CBCS regulations effective from 2021-22](https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1725114681.pdf), Bangalore University states that semester results are declared on the basis of percentage of aggregate marks and in terms of GPA and alpha-sign grade, with the final result also classified by CGPA across all semesters. Grade points in a course are assigned from actual marks and are 'generally percentages divided by 10', then weighted by course credits to produce the GPA.",
          "The worked illustrations in that document make the relationship concrete: a semester aggregate of 496/700 = 70.86% is classified First Class with Distinction, with a GPA of 7.0. Nothing in that computation subtracts 0.75. For BU students, the practical consequence is that the aggregate percentage on the marks card is a primary result, not something that must be reconstructed from the CGPA with an external formula."
        ]
      },
      {
        "heading": "Classification bands: where 60% and 70% actually sit",
        "paragraphs": [
          "BU’s [NEP-2020 four-year undergraduate regulations](https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1687779356.pdf) classify successful candidates with an eight-point alpha-sign system: CGPA 9.00-10.00 with 90-100% is Outstanding, 8.00 to below 9.00 with 80 to below 90% is First Class Exemplary, 7.00 to below 8.00 with 70 to below 80% is First Class Distinction, and 6.00 to below 7.00 with 60 to below 70% is First Class. High Second Class begins at 5.50, Second Class at 5.00 and Pass Class at 4.00.",
          "Those bands are the clearest evidence against the -0.75 rule at BU: under (CGPA - 0.75) x 10, a CGPA of 6.00 would read as 52.5%, yet BU’s own table places 6.00 at the start of the 60-70% First Class band. The postgraduate regulations use the same thresholds in percentage terms: First Class with Distinction at 70% and above, First Class from 60%, High Second Class from 55%, Second Class from 50% and Pass Class from 40%, with a minimum CGPA of 4.0 to pass the programme."
        ]
      },
      {
        "heading": "What to enter on forms that demand a percentage",
        "paragraphs": [
          "First, look for the aggregate percentage printed on your statement of marks or consolidated record and enter that. It is the university’s own figure, derived from your actual marks, and it will match what a verifier sees. Only if a form insists on converting a CGPA with no percentage available should you estimate, and then the BU bands suggest a CGPA x 10 reading, labeled clearly as an estimate, rather than subtracting 0.75.",
          "The generic CGPA x 9.5 estimate also fits BU poorly: at CGPA 7.50 it gives 71.25%, below the middle of BU’s 70-80% distinction band. For government, banking or postgraduate applications where the percentage decides eligibility, ask your college or BU’s Registrar (Evaluation) office for an official equivalence or conversion certificate instead of relying on any calculator, and keep the CGPA and class visible beside the percentage you submit.",
          "Students who exited under the NEP multiple-entry-and-exit structure with a certificate, diploma or basic degree should likewise quote the aggregate percentage and CGPA printed for that exit point, rather than reconstructing a percentage from a later programme’s rules."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at Bangalore University",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving the labeled CGPA x 10 estimate for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks are an estimate only; the percentage printed on your marks card is the figure to quote.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[Bangalore University M.Sc. Food Technology CBCS Regulations, effective 2021-22](https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1725114681.pdf) — Results declared by aggregate percentage and GPA/CGPA; grade points generally percentages divided by 10; distinction 70%+, first class 60%+; pass CGPA 4.0",
          "[Bangalore University NEP-2020 Four-Year Undergraduate Draft Regulations, effective 2021-22](https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1687779356.pdf) — Eight-point classification: CGPA 7.00-<8.00 = 70.0-<80.0% First Class Distinction; 6.00-<7.00 = 60.0-<70.0% First Class; pass from 4.00"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does Bangalore University use (CGPA - 0.75) x 10?",
        "answer": "No official BU regulation states that formula. BU declares results by aggregate percentage alongside CGPA, and its bands place CGPA 6.00 to below 7.00 with 60 to below 70%, which a 0.75 deduction would contradict. Use the percentage printed on your marks card."
      },
      {
        "question": "My BU CGPA is 7.50. What class and percentage band is that?",
        "answer": "Under BU’s NEP undergraduate classification, CGPA 7.00 to below 8.00 corresponds to 70 to below 80% and First Class Distinction. Quote the aggregate percentage from your marks card for exact eligibility checks rather than converting 7.50 with an external formula."
      },
      {
        "question": "What is the minimum CGPA to pass at Bangalore University?",
        "answer": "In the postgraduate CBCS regulations, a candidate passes the programme with a CGPA of 4.0 in aggregate across internal assessment and semester-end examination in each unit. The classification table likewise places Pass Class from CGPA 4.00, with below 4.00 as Fail/Reappear."
      },
      {
        "question": "How does BU calculate GPA from my marks?",
        "answer": "Grade points for a course are assigned from the actual marks scored, generally the percentage divided by 10, then multiplied by the course credits to give grade point weights. Semester GPA is total grade point weights divided by total credits, and CGPA extends that across the programme."
      },
      {
        "question": "A form asks only for percentage and my card shows CGPA. What should I do?",
        "answer": "Check whether your statement of marks also prints aggregate percentage, as BU regulations declare both. If it does not, request an official equivalence from your college or BU’s Registrar (Evaluation). Avoid subtracting 0.75, which understates BU’s own classification bands. That protects your eligibility claim."
      }
    ],
    "exampleCgps": [
      7.5,
      6.0,
      4.0
    ]
  },
  "mumbai-university": {
    "intro": "For older University of Mumbai general-degree documents, the conversion most students meet is Percentage = (7.1 × CGPA) + 11, so a CGPA of 8.00 gives 67.80%, rounded up to 68% where the next-full-integer rule is applied. That low-looking result is deliberate arithmetic, not a mistake: even a perfect 10.00 becomes only 82.00%. Treat this page as a decoder for CBCS-era marksheets rather than a promise about a fresh certificate, because Mumbai’s examination-circulars list now carries a 2026 CGPA/CGPI conversion circular and current students should confirm the method their college will certify.",
    "sections": [
      {
        "heading": "Where the 7.1 and the +11 were printed",
        "paragraphs": [
          "A Mumbai-affiliated college framework for the two-year M.Ed. programme from 2016 onwards, under the Choice Based Credit System, prints the rule in plain words: for the 10-point grading system of CBCS, Percentage (%) = 7.1 × CGPA + 11, and the percentage can be rounded to the next full integer. That document is useful precisely because it ties the formula to a scheme and a starting point instead of presenting it as a timeless Mumbai law. You can read the wording in the [M.Ed. CBCS framework](https://pcerpanvel.ac.in/wp-content/uploads/2022/03/MEd-Framework.pdf).",
          "The same framework shows why the output feels compressed. Its grade table puts O at 80 marks and above for 10 grade points, A+ at 70–79.99 for 9, B+ at 55–59.99 for 7, and D (Pass) at 40–44.99 for 4, with F below 40. When the top grade already begins at 80, a conversion that maps 10.00 to 82% is anchoring itself near the bottom of the top band, not near 100. Students comparing themselves with a ×9.5 shortcut therefore look several points poorer on paper even though the underlying grade points have not changed."
        ],
        "bullets": [
          "CGPA 6.90 → 59.99% before rounding",
          "CGPA 7.00 → 60.70% before rounding",
          "CGPA 8.50 → 71.35% before rounding",
          "CGPA 10.00 → 82.00%, the ceiling of this formula"
        ]
      },
      {
        "heading": "The 2026 circular problem, and who this page is not for",
        "paragraphs": [
          "The University of Mumbai’s own [examination circulars list](https://mu.ac.in/examinationtimetable.php?category_id=34&page=11&search=) includes an item titled 'CGPA_CGPI to Conversion Circular of 2026', listed on 17/03/2026. The circular’s PDF text is not quoted here. Secondary reports consistently describe a repeal of the old formula circulars and a move to percentages worked out from actual marks, issued only on request, for Arts, Science, Commerce and Management. Until the university text is read directly, the safe instruction for a current student is narrow: ask your college examination section which conversion it will certify for your batch, and keep that answer in writing.",
          "Faculty matters as much as date. This general page is not the engineering rule. Mumbai’s Faculty of Technology uses a separate two-branch conversion with +12, split at a CGPI of 7, so a B.E. student who borrows the 7.1 × CGPA + 11 line will understate the engineering figure. Conversely, an Arts, Commerce, Science or Management student should not borrow the engineering branches to make a résumé percentage look larger. The first question is never 'what is Mumbai’s formula?' but 'which faculty, which scheme, and which batch issued my result?'"
        ]
      },
      {
        "heading": "Reading a Mumbai result without inflating it",
        "paragraphs": [
          "Mumbai is an old affiliating university — its [official about page](https://mu.ac.in/about.php) records establishment in 1857, originally as the University of Bombay, with the name changed after the city became Mumbai — and its results have passed through several grading schemes. Newer programme documents can look different again: a University of Mumbai B.Sc. Physics syllabus for 2026–27 under NEP 2020 prints a band table in which a programme CGPA of 9.00–10.00 sits against 90–100% of marks and 7.00 to below 8.00 against 70 to below 80%. That is a programme grade table, not permission to replace an older CBCS conversion with ×10.",
          "For applications, quote the CGPA exactly as printed, name the scheme if the form allows it, and give a converted percentage only with its method attached. A defensible line for an older CBCS document is: 'CGPA 8.00/10; 67.80% by Percentage = 7.1 × CGPA + 11, rounded to 68% where applicable.' If an employer or university asks for proof, a college-issued conversion letter for your batch outweighs any calculator, including this one. Never use the generic ×9.5 shortcut for Mumbai general degrees: at 8.00 it produces 76.00%, which is 8.20 points above the CBCS formula result."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at Mumbai University",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving (7.1 x CGPA) + 11 for each common cut-off gives: 60% needs a CGPA of 6.90, 70% needs a CGPA of 8.31, 80% needs a CGPA of 9.72. These landmarks are subject to the rounding and current-circular notes above.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[MES' Pillai College of Education and Research — M.Ed. CBCS framework (2016 onwards)](https://pcerpanvel.ac.in/wp-content/uploads/2022/03/MEd-Framework.pdf) — 10-point CBCS formula Percentage = 7.1 × CGPA + 11, rounded to next full integer; grade table O 80+ =10, A+ 70–79.99=9, B+ 55–59.99=7, D Pass 40–44.99=4",
          "[University of Mumbai — Examination Circulars list](https://mu.ac.in/examinationtimetable.php?category_id=34&page=11&search=) — A 'CGPA_CGPI to Conversion Circular of 2026' exists in the official list, listed 17/03/2026",
          "[University of Mumbai — About](https://mu.ac.in/about.php) — Established 1857, formerly University of Bombay, renamed after city became Mumbai",
          "[University of Mumbai — B.Sc. Physics Sem V & VI syllabus 2026–27 (NEP 2020)](https://www.mu.ac.in/admin/upload/circular/32996_6.19%20(N) B.Sc.(Physics) Sem. V & VI  (Scheme - I & II)  (Science) UG 2026-27 (NEP 2020) (2).pdf) — Newer programme grade-band table: CGPA 9.00–10.00 against 90–100% marks, 7.00–<8.00 against 70–<80%"
        ]
      }
    ],
    "faqs": [
      {
        "question": "What was the Mumbai University general CGPA to percentage formula?",
        "answer": "For the 10-point CBCS documents cited here, Percentage = (7.1 × CGPA) + 11, rounded to the next full integer where that rule applies. A CGPA of 8.00 therefore gives 67.80%, or 68% rounded up. Because a 2026 conversion circular now appears in Mumbai’s examination-circulars list, current students must confirm whether their college still certifies this formula for their batch."
      },
      {
        "question": "Which formula applies to me: Mumbai general or Mumbai Engineering?",
        "answer": "Use the faculty that issued your degree. Arts, Science, Commerce, Management and similar general CBCS programmes are the audience for this 7.1 × CGPA + 11 page, subject to the 2026 check. B.E. and other Faculty of Technology results use the separate engineering branches with +12, split at CGPI 7. If your transcript prints a conversion rule, that printed rule wins over both pages."
      },
      {
        "question": "Why does a 10.00 CGPA become only 82% at Mumbai?",
        "answer": "The arithmetic is 7.1 × 10.00 + 11 = 82.00%. The grade table behind the CBCS example starts its top O grade at 80 marks, so the formula anchors a perfect grade-point average near the start of the top band rather than at 100. It is a compressed equivalence, which is why Mumbai percentages should always be shown beside the original CGPA."
      },
      {
        "question": "I am a current Mumbai student. Should I put 7.1 × CGPA + 11 on a job form?",
        "answer": "Not without checking first. Mumbai’s examination-circulars list includes a 2026 CGPA/CGPI conversion circular, and reports describe a move away from formula conversion for general faculties. Ask your college examination section what percentage it will certify for your batch, request that in writing if the form needs proof, and only then enter a figure you can defend at verification."
      },
      {
        "question": "Can I use CGPA × 9.5 for a Mumbai University degree instead?",
        "answer": "No. The ×9.5 shortcut is not the Mumbai general CBCS rule cited here and it inflates the result: at CGPA 8.00 it gives 76.00%, compared with 67.80% from 7.1 × CGPA + 11. Document verification usually compares your figure with the university’s method for your scheme, so an inflated shortcut can create a mismatch even when your CGPA itself is genuine."
      }
    ],
    "exampleCgps": [
      6.9,
      7.0,
      8.5
    ]
  },
  "mumbai-university-eng": {
    "intro": "Mumbai engineering does not use the general-degree line. For the Faculty of Technology ten-point scale, Percentage = (7.1 × CGPI) + 12 when the CGPI is below 7, and Percentage = (7.4 × CGPI) + 12 when it is 7 or above, with the result rounded up to the next full integer. So a CGPI of 8.00 gives 71.20%, reported as 72%. The split at exactly 7 is the whole point of this page: choose the branch first, then calculate, and never average the two branches together. Keep your CGPI, branch and rounded percentage together whenever you quote the result to an employer or admissions office.",
    "sections": [
      {
        "heading": "Circular 720 of 2015, printed on the transcript itself",
        "paragraphs": [
          "The strongest evidence for this rule is not a blog post but the legend printed with an [official B.E. transcript](https://mhssce.ac.in/pdf/transcript-SGPI-CGPI.pdf): the CGPI-to-percentage conversion for the ten-point scale in the Faculty of Technology follows University Circular No. Exam/Engg./720 of 2015, dated 30 November 2015. Below a CGPI of 7 the multiplier is 7.1; at 7 and above it is 7.4; both branches add 12, and the percentage is rounded to the next full integer. That rounding instruction is part of the rule, not an optional presentation choice.",
          "The transcript also explains the surrounding system. The B.E. is a four-year, eight-semester degree; the University of Mumbai prescribes the curriculum and sets examination papers; SGPI is the semester index and CGPI the cumulative index; and a minimum of 40% of maximum marks is required to pass in each head of examination. When an employer asks why your percentage is a whole number, this transcript legend is the document trail to point to, alongside the CGPI itself."
        ]
      },
      {
        "heading": "The step at 7.00 that catches students out",
        "paragraphs": [
          "Because the multiplier changes while the +12 stays fixed, the two branches do not meet smoothly. A CGPI of 6.99 uses the lower branch: 7.1 × 6.99 + 12 = 61.629%, rounded up to 62%. A CGPI of 7.00 uses the upper branch: 7.4 × 7.00 + 12 = 63.80%, rounded up to 64%. One hundredth of a grade point therefore moves the reported whole-number percentage by two points. That is not a calculator error; it is what a split formula with upward rounding does at its join.",
          "Worked values worth memorizing are 6.50 → 58.15% → 59%, 7.50 → 67.50% → 68%, 8.50 → 74.90% → 75%, and 10.00 → 86.00%. Compare those with the generic ×9.5 shortcut, which would claim 80.75% for an 8.50 CGPI — 5.85 points above the unrounded engineering result. For placement forms with a 60% cutoff, branch choice can decide eligibility on paper, so enter the CGPI exactly as printed and keep the unrounded working if the portal allows a note."
        ],
        "bullets": [
          "Below 7: Percentage = (7.1 × CGPI) + 12",
          "At or above 7: Percentage = (7.4 × CGPI) + 12",
          "Always round the final percentage up to the next full integer",
          "Convert the final CGPI once; do not convert each SGPI and average the percentages"
        ]
      },
      {
        "heading": "Engineering grades, and the separate general-degree rule",
        "paragraphs": [
          "The B.E. transcript’s grade table is stricter at the top than many students expect: O requires 80.00 marks and above for 10 grade points, A is 75.00–79.99 for 9, B is 70.00–74.99 for 8, C is 60.00–69.99 for 7, D is 50.00–59.99 for 6, E is 45.00–49.99 for 5, P is 40.00–44.99 for 4, and F is below 40. A student can therefore hold a CGPI above 8 while their converted percentage sits in the low seventies, because the grade points were earned against bands that start lower than a ×10 reading assumes.",
          "Do not swap this page with the Mumbai general page. The general CBCS rule uses (7.1 × CGPA) + 11, a different constant and no branch split. There is also an unresolved current-scope question: Mumbai’s [examination circulars list](https://mu.ac.in/examinationtimetable.php?category_id=34&page=11&search=) now includes a 2026 CGPA/CGPI conversion circular, and secondary reports disagree about whether it disturbs the Faculty of Technology rule. The 2015 engineering formula is confirmed as printed; whether your college still certifies it for a new application is a batch-specific check to make with its examination section."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at Mumbai University Engineering",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving the two Circular 720 branches exactly gives: 60% needs a CGPI of about 6.76 on the lower branch ((60 - 12) / 7.1), 70% needs about 7.84 on the upper branch ((70 - 12) / 7.4), and 80% needs about 9.19 ((80 - 12) / 7.4). Note how high the 80% landmark sits: the +12 constant means even a perfect 10.00 CGPI converts to 86.00%, so Mumbai engineering percentages run well below a CGPI x 10 reading.",
          "Because the circular rounds the result up to the next full integer, the reported whole-number percentage reaches a cut-off slightly earlier: a reported 60% starts at CGPI 6.62, a reported 70% at CGPI 7.71, and a reported 80% at CGPI 9.06. Quote your CGPI, the branch and the rounded percentage together, and let the receiving institution apply its own rule if it reads the unrounded figure instead."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[Official B.E. transcript — University of Mumbai (affiliated college host)](https://mhssce.ac.in/pdf/transcript-SGPI-CGPI.pdf) — Circular Exam/Engg./720 of 2015 dated 30 Nov 2015; two-branch formula; rounding to next full integer; grade table O 80+=10 to P 40–44.99=4; 40% pass per head; SGPI/CGPI definitions",
          "[University of Mumbai — Examination Circulars list](https://mu.ac.in/examinationtimetable.php?category_id=34&page=11&search=) — 2026 CGPA/CGPI conversion circular listed 17/03/2026; current-scope question",
          "[University of Mumbai — About](https://mu.ac.in/about.php) — University established 1857, formerly University of Bombay"
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the Mumbai University engineering CGPI to percentage formula?",
        "answer": "For the Faculty of Technology ten-point scale, Percentage = (7.1 × CGPI) + 12 if your CGPI is below 7, and Percentage = (7.4 × CGPI) + 12 if it is 7 or above. Round the result up to the next full integer. The rule is printed on B.E. transcripts as University Circular No. Exam/Engg./720 of 2015, dated 30 November 2015."
      },
      {
        "question": "Which formula applies to me: Mumbai Engineering or Mumbai general?",
        "answer": "If your degree is a B.E. or another Faculty of Technology programme on the ten-point CGPI scale, use this page’s two branches with +12. If you are in Arts, Science, Commerce, Management or a similar general programme, use the companion general page instead. Your own transcript legend, where printed, overrides both pages and should be quoted to any verifier who asks."
      },
      {
        "question": "My CGPI is 6.99. Why is my percentage not almost the same as 7.00?",
        "answer": "Because the branch changes at 7. At 6.99 the lower branch gives 7.1 × 6.99 + 12 = 61.629%, rounded up to 62%. At 7.00 the upper branch gives 7.4 × 7.00 + 12 = 63.80%, rounded up to 64%. The multiplier jump plus upward rounding creates a genuine two-point step in the reported whole-number percentage."
      },
      {
        "question": "Should I convert every SGPI to a percentage and average them?",
        "answer": "No. Convert the final cumulative CGPI once, using the branch that matches that final value. Converting each semester separately applies the branch split and upward rounding repeatedly, which can produce a different and indefensible figure. The transcript defines CGPI as the cumulative index across the degree, and Circular 720 of 2015 is written as a CGPI conversion."
      },
      {
        "question": "Does the 2026 Mumbai conversion circular change the engineering rule?",
        "answer": "That could not be verified from official text. Mumbai’s examination-circulars list includes a 2026 CGPA/CGPI conversion circular, but secondary reports conflict on whether Faculty of Technology students are covered. The 2015 engineering formula remains confirmed as printed on transcripts; for a new certificate, ask your college examination section which method it will certify for your batch."
      }
    ],
    "exampleCgps": [
      6.5,
      7.0,
      8.5
    ]
  },
  "sppu": {
    "intro": "SPPU does not convert every CGPA with one subtraction. The formula on this page, Percentage = (CGPA − 0.75) × 10, gives 70.00% for a CGPA of 7.75, and that answer happens to match SPPU’s A-band equation — but only because 10 × CGPA − 7.5 is the equation for one grade band, not for the whole university. Savitribai Phule Pune University’s Circular 332/2020 sets a different equation for each final grade, so the honest first step is to identify your grade band, then calculate. That one extra check protects the percentage you put on placement, scholarship and postgraduate application forms from an avoidable verification mismatch later.",
    "sections": [
      {
        "heading": "Circular 332/2020: one circular, several equations",
        "paragraphs": [
          "SPPU’s own [circulars register](http://sppudocs.unipune.ac.in/sites/circulars/_layouts/mobile/dispform.aspx?List=85ab0d02-7304-478b-a04b-240d0a46dcae&ID=618) lists Circular No. 332-2020 as the 'Conversion Equation of CGPA to Percentage for UG Degree of All Faculties', dated 8 December 2020. The register entry confirms the circular’s existence, title and scope; the equations themselves are reproduced in the examination rules of an institute permanently affiliated to SPPU, which state the formula 'As per SPPU Circular 332/2020' grade by grade.",
          "Those equations are: O grade, 20 × CGPA − 100; A+, 12 × CGPA − 25; A, 10 × CGPA − 7.5; B+, 5 × CGPA + 26.25; B and C, 10 × CGPA − 2.5; and D, 6.6 × CGPA + 13.6. Notice that the A equation can be rewritten as (CGPA − 0.75) × 10. That algebraic coincidence explains why the single-formula shortcut survives: for students inside the A band it is exact, and for everyone else it quietly drifts away from the circular."
        ],
        "bullets": [
          "O: Percentage = 20 × CGPA − 100",
          "A+: Percentage = 12 × CGPA − 25",
          "A: Percentage = 10 × CGPA − 7.5, identical to (CGPA − 0.75) × 10",
          "B+: Percentage = 5 × CGPA + 26.25",
          "B and C: Percentage = 10 × CGPA − 2.5",
          "D: Percentage = 6.6 × CGPA + 13.6"
        ]
      },
      {
        "heading": "Where the shortcut breaks, in numbers",
        "paragraphs": [
          "Take three CGPAs that matter at SPPU. At 6.75, the A equation gives 60.00%, and the shortcut agrees. At 7.75, both give 70.00%. At 8.50, the student is no longer in the A band: the A+ equation gives 12 × 8.50 − 25 = 77.00%, while (8.50 − 0.75) × 10 claims 77.50%. Half a point sounds small until a form, a cutoff or a verification officer compares it with the university’s own figure.",
          "The gap widens at the extremes. A CGPA of 9.60 under the O equation is 20 × 9.60 − 100 = 92.00%; the shortcut says 88.50%. A perfect 10.00 is 100% under the O equation but only 92.50% under the shortcut. The generic ×9.5 rule is no rescue either: it gives 80.75% at 8.50, overstating the A+ result by 3.75 points. SPPU students should therefore quote CGPA, final grade and band equation together, so a reader can reproduce the percentage exactly."
        ],
        "bullets": [
          "CGPA 6.75 → 60.00% (A equation; shortcut agrees)",
          "CGPA 7.75 → 70.00% (A equation; shortcut agrees)",
          "CGPA 8.50 → 77.00% (A+ equation; shortcut overstates by 0.50)"
        ]
      },
      {
        "heading": "Class, grade card and the Pune context",
        "paragraphs": [
          "The affiliated institute’s rules, which reproduce the SPPU circular, also show how the result documents fit together: the semester grade sheet carries course grades and SGPA, the final grade sheet and transcript carry CGPA, and the grading system, performance-index calculation and CGPA-to-percentage conversion are provided on the back page of the grade card. That back page is the first place an SPPU student should look before trusting any website, because it ties the conversion to the exact document being verified. Read the rules in the [affiliated institute’s examination regulations](https://www.avcoe.org/pdf/exam/Rules%20and%20regulations%20for%20students_Short_compressed.pdf).",
          "The same rules award class from the final CGPA: 7.75 or more is First Class with Distinction, 6.75 to below 7.75 is First Class, 6.25 to below 6.75 is Higher Second Class, and 5.50 to below 6.25 is Second Class. Those thresholds explain why 6.75 and 7.75 are such consequential CGPAs at Pune: each is both a class boundary and a round percentage, 60% and 70%, under the A equation. SPPU itself, as its [official history](http://www.unipune.ac.in/university_files/university_history.htm) records, was established on 10 February 1949 under the Poona University Act, on a 411-acre campus in northwestern Pune."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at SPPU",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving the Circular 332/2020 band equations (A-band: (CGPA - 0.75) x 10) for each common cut-off gives: 60% needs a CGPA of 6.75, 70% needs a CGPA of 7.75, 80% needs a CGPA of 8.75. These landmarks are exact only inside the A band; other bands use their own equations above.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[SPPU circulars register — Circular No. 332-2020](http://sppudocs.unipune.ac.in/sites/circulars/_layouts/mobile/dispform.aspx?List=85ab0d02-7304-478b-a04b-240d0a46dcae&ID=618) — Circular exists; title 'Conversion Equation of CGPA to Percentage for UG Degree of All Faculties'; date 8 Dec 2020",
          "[Amrutvahini College of Engineering (permanently affiliated to SPPU) — Examination Rules and Regulations](https://www.avcoe.org/pdf/exam/Rules%20and%20regulations%20for%20students_Short_compressed.pdf) — Circular 332/2020 grade-band equations; class table 7.75/6.75/6.25/5.50; grade-card back-page conversion; SGPA/CGPA definitions",
          "[Savitribai Phule Pune University — History](http://www.unipune.ac.in/university_files/university_history.htm) — Established 10 Feb 1949 under Poona University Act; 411-acre campus in northwestern Pune"
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the SPPU CGPA to percentage formula under Circular 332/2020?",
        "answer": "There is no single SPPU formula. Circular 332/2020 uses grade-band equations: O is 20 × CGPA − 100, A+ is 12 × CGPA − 25, A is 10 × CGPA − 7.5, B+ is 5 × CGPA + 26.25, B and C are 10 × CGPA − 2.5, and D is 6.6 × CGPA + 13.6. Identify your final grade first, then apply its equation."
      },
      {
        "question": "Which formula applies to me: SPPU band equations or the direct ×10 page?",
        "answer": "Use the SPPU band equations for an SPPU UG degree covered by Circular 332/2020, whose official register title says UG degree of all faculties. No official SPPU engineering cohort using plain CGPA × 10 could be verified, so the direct ×10 page should not be used for an SPPU result unless your own grade card or college certifies that method for your programme and batch."
      },
      {
        "question": "Is (CGPA − 0.75) × 10 ever correct for SPPU?",
        "answer": "Yes, but only inside the A band, because SPPU’s A equation is 10 × CGPA − 7.5, which is algebraically the same as (CGPA − 0.75) × 10. At CGPA 7.75 both give 70.00%. Outside that band the shortcut diverges: at 8.50 it gives 77.50% instead of the A+ equation’s 77.00%, and at 10.00 it gives 92.50% instead of 100%."
      },
      {
        "question": "What CGPA do I need for First Class and Distinction at SPPU?",
        "answer": "In the affiliated-institute rules reproducing SPPU’s system, class is awarded from the final CGPA: 7.75 or more is First Class with Distinction, 6.75 to below 7.75 is First Class, 6.25 to below 6.75 is Higher Second Class, and 5.50 to below 6.25 is Second Class. Confirm the table printed for your own programme before relying on it."
      },
      {
        "question": "Where can I check the conversion printed for my own SPPU result?",
        "answer": "Check the back page of your grade card. The rules cited here state that the grading system, calculation of performance indices and conversion of CGPA to equivalent percentage are provided there, while the final grade sheet and transcript carry the CGPA. If that printed conversion differs from a website calculator, follow the grade card and ask your college examination section to confirm it."
      }
    ],
    "exampleCgps": [
      6.75,
      7.75,
      8.5
    ]
  },
  "pune-university-direct": {
    "intro": "This page exists to warn Pune engineering students, not to bless a shortcut. Multiplying an SPPU CGPA by 10 turns 7.75 into 77.50%, but the verified SPPU conversion for that CGPA is 70.00% under the A-band equation of Circular 332/2020. No official SPPU document cited on this page authorizes a direct ×10 rule for an engineering cohort. If a placement portal, senior or calculator tells you to use ×10 for SPPU, treat that as an unverified claim until your grade card or college examination section certifies it for your batch.",
    "sections": [
      {
        "heading": "What SPPU actually published for UG degrees",
        "paragraphs": [
          "Start with the university’s own register. SPPU lists Circular No. 332-2020 under the title 'Conversion Equation of CGPA to Percentage for UG Degree of All Faculties', dated 8 December 2020, in its [official circulars register](http://sppudocs.unipune.ac.in/sites/circulars/_layouts/mobile/dispform.aspx?List=85ab0d02-7304-478b-a04b-240d0a46dcae&ID=618). 'All faculties' is the phrase that matters for an engineering student searching for an exception: the register title does not carve engineering out into a separate ×10 world.",
          "The equations reproduced from that circular by an institute permanently affiliated to SPPU are banded by final grade: O, 20 × CGPA − 100; A+, 12 × CGPA − 25; A, 10 × CGPA − 7.5; B+, 5 × CGPA + 26.25; B and C, 10 × CGPA − 2.5; D, 6.6 × CGPA + 13.6. None of those lines is CGPA × 10. A student who wants the SPPU percentage therefore needs two inputs, CGPA and final grade, not one multiplication."
        ]
      },
      {
        "heading": "How badly ×10 overstates an SPPU result",
        "paragraphs": [
          "The distortion is largest exactly where students are most tempted to use it. At the First Class threshold of 6.75, ×10 claims 67.50% while the A equation gives 60.00%. At the Distinction threshold of 7.75, ×10 claims 77.50% while the A equation gives 70.00%. At 8.50, in the A+ band, ×10 claims 85.00% while 12 × 8.50 − 25 gives 77.00%. Each claim is seven to eight points above the band result, far beyond any rounding difference.",
          "That gap has practical consequences. A form asking for 60% eligibility, a scholarship cutoff at 70%, or a verifier comparing your entered percentage with a conversion letter will all expose a ×10 figure. The generic ×9.5 shortcut also overstates SPPU results — 73.625% at 7.75 against the band figure of 70.00% — but ×10 is worse because it presents itself as exact. For SPPU, exactness comes from the band equation and the grade printed with the CGPA, not from moving a decimal point."
        ],
        "bullets": [
          "CGPA 6.75: ×10 says 67.50%; SPPU A equation says 60.00%",
          "CGPA 7.75: ×10 says 77.50%; SPPU A equation says 70.00%",
          "CGPA 8.50: ×10 says 85.00%; SPPU A+ equation says 77.00%"
        ]
      },
      {
        "heading": "Class thresholds and what to write instead",
        "paragraphs": [
          "The affiliated institute’s [examination rules](https://www.avcoe.org/pdf/exam/Rules%20and%20regulations%20for%20students_Short_compressed.pdf) award class from the final CGPA — 7.75 or more for First Class with Distinction, 6.75 to below 7.75 for First Class, 6.25 to below 6.75 for Higher Second Class, and 5.50 to below 6.25 for Second Class — and state that the conversion of CGPA to equivalent percentage is provided on the back page of the grade card. Those two facts give an engineering student a complete, defensible application line without inventing a multiplier.",
          "Write it in full: 'CGPA 7.75/10, First Class with Distinction; equivalent percentage 70.00% by SPPU Circular 332/2020 A-band equation, 10 × CGPA − 7.5.' If your programme or autonomous institute genuinely prints a different conversion on its grade card, quote that printed rule and keep a copy; programme documents can differ, and the document issued to you outranks this page. What you should not do is cite a direct ×10 SPPU engineering rule that no official source cited here supports. SPPU, established in 1949 in Pune, deserves the same precision from its students that its circular applies to their grades."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% — estimate vs SPPU band rule",
        "paragraphs": [
          "Under the unverified direct x 10 estimate, the landmarks look easy: 60% needs a CGPA of 6.00, 70% needs 7.00 and 80% needs 8.00. Those are estimate landmarks only. Under the Circular 332/2020 band equations cited on this page, the same percentages need more: 60% needs a CGPA of 6.75 under the A equation (10 x CGPA - 7.5), 70% needs 7.75, and 80% needs 8.75 under the A+ equation (12 x CGPA - 25).",
          "That gap is exactly where students get caught: a CGPA of 7.00 clears a 70% cut-off on the x 10 estimate but converts to 62.50% under the A-band equation. Plan against the band landmarks, quote your CGPA and final grade with the percentage, and check the conversion printed on your grade card before relying on either set of numbers for an official form."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[SPPU circulars register — Circular No. 332-2020](http://sppudocs.unipune.ac.in/sites/circulars/_layouts/mobile/dispform.aspx?List=85ab0d02-7304-478b-a04b-240d0a46dcae&ID=618) — Conversion equation circular for UG degree of all faculties, dated 8 Dec 2020; no ×10 engineering exception in title/scope",
          "[Amrutvahini College of Engineering (permanently affiliated to SPPU) — Examination Rules and Regulations](https://www.avcoe.org/pdf/exam/Rules%20and%20regulations%20for%20students_Short_compressed.pdf) — Band equations contradicting ×10; class thresholds; grade-card back-page conversion",
          "[Savitribai Phule Pune University — History](http://www.unipune.ac.in/university_files/university_history.htm) — Established 10 Feb 1949 in Pune"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is CGPA × 10 the official SPPU engineering conversion?",
        "answer": "No official SPPU source cited on this page verifies a direct ×10 engineering cohort. SPPU’s register lists Circular 332/2020 as the conversion equation for UG degrees of all faculties, and the equations reproduced from it are grade-banded, not ×10. Unless your own grade card or college certifies ×10 for your programme and batch, do not present it as an SPPU rule."
      },
      {
        "question": "Which formula applies to me: direct ×10 or the SPPU band equations?",
        "answer": "For an SPPU UG result, use the Circular 332/2020 band equation for your final grade: for example A is 10 × CGPA − 7.5 and A+ is 12 × CGPA − 25. The direct ×10 method on this page is unverified for SPPU and overstates the result by about seven to eight points at common thresholds, so it should only be used if your institution certifies it in writing."
      },
      {
        "question": "My CGPA is 7.75. What percentage should an SPPU student write?",
        "answer": "Write 70.00%, with the method attached. A CGPA of 7.75 sits in the A band for this calculation, so 10 × 7.75 − 7.5 = 70.00%, and 7.75 is also the First Class with Distinction threshold in the rules cited here. Writing 77.50% from ×10 would overstate the SPPU equivalent by 7.50 points and risk a verification mismatch."
      },
      {
        "question": "Why do some websites say Pune University percentage is CGPA × 10?",
        "answer": "Because ×10 is simple and is genuinely used by some other universities, it gets copied onto SPPU pages without an SPPU circular behind it. The SPPU evidence cited here — the official register entry for Circular 332/2020 and an affiliated institute’s reproduction of its band equations — does not support ×10. Simplicity is not authority; the circular and your grade card are."
      },
      {
        "question": "What should I do if a job portal only accepts a percentage?",
        "answer": "Enter the band-equation percentage and, where the portal allows notes, add your CGPA, final grade and the Circular 332/2020 equation you used. Keep your grade card, whose back page should carry the conversion, ready for verification. If the employer insists on a certified figure, ask your college examination section for a conversion letter rather than substituting ×10."
      }
    ],
    "exampleCgps": [
      6.75,
      7.75,
      8.5
    ]
  },
  "amravati-university": {
    "intro": "Sant Gadge Baba Amravati University students should read this page as an arithmetic aid with a warning label. The calculator formula, Percentage = (CGPA − 0.75) × 10, turns a CGPA of 7.50 into 67.50%, but no SGBAU official document cited on this page prescribes that equation for the whole university. What SGBAU documents do publish are programme-specific grade tables and class thresholds, and those differ between programmes. Use the calculation only as an estimate, and let your programme direction, grade card or examination office supply the figure you sign your name to.",
    "sections": [
      {
        "heading": "A Vidarbha university with programme-level rules",
        "paragraphs": [
          "SGBAU’s own institutional profile, reproduced in a university tender document, records that the university was established on Maharashtra Day, 1 May 1983, to serve the largely rural population of western Vidarbha, with jurisdiction over Amravati, Akola, Yavatmal, Buldana and Washim districts. A university serving five districts through many affiliated colleges naturally issues examination directions programme by programme, and that is exactly where its grading rules live: inside directions for named degrees, not in one conversion line for every student.",
          "That structure matters for conversion. A formula copied from another Maharashtra university, or from a calculator site, does not become an SGBAU rule by repetition. Secondary pages variously claim (CGPA − 0.75) × 10, plain CGPA × 10, and no universal formula at all for SGBAU. Faced with that conflict and no official equation, the honest page says so, shows the arithmetic transparently, and directs students to the document that actually governs their degree."
        ],
        "bullets": [
          "Established 1 May 1983 for western Vidarbha",
          "Jurisdiction: Amravati, Akola, Yavatmal, Buldana and Washim",
          "Grading rules verified here are programme-specific, not university-wide"
        ]
      },
      {
        "heading": "Two SGBAU grade tables that do not match each other",
        "paragraphs": [
          "Consider the M.A. in Counseling & Psychotherapy under Direction No. 25/2017. Its [official prospectus](https://sgbau.sgbau.ac.in/IQAC/pdf/AllSyllabus113A/M.A.%20Counselling%20&%20Psychotherapy%20(Highlighted).pdf) converts marks to grades as O for 90–100 with 10 grade points, A+ for 80–89 with 9, A for 70–79 with 8, B+ for 60–69 with 7, B for 55–59 with 6, C for 50–54 with 5, P for 40–49 with 4, and F below 40. Its class table then reads First Class with Distinction at CGPA 7.5 or more, First Class from 6.00 to 7.49, Higher Second Class from 5.50 to 5.99, Second Class from 5.00 to 5.49, and Pass from 4.00 to 4.99.",
          "Now compare the M.E./M.Tech. credit-grade system under Direction No. 31/2010 in SGBAU’s [official engineering prospectus](https://www.sgbau.ac.in/syllabus/pdf/Engineering_Technology/M.E.-FT-Entc-Revised-2015.pdf). There the letters themselves change: AA for 85–100 marks earns 10 grade points, AB 75 to below 85 earns 9, BB 70 to below 75 earns 8, and the scale descends to DD at 50 to below 55 for 4 points, with FF below 50. A single percentage equation cannot faithfully represent both a programme where 40 marks passes and one where below 50 fails, which is why programme documents must lead."
        ]
      },
      {
        "heading": "Using the estimate without misrepresenting it",
        "paragraphs": [
          "The arithmetic on this page is still useful for planning, provided it is labeled as an estimate. Under (CGPA − 0.75) × 10, the M.A. class thresholds above become 52.50% at CGPA 6.00, the First Class boundary, and 67.50% at 7.50, the Distinction boundary; a CGPA of 8.00 gives 72.50%. The generic ×9.5 shortcut would instead claim 76.00% at 8.00, and plain ×10 would claim 80.00%. Three plausible-looking numbers for one CGPA is precisely why an SGBAU student needs the university’s own word before an official form is submitted.",
          "For applications, lead with what is verifiable: your CGPA, your programme, and your class where your direction defines it — for example, 'CGPA 7.50, First Class with Distinction under the M.A. Counseling & Psychotherapy direction table.' If a percentage is compulsory, ask the college or SGBAU examination office for the conversion it will certify, and attach that method to the figure. If you must estimate in the meantime, write 'estimated by (CGPA − 0.75) × 10' beside it, so no verifier mistakes an estimate for an SGBAU certificate."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at SGBAU (Amravati University)",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving the unverified (CGPA - 0.75) x 10 estimate for each common cut-off gives: 60% needs a CGPA of 6.75, 70% needs a CGPA of 7.75, 80% needs a CGPA of 8.75. These landmarks are an estimate only; ask the university for a conversion certificate for official use.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[SGBAU — M.A. Counseling & Psychotherapy prospectus, Direction No. 25/2017](https://sgbau.sgbau.ac.in/IQAC/pdf/AllSyllabus113A/M.A.%20Counselling%20&%20Psychotherapy%20(Highlighted).pdf) — Grade table O 90–100=10 to P 40–49=4; class table Distinction 7.5+, First 6.00–7.49, Higher Second 5.50–5.99, Second 5.00–5.49, Pass 4.00–4.99; no percentage equation",
          "[SGBAU — M.E./M.Tech. prospectus, Direction No. 31/2010](https://www.sgbau.ac.in/syllabus/pdf/Engineering_Technology/M.E.-FT-Entc-Revised-2015.pdf) — Different grade table AA 85–100=10 to DD 50–<55=4, FF below 50; SGPA/CGPA computation; no percentage equation",
          "[SGBAU — institutional profile in university tender document](https://sgbau.ac.in/pdf/0/40676Details-Digitization.pdf) — Established 1 May 1983 for western Vidarbha; jurisdiction Amravati, Akola, Yavatmal, Buldana, Washim"
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the SGBAU Amravati CGPA to percentage formula?",
        "answer": "No university-wide SGBAU formula could be verified from official documents for this page. The calculator uses Percentage = (CGPA − 0.75) × 10 as an estimate, so CGPA 7.50 gives 67.50%, but SGBAU programme documents cited here publish grade and class tables rather than that equation. For an official figure, ask your college or the SGBAU examination office what conversion it certifies."
      },
      {
        "question": "Why do different websites give different SGBAU formulas?",
        "answer": "Because secondary sites copy formulas from other universities and from each other. Pages variously claim (CGPA − 0.75) × 10, CGPA × 10, and no universal SGBAU formula. The official SGBAU documents support the cautious answer: grading and class rules are programme-specific, so a single copied multiplier should not be presented as an SGBAU ordinance."
      },
      {
        "question": "What CGPA is First Class with Distinction at Amravati University?",
        "answer": "It depends on your programme direction. In the M.A. Counseling & Psychotherapy direction cited here, CGPA 7.5 or more is First Class with Distinction, 6.00 to 7.49 is First Class, 5.50 to 5.99 is Higher Second Class, and 5.00 to 5.49 is Second Class. Other programmes, such as M.E./M.Tech., use different grade tables, so check your own direction."
      },
      {
        "question": "Can I write CGPA × 10 as my SGBAU percentage on a job form?",
        "answer": "Not as an official SGBAU figure, because no official document cited here authorizes plain ×10 for the university. It also inflates the estimate on this page by 7.50 points at every CGPA: at 8.00, ×10 claims 80.00% against 72.50% from (CGPA − 0.75) × 10. Use a certified conversion from your college or examination office for anything that will be verified."
      },
      {
        "question": "Where should an SGBAU student check the rule for their own degree?",
        "answer": "Start with the direction or prospectus for your programme, which is where SGBAU publishes grade tables, class equivalence and SGPA/CGPA computation, then check your grade card and college examination section. The M.A. and M.E. documents cited here differ from each other, proving that the programme document, not a generic calculator page, is the authority for your result."
      }
    ],
    "exampleCgps": [
      6.0,
      7.5,
      8.0
    ]
  },
  "aicte": {
    "intro": "There is no verified 'AICTE formula' to convert your CGPA, and this page should not pretend otherwise. The estimate shown here, Percentage = (CGPA − 0.75) × 10, turning 8.5 CGPA into 77.5%, could not be found in any AICTE publication. AICTE is the national council that approves technical institutions and runs schemes such as Pragati, Saksham and YASHASVI for students in AICTE-approved institutions — it does not award your degree, so the university named on your grade card, and its ordinance, govern your equivalent percentage.",
    "sections": [
      {
        "heading": "AICTE approves institutions; universities award degrees",
        "paragraphs": [
          "The distinction explains the missing formula. AICTE’s own [student development schemes page](https://aicte.gov.in/schemes/students-development-schemes) consistently speaks of students in 'AICTE Approved Institutions': Pragati scholarships for girls in approved technical institutions, Saksham for differently abled students, YASHASVI for core engineering branches, and PG scholarships for GATE/GPAT-qualified students admitted to approved institutions. Approval and scholarships are AICTE’s levers; examinations, grade cards and CGPAs belong to the affiliating university.",
          "Because each university sets its own grading ordinance, AICTE-approved colleges under different universities legitimately convert the same CGPA differently. A single AICTE equivalence would override those ordinances, and no such general norm appears in AICTE material. Attributing (CGPA − 0.75) × 10 to AICTE without an AICTE document saying so is therefore unverifiable, however often calculator sites repeat it."
        ]
      },
      {
        "heading": "Where an AICTE-specified conversion could still appear",
        "paragraphs": [
          "Scheme guidelines are the one place AICTE might legitimately tell applicants how to compare results. The [Pragati scholarship guidelines](https://aicte.gov.in/sites/default/files/Pragati%20Scheme%20Guidelines.pdf) say selection is made on merit on the basis of the qualifying examination for admission to the technical degree or diploma course, and list documents such as the 10th/12th mark sheet — but they state no CGPA-to-percentage formula. If a current scheme guideline does specify a conversion for ranking its applicants, that instruction would bind only that scheme’s merit list.",
          "That limited role is worth remembering when a scholarship portal, rather than AICTE itself, asks for a percentage. Follow the portal’s stated conversion for that application, because the portal will rank you by it, but do not carry the resulting figure into job or admission forms as though AICTE had certified your degree percentage. Your university’s conversion certificate remains the portable proof."
        ],
        "bullets": [
          "Unverified formula shown here: (8.5 − 0.75) × 10 = 77.5%",
          "AICTE schemes: no conversion formula stated",
          "Degree percentage: governed by your awarding university’s ordinance"
        ]
      },
      {
        "heading": "Finding the conversion that actually applies to you",
        "paragraphs": [
          "Identify the university that awarded your degree — it is printed on your grade card, and it may not be the college you attended if that college is affiliated. Then look for that university’s conversion rule in its examination ordinance, on the reverse of the final grade card, or in a conversion certificate from its examination section. Universities illustrate the spread: some deduct 0.5, some multiply by ten directly, and each rule is defensible only for its own students.",
          "If your university publishes no formula, ask it for an equivalence certificate rather than borrowing an 'AICTE' rule from a calculator site. And if an employer or portal imposes one conversion on all applicants for comparability, use theirs for that form and note the basis — that is their administrative convention, not an AICTE norm, and labeling it correctly protects you at document verification. A short note naming the formula and its source, kept with your grade cards, prevents most verification disputes before they start."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at AICTE",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving the unverified (CGPA - 0.75) x 10 estimate for each common cut-off gives: 60% needs a CGPA of 6.75, 70% needs a CGPA of 7.75, 80% needs a CGPA of 8.75. These landmarks are an estimate only; your awarding university ordinance governs.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[AICTE Students Development schemes page](https://aicte.gov.in/schemes/students-development-schemes) — AICTE schemes (Pragati, Saksham, YASHASVI, PG Scholarship and others) are for students in AICTE-approved institutions; no CGPA conversion formula is stated.",
          "[AICTE Pragati Scholarship Scheme guidelines](https://aicte.gov.in/sites/default/files/Pragati%20Scheme%20Guidelines.pdf) — Selection on merit in the qualifying examination for admission to an AICTE-approved institution; documents listed; no CGPA-to-percentage formula stated."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "No evidence for that was found. AICTE publications — its student schemes list and Pragati guidelines — state no general CGPA-to-percentage formula. Until an AICTE document saying so is produced, (CGPA − 0.75) × 10 should be treated as an unverified calculator-site attribution, not an AICTE norm.",
        "question": "Is (CGPA − 0.75) × 10 an official AICTE conversion norm?"
      },
      {
        "answer": "No. AICTE approval covers the institution and programme; your degree and CGPA are awarded under your university’s ordinance. That university’s conversion rule — or its conversion certificate — determines your equivalent percentage, whatever generic formula a website attaches to AICTE’s name.",
        "question": "My college is AICTE-approved. Does that make AICTE’s formula apply to my CGPA?"
      },
      {
        "answer": "Follow that scheme’s current guidelines and portal instructions first; if they specify a conversion for merit ranking, use it for that application. The Pragati guidelines base selection on merit in the qualifying examination without stating a formula, so otherwise enter your university-certified equivalent percentage.",
        "question": "An AICTE scholarship form asks for my percentage. What should I enter?"
      },
      {
        "answer": "Arithmetically, (8.5 − 0.75) × 10 = 77.5%. But that rule is unverified as an AICTE norm, so 77.5% is only the output of an unattributed formula. Your awarding university might convert 8.5 CGPA to a different percentage under its own ordinance, and that figure is the one to claim.",
        "question": "What is 8.5 CGPA in percentage under the formula shown on this page?"
      },
      {
        "answer": "Your university’s examination section can issue a conversion or equivalence certificate for your result, stating the basis it applied. AICTE cannot certify an individual student’s degree percentage, because it neither conducted your examinations nor awarded your CGPA. Keep that certificate with your final grade card for every future application.",
        "question": "Who can certify my equivalent percentage if my university has no published formula?"
      }
    ],
    "exampleCgps": [
      6.5,
      7.5,
      8.5
    ]
  },
  "bamu": {
    "intro": "Treat this page as a warning label rather than a certificate. The estimate shown for Dr. Babasaheb Ambedkar Marathwada University, Percentage = (CGPA − 0.75) × 10, could not be verified against any BAMU ordinance or circular on the university’s official website, so its arithmetic — a CGPA of 8.0 giving (8.0 − 0.75) × 10 = 72.5% — is only as trustworthy as that unverified rule. BAMU itself is a large affiliating university in Chhatrapati Sambhajinagar, Maharashtra, established on 23 August 1958, whose own examination section is the authority to confirm your equivalent percentage.",
    "sections": [
      {
        "heading": "What could and could not be verified about BAMU",
        "paragraphs": [
          "BAMU’s official [About page](https://www.bamu.ac.in/en/aboutuniversitypage/) establishes the institution clearly: formerly Marathwada University, located in Chhatrapati Sambhajinagar, established on 23 August 1958, with around 428 affiliated colleges across the Chhatrapati Sambhajinagar, Jalna, Beed and Dharashiv districts. Its [Department of Chemical Technology page](https://www.bamu.ac.in/en/academicspage/department-of-chemical-technology/) likewise shows B.Tech programmes offered with NEP curricula and a B.Tech (CGPA Scheme) syllabus, so CGPA-based results certainly exist at BAMU.",
          "What those official pages do not contain is a conversion formula. The university site publishes no ordinance stating how a BAMU CGPA becomes a percentage. Without the university’s own text, presenting (CGPA − 0.75) × 10 as 'the BAMU formula' would be dressing a guess in official clothing."
        ]
      },
      {
        "heading": "Why secondary sources cannot settle this",
        "paragraphs": [
          "Calculator websites currently attribute at least three different conversions to BAMU, including a straight CGPA × 10, a (CGPA − 0.5) × 10 rule and the (CGPA − 0.75) × 10 rule shown here. At a CGPA of 8.0 those produce 80.0%, 75.0% and 72.5% respectively — a spread wide enough to change eligibility outcomes. When secondary sources contradict each other and none reproduces a BAMU document, the honest conclusion is that the formula is unverified, not that the most repeated version wins.",
          "Programme differences may explain some of the confusion: BAMU runs everything from affiliated-college arts, science and commerce degrees to university-department B.Tech programmes under CGPA and NEP curricula, and different schemes can carry different examination rules. That possibility is exactly why a single university-wide formula should not be asserted without the scheme document for your programme and admission year in hand."
        ],
        "bullets": [
          "Unverified formula shown here: (8.0 − 0.75) × 10 = 72.5%",
          "Other unverified claims for BAMU would give 75.0% or 80.0% at the same CGPA",
          "Only a BAMU-issued rule or certificate can choose between them"
        ]
      },
      {
        "heading": "What a BAMU student should do instead",
        "paragraphs": [
          "Start with your own documents: the reverse of a final grade card or transcript, and the scheme of examination for your programme, are where a conversion rule would normally be printed. If neither states one, ask the university’s examination section — or your college office, which deals with the university daily — for a percentage-equivalence or conversion certificate naming the formula applied to your result.",
          "Until you hold that, use any online figure, including the 72.5% example above, only for rough self-assessment, and never enter it on a government, admission or employer form as an official percentage. If a form forces a number before your certificate arrives, disclose that it is a converted estimate and keep the CGPA itself visible, since the CGPA is the result BAMU actually awarded. Keeping a copy of that certificate with your grade cards saves repeating the same explanation at every verification desk you visit afterwards."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at BAMU",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving the unverified (CGPA - 0.75) x 10 estimate for each common cut-off gives: 60% needs a CGPA of 6.75, 70% needs a CGPA of 7.75, 80% needs a CGPA of 8.75. These landmarks are an estimate only; BAMU examination section confirmation is needed for official use.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[BAMU official About page](https://www.bamu.ac.in/en/aboutuniversitypage/) — BAMU formerly Marathwada University, in Chhatrapati Sambhajinagar, established 23 August 1958, around 428 affiliated colleges in four districts. Contains no CGPA conversion formula.",
          "[BAMU Department of Chemical Technology page](https://www.bamu.ac.in/en/academicspage/department-of-chemical-technology/) — B.Tech programmes with NEP curricula and a B.Tech (CGPA Scheme) syllabus are listed; admissions follow regulating-authority processes. Contains no conversion formula."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "That could not be verified. No BAMU ordinance or circular stating this formula appears on the university’s official website, and secondary websites attribute different formulas to BAMU. Treat (CGPA − 0.75) × 10 as unverified until BAMU’s examination section confirms it for your programme.",
        "question": "Is (CGPA − 0.75) × 10 the official BAMU conversion formula?"
      },
      {
        "answer": "Safely, only the CGPA itself. The unverified formula on this page gives 72.5%, while other unverified claims would give 75.0% or 80.0%. For anything official, obtain a conversion certificate from BAMU or your college stating the formula applied, and claim the percentage that document certifies.",
        "question": "I am a BAMU student with 8.0 CGPA. What percentage can I safely claim?"
      },
      {
        "answer": "CGPA is in use: BAMU’s Department of Chemical Technology page lists B.Tech programmes with NEP curricula and a B.Tech (CGPA Scheme) syllabus. That confirms CGPA-based schemes exist, but it does not by itself reveal the percentage-conversion rule for those schemes or for affiliated-college degrees.",
        "question": "Does BAMU use CGPA at all, or only marks?"
      },
      {
        "answer": "Look first at the scheme of examination or assessment rules for your programme and admission year, and at any note on your final grade card or transcript. If neither states a formula, the university examination section is the office that can issue an equivalence certificate for your result.",
        "question": "Where would BAMU print its conversion rule if one exists?"
      },
      {
        "answer": "Only as a rough estimate, not as a BAMU equivalent. ×9.5 would turn 8.0 CGPA into 76.0%, a fourth different answer alongside the unverified 72.5%, 75.0% and 80.0% figures circulating online. A receiving organization may specify its own conversion; otherwise BAMU’s certified figure is the one to use.",
        "question": "Can I just use CGPA × 9.5 for my BAMU degree?"
      }
    ],
    "exampleCgps": [
      6.0,
      7.5,
      8.0
    ]
  },
  "bput": {
    "intro": "BPUT does not print a percentage for you to copy: its 2012 notice explains that the university awards neither marks nor class or division, at semester or degree level. For readers who still need a percentage, Notice No. BPUT/1717 dated 16 May 2012 offers Equivalent Percentage of Mark = (CGPA − 0.50) × 10, to be used at the concerned organization’s or individual’s discretion. So a BPUT CGPA of 7.5 becomes (7.5 − 0.5) × 10 = 70.0%. Biju Patnaik University of Technology, headquartered at Rourkela, was established by an Act of the Government of Orissa in June 2002.",
    "sections": [
      {
        "heading": "A formula BPUT offers, not a percentage BPUT awards",
        "paragraphs": [
          "The wording of [Notice No. BPUT/1717](http://ia600904.us.archive.org/0/items/BputCgpaConversionRule/bput%20cgpa%20conversion_rule_text.pdf) is unusually candid. BPUT says it follows a seven-point grading system, with Cumulative Grade Point Average on a base of 10, and that under its Academic Regulations it does not award marks, nor class or division, to a student at the semester or degree level. The conversion exists because employers and admission offices kept asking for a percentage the university itself never issues.",
          "Following decisions of the 18th Academic Council on 7 April 2012 and the 18th Board of Management on 17 April 2012, and partly modifying an earlier notice of 2 February 2012, the university stated that the formula Equivalent Percentage of Mark = (CGPA − 0.50) × 10 may be used by the concerned organization or individual at their discretion. 'At their discretion' is the key phrase: a selection board may accept this equivalence, or may apply its own convention, and BPUT’s notice does not force either choice."
        ],
        "bullets": [
          "CGPA 6.5 → 60.0% under the BPUT notice",
          "CGPA 8.0 → 75.0%; CGPA 9.0 → 85.0%",
          "No BPUT class or division exists to convert — only the CGPA"
        ]
      },
      {
        "heading": "One university for Odisha’s technical colleges",
        "paragraphs": [
          "BPUT was created to bring Odisha’s technical education under one academic roof. The university’s own description says it was established at Rourkela by an Act of the Assembly, Government of Orissa, in June 2002, and that engineering, pharmacy, architecture and HMCT colleges, and most colleges offering MCA and MBA programmes, are constituent or affiliated colleges of the university. A single conversion notice therefore speaks for graduates across many affiliated institutions, not just one campus.",
          "That breadth is why the discretionary wording matters in practice. A BPUT graduate applying to a state government post, a campus recruiter and a foreign university may meet three different attitudes to the same 70.0% equivalence for a 7.5 CGPA. The notice gives each reader a university-sanctioned way to compute the figure, while leaving the final acceptance decision with them — so cite the notice number and date alongside your percentage whenever a form gives you room."
        ]
      },
      {
        "heading": "BPUT’s minus-half versus the ×9.5 shortcut",
        "paragraphs": [
          "A generic ×9.5 converter turns a BPUT CGPA of 6.5 into 61.75%, comfortably above a common 60% screening line, whereas BPUT’s own formula gives exactly 60.0%. At 8.5 CGPA the two rules give 80.75% and 80.0% respectively. The difference is small in absolute terms but decisive when a cut-off falls between the two answers, which is precisely where eligibility checks bite.",
          "Because BPUT awards no division, you also cannot rescue a borderline case by claiming a first class the university never granted. Present the CGPA as the primary result, show the equivalent percentage as a derived figure with its formula and notice reference, and let the receiving organization exercise the discretion BPUT’s notice reserves to it."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at BPUT",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving (CGPA - 0.5) x 10 for each common cut-off gives: 60% needs a CGPA of 6.50, 70% needs a CGPA of 7.50, 80% needs a CGPA of 8.50. These landmarks are per the BPUT notice cited below.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[BPUT Notice No. BPUT/1717, 16 May 2012 (archived copy of signed notice)](http://ia600904.us.archive.org/0/items/BputCgpaConversionRule/bput%20cgpa%20conversion_rule_text.pdf) — Seven-point grading on base 10, no marks/class/division awarded, and Equivalent Percentage of Mark = (CGPA − 0.50) × 10 usable at the reader’s discretion; council/board decision dates.",
          "[BPUT university description page](https://bput.org/Jee05/university.asp) — Established at Rourkela by an Act of the Government of Orissa in June 2002; engineering, pharmacy, architecture, HMCT and most MCA/MBA colleges are constituent or affiliated."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "Enter your CGPA as the result and the equivalent percentage from Notice BPUT/1717: (CGPA − 0.50) × 10. For division, BPUT awards no class or division at semester or degree level, so write 'Not awarded by university' rather than inventing a first or second class from the percentage.",
        "question": "My BPUT grade card has no percentage or division. What do I enter where a form demands both?"
      },
      {
        "answer": "No. The 16 May 2012 notice says the formula may be used by the concerned organization or individual at their discretion. It is the university’s sanctioned equivalence, which makes it the strongest figure you can present, but a recruiter or admission board may still apply its own stated convention.",
        "question": "Is the BPUT conversion compulsory for employers to accept?"
      },
      {
        "answer": "Under (CGPA − 0.50) × 10, a 6.5 CGPA gives (6.5 − 0.5) × 10 = 60.0% exactly. That precision matters for 60% eligibility screens: the generic ×9.5 rule would overstate it as 61.75%, which is not the equivalence BPUT published for its students.",
        "question": "What percentage is a 6.5 CGPA from BPUT?"
      },
      {
        "answer": "The notice speaks of the CGPA awarded to students of this university, without limiting itself to one programme, and BPUT’s constituent and affiliated colleges span engineering, pharmacy, architecture, HMCT and most MCA and MBA colleges in the state. If your programme issued a different written equivalence, that document should prevail.",
        "question": "Does the same BPUT formula cover pharmacy, MCA and MBA graduates?"
      },
      {
        "answer": "The notice does not explain the reasoning; it simply records the Academic Council and Board of Management decisions of April 2012 adopting Equivalent Percentage of Mark = (CGPA − 0.50) × 10. What matters for your application is that this, not CGPA × 10, is the equivalence BPUT published.",
        "question": "Why does BPUT subtract 0.5 instead of just multiplying by ten?"
      }
    ],
    "exampleCgps": [
      6.5,
      7.5,
      8.5
    ]
  },
  "gtu": {
    "intro": "If your GTU grade card shows a CGPA and an application form insists on a percentage, Gujarat Technological University’s own equivalence is Percentage = (CGPA − 0.5) × 10. Subtract half a point first, then multiply by ten: a CGPA of 8.0 becomes (8.0 − 0.5) × 10 = 75.0%. GTU, established under the Gujarat Act No. 20 of 2007 and based at Chandkheda, Ahmedabad, still printed this rule in its School of Engineering and Technology M.E. admission instructions in October 2024, alongside a reminder that SPI, CPI, CGPA or grade mark-sheets need a percentage-equivalent certificate from the awarding university.",
    "sections": [
      {
        "heading": "Where GTU states the minus-half rule",
        "paragraphs": [
          "The clearest recent statement sits inside an admissions document rather than a standalone conversion circular. In its offline admission instructions for vacant M.E. seats, dated 15 October 2024, the [GTU School of Engineering and Technology](https://set.gtu.ac.in/wp-content/uploads/2024/10/1.-Advertisement-Offline-Admission-on-VQ-Seats_ME-Courses_3rd-Attempt.pdf) tells applicants that anyone whose qualifying mark-sheet carries SPI, CPI, CGPA or a grade must produce a percentage-equivalent certificate issued by the university where they passed that examination. It then adds the GTU-specific line: for GTU candidates, % Equivalent marks = (CGPA − 0.5) × 10.",
          "That context matters for how you use the number. GTU is not asking its own graduates to invent an equivalence; it is naming the formula it recognizes, while still expecting a certificate when a mark-sheet does not itself show a percentage. So the calculator gives you the figure GTU’s formula produces, but for admission, employment or visa paperwork you should be ready to support it with the university-issued equivalent certificate the instructions describe."
        ],
        "bullets": [
          "Formula as printed by GTU-SET: % Equivalent marks = (CGPA − 0.5) × 10",
          "CGPA 6.5 → 60.0%; CGPA 7.5 → 70.0%; CGPA 8.5 → 80.0%",
          "A perfect 10.0 CGPA converts to 95.0%, not 100%, under this rule"
        ]
      },
      {
        "heading": "SPI, CPI and CGPA on a GTU mark-sheet",
        "paragraphs": [
          "GTU documents use SPI and CPI alongside CGPA, and the 2024 instructions list all three — plus a plain grade — as results that trigger the percentage-equivalent certificate requirement. That tells you the conversion question at GTU is not only about a final degree CGPA: a semester index or a cumulative index presented to another institution can raise exactly the same 'what percentage is that?' problem.",
          "For a final percentage, convert the cumulative figure your degree rests on, not a single strong semester. If you apply the minus-half formula to one semester’s SPI to estimate where you stand, label it as an estimate for that semester only. Admissions committees comparing qualifying examinations will look at the completed qualification and its certificate, so mixing a semester SPI conversion into a degree-percentage field can misstate your record even when the arithmetic is right."
        ]
      },
      {
        "heading": "Why GTU’s answer is lower than ×9.5",
        "paragraphs": [
          "Many generic converters multiply CGPA by 9.5. At a CGPA of 8.0 that gives 76.0%, one point above GTU’s 75.0%. The two rules meet only at a CGPA of 10.0, where both give 95.0%; at 6.5 the generic rule gives 61.75% against GTU’s 60.0%. Near a 60% eligibility line, choosing the wrong rule can move you across the threshold on paper.",
          "Use the generic multiplier only when the receiving organization explicitly tells you to. When a form asks for the percentage equivalent of a GTU result, GTU’s printed formula is the defensible answer, and writing '75.0% (CGPA 8.0, GTU formula (CGPA − 0.5) × 10)' shows the reader exactly how the figure was obtained. That one line of provenance is worth more than a bare percentage."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at GTU",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving (CGPA - 0.5) x 10 for each common cut-off gives: 60% needs a CGPA of 6.50, 70% needs a CGPA of 7.50, 80% needs a CGPA of 8.50. These landmarks are per the GTU circular cited below.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[GTU School of Engineering and Technology, M.E. offline admission instructions, 15/10/2024](https://set.gtu.ac.in/wp-content/uploads/2024/10/1.-Advertisement-Offline-Admission-on-VQ-Seats_ME-Courses_3rd-Attempt.pdf) — States % Equivalent marks = (CGPA − 0.5) × 10 for GTU candidates and the percentage-equivalent certificate requirement for SPI/CPI/CGPA/grade mark-sheets.",
          "[GTU Pharm.D admission guidelines 2017-18 (university letterhead)](https://old26.gtu.ac.in/uploads/admission%20Guidelines.pdf) — GTU established under Gujarat Act No. 20 of 2007, Chandkheda, Ahmedabad – 382 424."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "Apply GTU’s formula: (7.8 − 0.5) × 10 = 73.0%. Write 73.0% and, where the form allows a note, add that it is the equivalent percentage for a 7.8 CGPA under GTU’s (CGPA − 0.5) × 10 rule. Keep your grade card ready, because a verifier may ask for a percentage-equivalent certificate.",
        "question": "I finished at GTU with a CGPA of 7.8 — what percentage should I write on a job form?"
      },
      {
        "answer": "GTU’s 2024 M.E. admission instructions group SPI, CPI, CGPA and grade mark-sheets together as documents needing a percentage-equivalent certificate, and state the (CGPA − 0.5) × 10 formula for GTU candidates. For a cumulative CPI presented as your qualifying result, that is the conversion GTU names; confirm with the certificate if the receiving body insists on one.",
        "question": "My GTU mark-sheet shows CPI instead of CGPA. Does the same conversion apply?"
      },
      {
        "answer": "Because the formula subtracts 0.5 before multiplying by ten: (10.0 − 0.5) × 10 = 95.0%. The deduction is built into GTU’s equivalence, so even the highest possible CGPA does not map to 100%. This is a property of the conversion rule, not a penalty on your result.",
        "question": "Why does a 10.0 CGPA at GTU convert to only 95%?"
      },
      {
        "answer": "Not as a GTU equivalent. ×9.5 is a generic multiplier used elsewhere; GTU’s own printed formula is (CGPA − 0.5) × 10, which gives 75.0% at 8.0 CGPA instead of 76.0%. Use ×9.5 only if the organization receiving your application explicitly instructs that conversion for all applicants.",
        "question": "Can I use CGPA × 9.5 for a GTU degree if it gives me a higher percentage?"
      },
      {
        "answer": "Possibly. GTU-SET’s admission instructions require candidates with SPI, CPI, CGPA or grade mark-sheets to produce a percentage-equivalent certificate from the awarding university. Your calculation tells you the expected figure, but the certificate is the document an admission office can file, so obtain one before document verification if asked.",
        "question": "Do I still need a conversion certificate if I have calculated the percentage myself?"
      }
    ],
    "exampleCgps": [
      6.5,
      7.5,
      8.5
    ]
  },
  "rgpv": {
    "intro": "At Rajiv Gandhi Proudyogiki Vishwavidyalaya in Bhopal, the conversion printed in its credit-based grading ordinance is disarmingly simple: Percentage marks scored = CGPA Obtained × 10. A CGPA of 7.34 therefore reads as 73.4%, and the division bands in the same ordinance — 7.5 and above, 6.5 to below 7.5, 5.0 to below 6.5 — line up with 75%, 65% and 50%. RGPV, established under Act No. 13 of 1998, sets this out in Ordinance No. 32 for its five-year dual-degree Master of Applied Management under the Credit Based Grading System.",
    "sections": [
      {
        "heading": "Straight multiplication, written into the ordinance",
        "paragraphs": [
          "Unlike universities that deduct a fraction before multiplying, the RGPV ordinance converts by direct scaling. In the Award of Division section of [Ordinance No. 32](https://www.rgpv.ac.in/campus/ordinanceMam.pdf), after listing the CGPA bands for division, the university states that conversion from grade to equivalent percentage shall follow the formula: Percentage marks scored = CGPA Obtained × 10. There is no offset, no band table and no rounding instruction in that clause.",
          "Scope deserves honesty, though. Ordinance No. 32 governs the five-year dual-degree Master of Applied Management for candidates admitted in and after the 2013-2014 session, with evaluation under Ordinance No. 30, the Credit Based Grading System. This page therefore confirms CGPA × 10 as an RGPV ordinance formula, but a B.Tech or B.Pharm student should check the ordinance for their own programme and admission year before treating the figure as certified."
        ],
        "bullets": [
          "CGPA 5.0 → 50.0%, the minimum CGPA for the degree in Ordinance 32",
          "CGPA 6.5 → 65.0%; CGPA 7.5 → 75.0%",
          "CGPA 8.4 → 84.0% with no deduction"
        ]
      },
      {
        "heading": "Grades, pass line and divisions under Ordinance 32",
        "paragraphs": [
          "The same ordinance spells out the grading ladder behind the CGPA: A+ for 91–100 marks carries 10 grade points, A (81–90) carries 9, B+ (71–80) 8, B (61–70) 7, C+ (51–60) 6, C (41–50) 5, and D — exactly 40 marks, described as Marginal — carries 4. Below 40 is F, fail, worth 0, with I for Incomplete and W for Withdrawal also at 0. SGPA is the credit-weighted average of grade points in a semester, and CGPA weights each semester’s SGPA by that semester’s total credits.",
          "Passing is stricter than a single average suggests. A candidate needs at least grade D in each subject, and separately at least grade D in the end-semester theory and practical parts, while the degree itself requires a minimum CGPA of 5.0. Division is awarded only after the final semester on integrated performance: 7.5 and above is First Division with Honours in this ordinance’s wording, 6.5 to below 7.5 First Division, and 5.0 to below 6.5 Second Division."
        ]
      },
      {
        "heading": "How RGPV’s ×10 compares with ×9.5",
        "paragraphs": [
          "Because RGPV multiplies by ten, its equivalent percentage is always higher than a ×9.5 estimate for the same CGPA: at 7.0, RGPV gives 70.0% against 66.5% generically, a 3.5-point gap. A student who absent-mindedly applies the school-style ×9.5 rule to an RGPV result understates their percentage and could wrongly conclude they miss a 70% eligibility line they actually meet.",
          "The reverse error is just as risky for students from deduction-formula universities who borrow RGPV’s rule. The safe habit is to name the ordinance basis next to the number — '70.0% (CGPA 7.0 × 10, RGPV ordinance formula)' — so a verifier can see that the percentage follows the awarding university’s published conversion rather than a generic shortcut."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at RGPV",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving Percentage = CGPA x 10 for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks follow the Ordinance No. 32 formula; confirm the ordinance for your own programme and admission year before official use.",
          "One RGPV-specific trap: clearing 60% is not the same as First Division. Under Ordinance No. 32, First Division starts at a CGPA of 6.5 (65.0%) and First Division with Honours at 7.5 (75.0%), so a CGPA of 6.00 meets a 60% eligibility line while still sitting in the Second Division band. Quote the CGPA, the percentage and the division as three separate facts."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[RGPV Ordinance No. 32, Master of Applied Management dual degree (rgpv.ac.in)](https://www.rgpv.ac.in/campus/ordinanceMam.pdf) — Percentage marks scored = CGPA Obtained × 10; grade table A+ 91–100/10 to D 40/4 and F below 40/0; minimum CGPA 5.0; division bands 7.5/6.5/5.0; established under Act No. 13 of 1998."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "Under the ordinance formula Percentage marks scored = CGPA Obtained × 10, yes: 7.34 × 10 = 73.4%. That figure sits in the 6.5 to below 7.5 band, which Ordinance No. 32 calls First Division. Check your own programme’s ordinance to confirm the same clause governs your degree.",
        "question": "I have an RGPV CGPA of 7.34. Is my percentage really 73.4%?"
      },
      {
        "answer": "In Ordinance No. 32, division follows the final CGPA: 7.5 and above is First Division with Honours, 6.5 to below 7.5 is First Division, and 5.0 to below 6.5 is Second Division. Converted by ×10, those lines correspond to 75%, 65% and 50% respectively.",
        "question": "What CGPA do I need at RGPV for First Division?"
      },
      {
        "answer": "In the Ordinance No. 32 grade table, exactly 40 marks earns grade D, Marginal, worth 4 grade points, and D is the minimum grade to pass a subject — required separately in end-semester theory and practical parts too. Below 40 is F, fail, worth 0 grade points.",
        "question": "Can I pass an RGPV subject with 40 marks?"
      },
      {
        "answer": "Ordinance No. 32 requires a minimum CGPA of 5.0 for the award of the degree, in addition to passing subjects. A candidate who has passed everything in the final semester but falls short of 5.0 may reappear in up to two theory papers to cover the shortfall, under that ordinance.",
        "question": "My RGPV CGPA is 4.9 but I passed every subject. Do I get the degree?"
      },
      {
        "answer": "Not for an RGPV result governed by Ordinance No. 32, which states Percentage marks scored = CGPA Obtained × 10 with no deduction. The minus-half formula belongs to other universities' notices. Using it would understate a 7.5 CGPA as 70.0% instead of RGPV’s 75.0%.",
        "question": "Should an RGPV student ever use (CGPA − 0.5) × 10?"
      }
    ],
    "exampleCgps": [
      5.0,
      6.5,
      7.5
    ]
  },
  "anna-university": {
    "intro": "For an Anna University student, percentage is not a matter of choosing a favorite multiplier: the university writes the conversion into the consolidated grade sheet rule itself. Under Regulations 2021 clause 15.5.3, Percentage of Marks = CGPA x 10, so a CGPA of 8.50 becomes 85.0%. That 8.50 figure matters beyond arithmetic, because it is also the minimum CGPA for First Class with Distinction, subject to passing every course in the first appearance and finishing within the permitted duration. A CGPA of 6.50, or 65.0%, is the First Class threshold in the same classification clause.",
    "sections": [
      {
        "heading": "Where the x 10 rule actually sits in Anna’s regulations",
        "paragraphs": [
          "Anna University does not leave the conversion to placement-cell folklore. The amendment to Regulation 2021 for B.E./B.Tech programmes in non-autonomous affiliated colleges, approved at the 30th Academic Council meeting on 27 July 2023, inserts clause 15.5.3 on the grade sheet: in the consolidated grade sheet, the CGPA earned shall be converted into percentage of marks as Percentage of Marks = CGPA X 10. An 8.50 therefore prints as 85.0% and a 7.76 as 77.6%. Source: [Anna University R-2021 amendment](http://cac.annauniv.edu/aidetails/ammend/30th%20AC/01.%20UG%20Amendments%20R2021-16.10.2023.pdf) and the [ACoE conversion letter](http://acoe.annauniv.edu/download/student/CGPA_TO_PERCENTAGE_CONVERSION.pdf).",
          "The same multiplier appears earlier for the university’s own departments. A letter from the Office of the Additional Controller of Examinations (University Departments), referencing a Centre for Academic Courses letter dated 29.12.2020, states that CGPA to percentage conversion for all UG and PG programmes of Regulations R-2015, R-2018 and R-2019 is Percentage of Marks = CGPA X 10. So a student moving between an R-2019 university-department record and an R-2021 affiliated-college record meets the same rule, even though the surrounding curricula differ. What these two documents do not cover is an autonomous college affiliated to Anna University, which frames its own regulations; if your grade sheet comes from an autonomous institution, its own rulebook, not clause 15.5.3, governs."
        ],
        "bullets": [
          "R-2021 affiliated B.E./B.Tech: clause 15.5.3, CGPA x 10.",
          "University Departments R-2015/2018/2019: CGPA x 10.",
          "Autonomous colleges: check their own regulations."
        ]
      },
      {
        "heading": "Distinction at 8.50 is about the record, not just the number",
        "paragraphs": [
          "Clause 16.2 of the same R-2021 amendment classifies the degree, and its conditions explain why two Anna graduates with identical percentages can carry different classes. First Class with Distinction requires a CGPA of not less than 8.50, but also passing the examination in all courses of all eight semesters in the first appearance — ten semesters for Mechanical (Sandwich) and six for lateral entry — within five years for a regular B.E./B.Tech, six years for Mechanical (Sandwich) and four years for lateral entry. Withdrawal is not an appearance, and being prevented from writing an end-semester examination for lack of attendance also bars it.",
          "First Class, under clause 16.2.2, starts at a CGPA of 6.50, equivalent to 65.0% under clause 15.5.3. The practical consequence is that clearing an arrear later can leave the percentage untouched while removing Distinction: the converted percentage only reads the final CGPA, whereas the classification also reads how cleanly and how quickly that CGPA was earned. When a form asks for both class and percentage, copy the class from the degree record rather than inferring it from the percentage alone."
        ],
        "bullets": [
          "8.50 = 85.0% Distinction floor, with conditions.",
          "6.50 = 65.0% First Class floor.",
          "Later arrear: percentage may stand, Distinction may not."
        ]
      },
      {
        "heading": "Grade sheets, U grades, and why x 9.5 understates an Anna CGPA",
        "paragraphs": [
          "The R-2021 grade-sheet clause says each semester’s grade sheet lists the college, the courses registered and grades scored, the semester GPA and the CGPA of all courses from the first semester onwards. GPA and CGPA are credit-weighted ratios — sum of credits times grade points, divided by sum of credits, over courses successfully cleared — and U grades are excluded from both calculations. The conversion is tied to the consolidated grade sheet, so show employers that CGPA x 10, not a hand-averaged semester figure.",
          "That is also why importing the CBSE-style x 9.5 multiplier is simply wrong for Anna. At the Distinction floor it turns 8.50 into 80.75% instead of the university’s 85.0%, a 4.25-point understatement, and at the First Class floor it turns 6.50 into 61.75% instead of 65.0%. The x 10 rule does flatter compared with x 9.5 — by half a point of percentage for every CGPA point — but here the flattering figure is the one Anna University itself prints. If a portal insists on a different multiplier, follow the portal’s instruction for that field and keep the consolidated grade sheet, with clause 15.5.3 behind it, as your evidence at document verification."
        ],
        "bullets": [
          "U grades excluded from GPA/CGPA.",
          "8.50 x 9.5 = 80.75%, not Anna’s 85.0%.",
          "Quote consolidated grade sheet CGPA x 10."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at Anna University",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving CGPA x 10 for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks are for the regulations named above; autonomous colleges set their own rules.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[Anna University R-2021 amendment (30th Academic Council, 27.07.2023)](http://cac.annauniv.edu/aidetails/ammend/30th%20AC/01.%20UG%20Amendments%20R2021-16.10.2023.pdf) — Clause 15.5.3 CGPA x 10 on consolidated grade sheet; grade-sheet contents and U-grade exclusion; clause 16.2.1 Distinction at 8.50 with first-appearance/duration conditions; clause 16.2.2 First Class at 6.50.",
          "[Anna University ACoE (University Departments) CGPA conversion letter](http://acoe.annauniv.edu/download/student/CGPA_TO_PERCENTAGE_CONVERSION.pdf) — CGPA x 10 for all UG and PG programmes of Regulations R-2015, R-2018 and R-2019 in University Departments."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "Percentage of Marks = CGPA x 10. For B.E./B.Tech in non-autonomous affiliated colleges it is clause 15.5.3 of the Regulations 2021 amendment, applied on the consolidated grade sheet. A CGPA of 8.50 therefore equals 85.0%, with no subtraction or offset of any kind.",
        "question": "What is Anna University’s official CGPA to percentage formula?"
      },
      {
        "answer": "For University Departments, yes for the regulations named in the Additional Controller of Examinations letter: all UG and PG programmes under R-2015, R-2018 and R-2019 convert as CGPA x 10. That letter does not by itself settle every affiliated-college regulation year, so match the document to your own regulation.",
        "question": "Does the x 10 rule apply to older Anna University regulations?"
      },
      {
        "answer": "Under R-2021 clause 16.2.1, at least 8.50, equivalent to 85.0%. The CGPA alone is not enough: you must also pass all courses in the first appearance within the permitted duration — five years for a regular B.E./B.Tech — and not have been prevented from writing an end-semester examination for lack of attendance.",
        "question": "What CGPA do I need for First Class with Distinction at Anna University?"
      },
      {
        "answer": "The percentage is read from your final CGPA, so a later-cleared course affects it only through the CGPA itself; U grades are excluded from GPA and CGPA calculations. But the arrear can still cost you First Class with Distinction, because that classification requires passing every course in the first appearance.",
        "question": "I cleared an arrear later. Does that change my percentage?"
      },
      {
        "answer": "Not as your Anna University percentage: x 9.5 turns the 8.50 Distinction floor into 80.75% instead of Anna’s own 85.0%. Use x 10 unless the form explicitly instructs a different multiplier for all applicants, in which case follow that instruction and keep your consolidated grade sheet for verification.",
        "question": "Should I use CGPA x 9.5 on a job form as an Anna student?"
      }
    ],
    "exampleCgps": [
      6.5,
      8.5,
      7.76
    ]
  },
  "ktu": {
    "intro": "KTU is the rare case where the conversion formula has a before and an after. Under the B.Tech 2019 regulations as originally written, equivalent percentage was 10 x CGPA - 2.5; a university order dated 29 June 2023 deleted that constant, so today Percentage = CGPA x 10 and a CGPA of 8.95 is 89.5%, the very example printed in KTU’s 2024 regulations. If an old certificate or a senior’s advice still subtracts 2.5, it is quoting the superseded version of regulation R6.21, not the current rule. Keep the 2023 order handy when an older document disagrees with your figure.",
    "sections": [
      {
        "heading": "The 2023 order that removed the -2.5 penalty",
        "paragraphs": [
          "KTU’s own order tells the story plainly. U.O. No. 1584/2023/KTU, issued at Thiruvananthapuram on 29 June 2023, records that student organizations had asked for the constant 2.5 to be deleted from the B.Tech conversion because the existing method caused difficulty in competitive examinations and job applications, leaving KTU students behind in rank lists while other state universities and national institutions used 10 x CGPA. The 23rd Academic Council, meeting on 9 June 2023, resolved to amend the 2019-scheme regulation R6.21, and the Vice Chancellor sanctioned the change: equivalent percentage of mark shall be 10 x CGPA. Source: [KTU U.O. No. 1584/2023/KTU](https://ece.cet.ac.in/wp-content/uploads/2023/07/1584-2023-KTU_230701_195752.pdf) and the [KTU B.Tech Regulations 2024](https://me.cet.ac.in/downloads/26-09-2025/B.Tech%20Academic%20Regulations%20KTU%202024%20Scheme.pdf).",
          "The arithmetic consequence is uniform: every 2019-scheme CGPA gained exactly 2.5 percentage points overnight. A 7.50 CGPA that previously converted to 72.5% now converts to 75.0%, and a 6.50 moved from 62.5% to 65.0%. Nothing about the student’s grades changed; only the university’s statement of what those grades are worth as a percentage changed. That is why two KTU documents for the same CGPA, issued either side of June 2023, can legitimately show different percentages, and why the newer figure is the one to quote now."
        ],
        "bullets": [
          "Before 29 June 2023: 10 x CGPA - 2.5.",
          "From U.O. 1584/2023: 10 x CGPA.",
          "Reason: rank-list disadvantage."
        ]
      },
      {
        "heading": "Half-point grades and a CGPA that counts failures",
        "paragraphs": [
          "KTU’s 2024 B.Tech regulations, in force for admissions from 2024-25 in affiliated colleges other than autonomous colleges, keep the x 10 rule at R 9.5 and give the worked example 8.95 x 10 = 89.5%. The grading table behind that CGPA uses half-points: S is 10 for 90% and above, A+ is 9.0 for 85% to below 90%, A is 8.5 for 80% to below 85%, B+ is 8.0 for 75% to below 80%, B is 7.5 for 70% to below 75%, C+ is 7.0 for 65% to below 70%, and C is 6.5 for 60% to below 65%. A KTU CGPA therefore moves in finer steps than a whole-point system, and the x 10 conversion preserves those steps exactly.",
          "Just as important is what enters the average. Under R 9.1, SGPA and CGPA are credit-weighted, and the calculation includes all grades, including F, Ab and FE courses, which carry grade point 0. A failed course drags the CGPA down until it is cleared, unlike systems that exclude failures from the average. The degree itself requires a minimum CGPA of 5.0 and at least 160 credits including 3 activity credits under R 11.1, so 5.00, or 50.0%, is the floor of a KTU B.Tech degree under the 2024 regulations."
        ],
        "bullets": [
          "Half-points: A = 8.5, B = 7.5, C = 6.5.",
          "F/Ab/FE count at 0.",
          "Degree minimum CGPA 5.0 = 50.0%."
        ]
      },
      {
        "heading": "Which percentage to write, and what x 9.5 would do instead",
        "paragraphs": [
          "For a current application, write CGPA x 10 and be ready to show the order behind it. The 2024 regulations also describe the paperwork around the number: a grade card for each semester with course codes, titles, grades, grade points and SGPA, a consolidated grade card and official transcript, and a CGPA certificate or CGPA calculation statement issued on formal request. Lateral-entry CGPA excludes semesters 1-2, with a 44-credit statement on the transcript.",
          "Substituting x 9.5 would recreate, in a different shape, the disadvantage KTU abolished in 2023. At 8.95 it gives 85.025% against KTU’s own 89.5%; at 7.50 it gives 71.25% against 75.0%. The x 10 figure is admittedly the most generous of the common multipliers — half a percentage point per CGPA point above x 9.5 — but for KTU it is not self-flattery, it is the amended regulation. Only if an application form prescribes its own conversion for every applicant should you use that instead, and then the form’s instruction, not KTU’s, is what you are following."
        ],
        "bullets": [
          "Quote CGPA x 10 with the order as evidence.",
          "Lateral entry: 44-credit transcript statement.",
          "8.95 x 9.5 = 85.025%, not 89.5%."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at KTU",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving Percentage = CGPA x 10 for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks use the current rule after the 2023 amendment of the 2019-scheme regulation and in the 2024 regulations.",
          "Under the superseded 10 x CGPA - 2.5 formula, the same percentages needed a CGPA of 6.25, 7.25 and 8.25 respectively — a quarter of a grade point more at every line. If an older KTU document shows your percentage below a cut-off you now clear, quote the current CGPA x 10 figure and keep U.O. No. 1584/2023/KTU as the evidence for the change."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[KTU U.O. No. 1584/2023/KTU dated 29.06.2023 (copy hosted by College of Engineering Trivandrum)](https://ece.cet.ac.in/wp-content/uploads/2023/07/1584-2023-KTU_230701_195752.pdf) — Amendment of B.Tech 2019 R6.21 from 10 x CGPA - 2.5 to 10 x CGPA; Academic Council resolution of 9.06.2023; stated reason (rank-list disadvantage).",
          "[KTU B.Tech (Regular) Academic Regulations 2024](https://me.cet.ac.in/downloads/26-09-2025/B.Tech%20Academic%20Regulations%20KTU%202024%20Scheme.pdf) — Applicability from 2024-25 (non-autonomous affiliated colleges); half-point grade table S=10 to C=6.5; F/Ab/FE counted at 0; R 9.5 percentage = CGPA x 10 with 8.95 = 89.5% example; R 11.1 minimum CGPA 5.0 and 160 credits; lateral-entry CGPA and 44-credit transcript statement."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "CGPA x 10 today. The -2.5 version was the original B.Tech 2019 regulation R6.21; U.O. No. 1584/2023/KTU dated 29 June 2023 amended it to 10 x CGPA after the 23rd Academic Council resolved to delete the constant. Older documents may still show the superseded figure.",
        "question": "Is KTU’s formula CGPA x 10 or 10 x CGPA - 2.5?"
      },
      {
        "answer": "The university order says students were disadvantaged in competitive examinations and job rank lists because other state universities and national institutions used 10 x CGPA while KTU subtracted 2.5. Student organizations requested the change, the Academic Council agreed on 9 June 2023, and the order followed on 29 June 2023.",
        "question": "Why did KTU change its conversion formula in 2023?"
      },
      {
        "answer": "89.5%. That is the exact worked example in KTU’s B.Tech Academic Regulations 2024, R 9.5: the percentage equivalent is calculated by multiplying the CGPA by 10, so 8.95 x 10 = 89.5%. Under the old 2019-scheme formula it would have been 87.0%.",
        "question": "What percentage is a KTU CGPA of 8.95?"
      },
      {
        "answer": "Yes. Under the 2024 regulations R 9.1, SGPA and CGPA include all grades, including F, Ab and FE courses at grade point 0. A backlog therefore lowers your CGPA, and hence your x 10 percentage, until the course is cleared.",
        "question": "Do failed courses count in a KTU CGPA?"
      },
      {
        "answer": "Under R 11.1 of the 2024 regulations, a minimum CGPA of 5.0, together with at least 160 credits including 3 activity credits and no pending disciplinary action. A 5.00 CGPA converts to 50.0% under the x 10 rule. That floor applies under the 2024 regulations.",
        "question": "What is the minimum CGPA to get a KTU B.Tech degree?"
      }
    ],
    "exampleCgps": [
      5.0,
      7.5,
      8.95
    ]
  },
  "srm-university": {
    "intro": "At SRM Institute of Science and Technology, the grade sheet normally shows CGPA, and the percentage is derived from it by a one-line rule: R 8.7 of the Academic Regulations 2021 sets Equivalent Percentage of Marks = CGPA x 10. So a CGPA of 8.00 is 80.0% — and at SRM that number carries extra weight, because 8.00 is also the First Class with Distinction threshold, provided the student finished in eight semesters without an Ab, F, I or temporary withdrawal in any semester. First Class begins at 6.00, or 60.0%.",
    "sections": [
      {
        "heading": "R 8.7: a percentage that exists because forms demand one",
        "paragraphs": [
          "SRMIST’s Academic Regulations 2021 for B.Tech and M.Tech (Integrated) programmes — approved by the 48th Academic Council on 26 March 2022, applying to M.Tech (Integrated) students admitted from 2021-22 and B.Tech students from 2022-23 — are candid about why the conversion exists. R 8.7, headed Equivalent Percentage Calculation, begins by noting that normally the CGPA score is reflected in the grade sheet, and then gives the formula for when a percentage is needed: Equivalent Percentage of Marks = CGPA x 10. The percentage is therefore an equivalence derived from the CGPA, not a separate marks total hiding behind it. Source: [SRMIST Academic Regulations 2021](https://webstor.srmist.edu.in/web_assets/downloads/2023/b-tech-mtech-ntegrated-2021-regulations.pdf).",
          "That framing matters when a recruiter or a foreign university asks how the percentage was obtained. The honest answer is one sentence long: it is the grade-sheet CGPA multiplied by ten under R 8.7 of the 2021 regulations. There is no deduction to explain away and no band table to attach. A CGPA of 7.25 is 72.5%, a CGPA of 8.41 is 84.1%, and the reverse journey, percentage divided by ten, returns exactly the CGPA you started with."
        ],
        "bullets": [
          "R 8.7: percentage = CGPA x 10.",
          "Grade sheet normally shows CGPA.",
          "B.Tech from 2022-23; M.Tech (Integrated) from 2021-22."
        ]
      },
      {
        "heading": "Absolute grades from O to C, and Distinction at 8.00",
        "paragraphs": [
          "The CGPA being converted is built from absolute letter grades. Under R 8.1, O (Outstanding) carries 10 grade points for 91-100 marks, A+ carries 9 for 81-90, A carries 8 for 71-80, B+ carries 7 for 61-70, B carries 6 for 56-60 and C carries 5 for 50-55, while F, Ab and I carry 0. R 8.2 adds that internal and end-semester marks are normalized before grades are awarded, and that passing a credit-bearing course requires at least 50% of the total normalized marks. Because the bands are fixed, an SRM student’s grade depends on their own normalized marks rather than on a class curve.",
          "Classification under R 8.8 then reads the final CGPA against the student’s record. For the B.Tech, completing within eight semesters with a CGPA of 8.00 or more and no Ab, F, I or temporary withdrawal in any semester gives First Class with Distinction; the same 8.00 with such a grade in the history, later passed, gives First Class. First Class covers 6.00 to below 8.00, and Second Class covers 5.00 to below 6.00. In percentage terms those floors are 80.0%, 60.0% and 50.0% respectively — so at SRM, unlike many universities, 75% is not Distinction; it sits inside First Class."
        ],
        "bullets": [
          "O=10, A+=9, A=8, B+=7, B=6, C=5.",
          "Distinction 8.00+ clean record = 80.0%.",
          "First Class 6.00; Second Class 5.00."
        ]
      },
      {
        "heading": "Grade cards, arrears in the average, and the x 9.5 trap",
        "paragraphs": [
          "R 8.5 lists what the grade card issued by the Controller of Examinations contains: credits for each course registered that semester, the letter grade in each course, the attendance code, total credits earned up to that semester, and both SGPA and CGPA from the first semester onwards. R 8.6 defines SGPA as the credit-weighted average over all courses taken that semester including F grades, CGPA as the credit-weighted average of semester SGPAs, and states that both are rounded to two decimal points and reported in the transcripts. An F therefore pulls the SGPA down in the semester it occurs, even though R 8.3 provides that the F, Ab or I is deleted from the record once the course is later completed and passed, with the CGPA revised accordingly.",
          "Against that documented system, multiplying by 9.5 is not a conservative alternative; it is a different institution’s rule. It would report SRM’s 8.00 Distinction floor as 76.0% instead of 80.0%, and the 6.00 First Class floor as 57.0% instead of 60.0%, potentially pushing a First Class graduate below a 60% eligibility line on paper. The x 10 equivalence is generous compared with x 9.5, but it is SRMIST’s own published equivalence, so use it and cite R 8.7 when asked."
        ],
        "bullets": [
          "F counts in SGPA, deleted after passing.",
          "Two-decimal SGPA/CGPA in transcripts.",
          "8.00 x 9.5 = 76.0%, not 80.0%."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at SRMIST",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving Equivalent Percentage = CGPA x 10 (R 8.7) for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks apply to the Regulations 2021 cohorts named above; earlier batches should check their own regulation.",
          "At SRM the landmarks line up with classification in a way that surprises students from other universities: 6.00 (60.0%) is exactly the First Class floor, and 8.00 (80.0%) is the First Class with Distinction floor, subject to the clean-record and on-time conditions in R 8.8. A 75% figure (CGPA 7.50) is therefore First Class at SRM, not Distinction — quote the class from your record, not from the percentage alone."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[SRMIST Academic Regulations 2021, B.Tech/M.Tech (Integrated)](https://webstor.srmist.edu.in/web_assets/downloads/2023/b-tech-mtech-ntegrated-2021-regulations.pdf) — Applicability (M.Tech Integrated from 2021-22, B.Tech from 2022-23; approved 26.03.2022); R 8.1 grade table O=10 to C=5, F/Ab/I=0; R 8.2 normalisation and 50% pass; R 8.3 deletion of F/Ab/I after passing; R 8.5 grade-card contents; R 8.6 SGPA/CGPA computation and two-decimal rounding; R 8.7 percentage = CGPA x 10; R 8.8 classification (Distinction 8.00 clean record, First Class 6.00, Second Class 5.00)."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "Equivalent Percentage of Marks = CGPA x 10, from R 8.7 of the SRMIST Academic Regulations 2021. A CGPA of 8.00 equals 80.0% and a CGPA of 7.25 equals 72.5%. The regulations note that the grade sheet normally reflects CGPA, with the percentage as its equivalent.",
        "question": "What is SRMIST’s official CGPA to percentage formula?"
      },
      {
        "answer": "The B.Tech/M.Tech (Integrated) Regulations 2021, approved on 26 March 2022, apply to M.Tech (Integrated) students admitted from academic year 2021-22 and B.Tech students admitted from 2022-23. If you belong to an earlier regulation, check that regulation’s own equivalence clause before quoting a percentage.",
        "question": "Which students do the SRM Regulations 2021 cover?"
      },
      {
        "answer": "A CGPA of 8.00 or more — 80.0% — on completing the B.Tech within eight semesters without an Ab, F, I or temporary withdrawal in any semester, under R 8.8. With such a grade in your history, even if later passed, 8.00 gives First Class instead of Distinction.",
        "question": "What CGPA gives First Class with Distinction at SRM?"
      },
      {
        "answer": "In the semester it occurs, yes: R 8.6 includes F grades in the SGPA calculation. Once you complete and pass the course later, R 8.3 deletes the F from your record and revises the CGPA, so the final percentage reflects the revised CGPA multiplied by ten.",
        "question": "Does an F grade affect my SRM CGPA and percentage?"
      },
      {
        "answer": "No. 75% corresponds to a CGPA of 7.50, which falls in First Class (6.00 to below 8.00) under R 8.8. First Class with Distinction at SRM starts at a CGPA of 8.00, equivalent to 80.0%, with the additional clean-record and on-time completion conditions.",
        "question": "Is 75% a Distinction at SRM Institute of Science and Technology?"
      }
    ],
    "exampleCgps": [
      6.0,
      8.0,
      7.25
    ]
  },
  "vit": {
    "intro": "VIT students rarely need to guess at a percentage, because the FFCS Academic Regulations state the equivalence and even work an example: section 9.10 of Version 4.0 says the percentage equivalent of CGPA is CGPA x 10, so 8.75 becomes 87.5%. The same clause adds something many universities do not offer in writing — the Controller of Examinations will issue certificates to students who request CGPA to percentage equivalence. That matters at VIT, where the consolidated grade sheet and degree certificate deliberately mention no class at all, only the CGPA.",
    "sections": [
      {
        "heading": "Section 9.10 and the certificate behind the number",
        "paragraphs": [
          "The Fully Flexible Credit System, introduced at VIT in 2008, lets students register courses of their choice and alter the pace of learning within the programme’s credit requirements. Version 4.0, for admissions from 2021-22 and approved on 13 December 2023, defines GPA and CGPA as credit-weighted averages, the latter across all semesters including F grades. Both are indicated in the grade sheet, rounded to two decimal places. Source: [VIT FFCS Academic Regulations Version 4.0](https://vit.ac.in/sites/default/files/academic/Academic-Regulations.pdf).",
          "Section 9.10 then gives the conversion in a single line — percentage equivalent of CGPA = CGPA x 10 — with the example that 8.75 equals 87.5%, and states that the Controller of Examinations will issue necessary certificates to students who request CGPA to percentage equivalence of marks. For a VIT graduate facing a government form, a PSU cut-off or a foreign university that wants an official percentage rather than a self-calculated one, that certificate is the document to request; the arithmetic on this page simply reproduces what it will say."
        ],
        "bullets": [
          "Section 9.10: % = CGPA x 10; 8.75 = 87.5%.",
          "CoE issues equivalence certificates.",
          "Version 4.0: admissions from 2021-22."
        ]
      },
      {
        "heading": "Relative grading, S to E, and no class on the degree",
        "paragraphs": [
          "VIT’s letter grades run S (10 points), A (9), B (8), C (7), D (6) and E (5), all of which pass the course, with F and N carrying zero. How those letters are earned is more subtle than the conversion. Theory courses with class strength above 10 follow class-wise relative grading, where the class average is normally the midpoint of the B grade and other grades are set by standard-deviation bands, combined with absolute limits; an S normally requires at least 90% total marks. Laboratory, soft-skills, project and small-class courses use absolute grading instead, where S is 90 and above, A is 80 to below 90, B is 70 to below 80, C is 60 to below 70, D is 55 to below 60, E is 50 to below 55 and F is below 50.",
          "The classification consequence is distinctive: section 9.10 states that the Consolidated Grade Sheet or Degree Certificate will not mention any class whatsoever, except the CGPA. There is no First Class or Distinction line to copy onto a form, and programme-wise rank lists are prepared on CGPA alone. So when an application asks a VIT graduate for both class and percentage, the percentage comes from CGPA x 10 and the class field has no VIT equivalent to quote — the CGPA itself, backed if needed by the Controller of Examinations' equivalence certificate, is the complete official statement."
        ],
        "bullets": [
          "S=10, A=9, B=8, C=7, D=6, E=5.",
          "Relative theory grading; absolute labs/projects.",
          "No class on degree — only CGPA."
        ]
      },
      {
        "heading": "Grade sheets and why x 9.5 has no place in a VIT record",
        "paragraphs": [
          "Section 9.12 describes the paper trail. Each semester’s grade sheet lists every registered course, including F, N, W, U and P grades, substituted, re-registered, audited and grade-improvement courses, with grade points, credits, GPA and CGPA. The Consolidated Grade Sheet, issued on successful completion or with the degree certificate, indicates only the CGPA rather than semester-wise GPA, while still listing the semester details with exam month and year; an interim consolidated grade sheet can be obtained at the end of any semester. Pass-fail, audit and minor/honors courses are excluded from the programme GPA and CGPA calculation.",
          "Multiplying a VIT CGPA by 9.5 would contradict the institute’s own worked example: it turns 8.75 into 83.125% where VIT states 87.5%. The x 10 equivalence is, as everywhere, more generous than x 9.5 by half a percentage point per CGPA point, and because VIT grades are partly relative, the percentage should be understood as an equivalence for forms, not as a claim that the student scored that share of marks in every course. Quote CGPA x 10, and if the receiving body wants proof, request the equivalence certificate section 9.10 promises."
        ],
        "bullets": [
          "Consolidated sheet shows CGPA only.",
          "Audit/pass-fail/minor/honors excluded.",
          "8.75 x 9.5 = 83.125%, not 87.5%."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at VIT",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving Percentage equivalent = CGPA x 10 (section 9.10) for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks follow the FFCS Academic Regulations Version 4.0 for admissions from 2021-22.",
          "Because VIT prints no class on the consolidated grade sheet or degree certificate, these landmarks carry the whole eligibility story: there is no First Class line to fall back on if your percentage sits just below a cut-off. Quote the CGPA beside the percentage, and if a receiving body wants official proof, request the equivalence certificate from the Controller of Examinations instead of rounding your CGPA up yourself."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[VIT FFCS Academic Regulations Version 4.0](https://vit.ac.in/sites/default/files/academic/Academic-Regulations.pdf) — Applicability from 2021-22 admissions, approved 13.12.2023; FFCS introduced 2008; grade points S=10 to E=5, F/N=0; relative vs absolute grading (section 9.5, Tables 5-6); section 9.10 CGPA computation including F, no class on consolidated sheet/degree, two-decimal rounding, % equivalent = CGPA x 10 with 8.75 = 87.5% example, CoE equivalence certificates; section 9.12 grade-sheet and consolidated-sheet contents."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "Percentage equivalent = CGPA x 10, from section 9.10 of the FFCS Academic Regulations Version 4.0. VIT’s own example is a CGPA of 8.75 equalling 87.5%. The same clause says the Controller of Examinations will issue equivalence certificates to students who request them.",
        "question": "What is VIT’s official CGPA to percentage formula?"
      },
      {
        "answer": "Request one from the Controller of Examinations. Section 9.10 of the FFCS Regulations Version 4.0 states that the Controller of Examinations will issue necessary certificates to students who request CGPA to percentage equivalence of marks, which is the document to show when a form will not accept a self-calculated figure.",
        "question": "How do I get an official percentage certificate from VIT?"
      },
      {
        "answer": "VIT awards no class to write: section 9.10 states the Consolidated Grade Sheet or Degree Certificate will not mention any class whatsoever, except the CGPA. Quote your CGPA and, where a percentage is required, its x 10 equivalent, rather than inventing a First Class or Distinction label.",
        "question": "What class should a VIT graduate write on an application form?"
      },
      {
        "answer": "Both, depending on the course. Theory courses with more than 10 students use class-wise relative grading based on the class average and standard deviation, with S normally requiring at least 90%. Laboratory, project, soft-skills and small-class courses use absolute bands, from S at 90 and above down to E at 50 to below 55.",
        "question": "Are VIT grades absolute or relative?"
      },
      {
        "answer": "Yes. Section 9.10 includes all courses registered in all semesters, including those with an F grade, in the CGPA; if a course was failed more than once or substituted, its credits appear only once. Pass-fail, audit and minor/honors courses are not counted in the programme CGPA.",
        "question": "Does an F grade count in the VIT CGPA I convert?"
      }
    ],
    "exampleCgps": [
      8.75,
      7.5,
      6.0
    ]
  },
  "bits-pilani": {
    "intro": "BITS Pilani is the exception on this page, and it is better to say so plainly: its Academic Regulations publish no CGPA-to-percentage conversion formula at all. The institute reports performance as a CGPA on a 10-point scale and awards Distinction, I Division or II Division from that CGPA. If a form leaves you no choice but to enter a percentage, CGPA x 10 is the common estimate — 8.50 would be entered as 85.0% — but that is arithmetic you are supplying, not a conversion BITS Pilani has officially endorsed in its regulations.",
    "sections": [
      {
        "heading": "What the Academic Regulations do and do not say",
        "paragraphs": [
          "The BITS Pilani Academic Regulations, in their eighteenth printing updated in March 2023, govern on-campus programmes at Pilani, Dubai, Goa and Hyderabad as well as off-campus work-integrated and collaborative programmes. They describe a reporting system without percentages: letter grades each semester, a grade sheet recording grades and CGPA, and a transcript issued on leaving or on request. Clause 1.13 adds that the CGPA is used for the declaration of division under clause 9.04 when the programme is completed. Source: [BITS Pilani Academic Regulations](https://www.bits-pilani.ac.in/wp-content/uploads/AR_28_04_2023.pdf) and the [Academic Counselling Cell FAQs](https://www.bits-pilani.ac.in/goa/academic-counselling-cell/).",
          "Nowhere in that document is a formula given for turning the CGPA into a percentage of marks; the word percentage appears in connection with attendance, not conversion. That silence is itself the verified fact. Websites that present CGPA x 10 as BITS Pilani’s official rule, sometimes citing a circular by number and date, are making a claim that could not be confirmed from the institute’s own published regulations. Until BITS publishes the conversion, the defensible statement is that the institute certifies CGPA and division, and any percentage is an estimate supplied for an external form."
        ],
        "bullets": [
          "No percentage formula in the regulations.",
          "Scope: Pilani, Dubai, Goa, Hyderabad, off-campus.",
          "Unverified circular claims: do not rely."
        ]
      },
      {
        "heading": "Relative letter grades and divisions that start at 9.00",
        "paragraphs": [
          "The CGPA itself is built differently from the absolute-band systems used by many Indian universities. BITS letter grades run from A down to E with grade points from 10 for an A to 2 for an E, and the institute’s Academic Counselling Cell guidance summarizes CGPA as the weighted average of grade points earned in letter-graded courses since joining. Grades are awarded on overall performance in the course relative to others taking it, so the same marks can earn different grades in different courses; there is no university-wide table fixing, say, 80% as a particular letter. A percentage equivalent would thus imply a precision the grade never had.",
          "Classification is correspondingly demanding. Under clause 9.04, integrated first-degree programmes award Distinction for a CGPA of 9.00 or more, I Division for 7.00 or more but less than 9.00, and II Division for 4.50 or more but less than 7.00. The 4.50 floor is also the minimum semester-end CGPA expected of integrated first-degree students, alongside not more than one E grade in a semester, with students below the requirements placed under the Academic Counselling Board. A BITS CGPA of 7.50 is therefore a solid I Division, not the Distinction that 75% suggests at universities where Distinction begins at 7.5."
        ],
        "bullets": [
          "A to E, points 10 to 2.",
          "Distinction 9.00+; I Division 7.00+; II Division 4.50+.",
          "Minimum expected CGPA 4.5."
        ]
      },
      {
        "heading": "When a form demands a percentage anyway",
        "paragraphs": [
          "The demand usually arrives from outside BITS: a government application with a percentage field, a recruiter’s eligibility cut-off expressed in percent, or a foreign university converting every transcript to a common scale. In those situations the practical options are to enter the CGPA where the form allows it, to ask the institute what figure it will certify, or, if a number must be typed, to use CGPA x 10 as a clearly labeled estimate — 9.00 as 90.0%, 7.00 as 70.0%, 4.50 as 45.0%. Note the II Division floor converts to 45.0%, below the 50% many form-designers assume.",
          "Choosing x 9.5 instead would not make the figure more official; it would merely make it smaller, turning 9.00 into 85.5% and 7.00 into 66.5%, with no BITS document behind either multiplier. The x 10 estimate at least preserves the institute’s own landmarks in round numbers — Distinction at 90, I Division at 70 — but it remains an estimate that flatters or understates depending on the comparison being made. Where the stakes are eligibility rather than a rough screen, the CGPA and division on the transcript are the authoritative record, and any certified equivalence should come from the institute itself."
        ],
        "bullets": [
          "Prefer CGPA/division where allowed.",
          "Estimate only: 9.00=90.0%, 7.00=70.0%.",
          "x 9.5 is no more official than x 10."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at BITS Pilani",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving the labeled CGPA x 10 estimate for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks are an estimate only; BITS publishes no official conversion.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[BITS Pilani Academic Regulations (eighteenth printing, March 2023)](https://www.bits-pilani.ac.in/wp-content/uploads/AR_28_04_2023.pdf) — Scope across Pilani/Dubai/Goa/Hyderabad and off-campus programmes (1.00); grade sheets and transcripts (1.12); CGPA on grade sheet and division declaration (1.13, 9.04); Distinction 9.00+, I Division 7.00-8.99, II Division 4.50-6.99; absence of any CGPA-to-percentage formula in the document.",
          "[BITS Pilani Goa Academic Counselling Cell FAQs](https://www.bits-pilani.ac.in/goa/academic-counselling-cell/) — Letter grades A to E with grade points 10 to 2; CGPA as weighted average since joining; minimum semester-end CGPA 4.5 and at most one E grade for integrated first-degree students; Academic Counselling Board role."
        ]
      }
    ],
    "faqs": [
      {
        "answer": "There is none in the published Academic Regulations. The March 2023 printing defines CGPA, grade sheets, transcripts and division by CGPA, but gives no percentage conversion. CGPA x 10, under which 8.50 becomes 85.0%, is a common estimate for external forms, not a formula BITS Pilani has officially published.",
        "question": "What is BITS Pilani’s official CGPA to percentage formula?"
      },
      {
        "answer": "A CGPA of 9.00 or more for integrated first-degree programmes, under clause 9.04 of the Academic Regulations. I Division covers 7.00 to below 9.00 and II Division covers 4.50 to below 7.00, so a 7.50 CGPA is I Division at BITS, not Distinction.",
        "question": "What CGPA is Distinction at BITS Pilani?"
      },
      {
        "answer": "As letter grades from A to E, with grade points from 10 for an A down to 2 for an E, based on overall performance in the course relative to other students taking it. CGPA is the weighted average of grade points in letter-graded courses since joining the institute.",
        "question": "How are BITS Pilani grades awarded?"
      },
      {
        "answer": "First check whether the form accepts CGPA or division, which are what BITS certifies, and ask the institute what equivalence it will confirm. If a percentage must be entered, CGPA x 10 is the usual estimate — 9.00 as 90.0%, 7.00 as 70.0% — labeled as an estimate rather than an official conversion.",
        "question": "What should I enter if an application form only accepts a percentage?"
      },
      {
        "answer": "For integrated first-degree students, a minimum semester-end CGPA of 4.5, with not more than one E grade in a semester and satisfactory progress. Students falling below these requirements may be placed under the Academic Counselling Board, which monitors progress and recommends guidance or corrective action.",
        "question": "What is the minimum CGPA expected at BITS Pilani?"
      }
    ],
    "exampleCgps": [
      9.0,
      7.0,
      4.5
    ]
  },
  "amity-university": {
    "intro": "At Amity, turning a CGPA into a percentage is deliberately plain arithmetic: multiply by ten. A CGPA of 7.8 therefore reads as 78%, and the distinction threshold of 8.5 becomes 85%. The simplicity hides an important caution in Amity’s own regulations, which call the result an approximate, indicative equivalence rather than a recovery of the marks originally scored. That wording matters when a form, employer or another university asks for a percentage: use CGPA × 10, present it as the converted equivalent, and keep the grade card showing the CGPA itself as the primary record.",
    "sections": [
      {
        "heading": "What Amity’s regulations actually say",
        "paragraphs": [
          "Amity is not a single-campus institution with one examination booklet. Separate Amity universities publish their own regulations on conduct of examinations and scheme of evaluation, so the safest citation is always the regulation issued for your campus. In the [Amity University Haryana examination regulations](https://www.amity.edu/gurugram/pdf/Exam_regulationsmodified.pdf), the grading clause first explains that the final grade card indicates the CGPA, based only on grade points obtained in courses for which units have been earned. It then adds the conversion sentence: an approximate and indicative equivalence between CGPA and percentage of marks can be assessed by simple mathematical calculation, namely CGPA multiplied by 10.",
          "That framing is unusually honest. A CGPA is built from letter grades and credit units, so multiplying by ten cannot recreate an exact aggregate of raw marks. Amity’s [placement guidelines for 2023-24](https://amity.edu/placement/ATPC-Booklet-31st-July.pdf) nevertheless make the practical rule unambiguous for recruitment: CGPA x 10 = Percentage, with no other formula accepted by companies in that process. For a student filling a placement form, the converted figure is therefore not a matter of choosing between 9.5 and 10; Amity has already chosen ten."
        ]
      },
      {
        "heading": "Divisions, passing floors and why 8.5 matters",
        "paragraphs": [
          "The same Haryana regulations place successful candidates in divisions by CGPA rather than by converted percentage. A CGPA of 8.5 and above is First Class with Distinction, 6.5 to below 8.5 is First Division, and Second Division begins at 5.5 for undergraduate programmes or 6.00 for postgraduate programmes, in each case running to below 6.5. Converted mechanically, those boundaries are 85%, 65%, 55% and 60%, but the division is awarded on the CGPA band, so a borderline candidate should quote the CGPA and division exactly as printed.",
          "Passing rules sit underneath those divisions. The regulations require a minimum final CGPA of 5.5 at the end of an undergraduate programme and 6 for postgraduate or integrated programmes, alongside semester requirements. This is why two Amity graduates can both show a percentage in the high fifties yet stand differently: an undergraduate at 5.7 has crossed the undergraduate floor, while a postgraduate at the same CGPA has not crossed the postgraduate floor stated in these regulations. Always read the percentage beside the programme level."
        ],
        "bullets": [
          "8.5 and above: First Class with Distinction (85% equivalent)",
          "6.5 to below 8.5: First Division (65% to below 85%)",
          "Second Division from 5.5 (UG) or 6.00 (PG) to below 6.5, per the Haryana regulations"
        ]
      },
      {
        "heading": "Using the converted percentage outside Amity",
        "paragraphs": [
          "Percentage is usually demanded where a receiving system was designed around marks: placement eligibility screens, postgraduate application forms and employer portals. Amity’s placement booklet lists tenth, twelfth, graduation and postgraduation percentages among the academic credentials companies may check, which explains why students need a defensible conversion even though their grade cards speak in CGPA. Entering CGPA × 10 and retaining the grade card gives the checker both the requested number and the source document behind it.",
          "Do not borrow CBSE’s 9.5 multiplier for an Amity degree. That factor belongs to a school-board grading scheme, and applying it to an Amity CGPA of 8.0 would report 76% instead of Amity’s 80%, understating the result by four points. Equally, do not round a CGPA before multiplying: convert the CGPA as printed, then present the percentage to the precision the form requests. If an institution insists on an official conversion letter, request it from your campus examination office rather than altering the arithmetic."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at Amity University",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving CGPA x 10 for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks are per the examination regulations cited below.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[Amity University Haryana examination regulations](https://www.amity.edu/gurugram/pdf/Exam_regulationsmodified.pdf) — CGPA multiplied by 10 as approximate indicative equivalence; division bands; minimum final CGPA 5.5 UG / 6 PG",
          "[Amity Placement Guidelines 2023-24](https://amity.edu/placement/ATPC-Booklet-31st-July.pdf) — CGPA x 10 = Percentage for campus recruitment; percentages checked by companies",
          "[Amity University Uttar Pradesh academia page](https://auup.amity.edu/about-academia.aspx) — Ten-point letter-grade scale; SGPA and CGPA calculated from semester and overall performance"
        ]
      }
    ],
    "faqs": [
      {
        "question": "How do I convert an Amity CGPA to percentage?",
        "answer": "Multiply the CGPA printed on your final grade card by 10. For example, 7.8 × 10 = 78%. Amity’s Haryana examination regulations describe this as an approximate and indicative equivalence, and its placement guidelines use the same CGPA x 10 rule for campus recruitment, so do not substitute the 9.5 school-board multiplier."
      },
      {
        "question": "Is 8.5 CGPA at Amity equal to 85%?",
        "answer": "Yes, by the conversion rule: 8.5 × 10 = 85%. In the Amity University Haryana regulations, 8.5 is also the lower boundary for First Class with Distinction. Quote both figures as they appear in your records, because the division is determined by the CGPA band rather than by a separately calculated marks aggregate."
      },
      {
        "question": "Does every Amity campus use CGPA × 10?",
        "answer": "Amity publishes examination regulations for its separate campus universities, and the Haryana regulations state the CGPA multiplied by 10 equivalence explicitly. Placement guidelines issued for Amity campuses also apply CGPA x 10. Because regulations are campus documents, confirm the clause in your own campus regulation or grade-card documentation before using the figure officially."
      },
      {
        "question": "Why does Amity call the percentage approximate?",
        "answer": "A CGPA summarizes letter grades weighted by course credits; it is not an average of raw marks. Multiplying by ten therefore gives an indicative percentage equivalent, not the exact marks total behind every course. That is why the grade card remains the primary record and the converted percentage should be labeled as a conversion."
      },
      {
        "question": "What minimum CGPA must an Amity student finish with?",
        "answer": "Under the Amity University Haryana regulations, successful completion requires a minimum final CGPA of 5.5 for an undergraduate programme and 6 for a postgraduate or integrated programme, in addition to earning the prescribed credits and meeting semester requirements. Other campuses should be checked against their own current examination regulations."
      }
    ],
    "exampleCgps": [
      6.5,
      7.8,
      8.5
    ]
  },
  "bhu": {
    "intro": "BHU is the page where a single university-wide multiplier would mislead you. In the B.A. LL.B. (Hons.) ordinances, percentage X is calculated as 10Y − 4.5, where Y is the CGPA, so an 8.0 becomes 75.5% rather than 80%. Yet BHU’s Faculty of Science B.Sc. (Hons.) ordinances print a different conversion, X = 10Y, under which the same 8.0 is 80%. Before converting anything, identify which ordinance governed your programme; the correct BHU answer depends on that document, not on a generic calculator preset chosen without checking your faculty first.",
    "sections": [
      {
        "heading": "Where the −4.5 formula is printed",
        "paragraphs": [
          "The deduction appears in programme ordinances, not in a slogan. BHU’s [B.A. LL.B. (Hons.) prospectus and ordinances](https://www.bhu.ac.in/Content/Syllabus/Syllabus_2305520250129012755.pdf) declare divisions first — First Division with distinction at CGPA 8.5 and above, First Division from 6.5 to below 8.5, and Second Division from 5.0 to below 6.5 — and then state that SGPA and CGPA are computed to two decimal places, truncated at the second place. Immediately after that note comes the conversion: X = 10Y − 4.5, where X is the percentage of marks and Y is the CGPA.",
          "Truncation matters before conversion begins. A computed average of 7.839 is printed as 7.83 under that note, not rounded to 7.84, and the percentage should be worked from the printed CGPA. Using 7.83 gives 73.8%; using the untruncated figure would give a slightly different result and would not match the document a verifier is reading. Keep the sequence in order: read the truncated CGPA from the grade sheet, multiply by ten, then subtract 4.5 if your programme ordinance contains that clause."
        ]
      },
      {
        "heading": "The Science ordinances say something different",
        "paragraphs": [
          "BHU’s [Faculty of Science B.Sc. (Hons.) ordinances](http://internet.bhu.ac.in/science/BSc.Hons.pdf), effective from 2012-13, set out an absolute grading table — S for 90–100 marks at grade point 10, A for 80–89 at 9, B for 70–79 at 8, C for 60–69 at 7, D for 50–59 at 6, E for 40–49 at 5, P for passed with grace at 4, and F below that — and then give the conversion in one line: X = 10Y. There is no 4.5 deduction in that clause.",
          "This is a genuine conflict for anyone presenting BHU as having one formula. A Science graduate converting 8.5 by the Law formula would report 80.5%, while the Science ordinance produces 85%. Neither student has made an arithmetic error; they are under different programme ordinances. That is why the formula shown here cannot stand as a university-wide claim, even though −4.5 is authentically printed for the cited Law programme. Your faculty and programme decide the rule."
        ],
        "bullets": [
          "B.A. LL.B. (Hons.) ordinances: X = 10Y − 4.5",
          "B.Sc. (Hons.) Faculty of Science ordinances (2012-13): X = 10Y",
          "If the two disagree for your record, your own programme ordinance prevails"
        ]
      },
      {
        "heading": "What the deduction does to familiar thresholds",
        "paragraphs": [
          "Under X = 10Y − 4.5, the division boundaries convert to percentages that look lower than many readers expect. The distinction boundary of 8.5 becomes 80.5%, the First Division boundary of 6.5 becomes 60.5%, and the Second Division floor of 5.0 becomes 45.5%. A perfect 10 would convert to 95.5%, not 100%. None of this changes the division itself, which the ordinances award on CGPA; it only changes the percentage equivalent quoted to an outside institution.",
          "That gap is exactly where applications go wrong. A form asking for percentage may be screened against a cut-off written for marks-based degrees, so quoting 75.5% for an 8.0 CGPA without naming the formula can look like a weaker result than the grade sheet shows. Where the form allows a remark, write the CGPA, the formula from your ordinance, and the converted percentage together. If the receiving institution applies its own conversion instead, its rule governs its process, but your BHU document remains the evidence of what BHU awarded."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at BHU B.A. LL.B. (Hons.)",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving (10 x CGPA) - 4.5 for each common cut-off gives: 60% needs a CGPA of 6.45, 70% needs a CGPA of 7.45, 80% needs a CGPA of 8.45. These landmarks are programme-dependent; Faculty of Science uses 10 x CGPA, so check your ordinance.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[BHU B.A. LL.B. (Hons.) prospectus/ordinances 2024-2025](https://www.bhu.ac.in/Content/Syllabus/Syllabus_2305520250129012755.pdf) — X = 10Y − 4.5; truncation to two decimals; division bands 8.5 / 6.5 / 5.0",
          "[BHU Faculty of Science B.Sc. (Hons.) ordinances, effective 2012-13](http://internet.bhu.ac.in/science/BSc.Hons.pdf) — Contradicting conversion X = 10Y; absolute grade table S=10 to F=0"
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is BHU’s CGPA to percentage formula?",
        "answer": "It depends on your programme ordinance. BHU’s B.A. LL.B. (Hons.) ordinances print X = 10Y − 4.5, so 8.0 becomes 75.5%. BHU’s Faculty of Science B.Sc. (Hons.) ordinances instead print X = 10Y, so 8.0 becomes 80%. Check the ordinance or grade sheet for your own programme before converting."
      },
      {
        "question": "Why does a BHU 10 CGPA not always equal 100%?",
        "answer": "Under the B.A. LL.B. (Hons.) formula X = 10Y − 4.5, a CGPA of 10 converts to 95.5% because the 4.5 deduction applies at every level. Under the Faculty of Science B.Sc. (Hons.) clause X = 10Y, a 10 converts to 100%. The difference comes from the programme ordinance, not from rounding."
      },
      {
        "question": "How are BHU SGPA and CGPA rounded?",
        "answer": "The cited B.A. LL.B. (Hons.) ordinances say SGPA and CGPA are computed up to two places of decimals, truncated at the second place. That means extra digits are cut off rather than rounded up. Convert the printed, truncated CGPA to percentage so your figure matches the grade sheet a verifier will inspect."
      },
      {
        "question": "What CGPA gives First Division with distinction at BHU?",
        "answer": "In the cited B.A. LL.B. (Hons.) ordinances, First Division with distinction requires CGPA 8.5 and above, First Division runs from 6.5 to below 8.5, and Second Division from 5.0 to below 6.5. Those bands are programme-ordinance rules, so confirm the division criteria in the ordinances for your own BHU programme."
      },
      {
        "question": "Which formula should I write on an application form?",
        "answer": "Write the formula printed in your programme’s BHU ordinance, together with your CGPA and the resulting percentage. If your ordinance says X = 10Y − 4.5, use that; if it says X = 10Y, use that instead. Naming the formula prevents a checker from assuming a generic multiplier and recalculating a different percentage."
      }
    ],
    "exampleCgps": [
      6.5,
      8.0,
      8.5
    ]
  },
  "cbse": {
    "intro": "If your CBSE Class X document shows a CGPA instead of a percentage, you are holding a record from the Board’s grading era, and the conversion is CGPA × 9.5. A CGPA of 9.2 therefore gives an indicative percentage of 87.4%, while a perfect 10 gives 95%, not 100%. CBSE itself chose the word indicative: the figure is an equivalence for admission and form-filling, worked out from grade points, rather than the exact aggregate of marks behind the grades. Use it for that legacy marksheet, and do not carry the 9.5 factor into a university degree.",
    "sections": [
      {
        "heading": "Circular No. 24 and the Class XI admission problem",
        "paragraphs": [
          "CBSE introduced grading at secondary level for Classes IX and X from the academic year 2009-10, assessing students by conventional numerical marking and then converting performance into grades on predetermined marks ranges. The Statement of Subject-wise Performance for the Class X 2010 examination carried only grades, which immediately created a practical question: how should schools compare applicants for Class XI when the document showed grade points instead of percentages?",
          "[CBSE Circular No. 24, dated 28 May 2010](https://www.cbse.gov.in/circulars/cir24-2010.pdf) answered that question directly. It states that candidates were provided a CGPA excluding the additional sixth subject, and that an indicative equivalence could be computed as subject-wise indicative percentage = 9.5 × grade point of the subject, and overall indicative percentage = 9.5 × CGPA. Admission could be based on that overall indicative percentage together with subject grade points, with subject performance used to resolve ties in CGPA."
        ]
      },
      {
        "heading": "What the CGPA on a legacy marksheet represents",
        "paragraphs": [
          "The CGPA in that scheme is an average of grade points, not a percentage in disguise. Because the additional sixth subject is excluded from the CGPA under the Scheme of Studies, a strong or weak sixth-subject grade does not move the overall figure, even though it may appear on the document. Anyone reconstructing the result years later should therefore convert the printed CGPA as a whole, rather than averaging every grade visible on the page and then multiplying.",
          "The circular also records the language of that era. The practice of declaring compartment or fail was discontinued in the statement, whose overall result read as eligible for qualifying certificate or eligible for improvement of performance, and qualifying grades meant a minimum grade D in the relevant subjects. Those details help identify a genuine grading-era document: grades, grade points and a CGPA, with eligibility wording instead of a marks total. If your document already prints subject marks and a percentage, there is nothing to convert."
        ],
        "bullets": [
          "Overall indicative percentage = 9.5 × CGPA",
          "Subject indicative percentage = 9.5 × subject grade point",
          "CGPA excludes the additional sixth subject"
        ]
      },
      {
        "heading": "Using a legacy CBSE percentage today",
        "paragraphs": [
          "Legacy holders meet the conversion when a job application, government form or later admission process asks for a Class X percentage that their grading-era document never printed. The defensible entry is the printed CGPA multiplied by 9.5, described as the indicative percentage under CBSE’s circular. For example, 8.4 × 9.5 = 79.8%. Keeping a copy of the circular reference with the marksheet helps a verifier who expects percentages to see why 95% is the ceiling for a CGPA of 10.",
          "Two misuses should be avoided. First, do not apply 9.5 to a university CGPA unless that university’s own ordinance says so; degree conversions are set by each university and several use ×10 or an offset formula. Second, do not reverse-engineer exact subject marks from an indicative percentage. A subject grade point of 9 converts to 85.5% indicatively, but the circular’s equivalence does not reveal the precise mark originally scored within the grade band. Report the equivalence as an equivalence."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at CBSE",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving 9.5 x CGPA for each common cut-off gives: 60% needs a CGPA of 6.32, 70% needs a CGPA of 7.37, 80% needs a CGPA of 8.42. These landmarks are the indicative percentage in the CBSE circular cited below.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[CBSE Circular No. 24, 28 May 2010](https://www.cbse.gov.in/circulars/cir24-2010.pdf) — Grading introduced for Classes IX-X from 2009-10; overall indicative percentage = 9.5 × CGPA; subject-wise = 9.5 × GP; CGPA excludes additional sixth subject"
        ]
      }
    ],
    "faqs": [
      {
        "question": "How do I convert a CBSE Class X CGPA to percentage?",
        "answer": "Multiply the CGPA printed on your grading-era Statement of Subject-wise Performance by 9.5. CBSE Circular No. 24 of 28 May 2010 defines the overall indicative percentage as 9.5 × CGPA, so 9.2 becomes 87.4%. The result is an indicative equivalence for admissions and forms, not an exact marks aggregate."
      },
      {
        "question": "Why does a CBSE CGPA of 10 equal 95% and not 100%?",
        "answer": "Because CBSE’s multiplier is 9.5, and 10 × 9.5 = 95. The Board defined the percentage as an indicative equivalence of grade points in Circular No. 24 of 2010. A legacy holder with a perfect CGPA should therefore enter 95% where a converted percentage is demanded, while keeping the CGPA itself visible."
      },
      {
        "question": "My marksheet shows marks and a percentage. Should I still multiply by 9.5?",
        "answer": "No. The 9.5 conversion exists for grading-era Class X documents that show grades, grade points and a CGPA instead of a percentage. If your CBSE document already prints marks and a percentage, use those printed figures directly. Multiplying anything by 9.5 in that case would invent a second, incorrect result."
      },
      {
        "question": "Does the CBSE 9.5 formula apply to Class XII or a degree?",
        "answer": "No. Circular No. 24 was written for secondary-level grading in Classes IX and X and the Class X statement of performance. It does not set a conversion for university degrees, where each university’s ordinance governs. Applying 9.5 to a degree CGPA can understate the percentage if your university prescribes ×10."
      },
      {
        "question": "Is the sixth subject included in my CBSE CGPA?",
        "answer": "Under the scheme described in Circular No. 24, the CGPA provided to candidates excluded the additional sixth subject as per the Scheme of Studies. Convert the printed CGPA as a whole by multiplying by 9.5, rather than recalculating an average that includes the sixth subject and producing a figure CBSE never issued."
      }
    ],
    "exampleCgps": [
      8.4,
      9.2,
      10.0
    ]
  },
  "delhi-university": {
    "intro": "For Delhi University’s UGCF-2022 undergraduate framework, the conversion is Grand CGPA × 10: a Grand CGPA of 7.64 becomes 76.4%, and 8.0 becomes a clean 80%. The rule sits in a 2023 notification adding the UGCF assessment pattern to Ordinance VIII, implemented from the academic year 2022-2023. That date is the dividing line on this page. If your DU degree was completed under the earlier Choice Based Credit System, do not use this multiplier; the CBCS conversion was ×9.5, and the companion page explains that earlier batch’s rule in full detail.",
    "sections": [
      {
        "heading": "The Ordinance VIII notification behind ×10",
        "paragraphs": [
          "DU’s [notification CNC-II/093/1(22)/2022-23, dated 10 February 2023](https://www.du.ac.in/uploads/new-web/21022023_Notification.pdf) records an addition to Ordinance VIII (VIII-F) for the assessment pattern of courses based on the Undergraduate Curriculum Framework 2022, to be implemented from the academic year 2022-2023. Most of the document deals with internal and continuous assessment, tutorials, practicals and grade improvement, which is why the conversion sentence is easy to miss near the end.",
          "Clause 10 states the rule in full: the final percentage of marks for the students graduating from 2022-2023 shall be calculated as Grand CGPA multiplied by a factor of 10. Two phrases deserve attention. Grand CGPA signals the cumulative figure across the programme, not a single semester’s SGPA, and graduating from 2022-2023 ties the rule to the UGCF era rather than to every DU transcript ever issued. Convert the final Grand CGPA once, at the end."
        ]
      },
      {
        "heading": "Which DU students belong on this page",
        "paragraphs": [
          "This page is for undergraduates whose programme sits under UGCF-2022, the framework DU implemented from 2022-2023. A student admitted into that framework who finishes with a Grand CGPA of 8.4 reports 84%. The arithmetic is intentionally transparent, and a perfect 10 converts to 100%, unlike the CBCS rule under which 10 produced 95%.",
          "Students from the earlier CBCS undergraduate structure belong on the companion [Delhi University CBCS page](/cgpa-to-percentage/delhi-university-cbcs/), where DU’s Examination Branch formula multiplied the CGPA based on all six semesters by 9.5. The boundary case is a student admitted under CBCS who graduated after the UGCF framework began: the 2023 notification speaks of students graduating from 2022-2023, but it sits inside the UGCF assessment pattern. If your college or DU office applied 9.5 to such a record, follow the document issued to you and seek a conversion certificate rather than silently switching multipliers."
        ],
        "bullets": [
          "UGCF-2022 from academic year 2022-2023: Grand CGPA × 10",
          "Earlier CBCS undergraduate programmes: CGPA × 9.5 (companion page)",
          "Boundary records: follow the formula DU or your college applied to your transcript"
        ]
      },
      {
        "heading": "Why the five-point gap between the two DU rules matters",
        "paragraphs": [
          "The difference between ×10 and ×9.5 is half a percentage point for every CGPA point, so it grows with the result. At CGPA 7.0 the two rules give 70% and 66.5%; at 9.0 they give 90% and 85.5%. Applying the CBCS multiplier to a UGCF graduate understates the percentage by up to five points, which can matter where a postgraduate or employer screen is written as a percentage cut-off. Conversely, applying ×10 to a CBCS transcript overstates it by the same margin.",
          "When a form demands a percentage, enter the converted figure and, where space allows, name the framework and formula: UGCF-2022, Grand CGPA × 10. That single note tells a verifier which DU era your degree belongs to and why your percentage differs from an older DU graduate with the same CGPA. Keep the grade certificate showing the Grand CGPA as the source document, because the percentage is derived from it by notification, not printed as a marks aggregate."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at Delhi University (UGCF-2022 onward)",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving CGPA x 10 for each common cut-off gives: 60% needs a CGPA of 6.00, 70% needs a CGPA of 7.00, 80% needs a CGPA of 8.00. These landmarks are for examinations in AY 2022-2023 and onward.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[University of Delhi Notification CNC-II/093/1(22)/2022-23, 10 Feb 2023](https://www.du.ac.in/uploads/new-web/21022023_Notification.pdf) — UGCF-2022 implemented from 2022-2023; clause 10 Grand CGPA × 10 for students graduating from 2022-2023",
          "[DU PG admission instructions 2019-20 (citing Examination Branch notification)](https://cs.du.ac.in/uploads/admissions/2019-20/Important_Instruction_PG.pdf) — Earlier CBCS undergraduate formula CGPA × 9.5"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Which DU formula applies to my batch?",
        "answer": "If your undergraduate programme is under UGCF-2022, implemented from academic year 2022-2023, DU’s 2023 Ordinance VIII notification applies Grand CGPA × 10. If you studied under the earlier CBCS undergraduate structure, DU’s formula was CGPA × 9.5; use the companion CBCS page. Boundary records should follow the formula DU applied to the transcript."
      },
      {
        "question": "How do I convert a DU UGCF Grand CGPA to percentage?",
        "answer": "Multiply the final Grand CGPA by 10, as clause 10 of DU notification CNC-II/093/1(22)/2022-23 directs for students graduating from 2022-2023 under the UGCF assessment pattern. For example, a Grand CGPA of 7.64 becomes 76.4%. Convert the cumulative Grand CGPA, not an individual semester SGPA."
      },
      {
        "question": "I was admitted under CBCS but graduated after 2022. Which multiplier is mine?",
        "answer": "This is the boundary case. The ×10 clause sits in the UGCF-2022 assessment notification and speaks of students graduating from 2022-2023, while CBCS undergraduates were converted at ×9.5. Follow the formula your college or DU applied to your record, and ask for a conversion certificate if an employer or university questions the figure."
      },
      {
        "question": "Does DU ×10 apply to postgraduate programmes?",
        "answer": "The cited notification concerns the Undergraduate Curriculum Framework 2022 assessment pattern, so it should not be assumed to govern postgraduate programmes. Postgraduate students should check the ordinance or notification for their own programme rather than borrowing the undergraduate UGCF rule, because DU has used different conversion wording for different programme structures."
      },
      {
        "question": "Why does my DU percentage differ from an older graduate with the same CGPA?",
        "answer": "Because DU changed the multiplier with the framework. UGCF-2022 undergraduates convert Grand CGPA at ×10, so 8.0 is 80%, while CBCS undergraduates converted at ×9.5, so 8.0 was 76%. The CGPA is identical; the notified conversion rule for the two eras is different, which is why naming your framework matters."
      }
    ],
    "exampleCgps": [
      7.64,
      8.0,
      8.4
    ]
  },
  "delhi-university-cbcs": {
    "intro": "For a Delhi University undergraduate degree under the Choice Based Credit System, percentage equals the CGPA based on all six semesters multiplied by 9.5. A CGPA of 8.0 therefore converts to 76%, and even a perfect 10 reaches only 95%. DU’s instruction adds a detail students often miss: the final calculated percentage is not rounded off and is considered only up to two decimal places. If you entered DU under UGCF-2022 from 2022-2023 instead, stop here and use the companion page, where the notified multiplier is a straightforward ten instead of nine point five.",
    "sections": [
      {
        "heading": "The Examination Branch formula for CBCS undergraduates",
        "paragraphs": [
          "DU stated the CBCS conversion in its [admission instructions for the academic year 2019-20](https://cs.du.ac.in/uploads/admissions/2019-20/Important_Instruction_PG.pdf), the document through which graduating undergraduates entered postgraduate admission. Point 4 gives the formula for undergraduate courses under the Choice Based Credit System: final percentage of marks equals CGPA based on all six semesters multiplied by 9.5. A footnote attributes the rule to an Examination Branch notification, Ref. No. Dean (Exams)/2017/9126.",
          "The phrase based on all six semesters is the operative instruction. The input is the final cumulative CGPA for the whole three-year programme, not the best semester, not the final-year average, and not an average of semester percentages calculated separately. A student whose six-semester CGPA is 7.84 converts once: 7.84 × 9.5 = 74.48%. Rebuilding the figure semester by semester invites drift away from the CGPA DU actually awarded."
        ]
      },
      {
        "heading": "No rounding: the two-decimal rule",
        "paragraphs": [
          "Immediately after the formula, DU’s instruction states that in the case of CGPA, the final calculated percentage will not be rounded off and will be considered only up to two decimal places. That is a truncation-style instruction for admission purposes: extra digits beyond two decimals do not push the figure up. A product of 74.489 would be considered as 74.48, not 74.49, under that wording.",
          "This matters at cut-off boundaries, where a rounded-up percentage can appear to meet a threshold that the unrounded figure does not. When entering a CBCS percentage on a DU postgraduate or similar form, multiply the six-semester CGPA by 9.5, keep two decimal places without rounding up, and retain the marksheet showing the CGPA. If another institution instructs you to round for its own form, that instruction governs its form, but it does not change DU’s stated method."
        ],
        "bullets": [
          "Input: CGPA based on all six semesters",
          "Multiplier: 9.5",
          "Output: not rounded off; considered only up to two decimal places"
        ]
      },
      {
        "heading": "Which DU era applies to you",
        "paragraphs": [
          "DU later implemented the Undergraduate Curriculum Framework 2022 from the academic year 2022-2023, and its [2023 Ordinance VIII notification](https://www.du.ac.in/uploads/new-web/21022023_Notification.pdf) set the final percentage for students graduating from 2022-2023 as Grand CGPA multiplied by 10. That is the rule on the companion [Delhi University NEP 2022 page](/cgpa-to-percentage/delhi-university/). The two pages exist because the same CGPA legitimately converts to two different percentages depending on the framework under which the degree was earned.",
          "For a CBCS graduate, resist the temptation to use the newer, higher multiplier. At CGPA 8.4, ×9.5 gives 79.8% while ×10 gives 84%; reporting the second figure for a CBCS degree overstates the DU conversion by 4.2 points and will not match the Examination Branch formula a verifier can check. Name the scheme when you quote the result — CBCS, CGPA × 9.5 — so the percentage is read in its correct era by anyone verifying your application documents later. That small act of labeling prevents most verification queries before they arise."
        ]
      },
      {
        "heading": "Cut-off landmarks: CGPA needed for 60%, 70% and 80% at Delhi University (CBCS, up to AY 2021-2022)",
        "paragraphs": [
          "Eligibility notices are usually written in percentages, so the reverse calculation matters as much as the forward one. Solving CGPA x 9.5 for each common cut-off gives: 60% needs a CGPA of 6.32, 70% needs a CGPA of 7.37, 80% needs a CGPA of 8.42. These landmarks are for CBCS batches up to AY 2021-2022.",
          "If your CGPA sits just below a landmark, do not round it up yourself. Quote the CGPA and the converted percentage together, name the formula, and let the receiving institution apply its own rounding or equivalence rule if it has one."
        ]
      },
      {
        "heading": "Official sources for this page",
        "paragraphs": [
          "[DU PG admission instructions 2019-20, citing Dean (Exams)/2017/9126](https://cs.du.ac.in/uploads/admissions/2019-20/Important_Instruction_PG.pdf) — CBCS undergraduate final percentage = CGPA based on all six semesters × 9.5; not rounded off, two decimal places",
          "[University of Delhi Notification CNC-II/093/1(22)/2022-23, 10 Feb 2023](https://www.du.ac.in/uploads/new-web/21022023_Notification.pdf) — Later UGCF-2022 rule Grand CGPA × 10"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Which DU formula applies to my batch?",
        "answer": "Undergraduate programmes under the Choice Based Credit System use CGPA based on all six semesters × 9.5, per DU’s instruction citing Examination Branch notification Dean (Exams)/2017/9126. UGCF-2022 undergraduates from academic year 2022-2023 use Grand CGPA × 10 instead; see the companion page. Your framework, not your graduation photograph year alone, decides."
      },
      {
        "question": "How do I convert a DU CBCS CGPA to percentage?",
        "answer": "Take the CGPA based on all six semesters and multiply by 9.5. For example, 7.84 × 9.5 = 74.48%. DU’s instruction says the final calculated percentage is not rounded off and is considered only up to two decimal places, so keep two decimals without rounding the figure upward."
      },
      {
        "question": "Why is a DU CBCS 10 CGPA only 95%?",
        "answer": "Because the CBCS multiplier is 9.5, and 10 × 9.5 = 95. That ceiling is built into the Examination Branch formula for CBCS undergraduate programmes. It does not mean marks were lost; it means the notified equivalence for that era tops out at 95%, unlike the later UGCF ×10 rule."
      },
      {
        "question": "Should I average my semester percentages instead?",
        "answer": "No. DU’s CBCS formula takes the CGPA based on all six semesters as its single input and multiplies that figure by 9.5. Converting each semester separately and averaging can produce a different number from the CGPA DU awarded. Always start from the final cumulative CGPA printed for the programme."
      },
      {
        "question": "I graduated after 2022 but studied under CBCS. Which page is mine?",
        "answer": "Use the formula DU or your college applied to your record. The ×10 clause sits in the UGCF-2022 assessment notification for students graduating from 2022-2023, while CBCS undergraduates were converted at ×9.5. If the two seem to overlap for your transcript, request a conversion certificate rather than choosing the higher figure."
      }
    ],
    "exampleCgps": [
      7.84,
      8.0,
      8.4
    ]
  }
};
