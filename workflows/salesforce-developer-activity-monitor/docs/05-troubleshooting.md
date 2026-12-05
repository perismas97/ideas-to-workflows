# 05 — Troubleshooting

### Docker daemon unavailable

Start Docker Desktop first, then run `docker system df`. If WSL is unresponsive, restart Windows and check `wsl --list --verbose` before trying destructive resets.

### Salesforce login error

The Salesforce **Username** can differ from the email used during Developer Edition registration. Verify in Setup → Users.

### `OAUTH_APPROVAL_ERROR_GENERIC`

The demo saw this error with `api` + `refresh_token` alone; adding `full` reached the Salesforce consent screen. Do not assume scope was the only underlying cause and do not disable security settings blindly. Check authorized OAuth scopes, callback URL, app policies, user login history, PKCE, and connector compatibility.

### HTML output is plain text

Use **Convert to Text File** with binary field `data`, file name ending `.html`, then download and open it locally. The output might show MIME `text/plain` in n8n despite the `.html` extension.

### Missing results

A Developer Edition may have fewer audit records; this is normal. Confirm that you replaced `REPLACE_WITH_YOUR_SALESFORCE_USERNAME` in **Filter** with the correct Salesforce Username, including case. `LAST_N_DAYS:5` includes today and starts at midnight five calendar days earlier; see [the SOQL explanation](03-workflow.md#soql). Query permissions and audit event coverage vary. The no-matching-record execution path has not been verified, so a missing file is not proof of a report-generator error.
