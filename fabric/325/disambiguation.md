---
plane: Fabric
spotultra_id: "325"
operation_id: Items_GetGraphModelDefinition
capability: graph/graph-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 325 — Items_GetGraphModelDefinition

## Commonly confused with

### Fabric 319 — Items_ListGraphModels

This id retrieves the item's full definition payload (POST getDefinition); sibling 319 (list) lists all items of this type.

Choose fabric 319 when: you only need the item-level properties of the graph models in a workspace, not their internal definitions.
Choose this operation when: you need the full internal definition (node types, edge types, data sources) of one specific graph model.

### Fabric 320 — Items_CreateGraphModel

This id retrieves the item's full definition payload (POST getDefinition); sibling 320 (create) creates a new item (POST).

Choose fabric 320 when: you're bringing a new graph model into existence, optionally with a definition supplied at creation time.
Choose this operation when: you want to read the definition of a graph model that already exists.

### Fabric 321 — Items_DeleteGraphModel

This id retrieves the item's full definition payload (POST getDefinition); sibling 321 (delete) deletes an item by id (DELETE).

Choose fabric 321 when: the graph model needs to be removed entirely, definition included.
Choose this operation when: you want to read a graph model's structure, not remove it.

### Fabric 322 — Items_GetGraphModel

This id retrieves the item's full definition payload (POST getDefinition); sibling 322 (get) retrieves a single item by id (GET).

Choose fabric 322 when: you only need the item-level metadata, not the structural definition.
Choose this operation when: you need the graph model's internal structure — node types, edge types, data sources.

### Fabric 323 — Items_UpdateGraphModel

This id retrieves the item's full definition payload (POST getDefinition); sibling 323 (update) updates an existing item by id (PATCH).

Choose fabric 323 when: you only need to change the item's display name or description, not its structure.
Choose this operation when: you need to read the graph model's internal structure.

### Fabric 324 — Items_Execute_Query_(beta)

This id retrieves the item's full definition payload (POST getDefinition); sibling 324 (execute-query) executes a query against the graph model, preview (POST executeQuery?beta=true).

Choose fabric 324 when: you want to query and retrieve the actual graph data.
Choose this operation when: you need the definition that describes how the graph is structured (node types, edge types, data sources), not the data itself.

### Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

This id retrieves the item's full definition payload (POST getDefinition); sibling 326 (get-queryable-graph-type) retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true).

Choose fabric 326 when: you want the currently queryable node and edge type schema, in the schema shape used for writing queries.
Choose this operation when: you want the full authored definition — including data sources and styling — in its CI/CD-oriented part format.

### Fabric 328 — Items_UpdateGraphModelDefinition

This id retrieves the item's full definition payload (POST getDefinition); sibling 328 (update-definition) updates the item's full definition payload (POST updateDefinition).

Choose fabric 328 when: the graph model's definition needs to be replaced.
Choose this operation when: you want to read the current definition, not change it.
