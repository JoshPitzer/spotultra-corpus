---
plane: Fabric
spotultra_id: "772"
operation_id: Staging_DownloadDatasourceTopic
capability: agents/data-agent/staging-download-datasource-topic
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/content
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 772 — Staging_DownloadDatasourceTopic

## 1. Safe edit

An author downloads a staging topic with fabric/772, edits it, and uploads it with fabric/850 using the ETag as `If-Match`, so a concurrent change is not overwritten.

## 2. Review before publish

A reviewer downloads the staging topic with fabric/772 and the published topic with fabric/768, compares them, and approves the publish with fabric/703.

## 3. Verifying an upload

After fabric/850, a script reads the file back with fabric/772 to confirm the stored content.
