---
plane: Fabric
spotultra_id: "586"
operation_id: Items_GetSemanticModelDefinition
capability: semantic-models/semantic-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 586 — Items_GetSemanticModelDefinition

## Use this when

- You need the full internal model definition — tables, measures, relationships — of a semantic model, not just its display name or description.
- You're exporting a semantic model's TMDL or TMSL definition to source control or to a comparison tool.
- You want to inspect or diff a semantic model's structure before deciding how to change it with an update-definition call.
- You're building a promotion pipeline that reads a semantic model's definition from one workspace so it can be recreated or updated in another.
- You're prepared to poll a long-running operation if the definition retrieval doesn't complete immediately.
