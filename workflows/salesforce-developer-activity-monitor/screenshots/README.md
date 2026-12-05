# Screenshot review and manual capture guide

## Existing workflow overview - cropped for publication

[workflow-overview.png](workflow-overview.png) is a real capture of the author's seven-node local run, now cropped to **1540 × 205 pixels**. All seven nodes, their labels, connections, and original item counts remain readable. The crop removes browser chrome, the local workflow URL, profile/avatar details, the taskbar, and excess blank canvas. No credential values or audit record contents are visible in the reviewed image.

[activity-report.png](activity-report.png) is also available at **1075 × 853 pixels**. It shows the rendered synthetic HTML sample with its disclaimer, six fictional changes, three categories, and detailed rows. Both screenshots are embedded in the [project README](../README.md#demo--screenshots).

If either image is recaptured later, preserve the observed content and distinguish the original local execution from the synthetic report preview. Keep all relevant labels readable and crop away surrounding application and desktop UI. Do not alter item counts or node status indicators.

## Images to capture manually

The first two images below are already included and reviewed. The numbered setup screenshots remain proposed manual captures. For future captures, include only the described UI area. Use a sanitized local copy for configuration screenshots and keep input/output data panels closed. Do not change the workflow JSON.

| Filename | What to capture | Privacy and caption requirements |
| --- | --- | --- |
| `workflow-overview.png` | Available: cropped real seven-node canvas. Recapture only if the workflow presentation changes. | Caption as the original local run; preserve real item counts. Remove all browser/profile/taskbar details. |
| `activity-report.png` | Available: rendered synthetic sample report. If recapturing, open `examples/sample-report.html` locally and include the heading, synthetic notice, both totals, category table, and detailed rows. | Keep the synthetic notice visible. Crop away the browser address bar and local filesystem path. Caption: "Synthetic report preview: 6 fictional changes across 3 categories; not a Salesforce execution result." |
| `01-local-n8n.png` | The local n8n editor landing area after owner setup, before opening sensitive workflows. | Show that the editor is reachable; crop account names, avatars, workflow lists with private titles, browser chrome, and unrelated applications. Do not capture the owner registration/password screen. |
| `02-oauth-app-settings.png` | Only the External Client App OAuth settings subsection showing the localhost callback URL, selected scopes, and relevant flow toggles. | Capture actual settings only. Exclude app identity, org domain, user menu, Client ID/Secret, tokens, and consumer-detail panels. If that subsection cannot be isolated safely, omit the image and retain the text instructions. Do not capture the n8n OAuth credential screen. |
| `03-salesforce-query.png` | The Salesforce node's resource/operation and SOQL query parameters. | Exclude the credential selector/name and input/output records. Caption as configuration, not proof of returned results. |
| `04-field-mapping.png` | Edit Fields mappings for the seven documented fields and Include Other Input Fields setting. | Show expressions, not resolved previews containing actual names, IDs, or audit details. Close data panels. |
| `05-username-filter.png` | Filter's case-sensitive equality condition using `REPLACE_WITH_YOUR_SALESFORCE_USERNAME` in a sanitized local copy. | Keep the literal placeholder visible. Do not show a real username or execution results from a different configuration. Caption as sanitized configuration. |
| `06-section-summary.png` | Summarize parameters: Count on ChangeId, grouped by Section. | Close execution data panels; caption as aggregation configuration. |
| `07-file-output.png` | Convert to File parameters: text input html, binary field data, UTF-8, and HTML filename. | Prefer configuration only. A binary download preview is optional only if generated from synthetic data and explicitly captioned as such. |

## Final capture checks

1. Review every image at full resolution for names, emails, org IDs/domains, workflow URLs, credential labels, local file paths, tokens, and private audit descriptions.
2. Prefer cropping. If a necessary area contains sensitive text, cover it with a fully opaque solid block and export a flattened PNG; do not rely on reversible editor layers or light blur. Reopen the exported PNG to verify it.
3. Keep text readable and include concise captions identifying **original execution**, **sanitized configuration**, or **synthetic preview**. Never imply that a configuration screenshot proves a fresh successful run.
4. Both the workflow overview and synthetic report screenshot exist, have been visually reviewed, and are embedded in the project README. Add future setup image embeds only after those files exist and have been reviewed. Setup captures remain optional and pending.
