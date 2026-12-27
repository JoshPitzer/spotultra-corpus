---
plane: Fabric
spotultra_id: "494"
operation_id: Items_GetMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 494 — Items_GetMountedDataFactoryDefinition

## Commonly confused with

### Fabric 489 — Items_ListMountedDataFactories

Sibling 489 returns the summary properties of every mounted data factory in a workspace (GET), not the full definition payload of one specific item.

Choose Fabric 489 when: only the summary list of mounted data factories in the workspace is needed.
Choose this operation when: the underlying data factory resource reference and definition contents of one specific mounted data factory are needed.

### Fabric 490 — Items_CreateMountedDataFactory

Sibling 490 creates a brand new mounted data factory (POST), rather than reading the definition of an existing one.

Choose Fabric 490 when: the mounted data factory item itself does not yet exist and needs to be created.
Choose this operation when: the underlying definition of an already-mounted data factory needs to be read back.

### Fabric 491 — Items_DeleteMountedDataFactory

Sibling 491 removes a mounted data factory by its item ID (DELETE), leaving nothing to read a definition from.

Choose Fabric 491 when: the mounted data factory should be removed from the workspace.
Choose this operation when: you want to read the underlying definition of a mounted data factory without deleting it.

### Fabric 492 — Items_GetMountedDataFactory

Sibling 492 returns only the summary properties (display name, description, folder, tags, sensitivity label) of a mounted data factory (GET), not its full definition payload.

Choose Fabric 492 when: only the summary properties are needed.
Choose this operation when: the underlying data factory resource reference and definition contents are needed.

### Fabric 493 — Items_UpdateMountedDataFactory

Sibling 493 changes the display name or description of a mounted data factory (PATCH), not its underlying definition, and does not return the definition.

Choose Fabric 493 when: only the display name or description needs to change.
Choose this operation when: the underlying data factory resource reference and definition contents are needed.

### Fabric 495 — Items_UpdateMountedDataFactoryDefinition

Sibling 495 sends a definition to a mounted data factory (POST updateDefinition) rather than reading it.

Choose Fabric 495 when: an existing mounted data factory's stored definition needs to be sent again. In tests it did not change the mounted factory.
Choose this operation when: the underlying definition of a mounted data factory needs to be read, not changed.
