---
plane: Fabric
spotultra_id: "339"
operation_id: Items_GetGraphQuerySet
capability: graph/graph-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 339 — Items_GetGraphQuerySet

## Commonly confused with

### Fabric 336 — Items_ListGraphQuerySets

Fabric 336 returns every graph queryset in a workspace; this operation instead returns just the one graph queryset whose ID you already know.

Choose Fabric 336 when: you don't yet know which graph queryset you need and want to see the whole set first.
Choose this operation when: you already know which graph queryset you want and need to read its current properties.

### Fabric 337 — Items_CreateGraphQuerySet

Fabric 337 brings a new graph queryset into existence; this operation only reads the current properties of one that already exists.

Choose Fabric 337 when: you want to add a brand-new graph queryset to a workspace.
Choose this operation when: you already know which graph queryset you want and need to read its current properties.

### Fabric 338 — Items_DeleteGraphQuerySet

Fabric 338 removes a graph queryset entirely; this operation only reads its properties without changing anything.

Choose Fabric 338 when: you want to permanently or soft-delete one specific graph queryset from a workspace.
Choose this operation when: you already know which graph queryset you want and need to read its current properties.

### Fabric 340 — Items_UpdateGraphQuerySet

Fabric 340 changes the display name or description of a graph queryset; this operation only reads its current properties without changing them.

Choose Fabric 340 when: you want to change the display name or description of a graph queryset that already exists.
Choose this operation when: you already know which graph queryset you want and need to read its current properties, not change them.

### Fabric 341 — Items_GetGraphQuerySetDefinition

Fabric 341 returns the full query and graph definition payload of a graph queryset; this operation returns only its item-level properties, such as name and description, not its query content.

Choose Fabric 341 when: you need the full query and graph definition contents of a graph queryset, not just its properties.
Choose this operation when: you need a graph queryset's basic properties, not its full definition contents.

### Fabric 342 — Items_UpdateGraphQuerySetDefinition

Fabric 342 overwrites the full query and graph definition payload of a graph queryset; this operation only reads item-level properties without changing anything.

Choose Fabric 342 when: you want to overwrite the full query and graph definition contents of an existing graph queryset.
Choose this operation when: you already know which graph queryset you want and need to read its current properties, not change them.
