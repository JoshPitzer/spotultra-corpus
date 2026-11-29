---
plane: Fabric
spotultra_id: "850"
operation_id: Staging_UploadDatasourceTopic
capability: agents/data-agent/staging-upload-datasource-topic
method: PUT
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 850 — Staging_UploadDatasourceTopic

## Use this when

- I want to add a new topic file to a data agent datasource.
- I want to replace a staging topic with updated content.
- I want to save a topic formatted by the format operation.
- I want to upload a topic only if nobody else changed it since I downloaded it.
