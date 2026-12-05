# Synthetic report example

[sample-report.html](sample-report.html) is a static, clearly labeled demonstration, not a Salesforce query result or evidence of an n8n execution. Download it and open it locally in a browser.

[sample-audit-data.json](sample-audit-data.json) contains six fictional records in the mapped schema, representing the output of Filter. The username uses the reserved `example.invalid` domain; `DEMO-` identifiers and `Demo` actions are illustrative, not Salesforce IDs or a reference list of Salesforce action codes. No organization identifiers or actual audit descriptions are used.

Expected output: **6 changes**, **3 categories** — Custom Fields: 3; Permission Sets: 2; Page Layouts: 1. Dates are fixed from November 30 through December 4, 2026, within the calendar window for an illustrative query on December 5, 2026. The original **Last 5 Days** subtitle is retained; the dates are fixed and do not update with today’s date. The visible disclaimer identifies the data as synthetic, rather than explaining the date window: "SYNTHETIC DEMONSTRATION — Sample data only. No real Salesforce records or personal information."

## Regenerate locally

With Node.js available, run from the repository root:

```powershell
node workflows/salesforce-developer-activity-monitor/examples/generate-sample-report.js
```

This overwrites only `examples/sample-report.html`. The builder reads the synthetic fixture, counts records by Section, supplies the generator's n8n input helpers, and executes the actual `report-generator.js` unchanged. It then adds a visible synthetic notice and a demo browser title to the generated artifact. It does not import the workflow, run Docker, connect to Salesforce, or test SOQL, OAuth, filtering, or n8n aggregation.

Do not replace this fixture with private audit exports. The sample's six records are separate from the author's historical 37 → 20 → 2 → 1 workflow demonstration. The [available report screenshot](../screenshots/activity-report.png) has been visually reviewed and is displayed in the [project README](../README.md#sample-output). It shows the rendered synthetic sample, not a Salesforce query result or evidence of fresh-import or runtime compatibility testing. See the [capture guide](../screenshots/README.md) for future setup captures.
