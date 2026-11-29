---
plane: Fabric
spotultra_id: "772"
operation_id: Staging_DownloadDatasourceTopic
capability: agents/data-agent/staging-download-datasource-topic
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/content
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 772 — Staging_DownloadDatasourceTopic

## Use this when

- I want to read a draft topic file before publishing.
- I want to edit a staging topic and need its current content and ETag.
- I want to compare a staging topic with the published version.
- I want to check what my last upload actually stored.
