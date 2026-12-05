// Local synthetic demo builder. Does not connect to Salesforce or n8n.
// Run from the repository root:
// node workflows/salesforce-developer-activity-monitor/examples/generate-sample-report.js
const fs = require('node:fs');
const path = require('node:path');
const changes = JSON.parse(fs.readFileSync(path.join(__dirname, 'sample-audit-data.json'), 'utf8'));
// The fixture represents already-mapped, already-filtered records.
const counts = new Map();
for (const change of changes) {
  counts.set(change.Section, (counts.get(change.Section) || 0) + 1);
}
const summary = [...counts].map(([Section, count_ChangeId]) => ({ Section, count_ChangeId }));
const source = fs.readFileSync(path.join(__dirname, '..', 'report-generator.js'), 'utf8');
// Supply only the two n8n helpers used by the unchanged generator.
const generate = new Function('$input', '$', source);
const [result] = generate(
  { all: () => summary.map(json => ({ json })) },
  name => {
    if (name !== 'Filter') throw new Error('Unexpected node reference');
    return { all: () => changes.map(json => ({ json })) };
  },
);
// Label this public artifact after generation; do not alter workflow logic or CSS.
const heading = '<h1>Salesforce Developer Activity Report</h1>';
if (!result.json.html.includes(heading)) throw new Error('Report heading changed; review demo labeling');
const notice = '<aside role="note" aria-label="Synthetic demonstration"><p><strong>SYNTHETIC DEMONSTRATION — Sample data only. No real Salesforce records or personal information.</strong></p></aside>';
const html = result.json.html
  .replace('<title>Salesforce Developer Activity Report</title>', '<title>Synthetic Demo — Salesforce Developer Activity Report</title>')
  .replace(heading, heading + '\n    ' + notice);
fs.writeFileSync(path.join(__dirname, 'sample-report.html'), html, 'utf8');
console.log(`Generated synthetic report: ${result.json.totalChanges} changes, ${result.json.categoryCount} categories.`);
