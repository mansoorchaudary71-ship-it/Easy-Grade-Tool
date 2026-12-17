import fs from 'node:fs';
import path from 'node:path';

// Skeleton check: the backup branch keeps routing, engines and page shells
// with bulk copy stripped, so launch content checks do not apply here.
// This verifies the skeleton still builds into a complete route set.
const dist = path.resolve('dist');
const core = [
  '', 'grade-calculator', 'gpa-calculator', 'cgpa-to-percentage-calculator',
  'tip-calculator', 'percentage-calculator', 'loan-calculator',
  'mortgage-calculator', 'password-generator', 'final-exam-grade-calculator',
  'test-grade-calculator', 'weighted-gpa-calculator', 'grading-scale',
  'about', 'privacy', 'terms', 'contact', 'disclaimer', 'cookie-policy',
];
let failed = false;
for (const route of core) {
  const file = path.join(dist, route, 'index.html');
  if (!fs.existsSync(file)) {
    console.error(`missing route /${route}/`);
    failed = true;
  }
}
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf-8');
const locs = (sitemap.match(/<loc>/g) || []).length;
if (locs < 100) {
  console.error(`sitemap has only ${locs} URLs`);
  failed = true;
}
const privacy = fs.readFileSync(path.join(dist, 'privacy', 'index.html'), 'utf-8');
if (!privacy.includes('https://adssettings.google.com/')) {
  console.error('privacy page is missing the Google Ads Settings link');
  failed = true;
}
if (failed) process.exit(1);
console.log(`skeleton check passed: ${core.length} core routes, ${locs} sitemap URLs`);
