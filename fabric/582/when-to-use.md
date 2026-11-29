---
plane: Fabric
spotultra_id: "582"
operation_id: Items_DeleteSemanticModel
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 582 — Items_DeleteSemanticModel

## Use this when

- You need to permanently remove a semantic model that's no longer needed from a Fabric workspace.
- You're cleaning up test or scratch semantic models created during development and want a default soft delete with a recovery window.
- You need to guarantee an obsolete or sensitive semantic model is unrecoverable, using `hardDelete=true`.
- Your integration authenticates against the Fabric REST API and needs to remove an item identified by its `semanticModelId`.
- You already have write permission on the semantic model and want to remove it directly rather than through the workspace UI.
