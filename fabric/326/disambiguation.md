---
plane: Fabric
spotultra_id: "326"
operation_id: Items_Get_Queryable_Graph_Type_(beta)
capability: graph/graph-model/get-queryable-graph-type
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

## Commonly confused with

### Fabric 319 — Items_ListGraphModels

This id retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true); sibling 319 (list) lists all items of this type.

Choose fabric 319 when: you're identifying which graph models exist rather than inspecting one's schema.
Choose this operation when: you need the node and edge type schema of one specific, already-identified graph model.

### Fabric 320 — Items_CreateGraphModel

This id retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true); sibling 320 (create) creates a new item (POST).

Choose fabric 320 when: the graph model doesn't exist yet and needs to be created first.
Choose this operation when: you want the schema of a graph model that already exists.

### Fabric 321 — Items_DeleteGraphModel

This id retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true); sibling 321 (delete) deletes an item by id (DELETE).

Choose fabric 321 when: the graph model should be removed from the workspace.
Choose this operation when: you want the schema of a graph model that should keep existing.

### Fabric 322 — Items_GetGraphModel

This id retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true); sibling 322 (get) retrieves a single item by id (GET).

Choose fabric 322 when: you only need the item's own properties, not its graph schema.
Choose this operation when: you need the queryable schema (node and edge types) currently available for querying.

### Fabric 323 — Items_UpdateGraphModel

This id retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true); sibling 323 (update) updates an existing item by id (PATCH).

Choose fabric 323 when: you only need to change the item's display name or description.
Choose this operation when: you need the graph model's queryable schema.

### Fabric 324 — Items_Execute_Query_(beta)

This id retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true); sibling 324 (execute-query) executes a query against the graph model, preview (POST executeQuery?beta=true).

Choose fabric 324 when: you're ready to run an actual query and get data results back.
Choose this operation when: you need to know the schema of what can be queried — node and edge types and their properties — before writing a query.

### Fabric 325 — Items_GetGraphModelDefinition

This id retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true); sibling 325 (get-definition) retrieves the item's full definition payload (POST getDefinition).

Choose fabric 325 when: you want the full authored definition — including data sources and styling — in its CI/CD-oriented part format.
Choose this operation when: you want the currently queryable node and edge type schema, in the schema shape used for writing queries.

### Fabric 328 — Items_UpdateGraphModelDefinition

This id retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true); sibling 328 (update-definition) updates the item's full definition payload (POST updateDefinition).

Choose fabric 328 when: the graph model's structure needs to be changed.
Choose this operation when: you only want to read the graph model's current queryable schema.
