---
plane: Fabric
spotultra_id: "681"
operation_id: Staging_DeleteDatasource
capability: agents/data-agent/delete-datasource
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 681 — Staging_DeleteDatasource

## 1. Removing a mistakenly added draft datasource

An author added the wrong lakehouse as a datasource while editing a DataAgent and deletes it
from staging before anyone publishes the change.
