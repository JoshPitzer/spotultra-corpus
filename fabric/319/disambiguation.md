---
plane: Fabric
spotultra_id: "319"
operation_id: Items_ListGraphModels
capability: graph/graph-model/list
method: GET
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 319 — Items_ListGraphModels

## Commonly confused with

### Fabric 320 — Items_CreateGraphModel

This id lists all items of this type; sibling 320 (create) creates a new item (POST).

Choose fabric 320 when: a new graph model needs to be created in the workspace.
Choose this operation when: you want to see the graph models that already exist.

### Fabric 321 — Items_DeleteGraphModel

This id lists all items of this type; sibling 321 (delete) deletes an item by id (DELETE).

Choose fabric 321 when: a specific, already-identified graph model needs to be removed.
Choose this operation when: you want to see which graph models exist, not remove any of them.

### Fabric 322 — Items_GetGraphModel

This id lists all items of this type; sibling 322 (get) retrieves a single item by id (GET).

Choose fabric 322 when: you already know the graph model's ID and want its properties alone.
Choose this operation when: you don't yet know which graph model you need, or want to see all of them.

### Fabric 323 — Items_UpdateGraphModel

This id lists all items of this type; sibling 323 (update) updates an existing item by id (PATCH).

Choose fabric 323 when: a specific graph model's display name or description needs to change.
Choose this operation when: you're surveying what exists rather than changing anything.

### Fabric 324 — Items_Execute_Query_(beta)

This id lists all items of this type; sibling 324 (execute-query) executes a query against the graph model, preview (POST executeQuery?beta=true).

Choose fabric 324 when: you want to query the data inside a specific, already-identified graph model.
Choose this operation when: you want to see which graph models exist, not query the data inside one.

### Fabric 325 — Items_GetGraphModelDefinition

This id lists all items of this type; sibling 325 (get-definition) retrieves the item's full definition payload (POST getDefinition).

Choose fabric 325 when: you need the full internal definition (node types, edge types, data sources) of one specific graph model.
Choose this operation when: you only need the item-level properties of the graph models in a workspace, not their internal definitions.

### Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

This id lists all items of this type; sibling 326 (get-queryable-graph-type) retrieves the queryable graph type for a graph model, preview (GET getQueryableGraphType?beta=true).

Choose fabric 326 when: you need the node and edge type schema of one specific, already-identified graph model.
Choose this operation when: you're identifying which graph models exist rather than inspecting one's schema.

### Fabric 328 — Items_UpdateGraphModelDefinition

This id lists all items of this type; sibling 328 (update-definition) updates the item's full definition payload (POST updateDefinition).

Choose fabric 328 when: a specific graph model's internal definition needs to be overwritten.
Choose this operation when: you're surveying what graph models exist rather than changing any of their definitions.
