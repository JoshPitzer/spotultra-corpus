---
plane: Fabric
spotultra_id: "412"
operation_id: Items_DeleteLakehouse
capability: lakehouse/lakehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 412 — Items_DeleteLakehouse

## Use this when

- You want to remove a lakehouse that is no longer needed from a workspace.
- You are cleaning up test or temporary lakehouses after a project wraps up.
- You want to soft-delete a lakehouse so it can potentially be recovered later, rather than removing it outright.
- You need to permanently and irreversibly remove a lakehouse and its data, and you're certain it should never be recoverable.
- You are decommissioning a workspace and need to remove its lakehouses one by one as part of that cleanup.
