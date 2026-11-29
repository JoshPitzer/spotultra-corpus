---
plane: Fabric
spotultra_id: "280"
operation_id: Items_DeleteEventhouse
capability: eventhouse/eventhouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 280 — Items_DeleteEventhouse

## Use this when

- An eventhouse is no longer needed and you want it removed from the workspace.
- You're cleaning up test or trial eventhouses that were only meant to be temporary.
- You need to permanently remove an eventhouse with no possibility of recovering it later.
- You're decommissioning a real-time data solution and its eventhouse needs to go along with it.
- A workspace has too many unused eventhouses and you want to remove the ones no longer in use.
- You're removing an eventhouse but want it soft-deleted first, in case it needs to be recovered.
