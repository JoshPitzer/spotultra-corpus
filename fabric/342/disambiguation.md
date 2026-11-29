---
plane: Fabric
spotultra_id: "342"
operation_id: Items_UpdateGraphQuerySetDefinition
capability: graph/graph-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 342 — Items_UpdateGraphQuerySetDefinition

## Commonly confused with

### Fabric 336 — Items_ListGraphQuerySets

Fabric 336 returns item-level properties for every graph queryset in a workspace without changing anything; this operation overwrites the query and graph definition of one specific graph queryset.

Choose Fabric 336 when: you want to see all the graph querysets that exist in a workspace.
Choose this operation when: you want to overwrite the full query and graph definition contents of an existing graph queryset.

### Fabric 337 — Items_CreateGraphQuerySet

Fabric 337 brings a new graph queryset into existence; this operation instead replaces the definition content of one that already exists.

Choose Fabric 337 when: you want to add a brand-new graph queryset to a workspace.
Choose this operation when: you want to overwrite the full query and graph definition contents of an existing graph queryset.

### Fabric 338 — Items_DeleteGraphQuerySet

Fabric 338 removes a graph queryset entirely; this operation keeps the item in place and replaces only its definition content.

Choose Fabric 338 when: you want to permanently or soft-delete one specific graph queryset from a workspace.
Choose this operation when: you want to overwrite the full query and graph definition contents of an existing graph queryset, not remove the item.

### Fabric 339 — Items_GetGraphQuerySet

Fabric 339 reads a graph queryset's item-level properties without changing them; this operation writes a new definition, replacing the query content.

Choose Fabric 339 when: you already know which graph queryset you want and need to read its current properties, not replace its content.
Choose this operation when: you want to overwrite the full query and graph definition contents of an existing graph queryset.

### Fabric 340 — Items_UpdateGraphQuerySet

Fabric 340 changes only item-level metadata, such as display name or description; this operation instead replaces the query and graph definition content.

Choose Fabric 340 when: you want to change the display name or description of a graph queryset, not its query content.
Choose this operation when: you want to overwrite the full query and graph definition contents of an existing graph queryset.

### Fabric 341 — Items_GetGraphQuerySetDefinition

Fabric 341 reads the current definition of a graph queryset without changing it; this operation overwrites that definition with a new one.

Choose Fabric 341 when: you need to read the full query and graph definition contents of a graph queryset, not replace them.
Choose this operation when: you want to overwrite the full query and graph definition contents of an existing graph queryset.
