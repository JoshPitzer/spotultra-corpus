---
plane: Fabric
spotultra_id: "587"
operation_id: Items_UpdateSemanticModelDefinition
capability: semantic-models/semantic-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 587 — Items_UpdateSemanticModelDefinition

## Use this when

- You've changed a semantic model's tables, measures, or relationships and need to push the new TMDL/TMSL definition to replace the existing one.
- You're syncing a semantic model in a Fabric workspace with the latest version tracked in source control.
- You're promoting an updated semantic model definition from a development workspace to a test or production workspace.
- You want the item's basic metadata refreshed from a `.platform` file bundled with the new definition, using `updateMetadata=true`.
- You're prepared to handle a long-running operation, polling until Fabric finishes applying the new definition.
