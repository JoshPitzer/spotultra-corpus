---
plane: Fabric
spotultra_id: "322"
operation_id: Items_GetGraphModel
capability: graph/graph-model/get
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 322 — Items_GetGraphModel

## Use this when

- You already know a graph model's ID and want to confirm its current display name, description, or sensitivity label.
- You want to verify that a specific graph model still exists in the workspace before working with it further.
- You need to look up a single graph model's metadata without pulling the entire list of graph models in the workspace.
- You want to check a graph model's sensitivity label before using or sharing it.
- You're building a confirmation or detail view for one specific graph model a user has selected.
