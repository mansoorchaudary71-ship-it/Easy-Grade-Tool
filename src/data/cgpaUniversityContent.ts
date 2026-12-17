import type { ToolPageFaq, ToolPageSection } from './toolPages';

export interface CgpaUniversityContent {
  intro: string;
  sections: ToolPageSection[];
  faqs: ToolPageFaq[];
  exampleCgps: number[];
}

// Skeleton shell: route, intro line, formula summary and example values
// kept; long-form university copy stripped. Restore full copy from main
// when rebuilding.
export const CGPA_UNIVERSITY_CONTENT: Record<string, CgpaUniversityContent> = {
  "vtu": {
    "intro": "For a Visvesvaraya Technological University student, the first question is not the arithmetic but the scheme printed on the grade card.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "For a Visvesvaraya Technological University student, the first question is not the arithmetic but the scheme printed on the grade card."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts VTU (Visvesvaraya Technological University) CGPA with (CGPA − 0.75) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is VTU (Visvesvaraya Technological University) CGPA converted to percentage?",
        "answer": "VTU (Visvesvaraya Technological University) CGPA is converted with (CGPA − 0.75) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at VTU (Visvesvaraya Technological University)?",
        "answer": "At VTU (Visvesvaraya Technological University), 8.5 CGPA gives 77.50% with (CGPA − 0.75) × 10."
      },
      {
        "question": "Should I confirm the VTU (Visvesvaraya Technological University) formula before official use?",
        "answer": "Yes. VTU (Visvesvaraya Technological University) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      7.75,
      6.75,
      5.75
    ]
  },
  "makaut": {
    "intro": "At Maulana Abul Kalam Azad University of Technology, formerly WBUT, the number on your final grade card is a DGPA, and the conversion most students need is Percentage = (DGPA - 0.75) x 10.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "At Maulana Abul Kalam Azad University of Technology, formerly WBUT, the number on your final grade card is a DGPA, and the conversion most students need is Percentage = (DGPA - 0.75) x 10."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts MAKAUT (WBUT) CGPA with (CGPA − 0.75) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is MAKAUT (WBUT) CGPA converted to percentage?",
        "answer": "MAKAUT (WBUT) CGPA is converted with (CGPA − 0.75) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at MAKAUT (WBUT)?",
        "answer": "At MAKAUT (WBUT), 8.5 CGPA gives 77.50% with (CGPA − 0.75) × 10."
      },
      {
        "question": "Should I confirm the MAKAUT (WBUT) formula before official use?",
        "answer": "Yes. MAKAUT (WBUT) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      8.25,
      6.75,
      6.25
    ]
  },
  "aktu": {
    "intro": "AKTU students should not trust any page that gives one conversion for the whole university, because Dr.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "AKTU students should not trust any page that gives one conversion for the whole university, because Dr."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts AKTU (Dr. A.P.J. Abdul Kalam Technical University) CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is AKTU (Dr. A.P.J. Abdul Kalam Technical University) CGPA converted to percentage?",
        "answer": "AKTU (Dr. A.P.J. Abdul Kalam Technical University) CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at AKTU (Dr. A.P.J. Abdul Kalam Technical University)?",
        "answer": "At AKTU (Dr. A.P.J. Abdul Kalam Technical University), 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the AKTU (Dr. A.P.J. Abdul Kalam Technical University) formula before official use?",
        "answer": "Yes. AKTU (Dr. A.P.J. Abdul Kalam Technical University) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      8.2,
      7.5,
      6
    ]
  },
  "jntu": {
    "intro": "There is no single 'JNTU formula', because Jawaharlal Nehru Technological University exists as separate universities at Hyderabad, Kakinada and Anantapur, each issuing its own academic regulations.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "There is no single 'JNTU formula', because Jawaharlal Nehru Technological University exists as separate universities at Hyderabad, Kakinada and Anantapur, each issuing its own academic regulations."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts JNTU (JNTUH / JNTUK / JNTUA) CGPA with (CGPA − 0.5) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is JNTU (JNTUH / JNTUK / JNTUA) CGPA converted to percentage?",
        "answer": "JNTU (JNTUH / JNTUK / JNTUA) CGPA is converted with (CGPA − 0.5) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at JNTU (JNTUH / JNTUK / JNTUA)?",
        "answer": "At JNTU (JNTUH / JNTUK / JNTUA), 8.5 CGPA gives 80.00% with (CGPA − 0.5) × 10."
      },
      {
        "question": "Should I confirm the JNTU (JNTUH / JNTUK / JNTUA) formula before official use?",
        "answer": "Yes. JNTU (JNTUH / JNTUK / JNTUA) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      8,
      7,
      6.5
    ]
  },
  "bangalore-university": {
    "intro": "Bangalore University students should be cautious with the widely copied formula Percentage = (CGPA - 0.75) x 10, because the university’s own regulations do not state it.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "Bangalore University students should be cautious with the widely copied formula Percentage = (CGPA - 0.75) x 10, because the university’s own regulations do not state it."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Bangalore University CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Bangalore University CGPA converted to percentage?",
        "answer": "Bangalore University CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Bangalore University?",
        "answer": "At Bangalore University, 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the Bangalore University formula before official use?",
        "answer": "Yes. Bangalore University scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      7.5,
      6,
      4
    ]
  },
  "mumbai-university": {
    "intro": "For older University of Mumbai general-degree documents, the conversion most students meet is Percentage = (7.1 × CGPA) + 11, so a CGPA of 8.00 gives 67.80%, rounded up to 68% where the next-full-integer rule is applied.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "For older University of Mumbai general-degree documents, the conversion most students meet is Percentage = (7.1 × CGPA) + 11, so a CGPA of 8.00 gives 67.80%, rounded up to 68% where the next-full-integer rule is applied."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Mumbai University (MU) CGPA with (7.1 × CGPA) + 11. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Mumbai University (MU) CGPA converted to percentage?",
        "answer": "Mumbai University (MU) CGPA is converted with (7.1 × CGPA) + 11. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Mumbai University (MU)?",
        "answer": "At Mumbai University (MU), 8.5 CGPA gives 71.35% with (7.1 × CGPA) + 11."
      },
      {
        "question": "Should I confirm the Mumbai University (MU) formula before official use?",
        "answer": "Yes. Mumbai University (MU) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.9,
      7,
      8.5
    ]
  },
  "mumbai-university-eng": {
    "intro": "Mumbai engineering does not use the general-degree line.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "Mumbai engineering does not use the general-degree line."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Mumbai University (Engineering — 2015–16 Onward) CGPA with CGPA ≥ 7: (7.4 × CGPA) + 12 | CGPA < 7: (7.1 × CGPA) + 12. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Mumbai University (Engineering — 2015–16 Onward) CGPA converted to percentage?",
        "answer": "Mumbai University (Engineering — 2015–16 Onward) CGPA is converted with CGPA ≥ 7: (7.4 × CGPA) + 12 | CGPA < 7: (7.1 × CGPA) + 12. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Mumbai University (Engineering — 2015–16 Onward)?",
        "answer": "At Mumbai University (Engineering — 2015–16 Onward), 8.5 CGPA gives 74.90% with CGPA ≥ 7: (7.4 × CGPA) + 12 | CGPA < 7: (7.1 × CGPA) + 12."
      },
      {
        "question": "Should I confirm the Mumbai University (Engineering — 2015–16 Onward) formula before official use?",
        "answer": "Yes. Mumbai University (Engineering — 2015–16 Onward) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.5,
      7,
      8.5
    ]
  },
  "sppu": {
    "intro": "SPPU does not convert every CGPA with one subtraction.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "SPPU does not convert every CGPA with one subtraction."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts SPPU (Savitribai Phule Pune University) CGPA with (CGPA − 0.75) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is SPPU (Savitribai Phule Pune University) CGPA converted to percentage?",
        "answer": "SPPU (Savitribai Phule Pune University) CGPA is converted with (CGPA − 0.75) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at SPPU (Savitribai Phule Pune University)?",
        "answer": "At SPPU (Savitribai Phule Pune University), 8.5 CGPA gives 77.50% with (CGPA − 0.75) × 10."
      },
      {
        "question": "Should I confirm the SPPU (Savitribai Phule Pune University) formula before official use?",
        "answer": "Yes. SPPU (Savitribai Phule Pune University) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.75,
      7.75,
      8.5
    ]
  },
  "pune-university-direct": {
    "intro": "This page exists to warn Pune engineering students, not to bless a shortcut.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "This page exists to warn Pune engineering students, not to bless a shortcut."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Pune University (SPPU Direct × 10 Engineering) CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Pune University (SPPU Direct × 10 Engineering) CGPA converted to percentage?",
        "answer": "Pune University (SPPU Direct × 10 Engineering) CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Pune University (SPPU Direct × 10 Engineering)?",
        "answer": "At Pune University (SPPU Direct × 10 Engineering), 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the Pune University (SPPU Direct × 10 Engineering) formula before official use?",
        "answer": "Yes. Pune University (SPPU Direct × 10 Engineering) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.75,
      7.75,
      8.5
    ]
  },
  "amravati-university": {
    "intro": "Sant Gadge Baba Amravati University students should read this page as an arithmetic aid with a warning label.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "Sant Gadge Baba Amravati University students should read this page as an arithmetic aid with a warning label."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Amravati University (SGBAU) CGPA with (CGPA − 0.75) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Amravati University (SGBAU) CGPA converted to percentage?",
        "answer": "Amravati University (SGBAU) CGPA is converted with (CGPA − 0.75) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Amravati University (SGBAU)?",
        "answer": "At Amravati University (SGBAU), 8.5 CGPA gives 77.50% with (CGPA − 0.75) × 10."
      },
      {
        "question": "Should I confirm the Amravati University (SGBAU) formula before official use?",
        "answer": "Yes. Amravati University (SGBAU) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6,
      7.5,
      8
    ]
  },
  "aicte": {
    "intro": "There is no verified 'AICTE formula' to convert your CGPA, and this page should not pretend otherwise.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "There is no verified 'AICTE formula' to convert your CGPA, and this page should not pretend otherwise."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts AICTE CGPA with (CGPA − 0.75) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is AICTE CGPA converted to percentage?",
        "answer": "AICTE CGPA is converted with (CGPA − 0.75) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at AICTE?",
        "answer": "At AICTE, 8.5 CGPA gives 77.50% with (CGPA − 0.75) × 10."
      },
      {
        "question": "Should I confirm the AICTE formula before official use?",
        "answer": "Yes. AICTE scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.5,
      7.5,
      8.5
    ]
  },
  "bamu": {
    "intro": "Treat this page as a warning label rather than a certificate.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "Treat this page as a warning label rather than a certificate."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Dr. Babasaheb Ambedkar Marathwada University (BAMU) CGPA with (CGPA − 0.75) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Dr. Babasaheb Ambedkar Marathwada University (BAMU) CGPA converted to percentage?",
        "answer": "Dr. Babasaheb Ambedkar Marathwada University (BAMU) CGPA is converted with (CGPA − 0.75) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Dr. Babasaheb Ambedkar Marathwada University (BAMU)?",
        "answer": "At Dr. Babasaheb Ambedkar Marathwada University (BAMU), 8.5 CGPA gives 77.50% with (CGPA − 0.75) × 10."
      },
      {
        "question": "Should I confirm the Dr. Babasaheb Ambedkar Marathwada University (BAMU) formula before official use?",
        "answer": "Yes. Dr. Babasaheb Ambedkar Marathwada University (BAMU) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6,
      7.5,
      8
    ]
  },
  "bput": {
    "intro": "BPUT does not print a percentage for you to copy: its 2012 notice explains that the university awards neither marks nor class or division, at semester or degree level.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "BPUT does not print a percentage for you to copy: its 2012 notice explains that the university awards neither marks nor class or division, at semester or degree level."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Biju Patnaik University of Technology (BPUT) CGPA with (CGPA − 0.5) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Biju Patnaik University of Technology (BPUT) CGPA converted to percentage?",
        "answer": "Biju Patnaik University of Technology (BPUT) CGPA is converted with (CGPA − 0.5) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Biju Patnaik University of Technology (BPUT)?",
        "answer": "At Biju Patnaik University of Technology (BPUT), 8.5 CGPA gives 80.00% with (CGPA − 0.5) × 10."
      },
      {
        "question": "Should I confirm the Biju Patnaik University of Technology (BPUT) formula before official use?",
        "answer": "Yes. Biju Patnaik University of Technology (BPUT) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.5,
      7.5,
      8.5
    ]
  },
  "gtu": {
    "intro": "If your GTU grade card shows a CGPA and an application form insists on a percentage, Gujarat Technological University’s own equivalence is Percentage = (CGPA − 0.5) × 10.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "If your GTU grade card shows a CGPA and an application form insists on a percentage, Gujarat Technological University’s own equivalence is Percentage = (CGPA − 0.5) × 10."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts GTU (Gujarat Technological University) CGPA with (CGPA − 0.5) × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is GTU (Gujarat Technological University) CGPA converted to percentage?",
        "answer": "GTU (Gujarat Technological University) CGPA is converted with (CGPA − 0.5) × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at GTU (Gujarat Technological University)?",
        "answer": "At GTU (Gujarat Technological University), 8.5 CGPA gives 80.00% with (CGPA − 0.5) × 10."
      },
      {
        "question": "Should I confirm the GTU (Gujarat Technological University) formula before official use?",
        "answer": "Yes. GTU (Gujarat Technological University) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.5,
      7.5,
      8.5
    ]
  },
  "rgpv": {
    "intro": "At Rajiv Gandhi Proudyogiki Vishwavidyalaya in Bhopal, the conversion printed in its credit-based grading ordinance is disarmingly simple: Percentage marks scored = CGPA Obtained × 10.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "At Rajiv Gandhi Proudyogiki Vishwavidyalaya in Bhopal, the conversion printed in its credit-based grading ordinance is disarmingly simple: Percentage marks scored = CGPA Obtained × 10."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya) CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya) CGPA converted to percentage?",
        "answer": "RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya) CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya)?",
        "answer": "At RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya), 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya) formula before official use?",
        "answer": "Yes. RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      5,
      6.5,
      7.5
    ]
  },
  "anna-university": {
    "intro": "For an Anna University student, percentage is not a matter of choosing a favorite multiplier: the university writes the conversion into the consolidated grade sheet rule itself.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "For an Anna University student, percentage is not a matter of choosing a favorite multiplier: the university writes the conversion into the consolidated grade sheet rule itself."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Anna University CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Anna University CGPA converted to percentage?",
        "answer": "Anna University CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Anna University?",
        "answer": "At Anna University, 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the Anna University formula before official use?",
        "answer": "Yes. Anna University scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.5,
      8.5,
      7.76
    ]
  },
  "ktu": {
    "intro": "KTU is the rare case where the conversion formula has a before and an after.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "KTU is the rare case where the conversion formula has a before and an after."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts KTU (APJ Abdul Kalam Technological University, Kerala) CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is KTU (APJ Abdul Kalam Technological University, Kerala) CGPA converted to percentage?",
        "answer": "KTU (APJ Abdul Kalam Technological University, Kerala) CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at KTU (APJ Abdul Kalam Technological University, Kerala)?",
        "answer": "At KTU (APJ Abdul Kalam Technological University, Kerala), 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the KTU (APJ Abdul Kalam Technological University, Kerala) formula before official use?",
        "answer": "Yes. KTU (APJ Abdul Kalam Technological University, Kerala) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      5,
      7.5,
      8.95
    ]
  },
  "srm-university": {
    "intro": "At SRM Institute of Science and Technology, the grade sheet normally shows CGPA, and the percentage is derived from it by a one-line rule: R 8.7 of the Academic Regulations 2021 sets Equivalent Percentage of Marks = CGPA x 10.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "At SRM Institute of Science and Technology, the grade sheet normally shows CGPA, and the percentage is derived from it by a one-line rule: R 8.7 of the Academic Regulations 2021 sets Equivalent Percentage of Marks = CGPA x 10."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts SRM Institute of Science & Technology (SRMIST) CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is SRM Institute of Science & Technology (SRMIST) CGPA converted to percentage?",
        "answer": "SRM Institute of Science & Technology (SRMIST) CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at SRM Institute of Science & Technology (SRMIST)?",
        "answer": "At SRM Institute of Science & Technology (SRMIST), 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the SRM Institute of Science & Technology (SRMIST) formula before official use?",
        "answer": "Yes. SRM Institute of Science & Technology (SRMIST) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6,
      8,
      7.25
    ]
  },
  "vit": {
    "intro": "VIT students rarely need to guess at a percentage, because the FFCS Academic Regulations state the equivalence and even work an example: section 9.10 of Version 4.0 says the percentage equivalent of CGPA is CGPA x 10, so 8.75 becomes 87.5%.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "VIT students rarely need to guess at a percentage, because the FFCS Academic Regulations state the equivalence and even work an example: section 9.10 of Version 4.0 says the percentage equivalent of CGPA is CGPA x 10, so 8.75 becomes 87.5%."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts VIT (Vellore Institute of Technology) CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is VIT (Vellore Institute of Technology) CGPA converted to percentage?",
        "answer": "VIT (Vellore Institute of Technology) CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at VIT (Vellore Institute of Technology)?",
        "answer": "At VIT (Vellore Institute of Technology), 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the VIT (Vellore Institute of Technology) formula before official use?",
        "answer": "Yes. VIT (Vellore Institute of Technology) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      8.75,
      7.5,
      6
    ]
  },
  "bits-pilani": {
    "intro": "BITS Pilani is the exception on this page, and it is better to say so plainly: its Academic Regulations publish no CGPA-to-percentage conversion formula at all.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "BITS Pilani is the exception on this page, and it is better to say so plainly: its Academic Regulations publish no CGPA-to-percentage conversion formula at all."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts BITS Pilani CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is BITS Pilani CGPA converted to percentage?",
        "answer": "BITS Pilani CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at BITS Pilani?",
        "answer": "At BITS Pilani, 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the BITS Pilani formula before official use?",
        "answer": "Yes. BITS Pilani scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      9,
      7,
      4.5
    ]
  },
  "amity-university": {
    "intro": "At Amity, turning a CGPA into a percentage is deliberately plain arithmetic: multiply by ten.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "At Amity, turning a CGPA into a percentage is deliberately plain arithmetic: multiply by ten."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Amity University CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Amity University CGPA converted to percentage?",
        "answer": "Amity University CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Amity University?",
        "answer": "At Amity University, 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the Amity University formula before official use?",
        "answer": "Yes. Amity University scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.5,
      7.8,
      8.5
    ]
  },
  "bhu": {
    "intro": "BHU is the page where a single university-wide multiplier would mislead you.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "BHU is the page where a single university-wide multiplier would mislead you."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Banaras Hindu University (BHU) CGPA with (CGPA × 10) − 4.5. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Banaras Hindu University (BHU) CGPA converted to percentage?",
        "answer": "Banaras Hindu University (BHU) CGPA is converted with (CGPA × 10) − 4.5. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Banaras Hindu University (BHU)?",
        "answer": "At Banaras Hindu University (BHU), 8.5 CGPA gives 80.50% with (CGPA × 10) − 4.5."
      },
      {
        "question": "Should I confirm the Banaras Hindu University (BHU) formula before official use?",
        "answer": "Yes. Banaras Hindu University (BHU) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      6.5,
      8,
      8.5
    ]
  },
  "cbse": {
    "intro": "If your CBSE Class X document shows a CGPA instead of a percentage, you are holding a record from the Board’s grading era, and the conversion is CGPA × 9.5.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "If your CBSE Class X document shows a CGPA instead of a percentage, you are holding a record from the Board’s grading era, and the conversion is CGPA × 9.5."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts CBSE (Central Board of Secondary Education) CGPA with CGPA × 9.5. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is CBSE (Central Board of Secondary Education) CGPA converted to percentage?",
        "answer": "CBSE (Central Board of Secondary Education) CGPA is converted with CGPA × 9.5. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at CBSE (Central Board of Secondary Education)?",
        "answer": "At CBSE (Central Board of Secondary Education), 8.5 CGPA gives 80.75% with CGPA × 9.5."
      },
      {
        "question": "Should I confirm the CBSE (Central Board of Secondary Education) formula before official use?",
        "answer": "Yes. CBSE (Central Board of Secondary Education) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      8.4,
      9.2,
      10
    ]
  },
  "delhi-university": {
    "intro": "For Delhi University’s UGCF-2022 undergraduate framework, the conversion is Grand CGPA × 10: a Grand CGPA of 7.64 becomes 76.4%, and 8.0 becomes a clean 80%.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "For Delhi University’s UGCF-2022 undergraduate framework, the conversion is Grand CGPA × 10: a Grand CGPA of 7.64 becomes 76.4%, and 8.0 becomes a clean 80%."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Delhi University (DU - NEP 2022 Onward) CGPA with CGPA × 10. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Delhi University (DU - NEP 2022 Onward) CGPA converted to percentage?",
        "answer": "Delhi University (DU - NEP 2022 Onward) CGPA is converted with CGPA × 10. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Delhi University (DU - NEP 2022 Onward)?",
        "answer": "At Delhi University (DU - NEP 2022 Onward), 8.5 CGPA gives 85.00% with CGPA × 10."
      },
      {
        "question": "Should I confirm the Delhi University (DU - NEP 2022 Onward) formula before official use?",
        "answer": "Yes. Delhi University (DU - NEP 2022 Onward) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      7.64,
      8,
      8.4
    ]
  },
  "delhi-university-cbcs": {
    "intro": "For a Delhi University undergraduate degree under the Choice Based Credit System, percentage equals the CGPA based on all six semesters multiplied by 9.5.",
    "sections": [
      {
        "heading": "Conversion formula",
        "paragraphs": [
          "For a Delhi University undergraduate degree under the Choice Based Credit System, percentage equals the CGPA based on all six semesters multiplied by 9.5."
        ]
      },
      {
        "heading": "Before you quote the percentage",
        "paragraphs": [
          "This page converts Delhi University (DU - CBCS Up to 2021–22) CGPA with CGPA × 9.5. Check that the formula matches your scheme, programme and batch before using the percentage on an application."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How is Delhi University (DU - CBCS Up to 2021–22) CGPA converted to percentage?",
        "answer": "Delhi University (DU - CBCS Up to 2021–22) CGPA is converted with CGPA × 9.5. Enter your CGPA in the converter above and it applies that formula."
      },
      {
        "question": "What does 8.5 CGPA give at Delhi University (DU - CBCS Up to 2021–22)?",
        "answer": "At Delhi University (DU - CBCS Up to 2021–22), 8.5 CGPA gives 80.75% with CGPA × 9.5."
      },
      {
        "question": "Should I confirm the Delhi University (DU - CBCS Up to 2021–22) formula before official use?",
        "answer": "Yes. Delhi University (DU - CBCS Up to 2021–22) scheme and batch rules can differ, so confirm against your own regulations before official use."
      }
    ],
    "exampleCgps": [
      7.84,
      8,
      8.4
    ]
  }
};
