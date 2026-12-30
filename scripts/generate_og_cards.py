"""Regenerates the 1200x630 social share cards with the Easy Grade Tool brand.
Run: python3 scripts/generate_og_cards.py   (needs Pillow + DejaVu fonts)"""
from PIL import Image, ImageDraw, ImageFont
import os
import re
import sys

BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
OUT = os.path.join(os.path.dirname(__file__), "..", "public")

CARDS = {
    "og-cards/grade-calculator-1200x630.png": ("Easy Grade Calculator\n& EZ Grader Chart", "Test scores, letter grades and printable charts"),
    "og-cards/gpa-calculator-1200x630.png": ("GPA Calculator", "Semester and cumulative GPA on the 4.0 scale"),
    "og-cards/cgpa-calculator-1200x630.png": ("CGPA to Percentage\nCalculator", "10.0, 5.0 and 4.0 scale conversions"),
    "og-cards/tip-calculator-1200x630.png": ("Tip Calculator", "Work out the tip and split the bill"),
    "og-cards/percentage-calculator-1200x630.png": ("Percentage Calculator", "Percent of a number and percent change"),
    "og-cards/loan-calculator-1200x630.png": ("Loan Calculator", "Monthly payment and amortization table"),
    "og-cards/mortgage-calculator-1200x630.png": ("Mortgage Calculator", "Monthly home loan payment and interest cost"),
    "og-cards/password-generator-1200x630.png": ("Password Generator", "Strong random passwords made in your browser"),
    "og-image.png": ("Easy Grade Tool", "Free grade, GPA and everyday calculators"),
    "og-cards/test-grade-calculator-1200x630.png": ("Test Grade\nCalculator", "Percent and letter from points earned"),
    "og-cards/grade-curve-calculator-1200x630.png": ("Grade Curve\nCalculator", "Four curving methods, class mean and median"),
    "og-cards/letter-grade-calculator-1200x630.png": ("Letter Grade\nCalculator", "Percent to letter and GPA points"),
    "og-cards/average-grade-calculator-1200x630.png": ("Average Grade\nCalculator", "Mean, median and letter for any list of scores"),
    "og-cards/grading-scale-1200x630.png": ("Grading Scale Charts", "Score charts for tests of 5 to 100 questions"),
    "og-cards/weighted-gpa-calculator-1200x630.png": ("Weighted GPA\nCalculator", "Honors, AP and IB bonus points, weighted and unweighted"),
    "og-cards/weighted-vs-unweighted-gpa-1200x630.png": ("Weighted vs\nUnweighted GPA", "What each means, with a side-by-side example"),
    "og-cards/how-many-questions-can-i-miss-1200x630.png": ("How Many Questions\nCan I Miss?", "Most wrong answers allowed for an A, B or C"),
}

# One card per /grading-scale/N-questions/ page. The list is read from src/data/gradingScaleSizes.ts so there is a single source of truth.
_sizes_src = open(os.path.join(os.path.dirname(__file__), "..", "src", "data", "gradingScaleSizes.ts"), encoding="utf8").read()
_m = re.search(r"GRADING_SCALE_SIZES[^=]*=\s*\[([^\]]*)\]", _sizes_src)
GRADING_SCALE_SIZES = [int(x) for x in re.findall(r"\d+", _m.group(1))]
for _n in GRADING_SCALE_SIZES:
    CARDS[f"og-cards/grading-scale-{_n}-questions-1200x630.png"] = (
        f"{_n}-Question\nGrading Scale",
        f"Each answer is {round(100 / _n, 2):g}%. Percent and letter for every score",
    )

# Cards for the 2026-10-25 competitor-gap pages (kept in the script so a
# future --missing run regenerates them; existing PNGs are never overwritten).
CARDS.update({
    "og-cards/gpa-to-letter-grade-1200x630.png": ("GPA to Letter\nGrade Converter", "Convert any GPA to its letter on the 4.0 scale"),
    "og-cards/letter-grade-to-gpa-1200x630.png": ("Letter Grade\nto GPA Converter", "What each letter is worth in grade points"),
    "og-cards/high-school-gpa-calculator-1200x630.png": ("High School\nGPA Calculator", "Weighted and unweighted GPA, side by side"),
    "og-cards/college-gpa-calculator-1200x630.png": ("College\nGPA Calculator", "Credit-weighted GPA on the 4.0 scale"),
    "og-cards/final-grade-planner-1200x630.png": ("Final Grade\nPlanner", "What every class needs on its final exam"),
    "og-cards/blog-grading-systems-explained-1200x630.png": ("Grading Systems\nExplained", "A-F, pass/fail, standards-based and more"),
    "og-cards/blog-high-school-vs-college-gpa-1200x630.png": ("High School GPA\nvs College GPA", "Credits, weighting and what changes after graduation"),
    "og-cards/blog-easy-grade-calculator-guide-1200x630.png": ("Easy Grade Calculator\nGuide", "Formulas, half points and what-if grades"),
})

# Cards for the 2026-10-28 competitor-gap pages (target GPA, quiz, assignment,
# points, category, GPA converter).
CARDS.update({
    "og-cards/target-gpa-calculator-1200x630.png": ("Target GPA\nCalculator", "Plan the grades you need to reach your goal"),
    "og-cards/quiz-grade-calculator-1200x630.png": ("Quiz Grade\nCalculator", "Score, percent and letter for any quiz"),
    "og-cards/assignment-grade-calculator-1200x630.png": ("Assignment Grade\nCalculator", "Late penalties and extra credit included"),
    "og-cards/points-grade-calculator-1200x630.png": ("Points Grade\nCalculator", "Points to percent and letter grade"),
    "og-cards/category-grade-calculator-1200x630.png": ("Category Grade\nCalculator", "Weighted course grades by category"),
    "og-cards/gpa-converter-1200x630.png": ("GPA Converter", "SGPA, CGPA, percentage and 4.0 GPA in one place"),
})

CARDS.update({
    "og-cards/gcf-calculator-1200x630.png": ("GCF Calculator", "Greatest common factor with Euclid steps"),
    "og-cards/pythagorean-theorem-calculator-1200x630.png": ("Pythagorean Theorem\nCalculator", "Find any side of a right triangle"),
    "og-cards/mean-median-mode-calculator-1200x630.png": ("Mean Median Mode\nCalculator", "Centre of a data set in one step"),
    "og-cards/heloc-calculator-1200x630.png": ("HELOC Calculator", "Credit limit, draw and repayment payments"),
    "og-cards/texas-paycheck-calculator-1200x630.png": ("Texas Paycheck\nCalculator", "Take-home pay, Texas tax $0"),
    "og-cards/future-value-calculator-1200x630.png": ("Future Value\nCalculator", "Compound growth with monthly deposits"),
})

# One card per verified university CGPA page. Read from
# src/data/cgpaUniversities.ts so the list matches the pages exactly: only
# verified entries, excluding the generic 'normal' standard formula.
_uni_src = open(os.path.join(os.path.dirname(__file__), "..", "src", "data", "cgpaUniversities.ts"), encoding="utf8").read()
for _m in re.finditer(
    r"id:\s*'([^']+)'.*?name:\s*'([^']+)'.*?formulaLabel:\s*'([^']+)'.*?verified:\s*(true|false)",
    _uni_src,
    re.S,
):
    _id, _name, _formula, _verified = _m.groups()
    if _verified != "true" or _id == "normal":
        continue
    _short = re.sub(r"\s*\(.*$", "", _name).strip()
    CARDS[f"og-cards/cgpa-to-percentage-{_id}-1200x630.png"] = (
        f"{_short} CGPA\nto Percentage",
        f"{_formula}. Free converter with the university formula",
    )

# Cards for the Dec 2026 seasonal pages (HEC Pakistan + IB converter).
CARDS.update({
    "og-cards/cgpa-to-percentage-hec-pakistan-1200x630.png": ("HEC Pakistan CGPA\nto Percentage", "HEC band table: 3.00 CGPA is 71%"),
    "og-cards/ib-score-to-gpa-converter-1200x630.png": ("IB Score to GPA\nConverter", "Three published tables, one honest answer"),
})

# Cards for the Dec 2026 what-if / planning cluster.
CARDS.update({
    "og-cards/what-if-grade-calculator-1200x630.png": ("What-If Grade\nCalculator", "What happens to your grade if you score 70, 80, 90 or 100?"),
    "og-cards/extra-credit-calculator-1200x630.png": ("Extra Credit\nCalculator", "How much bonus points move your grade"),
    "og-cards/drop-lowest-score-calculator-1200x630.png": ("Drop Lowest Score\nCalculator", "Average before and after dropping the lowest score"),
    "og-cards/zero-impact-calculator-1200x630.png": ("Zero Impact\nCalculator", "How much a zero drops your grade"),
    "og-cards/points-needed-for-an-a-calculator-1200x630.png": ("Points Needed\nfor an A Calculator", "The exact score the next test needs for an A"),
    "og-cards/semester-grade-calculator-1200x630.png": ("Semester Grade\nCalculator", "Quarters and terms combined into one grade"),
})

# Cards for the Dec 2026 teacher cluster.
CARDS.update({
    "og-cards/rubric-calculator-1200x630.png": ("Rubric\nCalculator", "Weighted criteria, levels and excused rows"),
    "og-cards/standards-based-grading-calculator-1200x630.png": ("Standards-Based\nGrading Calculator", "Evidence profile, coverage and local conversion"),
    "og-cards/late-penalty-calculator-1200x630.png": ("Late Penalty\nCalculator", "Percent per day, grace, cap and floor"),
    "og-cards/class-average-calculator-1200x630.png": ("Class Average\nCalculator", "Mean, median, spread and distribution"),
})

# Cards for the Dec 2026 guides engine + trust pages.
CARDS.update({
    "og-cards/blog-gpa-scale-explained-1200x630.png": ("GPA Scale\nExplained", "4.0, weighted, plus/minus and credit hours"),
    "og-cards/blog-what-is-a-good-gpa-1200x630.png": ("What Is a\nGood GPA?", "Benchmarks by school level, honestly labelled"),
    "og-cards/blog-how-to-raise-your-gpa-1200x630.png": ("How to Raise\nYour GPA", "Credit-weighted maths and a term plan"),
    "og-cards/blog-percentage-to-letter-grade-guide-1200x630.png": ("Percentage to\nLetter Grade", "Standard, plus/minus and 7-point scales"),
    "og-cards/blog-how-final-exams-affect-your-grade-1200x630.png": ("How Finals\nAffect Your Grade", "Weight, needed scores and possible swing"),
    "og-cards/blog-how-grade-curving-works-1200x630.png": ("How Grade\nCurving Works", "Five methods on the same scores"),
    "og-cards/blog-how-to-calculate-grades-in-canvas-1200x630.png": ("Grades\nin Canvas", "Assignment groups, weights and What-If"),
    "og-cards/blog-how-to-calculate-grades-in-google-classroom-1200x630.png": ("Grades in\nGoogle Classroom", "Total points or weighted categories"),
    "og-cards/blog-how-to-calculate-grades-in-blackboard-1200x630.png": ("Grades in\nBlackboard LMS", "Overall Grade, weights and schemas"),
    "og-cards/blog-how-to-calculate-grades-in-moodle-1200x630.png": ("Grades\nin Moodle", "Natural and weighted aggregation explained"),
    "og-cards/blog-late-work-policies-explained-1200x630.png": ("Late Work\nPolicies", "Penalties, caps, ceilings and floors"),
    "og-cards/how-we-verify-calculations-1200x630.png": ("How We Verify\nCalculations", "Tested formulas, official sources, corrections"),
    "og-cards/editorial-policy-1200x630.png": ("Editorial\nPolicy", "Authorship, sources, dates and corrections"),
})


# Cards that existed in public/og-cards but were missing from CARDS (added 2026-12-15
# with the E Bars logo so every social preview carries the new brand).
CARDS.update({
    "og-cards/blog-1200x630.png": ("Grading Guides\n& Blog", "Practical grading, GPA and classroom guides"),
    "og-cards/blog-how-to-grade-30-tests-in-15-minutes-1200x630.png": ("Grade 30 Tests\nin 15 Minutes", "A fast, fair workflow for teachers"),
    "og-cards/blog-when-to-curve-grades-1200x630.png": ("When to Curve\nGrades", "Signs a test needs a curve, and when it does not"),
    "og-cards/cgpa-calculator.png": ("CGPA Calculator", "CGPA to percentage and GPA conversions"),
    "og-cards/cgpa-to-percentage-aicte-1200x630.png": ("AICTE CGPA\nto Percentage", "The AICTE conversion formula, worked out"),
    "og-cards/cgpa-to-percentage-amravati-university-1200x630.png": ("Amravati University\nCGPA to Percentage", "University formula conversion, step by step"),
    "og-cards/cgpa-to-percentage-bamu-1200x630.png": ("BAMU CGPA\nto Percentage", "University formula conversion, step by step"),
    "og-cards/cgpa-to-percentage-bangalore-university-1200x630.png": ("Bangalore University\nCGPA to Percentage", "University formula conversion, step by step"),
    "og-cards/cgpa-to-percentage-bits-pilani-1200x630.png": ("BITS Pilani CGPA\nto Percentage", "University formula conversion, step by step"),
    "og-cards/cgpa-to-percentage-jntu-1200x630.png": ("JNTU CGPA\nto Percentage", "University formula conversion, step by step"),
    "og-cards/cgpa-to-percentage-pune-university-direct-1200x630.png": ("Pune University\nCGPA to Percentage", "University formula conversion, step by step"),
    "og-cards/cumulative-gpa-calculator-1200x630.png": ("Cumulative GPA\nCalculator", "Combine semesters into one overall GPA"),
    "og-cards/for-schools-1200x630.png": ("Easy Grade Tool\nfor Schools", "Free grade calculators to embed and share"),
    "og-cards/semester-gpa-calculator-1200x630.png": ("Semester GPA\nCalculator", "One term of courses on the 4.0 scale"),
})

# Cards for the 9 CGPA/SGPA blog guides added 2026-12-24 (previously 404
# Discovered URLs). toolPageFinalize assigns each page
# og-cards/blog-<slug>-1200x630.png; prebuild --missing generates these.
CARDS.update({
    "og-cards/blog-how-to-calculate-cgpa-from-sgpa-1200x630.png": ("Calculate CGPA\nfrom SGPA", "Weight each semester by its credits"),
    "og-cards/blog-how-to-calculate-percentage-from-marks-1200x630.png": ("Percentage\nfrom Marks", "One paper or a whole marksheet"),
    "og-cards/blog-how-to-calculate-sgpa-1200x630.png": ("How to Calculate\nSGPA", "Grade points, credits and one semester"),
    "og-cards/blog-converting-cgpa-to-percentage-1200x630.png": ("Converting CGPA\nto Percentage", "Which formula should you use?"),
    "og-cards/blog-cgpa-to-percentage-conversion-guide-1200x630.png": ("CGPA to Percentage\nConversion Guide", "Ready-reckoner table and the rules"),
    "og-cards/blog-gpa-to-cgpa-1200x630.png": ("GPA to CGPA", "4.0 and 10-point scales, honestly"),
    "og-cards/blog-sgpa-to-cgpa-conversion-1200x630.png": ("SGPA to CGPA\nConversion", "Credits do the work, not a table"),
    "og-cards/blog-what-is-cgpa-1200x630.png": ("What Is CGPA?", "Meaning, scales and worked examples"),
    "og-cards/blog-how-to-improve-cgpa-1200x630.png": ("How to\nImprove CGPA", "Remaining-credits math and a term plan"),
})

# Card for the Schoology guide added 2026-12-26.
CARDS.update({
    "og-cards/blog-how-to-calculate-grades-in-schoology-1200x630.png": ("Grades\nin Schoology", "Total Points vs Percent, Missing vs Excused"),
})

INK = (13, 12, 34)
PINK = (234, 76, 137)
GREY = (61, 61, 78)
MUTED = (110, 109, 122)
HAIRLINE = (231, 231, 233)

def make(path, title, sub):
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), (255, 255, 255))
    d = ImageDraw.Draw(img, "RGBA")
    # brand logo mark (the same artwork as public/icon.svg, rendered into public/pwa-512x512.png)
    mark = Image.open(os.path.join(OUT, "pwa-512x512.png")).convert("RGBA").resize((72, 72), Image.LANCZOS)
    img.paste(mark, (90, 70), mark)
    # wordmark beside the mark
    wm_font = ImageFont.truetype(BOLD, 40)
    d.text((182, 86), "easy grade tool", font=wm_font, fill=INK)
    wm_w = d.textlength("easy grade tool", font=wm_font)
    d.text((182 + wm_w, 86), ".", font=wm_font, fill=PINK)
    # title
    size = 84 if "\n" not in title and len(title) < 22 else 72
    tf = ImageFont.truetype(BOLD, size)
    y = 200
    for line in title.split("\n"):
        d.text((90, y), line, font=tf, fill=INK)
        y += int(size * 1.2)
    d.text((90, y + 14), sub, font=ImageFont.truetype(REG, 34), fill=GREY)
    # domain
    d.rounded_rectangle((90, 516, 150, 524), radius=4, fill=PINK)
    d.text((90, 540), "www.easygradetool.com", font=ImageFont.truetype(BOLD, 30), fill=MUTED)
    full = os.path.join(OUT, path)
    img.save(full, optimize=True)
    print("wrote", path, os.path.getsize(full) // 1024, "KB")

# Pass --missing to create only the cards that do not exist yet (leaves existing PNGs untouched).
only_missing = "--missing" in sys.argv
for p, (t, s) in CARDS.items():
    if only_missing and os.path.exists(os.path.join(OUT, p)):
        continue
    make(p, t, s)
