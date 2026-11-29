---
plane: Fabric
spotultra_id: "321"
operation_id: Items_DeleteGraphModel
capability: graph/graph-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 321 — Items_DeleteGraphModel

## Commonly confused with

### Fabric 319 — Items_ListGraphModels

This id deletes an item by id (DELETE); sibling 319 (list) lists all items of this type.

Choose fabric 319 when: you want to see which graph models exist, not remove any of them.
Choose this operation when: a specific, already-identified graph model needs to be removed.

### Fabric 320 — Items_CreateGraphModel

This id deletes an item by id (DELETE); sibling 320 (create) creates a new item (POST).

Choose fabric 320 when: a new graph model needs to be brought into existence.
Choose this operation when: an existing graph model needs to be removed.

### Fabric 322 — Items_GetGraphModel

This id deletes an item by id (DELETE); sibling 322 (get) retrieves a single item by id (GET).

Choose fabric 322 when: you just want to read a graph model's properties, not remove it.
Choose this operation when: the graph model should be removed from the workspace.

### Fabric 323 — Items_UpdateGraphModel

This id deletes an item by id (DELETE); sibling 323 (update) updates an existing item by id (PATCH).

Choose fabric 323 when: the graph model should keep existing but with a changed name or description.
Choose this operation when: the graph model should no longer exist at all.

### Fabric 324 — Items_Execute_Query_(beta)

This id deletes an item by id (DELETE); sibling 324 (execute-query) executes a query against the graph model, preview (POST executeQuery?beta=true).

Choose fabric 324 when: you want to query the data inside a graph model that should keep existing.
Choose this operation when: the graph model itself needs to be removed.

### Fabric 325 — Items_GetGraphModelDefinition

This id deletes an item by id (DELETE); sibling 325 (get-definition) retrieves the item's full definition payload (POST getDefinition).

Choose fabric 325 when: you want to read a graph model's structure, not remove it.
Choose this operation when: the graph model needs to be removed entirely, definition included.

### Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

This id deletes an item by id (DELETE); sibling 326 (get-queryable-graph-type) retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true).

Choose fabric 326 when: you want the schema of a graph model that should keep existing.
Choose this operation when: the graph model should be removed from the workspace.

### Fabric 328 — Items_UpdateGraphModelDefinition

This id deletes an item by id (DELETE); sibling 328 (update-definition) updates the item's full definition payload (POST updateDefinition).

Choose fabric 328 when: the graph model should keep existing but with a replaced definition.
Choose this operation when: the graph model itself should no longer exist.
