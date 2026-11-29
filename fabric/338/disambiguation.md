---
plane: Fabric
spotultra_id: "338"
operation_id: Items_DeleteGraphQuerySet
capability: graph/graph-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 338 — Items_DeleteGraphQuerySet

## Commonly confused with

### Fabric 336 — Items_ListGraphQuerySets

Fabric 336 lists the graph querysets that exist in a workspace; this operation instead removes one specific graph queryset by ID.

Choose Fabric 336 when: you want to see all the graph querysets that exist in a workspace.
Choose this operation when: you want to permanently or soft-delete one specific graph queryset from a workspace.

### Fabric 337 — Items_CreateGraphQuerySet

Fabric 337 adds a brand-new graph queryset to a workspace; this operation instead removes an existing one.

Choose Fabric 337 when: you want to add a brand-new graph queryset to a workspace.
Choose this operation when: you want to permanently or soft-delete one specific graph queryset from a workspace.

### Fabric 339 — Items_GetGraphQuerySet

Fabric 339 reads the current properties of a graph queryset without changing anything; this operation removes the graph queryset entirely.

Choose Fabric 339 when: you already know which graph queryset you want and need to read its current properties.
Choose this operation when: you want to permanently or soft-delete one specific graph queryset from a workspace.

### Fabric 340 — Items_UpdateGraphQuerySet

Fabric 340 changes the display name or description of a graph queryset while keeping it in place; this operation removes the graph queryset altogether.

Choose Fabric 340 when: you want to change the display name or description of a graph queryset that already exists.
Choose this operation when: you want to permanently or soft-delete one specific graph queryset from a workspace.

### Fabric 341 — Items_GetGraphQuerySetDefinition

Fabric 341 retrieves the full query and graph definition payload of a graph queryset without removing it; this operation removes the graph queryset entirely, definition included.

Choose Fabric 341 when: you need the full query and graph definition contents of a graph queryset.
Choose this operation when: you want to permanently or soft-delete one specific graph queryset from a workspace.

### Fabric 342 — Items_UpdateGraphQuerySetDefinition

Fabric 342 overwrites the query and graph definition payload of a graph queryset while keeping the item itself in place; this operation removes the graph queryset altogether.

Choose Fabric 342 when: you want to overwrite the full query and graph definition contents of an existing graph queryset.
Choose this operation when: you want to permanently or soft-delete one specific graph queryset from a workspace.
