---
plane: Fabric
spotultra_id: "337"
operation_id: Items_CreateGraphQuerySet
capability: graph/graph-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 337 — Items_CreateGraphQuerySet

## Commonly confused with

### Fabric 336 — Items_ListGraphQuerySets

Fabric 336 lists the graph querysets that already exist in a workspace; this operation instead adds a brand-new one.

Choose Fabric 336 when: you want to see all the graph querysets that already exist in a workspace.
Choose this operation when: you want to add a brand-new graph queryset to a workspace.

### Fabric 338 — Items_DeleteGraphQuerySet

Fabric 338 removes an existing graph queryset by ID; this operation instead brings a new one into existence.

Choose Fabric 338 when: you want to permanently or soft-delete one specific graph queryset from a workspace.
Choose this operation when: you want to add a brand-new graph queryset to a workspace.

### Fabric 339 — Items_GetGraphQuerySet

Fabric 339 reads the properties of a graph queryset that already exists; this operation instead creates one that doesn't yet exist.

Choose Fabric 339 when: you already know which graph queryset you want and need to read its current properties.
Choose this operation when: you want to add a brand-new graph queryset to a workspace.

### Fabric 340 — Items_UpdateGraphQuerySet

Fabric 340 changes the display name or description of a graph queryset that already exists; this operation instead brings a new graph queryset into existence.

Choose Fabric 340 when: you want to change the display name or description of a graph queryset that already exists.
Choose this operation when: you want to add a brand-new graph queryset to a workspace.

### Fabric 341 — Items_GetGraphQuerySetDefinition

Fabric 341 retrieves the full query and graph definition payload of a graph queryset that already exists; this operation instead creates the graph queryset itself, optionally seeding it with a definition at creation time.

Choose Fabric 341 when: you need the full query and graph definition contents of a graph queryset that already exists.
Choose this operation when: you want to add a brand-new graph queryset to a workspace, optionally with its definition supplied up front.

### Fabric 342 — Items_UpdateGraphQuerySetDefinition

Fabric 342 overwrites the full query and graph definition payload of a graph queryset that already exists; this operation instead brings the graph queryset itself into existence.

Choose Fabric 342 when: you want to overwrite the full query and graph definition contents of an existing graph queryset.
Choose this operation when: you want to add a brand-new graph queryset to a workspace.
