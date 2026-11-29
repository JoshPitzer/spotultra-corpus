---
plane: Fabric
spotultra_id: "320"
operation_id: Items_CreateGraphModel
capability: graph/graph-model/create
method: POST
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 320 — Items_CreateGraphModel

## Use this when

- You want to start a brand-new graph model in a workspace.
- You have a graph structure — nodes, edges, and data sources — already defined and want to create the graph model with that definition in one step.
- You want to set up an empty graph model shell now, giving it just a name and description, and define its structure later.
- You need the new graph model placed inside a particular folder in the workspace rather than at the workspace root.
- You want a sensitivity label applied to a graph model as soon as it's created.
- You're setting up a new graph modeling project and need the initial item to exist before building out its schema and queries.
