import fs from 'node:fs';
import path from 'node:path';

const reportPath = path.join(process.cwd(), process.argv[2] || 'npm-audit.json');
if (!fs.existsSync(reportPath)) {
  console.error(`Audit report not found: ${reportPath}`);
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
const counts = report.metadata && report.metadata.vulnerabilities;
if (!counts) {
  console.error('NPM audit did not return a valid vulnerability summary');
  process.exit(1);
}

console.log('NPM AUDIT SUMMARY', JSON.stringify(counts));
if ((counts.high || 0) > 0 || (counts.critical || 0) > 0) {
  console.error('Blocking: high or critical npm vulnerabilities detected');
  process.exit(1);
}
if ((counts.moderate || 0) > 0) {
  console.warn('Review moderate npm advisories; they do not block this debug-only build.');
}
