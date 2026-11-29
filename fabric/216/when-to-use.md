---
plane: Fabric
spotultra_id: "216"
operation_id: Items_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 216 — Items_DeleteDataflow

## Use this when

- You want to remove a Dataflow item from a Fabric workspace, keeping the option to recover it later through soft deletion.
- You need to permanently and irrecoverably delete a Dataflow item using a hard delete.
- You're cleaning up test or duplicate Dataflow items in a workspace.
- You're decommissioning a Fabric workspace's data prep assets one item at a time.
- You already know exactly which Dataflow item, in which workspace, needs to be removed.
