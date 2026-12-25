---
plane: Fabric
spotultra_id: "491"
operation_id: Items_DeleteMountedDataFactory
capability: data-factory/mounted-data-factory/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 491 — Items_DeleteMountedDataFactory

## Commonly confused with

### Fabric 489 — Items_ListMountedDataFactories

Sibling 489 reads back all mounted data factories in a workspace (GET), rather than removing one.

Choose Fabric 489 when: you want to see which mounted data factories exist before deciding which, if any, to remove.
Choose this operation when: you already know which mounted data factory to remove, by its ID.

### Fabric 490 — Items_CreateMountedDataFactory

Sibling 490 adds a brand new mounted data factory to the workspace (POST), the opposite effect of deleting one.

Choose Fabric 490 when: a new Azure Data Factory needs to be mounted into the workspace.
Choose this operation when: an existing mounted data factory needs to be removed.

### Fabric 492 — Items_GetMountedDataFactory

Sibling 492 retrieves the properties of one mounted data factory by its item ID (GET), leaving it untouched, rather than removing it.

Choose Fabric 492 when: you want to inspect a mounted data factory's current properties without changing anything.
Choose this operation when: the mounted data factory should be removed from the workspace.

### Fabric 493 — Items_UpdateMountedDataFactory

Sibling 493 changes the display name or description of an existing mounted data factory by its item ID (PATCH), rather than removing it.

Choose Fabric 493 when: a mounted data factory should stay in the workspace but have its display name or description changed.
Choose this operation when: the mounted data factory should be removed from the workspace entirely.

### Fabric 494 — Items_GetMountedDataFactoryDefinition

Sibling 494 retrieves the full public definition payload of a mounted data factory (POST getDefinition), leaving the item untouched, rather than removing it.

Choose Fabric 494 when: you want to read the underlying definition of a mounted data factory without deleting it.
Choose this operation when: the mounted data factory should be removed from the workspace.

### Fabric 495 — Items_UpdateMountedDataFactoryDefinition

Sibling 495 sends a definition to an existing mounted data factory (POST updateDefinition), rather than removing it.

Choose Fabric 495 when: an existing mounted data factory's stored definition needs to be sent again. In tests it did not change the mounted factory.
Choose this operation when: the mounted data factory should be removed from the workspace entirely.
