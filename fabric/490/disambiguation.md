---
plane: Fabric
spotultra_id: "490"
operation_id: Items_CreateMountedDataFactory
capability: data-factory/mounted-data-factory/create
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 490 — Items_CreateMountedDataFactory

## Commonly confused with

### Fabric 489 — Items_ListMountedDataFactories

Sibling 489 reads back all mounted data factories already in the workspace (GET), rather than creating a new one.

Choose Fabric 489 when: you want to see the mounted data factories that already exist in the workspace.
Choose this operation when: a new Azure Data Factory needs to be mounted into the workspace for the first time.

### Fabric 491 — Items_DeleteMountedDataFactory

Sibling 491 removes an existing mounted data factory by its item ID (DELETE), the opposite effect of creating one.

Choose Fabric 491 when: an existing mounted data factory needs to be removed from the workspace.
Choose this operation when: a new mounted data factory needs to be added to the workspace.

### Fabric 492 — Items_GetMountedDataFactory

Sibling 492 retrieves the properties of one already-existing mounted data factory by its item ID (GET), rather than creating a new item.

Choose Fabric 492 when: you already have a mounted data factory and want to read its current properties.
Choose this operation when: the mounted data factory does not yet exist in the workspace and needs to be created.

### Fabric 493 — Items_UpdateMountedDataFactory

Sibling 493 changes the display name or description of an existing mounted data factory by its item ID (PATCH), rather than creating a new one.

Choose Fabric 493 when: an existing mounted data factory's display name or description needs to change.
Choose this operation when: no mounted data factory exists yet for this Azure Data Factory and one must be created.

### Fabric 494 — Items_GetMountedDataFactoryDefinition

Sibling 494 retrieves the full public definition payload of an existing mounted data factory (POST getDefinition), rather than creating a new item.

Choose Fabric 494 when: the underlying definition of an already-mounted data factory needs to be read back.
Choose this operation when: the mounted data factory item itself does not yet exist and needs to be created.

### Fabric 495 — Items_UpdateMountedDataFactoryDefinition

Sibling 495 sends a definition to an existing mounted data factory (POST updateDefinition), rather than creating a new item.

Choose Fabric 495 when: an existing mounted data factory's stored definition needs to be sent again. In tests it did not change the mounted factory.
Choose this operation when: the mounted data factory does not exist yet and needs to be created for the first time.
