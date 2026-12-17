# Backup skeleton manifest

Clean skeleton of Easy Grade Tool, taken from main at commit
227b0f59e0539d61a14786454fbb20a5d45fda02 (2026-12-17). This branch is a
rebuild base, not a deployable site: routing, styles, assets, calculator
engines and page shells are kept, bulk long-form copy in `src/data/` is
stripped to short shell text. Restore full copy from main before any
launch. `npm run build` runs a skeleton check instead of the launch
checks, which expect full-length pages.

Kept as-is: `src/` app, routing, components and calculator engines,
`public/` assets, `scripts/` build tooling, trust pages, titles, meta
descriptions, formulas and worked-example values.

Stripped: long paragraphs, guide sections and FAQ answers in the content
data modules under `src/data/` (about 1.30 MB down to 0.88 MB), and the
per-university long-form sections in `cgpaUniversityContent.ts` (intro
line, formula summary, short shell sections/FAQs and example values kept).

Note: legacy duplicate folders and notes at the repository root were
inherited from main and are not part of the build (the app entry is
`src/main.tsx`). They still need deleting from this branch by hand;
file deletions cannot be done through the snapshot push used here.

## Preserved tool and trust routes (56)

- `/`
- `/grade-calculator/`
- `/gpa-calculator/`
- `/cgpa-to-percentage-calculator/`
- `/tip-calculator/`
- `/percentage-calculator/`
- `/loan-calculator/`
- `/mortgage-calculator/`
- `/password-generator/`
- `/about/`
- `/privacy/`
- `/terms/`
- `/contact/`
- `/disclaimer/`
- `/cookie-policy/`
- `/final-exam-grade-calculator/`
- `/test-grade-calculator/`
- `/grade-curve-calculator/`
- `/letter-grade-calculator/`
- `/average-grade-calculator/`
- `/weighted-gpa-calculator/`
- `/semester-gpa-calculator/`
- `/cumulative-gpa-calculator/`
- `/weighted-vs-unweighted-gpa/`
- `/how-many-questions-can-i-miss/`
- `/gpa-to-letter-grade/`
- `/letter-grade-to-gpa/`
- `/high-school-gpa-calculator/`
- `/college-gpa-calculator/`
- `/final-grade-planner/`
- `/what-if-grade-calculator/`
- `/extra-credit-calculator/`
- `/drop-lowest-score-calculator/`
- `/zero-impact-calculator/`
- `/points-needed-for-an-a-calculator/`
- `/semester-grade-calculator/`
- `/how-we-verify-calculations/`
- `/editorial-policy/`
- `/ib-score-to-gpa-converter/`
- `/for-schools/`
- `/target-gpa-calculator/`
- `/quiz-grade-calculator/`
- `/assignment-grade-calculator/`
- `/points-grade-calculator/`
- `/category-grade-calculator/`
- `/gpa-converter/`
- `/rubric-calculator/`
- `/standards-based-grading-calculator/`
- `/late-penalty-calculator/`
- `/class-average-calculator/`
- `/gcf-calculator/`
- `/pythagorean-theorem-calculator/`
- `/mean-median-mode-calculator/`
- `/heloc-calculator/`
- `/texas-paycheck-calculator/`
- `/future-value-calculator/`

## Routes kept as shells, copy stripped (60)

Blog guides, per-university CGPA pages and grading-scale size pages keep
their route, title, meta and tool shell; their long-form copy is stripped.

- `/blog/`
- `/blog/easy-grade-calculator-guide/`
- `/blog/gpa-scale-explained/`
- `/blog/grading-systems-explained/`
- `/blog/high-school-vs-college-gpa/`
- `/blog/how-final-exams-affect-your-grade/`
- `/blog/how-grade-curving-works/`
- `/blog/how-to-calculate-grades-in-blackboard/`
- `/blog/how-to-calculate-grades-in-canvas/`
- `/blog/how-to-calculate-grades-in-google-classroom/`
- `/blog/how-to-calculate-grades-in-moodle/`
- `/blog/how-to-grade-30-tests-in-15-minutes/`
- `/blog/how-to-raise-your-gpa/`
- `/blog/percentage-to-letter-grade-guide/`
- `/blog/what-is-a-good-gpa/`
- `/blog/when-to-curve-grades/`
- `/cgpa-to-percentage/aicte/`
- `/cgpa-to-percentage/aktu/`
- `/cgpa-to-percentage/amity-university/`
- `/cgpa-to-percentage/amravati-university/`
- `/cgpa-to-percentage/anna-university/`
- `/cgpa-to-percentage/bamu/`
- `/cgpa-to-percentage/bangalore-university/`
- `/cgpa-to-percentage/bhu/`
- `/cgpa-to-percentage/bits-pilani/`
- `/cgpa-to-percentage/bput/`
- `/cgpa-to-percentage/cbse/`
- `/cgpa-to-percentage/delhi-university-cbcs/`
- `/cgpa-to-percentage/delhi-university/`
- `/cgpa-to-percentage/gtu/`
- `/cgpa-to-percentage/hec-pakistan/`
- `/cgpa-to-percentage/jntu/`
- `/cgpa-to-percentage/ktu/`
- `/cgpa-to-percentage/makaut/`
- `/cgpa-to-percentage/mumbai-university-eng/`
- `/cgpa-to-percentage/mumbai-university/`
- `/cgpa-to-percentage/pune-university-direct/`
- `/cgpa-to-percentage/rgpv/`
- `/cgpa-to-percentage/sppu/`
- `/cgpa-to-percentage/srm-university/`
- `/cgpa-to-percentage/vit/`
- `/cgpa-to-percentage/vtu/`
- `/grading-scale/`
- `/grading-scale/10-questions/`
- `/grading-scale/100-questions/`
- `/grading-scale/12-questions/`
- `/grading-scale/15-questions/`
- `/grading-scale/16-questions/`
- `/grading-scale/18-questions/`
- `/grading-scale/20-questions/`
- `/grading-scale/25-questions/`
- `/grading-scale/30-questions/`
- `/grading-scale/35-questions/`
- `/grading-scale/40-questions/`
- `/grading-scale/45-questions/`
- `/grading-scale/5-questions/`
- `/grading-scale/50-questions/`
- `/grading-scale/60-questions/`
- `/grading-scale/75-questions/`
- `/grading-scale/80-questions/`
