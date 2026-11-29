---
plane: Fabric
spotultra_id: "336"
operation_id: Items_ListGraphQuerySets
capability: graph/graph-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 336 — Items_ListGraphQuerySets

## Commonly confused with

### Fabric 337 — Items_CreateGraphQuerySet

Fabric 337 adds a brand-new graph queryset to a workspace; this operation only reads the graph querysets that already exist.

Choose Fabric 337 when: you want to add a brand-new graph queryset to a workspace.
Choose this operation when: you want to see all the graph querysets that already exist in a workspace, not create one.

### Fabric 338 — Items_DeleteGraphQuerySet

Fabric 338 permanently or soft-deletes one specific graph queryset identified by ID; this operation only lists what exists, without removing anything.

Choose Fabric 338 when: you want to permanently or soft-delete one specific graph queryset from a workspace.
Choose this operation when: you want to see the full set of graph querysets in a workspace, not remove any of them.

### Fabric 339 — Items_GetGraphQuerySet

Fabric 339 returns the properties of one graph queryset you already know the ID of; this operation returns every graph queryset in the workspace when you don't yet know which one you need.

Choose Fabric 339 when: you already know which graph queryset you want and need to read its current properties.
Choose this operation when: you don't yet know which graph queryset you need and want to see the whole set first.

### Fabric 340 — Items_UpdateGraphQuerySet

Fabric 340 changes the display name or description of one existing graph queryset; this operation only reads the current set of graph querysets without changing any of them.

Choose Fabric 340 when: you want to change the display name or description of a graph queryset that already exists.
Choose this operation when: you want to see the graph querysets that exist, not change any of their properties.

### Fabric 341 — Items_GetGraphQuerySetDefinition

Fabric 341 retrieves the full query and graph definition payload of one specific graph queryset; this operation returns only item-level properties (name, description, and similar) for every graph queryset in the workspace.

Choose Fabric 341 when: you need the full query and graph definition contents of a graph queryset, not just its properties.
Choose this operation when: you want the list of graph querysets and their basic properties, not the full definition contents of any one of them.

### Fabric 342 — Items_UpdateGraphQuerySetDefinition

Fabric 342 overwrites the full query and graph definition payload of one specific graph queryset; this operation only reads the existing graph querysets and changes nothing.

Choose Fabric 342 when: you want to overwrite the full query and graph definition contents of an existing graph queryset.
Choose this operation when: you want to see the graph querysets in a workspace, not replace the contents of any of them.
