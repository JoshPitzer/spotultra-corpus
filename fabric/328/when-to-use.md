---
plane: Fabric
spotultra_id: "328"
operation_id: Items_UpdateGraphModelDefinition
capability: graph/graph-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 328 — Items_UpdateGraphModelDefinition

## Use this when

- A graph model's node types, edge types, or data sources need to change and the new structure is already prepared as a definition.
- You're pushing an updated graph model definition from a CI/CD pipeline into a target workspace.
- You want to overwrite a graph model's structure entirely with a corrected or evolved version.
- You're restoring a graph model's structure from a previously exported definition.
- You want a graph model's item metadata updated from its `.platform` file at the same time its structure is replaced.
