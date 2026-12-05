# 02 — Connect Salesforce with OAuth 2.0

In the personal Salesforce Developer Edition org, go to **Setup → External Client App Manager** and create a **Local** External Client App, e.g. `n8n Salesforce Monitor`.

In **API / Enable OAuth**, configure:

- Callback URL: `http://localhost:5678/rest/oauth2-credential/callback` (verify your n8n credential shows the same value).
- Scopes used in the working demonstration: `api`, `refresh_token/offline_access`, and `full`.
- Flow: **Authorization Code and Credentials Flow**.
- Retain mandatory PKCE and Refresh Token Rotation where enforced by Salesforce.
- Review app policies / user authorization in your org; avoid weakening security defaults for troubleshooting.

In n8n, select **Salesforce OAuth2 API** credentials, enter the Client ID and Client Secret *only inside the n8n credential manager*, choose **Production** for Developer Edition (Sandbox only for real sandboxes), then connect and authorize.

**Security note:** The working demo reached the Salesforce consent screen when `full` was enabled; it received `OAUTH_APPROVAL_ERROR_GENERIC` when the scope was removed. This is an observed result, **not proof of Salesforce's underlying failure mechanism**. `full` is broad and should not be granted casually. For enterprise use, validate a narrower supported authentication approach and service-account permissions.

For an imported `salesforce-developer-activity-monitor-public.json`, select the authorized credential in **Perform a query**. The sanitized export does not carry a credential binding. Then configure the username in **Filter** as described in the [import instructions](../README.md#importable-workflow).

These instructions document the author's working local setup. The exact n8n release is unverified, and fresh authorization, PKCE compatibility, and refresh-token behavior across versions or org policies have not been independently retested during this review.

Never paste credentials into your repository, screenshots, issues or chat.
