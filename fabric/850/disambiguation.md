---
plane: Fabric
spotultra_id: "850"
operation_id: Staging_UploadDatasourceTopic
capability: agents/data-agent/staging-upload-datasource-topic
method: PUT
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 850 — Staging_UploadDatasourceTopic

## Commonly confused with

### Fabric 738 — Staging_DeleteDatasourceTopic

fabric/738 deletes a staging topic; this operation creates or replaces one.

Choose Fabric 738 when: the topic should be removed.

### Fabric 703 — Items_PublishDataAgent

fabric/703 publishes the whole staging configuration; this operation only changes a staging topic.

Choose Fabric 703 when: the staging changes should go live.

### Fabric 821 — Staging_FormatDatasourceTopic

fabric/821 returns a formatted version of a topic without saving it; this operation saves content.

Choose Fabric 821 when: you want formatting help before saving.
