---
plane: Fabric
spotultra_id: "149"
operation_id: Items_DeleteAppBackend
capability: apps/app-backends/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 149 — Items_DeleteAppBackend

## Use this when

- A specific, already-identified AppBackend is no longer needed and should be permanently removed.
- Cleanup of unused or abandoned AppBackend items in a workspace is underway, one item at a time.
- An AppBackend created by mistake, or with the wrong configuration, needs to be removed so it can be recreated correctly.
- Decommissioning an app's backend infrastructure requires removing its AppBackend item from the workspace.
