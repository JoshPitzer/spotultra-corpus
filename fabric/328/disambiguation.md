---
plane: Fabric
spotultra_id: "328"
operation_id: Items_UpdateGraphModelDefinition
capability: graph/graph-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 328 — Items_UpdateGraphModelDefinition

## Commonly confused with

### Fabric 319 — Items_ListGraphModels

This id updates the item's full definition payload (POST updateDefinition); sibling 319 (list) lists all items of this type.

Choose fabric 319 when: you're surveying what graph models exist rather than changing any of their definitions.
Choose this operation when: a specific graph model's internal definition needs to be overwritten.

### Fabric 320 — Items_CreateGraphModel

This id updates the item's full definition payload (POST updateDefinition); sibling 320 (create) creates a new item (POST).

Choose fabric 320 when: the graph model doesn't exist yet; a definition can also be supplied at creation time instead of afterward.
Choose this operation when: an existing graph model's definition needs to be overwritten.

### Fabric 321 — Items_DeleteGraphModel

This id updates the item's full definition payload (POST updateDefinition); sibling 321 (delete) deletes an item by id (DELETE).

Choose fabric 321 when: the graph model itself should no longer exist.
Choose this operation when: the graph model should keep existing but with a replaced definition.

### Fabric 322 — Items_GetGraphModel

This id updates the item's full definition payload (POST updateDefinition); sibling 322 (get) retrieves a single item by id (GET).

Choose fabric 322 when: you only want to read the item's current properties, not change its definition.
Choose this operation when: the graph model's internal definition needs to be replaced.

### Fabric 323 — Items_UpdateGraphModel

This id updates the item's full definition payload (POST updateDefinition); sibling 323 (update) updates an existing item by id (PATCH).

Choose fabric 323 when: only the item's display name or description needs to change, not its structure.
Choose this operation when: the graph model's internal structure — node types, edge types, data sources — needs to change.

### Fabric 324 — Items_Execute_Query_(beta)

This id updates the item's full definition payload (POST updateDefinition); sibling 324 (execute-query) executes a query against the graph model, preview (POST executeQuery?beta=true).

Choose fabric 324 when: you want to read data out of the graph model as it's currently structured.
Choose this operation when: the graph model's structure needs to be changed.

### Fabric 325 — Items_GetGraphModelDefinition

This id updates the item's full definition payload (POST updateDefinition); sibling 325 (get-definition) retrieves the item's full definition payload (POST getDefinition).

Choose fabric 325 when: you want to read the current definition, not change it.
Choose this operation when: the graph model's definition needs to be replaced.

### Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

This id updates the item's full definition payload (POST updateDefinition); sibling 326 (get-queryable-graph-type) retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true).

Choose fabric 326 when: you only want to read the graph model's current queryable schema.
Choose this operation when: the graph model's structure needs to be changed.
