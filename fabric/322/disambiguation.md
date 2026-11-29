---
plane: Fabric
spotultra_id: "322"
operation_id: Items_GetGraphModel
capability: graph/graph-model/get
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 322 — Items_GetGraphModel

## Commonly confused with

### Fabric 319 — Items_ListGraphModels

This id retrieves a single item by id (GET); sibling 319 (list) lists all items of this type.

Choose fabric 319 when: you don't yet know which graph model you need, or want to see all of them.
Choose this operation when: you already know the graph model's ID and want its properties alone.

### Fabric 320 — Items_CreateGraphModel

This id retrieves a single item by id (GET); sibling 320 (create) creates a new item (POST).

Choose fabric 320 when: the graph model doesn't exist yet.
Choose this operation when: you want the properties of a graph model that already exists.

### Fabric 321 — Items_DeleteGraphModel

This id retrieves a single item by id (GET); sibling 321 (delete) deletes an item by id (DELETE).

Choose fabric 321 when: the graph model should be removed from the workspace.
Choose this operation when: you just want to read a graph model's properties, not remove it.

### Fabric 323 — Items_UpdateGraphModel

This id retrieves a single item by id (GET); sibling 323 (update) updates an existing item by id (PATCH).

Choose fabric 323 when: a graph model's display name or description needs to change.
Choose this operation when: you only want to read the current properties, not change them.

### Fabric 324 — Items_Execute_Query_(beta)

This id retrieves a single item by id (GET); sibling 324 (execute-query) executes a query against the graph model, preview (POST executeQuery?beta=true).

Choose fabric 324 when: you want to query the graph data inside the model.
Choose this operation when: you want the item's own properties — name, description, sensitivity label — not the data inside it.

### Fabric 325 — Items_GetGraphModelDefinition

This id retrieves a single item by id (GET); sibling 325 (get-definition) retrieves the item's full definition payload (POST getDefinition).

Choose fabric 325 when: you need the graph model's internal structure — node types, edge types, data sources.
Choose this operation when: you only need the item-level metadata, not the structural definition.

### Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

This id retrieves a single item by id (GET); sibling 326 (get-queryable-graph-type) retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true).

Choose fabric 326 when: you need the queryable schema (node and edge types) currently available for querying.
Choose this operation when: you only need the item's own properties, not its graph schema.

### Fabric 328 — Items_UpdateGraphModelDefinition

This id retrieves a single item by id (GET); sibling 328 (update-definition) updates the item's full definition payload (POST updateDefinition).

Choose fabric 328 when: the graph model's internal definition needs to be replaced.
Choose this operation when: you only want to read the item's current properties, not change its definition.
