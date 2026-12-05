# Salesforce Developer Activity Monitor with n8n (v1)

An automation tutorial for retrieving Salesforce **Setup Audit Trail** events and turning them into a simple HTML activity report. Built with n8n running locally in Docker.

## Problem

Shared Salesforce environments make it useful to understand which setup/configuration changes were recorded, when they happened, and which Salesforce user performed them. The Setup Audit Trail provides a partial, useful audit view—not a complete code-change history.

## Architecture

```mermaid
flowchart LR
 A[Manual Trigger] --> B[Salesforce SOQL Query]
 B --> C[Edit Fields]
 C --> D[Filter by Username]
 D --> E[Summarize by Section]
 E --> F[JavaScript HTML Generator]
 F --> G[Convert to File]
```

## Demonstrated result

The author's original local test run retrieved **37** Setup Audit Trail entries using `LAST_N_DAYS:5` (the calendar-based window explained below). Filtering to one demo developer kept **20** and discarded **17**. The 20 kept entries were grouped as **18 External Client Application** and **2 Manage Users**. These counts describe **one local test run**, not permanent or guaranteed results. The output was a downloadable `.html` report, successfully opened in Chrome.

## Demo & Screenshots

### Workflow Overview

![Seven-node n8n workflow: Manual Trigger, Salesforce query, Edit Fields, Filter, Summarize, JavaScript, and Convert to File](screenshots/workflow-overview.png)

The cropped workflow overview shows all seven nodes and their connections from the author's original local run: 37 queried records, 20 retained records, two summary rows, and one report file. It is separate from the synthetic sample below.

### Sample Output

![Synthetic HTML activity report showing 6 fictional changes across 3 setup categories, a section summary, and detailed activity records](screenshots/activity-report.png)

[View the sample HTML source / download the report](examples/sample-report.html). Download the file and open it locally in a browser to see the rendered report.

This clearly labeled demonstration uses **six fictional events in three categories**: Custom Fields (3), Permission Sets (2), and Page Layouts (1). It contains no real Salesforce audit data and does not reproduce the original run's counts. Dates are fixed for an illustrative December 5, 2026 query, rather than a live window.

The report is generated using the unchanged [actual report generator](report-generator.js), with a demo notice and browser title added only to the sample artifact. See the [synthetic input](examples/sample-audit-data.json) and [generation instructions](examples/README.md).

The screenshot above shows the rendered synthetic HTML sample, not a Salesforce query result or evidence of an n8n execution. No real Salesforce records or personal information are included.

## Prerequisites

- A free [Salesforce Developer Edition](https://developer.salesforce.com/signup)
- Docker Desktop with Linux containers / WSL2 (for Windows users)
- Self-hosted n8n and a browser
- Permission to configure an External Client App and access `SetupAuditTrail`

## Step-by-step tutorial

1. [Run n8n locally](docs/01-local-n8n.md)
2. [Connect Salesforce OAuth](docs/02-salesforce-oauth.md)
3. [Build the workflow](docs/03-workflow.md)
4. [Generate and view the HTML report](docs/04-report.md)
5. [Troubleshooting](docs/05-troubleshooting.md)

## Importable workflow

The sanitized export is available as [salesforce-developer-activity-monitor-public.json](salesforce-developer-activity-monitor-public.json). It contains the seven-node workflow, without Salesforce credentials or pinned execution data. See the [publication checklist](../../SECURITY-CHECKLIST.md).

1. Start your local n8n instance using [the setup guide](docs/01-local-n8n.md).
2. In n8n, choose **Import from File** and select `salesforce-developer-activity-monitor-public.json`.
3. Open the Salesforce node **Perform a query**. Create or select your own **Salesforce OAuth2 API** credential and authorize it using [the OAuth guide](docs/02-salesforce-oauth.md). Enter the Client ID and Client Secret only in n8n's credential manager.
4. Open **Filter**. In the `Username` equality condition, replace the right-hand value `REPLACE_WITH_YOUR_SALESFORCE_USERNAME` with your Salesforce Username. Keep the left-hand expression `{{ $json.Username }}` and the existing case-sensitive equality operator. Your Salesforce Username may differ from your email address.
5. Save your local workflow, execute it manually, and follow [the report guide](docs/04-report.md) to download the HTML file. Keep the node names unchanged: the report code references **Filter** by name.

Configure personal values only in your local n8n instance. If exporting again for publication, remove credential references and restore the username placeholder.

## Query window

`LAST_N_DAYS:5` starts at midnight five calendar days before today and ends at the current second, including today. It can span parts of six calendar dates; it is not an exact rolling 120-hour window. The report's **Last 5 Days** label refers to this SOQL window. See the [query documentation and Salesforce reference](docs/03-workflow.md#soql).

## Validation status

- **Author-tested locally:** Salesforce Developer Edition OAuth connection, the seven-node manual workflow, filtering and aggregation, HTML generation/download, and opening the report in Chrome. The counts above describe that original run.
- **Repository checks:** The export parses as JSON and its seven-node connections match the documented flow. Both report generators were checked in memory with synthetic input for counts and HTML escaping; the standalone source now matches the embedded Code node exactly.
- **Unverified:** The exact n8n version used in the original run was not recorded here. Fresh import with separate credentials, compatibility with other n8n releases, the Compose setup, pagination with larger result sets, and execution when no records match have not been verified in this review. OAuth/PKCE and refresh-token behavior across configurations have not been independently retested.
- Docker Compose currently uses `latest`; this does not identify a tested release. Docker and Salesforce were not run during the repository review or documentation update.

## Data fields

`ChangeId`, `Date`, `Developer`, `Username`, `Action`, `Section`, `Description`.

## Limitations

- Setup Audit Trail records supported administrative/configuration events only; it does not detect every Apex/LWC/source-control modification.
- This sample uses the calendar-based `LAST_N_DAYS:5` window and filters to one username.
- It is run manually in v1; no scheduler, email delivery or real-time dashboard is included.
- Test data may include system users such as Automated Process or environment-provisioning identities.
- Use a least-privilege Salesforce user and evaluate OAuth scope requirements before connecting an organization with sensitive data.

## Roadmap

**v2** scheduled report generation and delivery; **v3** historical persistence, filters and dashboard. Not implemented in v1.
