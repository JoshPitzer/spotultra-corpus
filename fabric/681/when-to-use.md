---
plane: Fabric
spotultra_id: "681"
operation_id: Staging_DeleteDatasource
capability: agents/data-agent/delete-datasource
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 681 — Staging_DeleteDatasource

## Use this when

- You want to remove a datasource from a DataAgent's draft configuration.
- You have not yet published, or intentionally want the removal to take effect on next publish.
