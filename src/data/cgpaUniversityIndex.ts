/**
 * Lightweight index of the per-university CGPA pages (id + display name only).
 *
 * The app shell (App route guard, Footer link column) needs just this list;
 * importing cgpaUniversityPages there dragged every university's content and
 * formulas into the bundle every page downloads (route-splitting tranche,
 * 2026-12-12). Keep in sync with CGPA_UNIVERSITY_PAGES in
 * cgpaUniversityPages.ts — scripts/verify-scale-pages.ts fails the build if
 * the two drift apart.
 */
export interface CgpaUniversityIndexEntry {
  id: string;
  name: string;
}

export const CGPA_UNIVERSITY_INDEX: CgpaUniversityIndexEntry[] = [
  { id: "vtu", name: "VTU (Visvesvaraya Technological University)" },
  { id: "mumbai-university", name: "Mumbai University (MU)" },
  { id: "makaut", name: "MAKAUT (WBUT)" },
  { id: "gtu", name: "GTU (Gujarat Technological University)" },
  { id: "sppu", name: "SPPU (Savitribai Phule Pune University)" },
  { id: "aicte", name: "AICTE" },
  { id: "aktu", name: "AKTU (Dr. A.P.J. Abdul Kalam Technical University)" },
  { id: "amity-university", name: "Amity University" },
  { id: "amravati-university", name: "Amravati University (SGBAU)" },
  { id: "anna-university", name: "Anna University" },
  { id: "bhu", name: "Banaras Hindu University (BHU)" },
  { id: "bangalore-university", name: "Bangalore University" },
  { id: "bput", name: "Biju Patnaik University of Technology (BPUT)" },
  { id: "bits-pilani", name: "BITS Pilani" },
  { id: "cbse", name: "CBSE (Central Board of Secondary Education)" },
  { id: "delhi-university", name: "Delhi University (DU - NEP 2022 Onward)" },
  { id: "delhi-university-cbcs", name: "Delhi University (DU - CBCS Up to 2021\u201322)" },
  { id: "bamu", name: "Dr. Babasaheb Ambedkar Marathwada University (BAMU)" },
  { id: "jntu", name: "JNTU (JNTUH / JNTUK / JNTUA)" },
  { id: "ktu", name: "KTU (APJ Abdul Kalam Technological University, Kerala)" },
  { id: "mumbai-university-eng", name: "Mumbai University (Engineering \u2014 2015\u201316 Onward)" },
  { id: "pune-university-direct", name: "Pune University (SPPU Direct \u00d7 10 Engineering)" },
  { id: "rgpv", name: "RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya)" },
  { id: "srm-university", name: "SRM Institute of Science & Technology (SRMIST)" },
  { id: "vit", name: "VIT (Vellore Institute of Technology)" },
];
