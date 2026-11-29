---
plane: Fabric
spotultra_id: "476"
operation_id: Items_DeleteMLModel
capability: ml/ml-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 476 — Items_DeleteMLModel

## Use this when

- You know the ID of an ML Model that's no longer needed and want it removed from the workspace.
- You want a model soft-deleted, keeping the option to recover it later if the item type supports that.
- You need a model permanently and irrecoverably removed, and are deliberately requesting a hard delete.
- You have write permissions on the specific ML Model and are cleaning up unused or obsolete registered models.
- You're decommissioning a project and need to remove the model items that were registered as part of it.
