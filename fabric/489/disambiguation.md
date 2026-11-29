---
plane: Fabric
spotultra_id: "489"
operation_id: Items_ListMountedDataFactories
capability: data-factory/mounted-data-factory/list
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 489 — Items_ListMountedDataFactories

## Commonly confused with

### Fabric 490 — Items_CreateMountedDataFactory

Sibling 490 creates a brand new mounted data factory item in the workspace (POST), rather than reading back items that already exist.

Choose Fabric 490 when: a new Azure Data Factory needs to be mounted into the workspace for the first time.
Choose this operation when: you only want to see the mounted data factories that already exist in the workspace.

### Fabric 491 — Items_DeleteMountedDataFactory

Sibling 491 removes one specific mounted data factory from the workspace by its item ID (DELETE), rather than returning a list.

Choose Fabric 491 when: a specific mounted data factory, already identified by ID, needs to be removed from the workspace.
Choose this operation when: you want to see the set of mounted data factories, not remove one.

### Fabric 492 — Items_GetMountedDataFactory

Sibling 492 retrieves the properties of a single, already-identified mounted data factory by its item ID (GET), rather than returning every item of this type.

Choose Fabric 492 when: you already know the mounted data factory's ID and want just its properties.
Choose this operation when: you don't yet know which mounted data factory you're after and need the full set for the workspace.

### Fabric 493 — Items_UpdateMountedDataFactory

Sibling 493 changes the display name or description of one specific mounted data factory by its item ID (PATCH), rather than reading a set of items.

Choose Fabric 493 when: a specific mounted data factory's display name or description needs to change.
Choose this operation when: you're reading the workspace's mounted data factories, not modifying one.

### Fabric 494 — Items_GetMountedDataFactoryDefinition

Sibling 494 retrieves the full public definition payload (the underlying Azure Data Factory resource reference) of one specific mounted data factory (POST getDefinition), rather than the summary properties of every item.

Choose Fabric 494 when: the underlying data factory resource reference and definition contents of one specific mounted data factory are needed.
Choose this operation when: only the summary list of mounted data factories in the workspace is needed.

### Fabric 495 — Items_UpdateMountedDataFactoryDefinition

Sibling 495 overwrites the full definition payload of one specific mounted data factory (POST updateDefinition), rather than reading a set of items.

Choose Fabric 495 when: the underlying data factory resource reference of one specific mounted data factory needs to be replaced.
Choose this operation when: you're reading the workspace's mounted data factories, not overwriting one's definition.
