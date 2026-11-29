---
plane: Fabric
spotultra_id: "321"
operation_id: Items_DeleteGraphModel
capability: graph/graph-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 321 — Items_DeleteGraphModel

## Use this when

- A graph model is no longer needed and should be removed from the workspace.
- You're cleaning up test or prototype graph models after a project wraps up.
- A graph model was created by mistake or with the wrong configuration and needs to be removed so a corrected one can take its place.
- You want a graph model permanently and irrecoverably deleted, bypassing any soft-delete recovery window.
- You're decommissioning an entire graph modeling project and need to remove its associated graph model items one by one.
