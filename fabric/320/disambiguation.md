---
plane: Fabric
spotultra_id: "320"
operation_id: Items_CreateGraphModel
capability: graph/graph-model/create
method: POST
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 320 — Items_CreateGraphModel

## Commonly confused with

### Fabric 319 — Items_ListGraphModels

This id creates a new item (POST); sibling 319 (list) lists all items of this type.

Choose fabric 319 when: you want to see the graph models that already exist in a workspace.
Choose this operation when: a new graph model needs to be created.

### Fabric 321 — Items_DeleteGraphModel

This id creates a new item (POST); sibling 321 (delete) deletes an item by id (DELETE).

Choose fabric 321 when: an existing graph model needs to be removed.
Choose this operation when: a graph model does not yet exist and needs to be brought into being.

### Fabric 322 — Items_GetGraphModel

This id creates a new item (POST); sibling 322 (get) retrieves a single item by id (GET).

Choose fabric 322 when: you want the properties of a graph model that already exists.
Choose this operation when: the graph model doesn't exist yet.

### Fabric 323 — Items_UpdateGraphModel

This id creates a new item (POST); sibling 323 (update) updates an existing item by id (PATCH).

Choose fabric 323 when: an already-existing graph model's display name or description needs to change.
Choose this operation when: no graph model exists yet under that name.

### Fabric 324 — Items_Execute_Query_(beta)

This id creates a new item (POST); sibling 324 (execute-query) executes a query against the graph model, preview (POST executeQuery?beta=true).

Choose fabric 324 when: you want to query data inside a graph model that already exists.
Choose this operation when: the graph model needs to be created before anything can be queried in it.

### Fabric 325 — Items_GetGraphModelDefinition

This id creates a new item (POST); sibling 325 (get-definition) retrieves the item's full definition payload (POST getDefinition).

Choose fabric 325 when: you want to read the definition of a graph model that already exists.
Choose this operation when: you're bringing a new graph model into existence, optionally with a definition supplied at creation time.

### Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

This id creates a new item (POST); sibling 326 (get-queryable-graph-type) retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true).

Choose fabric 326 when: you want the schema of a graph model that already exists.
Choose this operation when: the graph model doesn't exist yet and needs to be created first.

### Fabric 328 — Items_UpdateGraphModelDefinition

This id creates a new item (POST); sibling 328 (update-definition) updates the item's full definition payload (POST updateDefinition).

Choose fabric 328 when: an existing graph model's definition needs to be overwritten.
Choose this operation when: the graph model doesn't exist yet; a definition can also be supplied at creation time instead of afterward.
