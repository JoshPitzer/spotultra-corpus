---
plane: Fabric
spotultra_id: "341"
operation_id: Items_GetGraphQuerySetDefinition
capability: graph/graph-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 341 — Items_GetGraphQuerySetDefinition

## Use this when

- You need the actual saved queries and graph content inside a graph queryset, not just its name or description.
- You're exporting a graph queryset's definition to back it up or move it somewhere else.
- You want to inspect the GQL text or diagram structure of the queries a graph queryset contains.
- You're building a tool that reads and reproduces a graph queryset's full query content programmatically.
