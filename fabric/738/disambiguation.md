---
plane: Fabric
spotultra_id: "738"
operation_id: Staging_DeleteDatasourceTopic
capability: agents/data-agent/staging-delete-datasource-topic
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 738 — Staging_DeleteDatasourceTopic

## Commonly confused with

### Fabric 850 — Staging_UploadDatasourceTopic

fabric/850 creates or replaces a staging topic file; this operation removes it.

Choose Fabric 850 when: the topic should stay but with new content.

### Fabric 704 — Staging_Reset

fabric/704 resets the whole staging configuration back to the published one; this operation deletes a single topic file.

Choose Fabric 704 when: you want to discard all unpublished staging changes.

### Fabric 681 — Staging_DeleteDatasource

fabric/681 deletes a whole staging datasource; this operation deletes only one topic file of a datasource.

Choose Fabric 681 when: the entire datasource should be removed.
