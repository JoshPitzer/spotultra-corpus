---
plane: Fabric
spotultra_id: "584"
operation_id: Items_UpdateSemanticModel
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 584 — Items_UpdateSemanticModel

## Use this when

- You need to rename a semantic model or change its description in a Fabric workspace.
- You're standardizing display names across semantic models as part of a governance cleanup, and only the name/description need to change.
- You want a quick metadata edit without touching the semantic model's tables, measures, or relationships.
- Your integration authenticates against the Fabric REST API and needs to update a semantic model that already exists, identified by its `semanticModelId`.
