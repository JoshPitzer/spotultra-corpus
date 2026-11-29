---
plane: Fabric
spotultra_id: "583"
operation_id: Items_GetSemanticModel
capability: semantic-models/semantic-model/get
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 583 — Items_GetSemanticModel

## Use this when

- You already have a semantic model's ID and need its current display name, description, folder, or sensitivity label.
- You want to confirm a specific semantic model still exists in a workspace before acting on it further.
- You're refreshing cached metadata for one known semantic model rather than re-listing the whole workspace.
- You need to check a semantic model's `defaultIdentity` or sensitivity label without pulling its full internal definition.
- Your integration authenticates against the Fabric REST API and you want a single-item lookup rather than a group-scoped classic Power BI call.
