---
plane: Fabric
spotultra_id: "821"
operation_id: Staging_FormatDatasourceTopic
capability: agents/data-agent/staging-format-datasource-topic
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/format
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 821 — Staging_FormatDatasourceTopic

## Commonly confused with

### Fabric 850 — Staging_UploadDatasourceTopic

fabric/850 stores topic content in staging; this operation only returns a formatted version and changes nothing.

Choose Fabric 850 when: you want to save content.

### Fabric 772 — Staging_DownloadDatasourceTopic

fabric/772 returns the staging topic as stored; this operation returns a reformatted version.

Choose Fabric 772 when: you want the content unchanged.
