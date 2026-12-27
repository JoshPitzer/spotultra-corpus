---
plane: Fabric
spotultra_id: "495"
operation_id: Items_UpdateMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 495 — Items_UpdateMountedDataFactoryDefinition

## Commonly confused with

### Fabric 489 — Items_ListMountedDataFactories

Sibling 489 returns the summary properties of every mounted data factory in a workspace (GET), rather than sending one item's definition.

Choose Fabric 489 when: only the summary list of mounted data factories in the workspace is needed.
Choose this operation when: the stored definition of a mounted data factory needs to be sent again, for example with a `.platform` file.

### Fabric 490 — Items_CreateMountedDataFactory

Sibling 490 creates a brand new mounted data factory (POST), rather than sending a definition to one that already exists.

Choose Fabric 490 when: the mounted data factory does not exist yet and needs to be created for the first time.
Choose this operation when: an already-mounted data factory's definition needs to be sent again. In tests another factory was refused.

### Fabric 491 — Items_DeleteMountedDataFactory

Sibling 491 removes a mounted data factory by its item ID (DELETE), rather than sending its definition.

Choose Fabric 491 when: the mounted data factory should be removed from the workspace entirely.
Choose this operation when: a mounted data factory should stay in the workspace, mounted to the same factory.

### Fabric 492 — Items_GetMountedDataFactory

Sibling 492 only reads a mounted data factory's summary properties (GET), without changing its definition.

Choose Fabric 492 when: you only need to read the mounted data factory's current properties.
Choose this operation when: the stored definition of a mounted data factory needs to be sent again, for example with a `.platform` file.

### Fabric 493 — Items_UpdateMountedDataFactory

Sibling 493 changes only the display name or description of a mounted data factory (PATCH), not its underlying definition.

Choose Fabric 493 when: only the display name or description of a mounted data factory needs to change.
Choose this operation when: the stored definition of a mounted data factory needs to be sent again, for example with a `.platform` file.

### Fabric 494 — Items_GetMountedDataFactoryDefinition

Sibling 494 retrieves the current definition of a mounted data factory (POST getDefinition) rather than sending one.

Choose Fabric 494 when: the underlying definition of a mounted data factory needs to be read, not changed.
Choose this operation when: the stored definition of a mounted data factory needs to be sent again, for example with a `.platform` file.
