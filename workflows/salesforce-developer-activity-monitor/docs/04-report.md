# 04 — Generate the HTML report

The Code Node returns one item with `reportName`, `totalChanges`, `categoryCount`, and `html`.

Then configure **Convert to File → Convert to Text File**:

| Setting | Value |
| --- | --- |
| Text Input Field | `html` |
| Put Output File in Field | `data` |
| Encoding | `utf8` |
| File Name (Options) | `salesforce-developer-activity.html` |

Click **Execute step**, open the **Binary** output, and download the file. Open the `.html` file locally in a browser. It is a **static report**, not a live dashboard. Each run builds a new snapshot from the current query results.

The **Last 5 Days** subtitle refers to the calendar-based `LAST_N_DAYS:5` query, including today; see [the query window explanation](03-workflow.md#soql).

### Demo results

The author reported 37 queried records → 20 filtered records → 2 category rows → one HTML file (~8.6 KB in the demonstrated run). The source fields remain tied to Salesforce Setup Audit Trail coverage and retention. These are historical local-run observations, not expected counts or a guaranteed file size. The existing workflow screenshot supports the item counts; the category split, browser rendering, and file size have not been independently reproduced during this review.

In-memory synthetic checks verified the generator's counts and HTML escaping, but did not exercise n8n file conversion or browser rendering. A [synthetic sample HTML report](../examples/sample-report.html) is now bundled, generated locally using the unchanged report generator. A demo notice and browser title are added only to this sample artifact. See [generation instructions and expected counts](../examples/README.md). The example JSON contains six synthetic mapped records, not raw Salesforce query responses. The [sample report screenshot](../screenshots/activity-report.png) is available and has been visually reviewed; it shows six fictional changes across three categories with the synthetic disclaimer visible. It is also embedded in the [project README](../README.md#sample-output). This review of the supplied screenshot does not establish an independently tested fresh import, n8n file conversion, or runtime compatibility. Future setup capture instructions remain in the [screenshot guide](../screenshots/README.md). End-to-end behavior when the query or Filter returns no items remains unverified; do not assume an empty HTML report will be generated.
