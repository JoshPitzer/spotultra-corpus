---
plane: Fabric
spotultra_id: "325"
operation_id: Items_GetGraphModelDefinition
capability: graph/graph-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 325 — Items_GetGraphModelDefinition

## Use this when

- You need to export a graph model's full structure — node types, edge types, data sources, and styling — for backup, migration, or version control.
- You're setting up a CI/CD pipeline and need to pull a graph model's definition to compare or promote it between environments.
- You want to inspect exactly how a graph model is built, beyond just its name and description.
- You're preparing to recreate or clone a graph model's structure in another workspace and need its definition as the source.
- You want to review a graph model's data source configuration as part of an audit or troubleshooting effort.
