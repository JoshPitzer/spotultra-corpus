---
plane: Fabric
spotultra_id: "340"
operation_id: Items_UpdateGraphQuerySet
capability: graph/graph-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 340 — Items_UpdateGraphQuerySet

## Commonly confused with

### Fabric 336 — Items_ListGraphQuerySets

Fabric 336 returns every graph queryset in a workspace without changing any of them; this operation instead changes the display name or description of one specific graph queryset.

Choose Fabric 336 when: you want to see all the graph querysets that exist in a workspace.
Choose this operation when: you want to change the display name or description of a graph queryset that already exists.

### Fabric 337 — Items_CreateGraphQuerySet

Fabric 337 brings a new graph queryset into existence; this operation instead edits the metadata of one that already exists.

Choose Fabric 337 when: you want to add a brand-new graph queryset to a workspace.
Choose this operation when: you want to change the display name or description of a graph queryset that already exists.

### Fabric 338 — Items_DeleteGraphQuerySet

Fabric 338 removes a graph queryset entirely; this operation instead keeps the item in place and only changes its display name or description.

Choose Fabric 338 when: you want to permanently or soft-delete one specific graph queryset from a workspace.
Choose this operation when: you want to change the display name or description of a graph queryset that already exists, not remove it.

### Fabric 339 — Items_GetGraphQuerySet

Fabric 339 reads a graph queryset's current properties without changing them; this operation writes new values for its display name or description.

Choose Fabric 339 when: you already know which graph queryset you want and need to read its current properties, not change them.
Choose this operation when: you want to change the display name or description of a graph queryset that already exists.

### Fabric 341 — Items_GetGraphQuerySetDefinition

Fabric 341 retrieves the full query and graph definition payload of a graph queryset; this operation changes only item-level metadata, not the query or graph content.

Choose Fabric 341 when: you need the full query and graph definition contents of a graph queryset.
Choose this operation when: you want to change the display name or description of a graph queryset, not its query content.

### Fabric 342 — Items_UpdateGraphQuerySetDefinition

Fabric 342 overwrites the full query and graph definition payload of a graph queryset; this operation instead changes only its display name or description, leaving the query content untouched.

Choose Fabric 342 when: you want to overwrite the full query and graph definition contents of an existing graph queryset.
Choose this operation when: you want to change the display name or description of a graph queryset, not replace its query content.
