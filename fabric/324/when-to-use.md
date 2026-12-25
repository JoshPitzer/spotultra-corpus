---
plane: Fabric
spotultra_id: "324"
operation_id: Items_Execute_Query_(beta)
capability: graph/graph-model/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 324 — Items_Execute_Query_(beta)

## Use this when

- You want to explore or analyze the actual data stored inside a graph model — its nodes, edges, and their properties.
- You need to run a graph query to find specific patterns of connected data, such as matching nodes with certain properties or traversing relationships.
- You're building a report or analysis that pulls query results directly out of a graph model.
- You want to test a graph query against a graph model's data before embedding it in an application.
- You need the JSON-shaped results of a graph traversal or match, rather than the graph model's own name, description, or schema.
