# Public GitHub publication checklist

Before setting this repo public:

- [ ] Inspect the **real** n8n workflow export for credential IDs, user emails, usernames, Salesforce org IDs, instance domains, webhook URLs, hardcoded filters and sample execution data.
- [ ] Replace any specific username with `REPLACE_WITH_YOUR_SALESFORCE_USERNAME` and tell readers where to configure it.
- [ ] Review the workflow JSON thoroughly; remove execution samples, pinData, and private instance references where present.
- [ ] Never include Client ID/Client Secret, access or refresh tokens, passwords, private keys, or license keys.
- [ ] Remove/blur user names, emails, org IDs, URLs and any secrets from screenshots; especially **do not publish screenshots of the OAuth credential screen**.
- [ ] Review scopes: `full` may be required by a specific n8n Salesforce OAuth credential version, but grants extensive API access bounded by user permissions; test with a dedicated least-privilege user.
- [ ] Do not commit Salesforce customer, company or production audit logs.
- [ ] Confirm the README reflects the actual behavior and tested n8n version.
- [ ] Test a fresh import with a separate credential before claiming full reproducibility.
- [ ] Consider pinning an n8n Docker image version for repeatable setups rather than `latest`.

> JSON workflow export is not a backup of n8n credentials or database. Persistent Docker volumes should be backed up separately as appropriate.
