---
plane: Fabric
spotultra_id: "492"
operation_id: Items_GetMountedDataFactory
capability: data-factory/mounted-data-factory/get
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 492 — Items_GetMountedDataFactory

## Commonly confused with

### Fabric 489 — Items_ListMountedDataFactories

Sibling 489 returns every mounted data factory in a workspace (GET), rather than one item by ID.

Choose Fabric 489 when: you don't yet know which mounted data factory you want and need the full set for the workspace.
Choose this operation when: you already know the mounted data factory's item ID and want just its properties.

### Fabric 490 — Items_CreateMountedDataFactory

Sibling 490 creates a brand new mounted data factory (POST), rather than reading an existing one.

Choose Fabric 490 when: a new Azure Data Factory needs to be mounted into the workspace.
Choose this operation when: the mounted data factory already exists and you want to read its properties.

### Fabric 491 — Items_DeleteMountedDataFactory

Sibling 491 removes a mounted data factory by its item ID (DELETE), rather than reading its properties.

Choose Fabric 491 when: the mounted data factory should be removed from the workspace.
Choose this operation when: you want to inspect a mounted data factory's current properties without changing anything.

### Fabric 493 — Items_UpdateMountedDataFactory

Sibling 493 changes the display name or description of a mounted data factory by its item ID (PATCH), rather than only reading it.

Choose Fabric 493 when: a mounted data factory's display name or description needs to change.
Choose this operation when: you only need to read the current properties, not change them.

### Fabric 494 — Items_GetMountedDataFactoryDefinition

Sibling 494 retrieves the full public definition payload — the underlying Azure Data Factory resource reference — of a mounted data factory (POST getDefinition), rather than its summary properties.

Choose Fabric 494 when: the underlying data factory resource reference and definition contents are needed.
Choose this operation when: only the summary properties (display name, description, folder, tags, sensitivity label) are needed.

### Fabric 495 — Items_UpdateMountedDataFactoryDefinition

Sibling 495 sends a definition to a mounted data factory (POST updateDefinition), rather than reading its properties.

Choose Fabric 495 when: an existing mounted data factory's stored definition needs to be sent again. In tests it did not change the mounted factory.
Choose this operation when: you only need to read the mounted data factory's current properties.
