# 01 — Run n8n locally with Docker

Start by signing up for a Salesforce Developer Edition. Install Docker Desktop and ensure the Docker daemon runs.

Use the repository's `docker-compose.yml` from the root directory:

```powershell
docker compose up -d
```

Or replicate the original working demonstration:

```powershell
docker volume create n8n_data
docker run -d --name n8n -p 127.0.0.1:5678:5678 -e TZ=Europe/Athens -e GENERIC_TIMEZONE=Europe/Athens -e N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true -v n8n_data:/home/node/.n8n --restart unless-stopped docker.n8n.io/n8nio/n8n
```

**Choose either Compose or `docker run`**—do not start both using the same `n8n` container name/port. Visit <http://localhost:5678>, complete owner setup, and keep the owner password private.

## Persistent volume names

Both methods mount storage at `/home/node/.n8n`, but they do not automatically share the same Docker volume:

| Method | Docker volume name |
| --- | --- |
| Repository Compose file | `<project-name>_n8n_data`; normally `automation-workflows-lab_n8n_data` when using this directory name with no project-name override |
| Original `docker run` command | Exactly `n8n_data` |

Compose prefixes the volume with its project name, which defaults to the Compose directory name and can be overridden. See Docker's [project-name documentation](https://docs.docker.com/compose/how-tos/project-name/) and [Compose quickstart](https://docs.docker.com/compose/gettingstarted/).

Switching launch methods can therefore open a separate n8n instance with empty storage: existing workflows and credentials remain in the original volume. Back up the original volume and explicitly plan volume reuse or migration before switching; the commands above do not perform a migration. Do not delete the original volume to resolve a container-name conflict.

The selected volume persists across container restarts and recreations unless explicitly removed, but is not a substitute for off-device backup. Scheduled workflows run only while this self-hosted instance is operating; scheduling is not implemented in v1.

## Version and verification status

The exact n8n version used in the author's original local demonstration is **unverified / not recorded**. Compose uses `latest`, and the untagged image in the original `docker run` command also defaults to `latest`. Neither pins a reproducible release. Record and pin a version after validating it; do not infer a tested version from the export's node `typeVersion` fields. The Compose setup and migration between volumes have not been runtime-tested in this repository review.
