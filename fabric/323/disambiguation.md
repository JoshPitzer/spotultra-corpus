---
plane: Fabric
spotultra_id: "323"
operation_id: Items_UpdateGraphModel
capability: graph/graph-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 323 — Items_UpdateGraphModel

## Commonly confused with

### Fabric 319 — Items_ListGraphModels

This id updates an existing item by id (PATCH); sibling 319 (list) lists all items of this type.

Choose fabric 319 when: you're surveying what exists rather than changing anything.
Choose this operation when: a specific graph model's display name or description needs to change.

### Fabric 320 — Items_CreateGraphModel

This id updates an existing item by id (PATCH); sibling 320 (create) creates a new item (POST).

Choose fabric 320 when: no graph model exists yet under that name.
Choose this operation when: an already-existing graph model's display name or description needs to change.

### Fabric 321 — Items_DeleteGraphModel

This id updates an existing item by id (PATCH); sibling 321 (delete) deletes an item by id (DELETE).

Choose fabric 321 when: the graph model should no longer exist at all.
Choose this operation when: the graph model should keep existing but with a changed name or description.

### Fabric 322 — Items_GetGraphModel

This id updates an existing item by id (PATCH); sibling 322 (get) retrieves a single item by id (GET).

Choose fabric 322 when: you only want to read the current properties, not change them.
Choose this operation when: a graph model's display name or description needs to change.

### Fabric 324 — Items_Execute_Query_(beta)

This id updates an existing item by id (PATCH); sibling 324 (execute-query) executes a query against the graph model, preview (POST executeQuery?beta=true).

Choose fabric 324 when: you want to query the graph data inside the model.
Choose this operation when: the item's own display name or description needs to change, not the data inside it.

### Fabric 325 — Items_GetGraphModelDefinition

This id updates an existing item by id (PATCH); sibling 325 (get-definition) retrieves the item's full definition payload (POST getDefinition).

Choose fabric 325 when: you need to read the graph model's internal structure.
Choose this operation when: you only need to change the item's display name or description, not its structure.

### Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

This id updates an existing item by id (PATCH); sibling 326 (get-queryable-graph-type) retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true).

Choose fabric 326 when: you need the graph model's queryable schema.
Choose this operation when: you only need to change the item's display name or description.

### Fabric 328 — Items_UpdateGraphModelDefinition

This id updates an existing item by id (PATCH); sibling 328 (update-definition) updates the item's full definition payload (POST updateDefinition).

Choose fabric 328 when: the graph model's internal structure — node types, edge types, data sources — needs to change.
Choose this operation when: only the item's display name or description needs to change, not its structure.
