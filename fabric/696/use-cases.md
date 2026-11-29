---
plane: Fabric
spotultra_id: "696"
operation_id: Staging_UpdateDatasource
capability: agents/data-agent/update-datasource
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 696 — Staging_UpdateDatasource

## 1. Correcting a datasource's description before publishing

An author updates the staging datasource's metadata to fix an incorrect description before the
change is published live.
