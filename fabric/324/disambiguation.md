---
plane: Fabric
spotultra_id: "324"
operation_id: Items_Execute_Query_(beta)
capability: graph/graph-model/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 324 — Items_Execute_Query_(beta)

## Commonly confused with

### Fabric 319 — Items_ListGraphModels

This id executes a query against the graph model, preview (POST executeQuery?beta=true); sibling 319 (list) lists all items of this type.

Choose fabric 319 when: you want to see which graph models exist, not query the data inside one.
Choose this operation when: you want to query the data inside a specific, already-identified graph model.

### Fabric 320 — Items_CreateGraphModel

This id executes a query against the graph model, preview (POST executeQuery?beta=true); sibling 320 (create) creates a new item (POST).

Choose fabric 320 when: the graph model needs to be created before anything can be queried in it.
Choose this operation when: you want to query data inside a graph model that already exists.

### Fabric 321 — Items_DeleteGraphModel

This id executes a query against the graph model, preview (POST executeQuery?beta=true); sibling 321 (delete) deletes an item by id (DELETE).

Choose fabric 321 when: the graph model itself needs to be removed.
Choose this operation when: you want to query the data inside a graph model that should keep existing.

### Fabric 322 — Items_GetGraphModel

This id executes a query against the graph model, preview (POST executeQuery?beta=true); sibling 322 (get) retrieves a single item by id (GET).

Choose fabric 322 when: you want the item's own properties — name, description, sensitivity label — not the data inside it.
Choose this operation when: you want to query the graph data inside the model.

### Fabric 323 — Items_UpdateGraphModel

This id executes a query against the graph model, preview (POST executeQuery?beta=true); sibling 323 (update) updates an existing item by id (PATCH).

Choose fabric 323 when: the item's own display name or description needs to change, not the data inside it.
Choose this operation when: you want to query the graph data inside the model.

### Fabric 325 — Items_GetGraphModelDefinition

This id executes a query against the graph model, preview (POST executeQuery?beta=true); sibling 325 (get-definition) retrieves the item's full definition payload (POST getDefinition).

Choose fabric 325 when: you need the definition that describes how the graph is structured (node types, edge types, data sources), not the data itself.
Choose this operation when: you want to query and retrieve the actual graph data.

### Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

This id executes a query against the graph model, preview (POST executeQuery?beta=true); sibling 326 (get-queryable-graph-type) retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true).

Choose fabric 326 when: you need to know the schema of what can be queried — node and edge types and their properties — before writing a query.
Choose this operation when: you're ready to run an actual query and get data results back.

### Fabric 328 — Items_UpdateGraphModelDefinition

This id executes a query against the graph model, preview (POST executeQuery?beta=true); sibling 328 (update-definition) updates the item's full definition payload (POST updateDefinition).

Choose fabric 328 when: the graph model's structure needs to be changed.
Choose this operation when: you want to read data out of the graph model as it's currently structured.
