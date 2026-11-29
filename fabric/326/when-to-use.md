---
plane: Fabric
spotultra_id: "326"
operation_id: Items_Get_Queryable_Graph_Type_(beta)
capability: graph/graph-model/get-queryable-graph-type
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

## Use this when

- You need to know what node types and edge types are currently available to query in a graph model before writing a query.
- You want to see the property names and types available on a graph model's nodes and edges.
- You're building a query tool or generator and need the graph's schema to offer valid query targets.
- You want to confirm how node types are connected to each other — which node type is the source and which is the destination for a given edge type.
- You need to check a graph model's primary key properties before writing a query that filters or matches on them.
