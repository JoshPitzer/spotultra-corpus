---
plane: Fabric
spotultra_id: "341"
operation_id: Items_GetGraphQuerySetDefinition
capability: graph/graph-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 341 — Items_GetGraphQuerySetDefinition

## Commonly confused with

### Fabric 336 — Items_ListGraphQuerySets

Fabric 336 returns item-level properties for every graph queryset in a workspace; this operation returns the full query and graph definition payload of just one graph queryset.

Choose Fabric 336 when: you want the list of graph querysets and their basic properties, not the full definition contents of any one of them.
Choose this operation when: you need the full query and graph definition contents of a graph queryset, not just its properties.

### Fabric 337 — Items_CreateGraphQuerySet

Fabric 337 brings a new graph queryset into existence, optionally seeded with a definition; this operation retrieves the definition of a graph queryset that already exists.

Choose Fabric 337 when: you want to add a brand-new graph queryset to a workspace.
Choose this operation when: you need the full query and graph definition contents of a graph queryset that already exists.

### Fabric 338 — Items_DeleteGraphQuerySet

Fabric 338 removes a graph queryset, definition included; this operation only reads the definition without removing anything.

Choose Fabric 338 when: you want to permanently or soft-delete one specific graph queryset from a workspace.
Choose this operation when: you need the full query and graph definition contents of a graph queryset.

### Fabric 339 — Items_GetGraphQuerySet

Fabric 339 returns only item-level properties, such as name and description, not the query content; this operation returns the full query and graph definition payload.

Choose Fabric 339 when: you need a graph queryset's basic properties, not its full definition contents.
Choose this operation when: you need the full query and graph definition contents of a graph queryset, not just its properties.

### Fabric 340 — Items_UpdateGraphQuerySet

Fabric 340 changes only item-level metadata, such as display name or description; this operation reads the query and graph definition content instead.

Choose Fabric 340 when: you want to change the display name or description of a graph queryset, not read its query content.
Choose this operation when: you need the full query and graph definition contents of a graph queryset.

### Fabric 342 — Items_UpdateGraphQuerySetDefinition

Fabric 342 overwrites the definition payload of a graph queryset; this operation only reads the current definition without changing it.

Choose Fabric 342 when: you want to overwrite the full query and graph definition contents of an existing graph queryset.
Choose this operation when: you need to read the full query and graph definition contents of a graph queryset, not replace them.
