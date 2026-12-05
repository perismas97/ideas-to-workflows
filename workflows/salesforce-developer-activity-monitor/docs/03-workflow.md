# 03 — Build the n8n workflow

## Nodes

1. **Manual Trigger** — `When clicking 'Execute workflow'`.
2. **Salesforce → Search → Query** — SOQL below.
3. **Edit Fields (Set)** — map returned fields.
4. **Filter** — retain a chosen developer username.
5. **Summarize** — count records grouped by `Section`.
6. **Code (JavaScript)** — construct an HTML report using summary and filtered records.
7. **Convert to File → Convert to Text File** — convert the HTML string to a downloadable file.

## SOQL

```sql
SELECT Id, CreatedDate, CreatedBy.Name,
       CreatedBy.Username, Action, Section, Display
FROM SetupAuditTrail
WHERE CreatedDate = LAST_N_DAYS:5
ORDER BY CreatedDate DESC
```

`LAST_N_DAYS:5` starts at midnight five calendar days before today and continues through the current second, including today. For example, on December 5 it starts at midnight on November 30 and ends at the query time on December 5. This covers parts of six calendar dates rather than an exact rolling 120 hours. See [Salesforce date literals](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-dateformats.html).

## Edit Fields

Manual mapping, with **Include Other Input Fields** disabled:

| Output | Type | n8n expression |
| --- | --- | --- |
| `Developer` | String | `{{ $json.CreatedBy.Name }}` |
| `ChangeId` | String | `{{ $json.Id }}` |
| `Date` | String | `{{ $json.CreatedDate }}` |
| `Username` | String | `{{ $json.CreatedBy.Username }}` |
| `Action` | String | `{{ $json.Action }}` |
| `Section` | String | `{{ $json.Section }}` |
| `Description` | String | `{{ $json.Display }}` |

## Filter

In the imported workflow, replace the right-hand value `REPLACE_WITH_YOUR_SALESFORCE_USERNAME` with your actual Salesforce Username, not your email unless they match. Leave `{{ $json.Username }}` as the left-hand expression and keep the case-sensitive **is equal to** comparison. Configure this in your local n8n instance; restore the placeholder before sharing another export. The original local demo filtered 20 of 37 entries.

## Summarize

- Aggregation: **Count**
- Field: `ChangeId`
- Fields to Split By: `Section`

The resulting output key was `count_ChangeId`. The Code Node references the **Filter** items separately to preserve detailed records.

## JavaScript report generator

The working Code Node uses `Run Once for All Items`, and the essential inputs are:

```javascript
const summary = $input.all().map(item => item.json);
const changes = $('Filter').all().map(item => item.json);
```

The complete report generator is available at [report-generator.js](../report-generator.js). Its contents match the JavaScript embedded in `salesforce-developer-activity-monitor-public.json`; the export is the reference for v1 behavior. Paste it into the Code Node if building manually. It requires the n8n `$input` and `$` helpers and is not a standalone command-line program. It escapes untrusted text before embedding it in HTML. Escaping protects HTML structure but does not anonymize report data.
