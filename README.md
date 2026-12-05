# Automation Workflows Lab | n8n, Salesforce, APIs & AI

Hands-on, reproducible automation workflows and system integrations. Each project documents its problem, architecture, setup, security considerations, and results.

## Projects

| Project | Stack | Status |
| --- | --- | --- |
| [Salesforce Developer Activity Monitor with n8n (v1)](workflows/salesforce-developer-activity-monitor/) | Salesforce, SOQL, OAuth 2.0, n8n, Docker, JavaScript | v1 implemented locally; sanitized workflow JSON available; fresh-import verification pending |

## What this lab is for

Build practical integrations, explain technical decisions, and publish reproducible tutorials. More workflows may be added independently of Salesforce.

## Getting started

1. Open the project above.
2. Follow its prerequisites and installation instructions.
3. Import [salesforce-developer-activity-monitor-public.json](workflows/salesforce-developer-activity-monitor/salesforce-developer-activity-monitor-public.json) using n8n **Import from File**.
4. Create/select your **own** Salesforce OAuth credential in **Perform a query**, then replace `REPLACE_WITH_YOUR_SALESFORCE_USERNAME` in **Filter**. Follow the [project import instructions](workflows/salesforce-developer-activity-monitor/README.md#importable-workflow). Credentials are not included.
5. Run manually and download the HTML report. The original local run was tested by the author; the exact n8n version and fresh-import compatibility remain unverified.

## Security

Do not commit OAuth secrets, tokens, passwords, organization-specific IDs, personal usernames, customer data, n8n encryption keys, or unredacted screenshots. Workflow exports should be reviewed before publication. See the [publication checklist](SECURITY-CHECKLIST.md).

## Versions

- **v1:** Manual Setup Audit Trail query, developer filter, section summary, downloadable HTML report.
- **v2 (planned):** Scheduled runs and email delivery.
- **v3 (idea):** Historical storage and interactive dashboard.

## Disclaimer

Unofficial learning project; not affiliated with Salesforce or n8n. Salesforce Setup Audit Trail does **not** provide exhaustive visibility into all source-code edits or developer activity.

## License

This repository is licensed under the [MIT License](LICENSE).
