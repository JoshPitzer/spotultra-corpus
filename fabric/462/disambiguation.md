---
plane: Fabric
spotultra_id: "462"
operation_id: Items_GetMirroredDatabaseDefinition
capability: mirroring/mirrored-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 462 — Items_GetMirroredDatabaseDefinition

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists mirrored databases rather than retrieving one's definition.

Choose Fabric 457 when: the mirrored database's ID isn't known yet and the workspace's items need enumerating.
Choose this operation when: the ID is known and the mirroring definition content itself is needed.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates a mirrored database rather than reading a definition.

Choose Fabric 458 when: no mirrored database exists yet and one needs to be created, definition included.
Choose this operation when: the mirrored database already exists and its current definition needs to be read.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes a mirrored database rather than reading it.

Choose Fabric 459 when: the item should be deleted.
Choose this operation when: the item's definition should be inspected, not the item removed.

### Fabric 460 — Items_GetMirroredDatabase

This sibling retrieves the item's basic properties/metadata rather than its full definition payload.

Choose Fabric 460 when: only the display name, description, OneLake path, or SQL endpoint details are needed.
Choose this operation when: the structured mirroring configuration itself needs to be read.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling writes changes to basic metadata rather than reading the definition.

Choose Fabric 461 when: the item's display name or description needs to change.
Choose this operation when: the goal is only to read the current mirroring definition, with no change intended.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling writes a NEW definition rather than reading the CURRENT one.

Choose Fabric 467 when: the mirroring definition needs to be replaced with new content.
Choose this operation when: the current definition needs to be read, not changed.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads runtime mirroring STATUS, not the static definition.

Choose Fabric 463 when: whether mirroring is currently running, paused, or stopped is the question.
Choose this operation when: the question is what the mirroring is configured to do, not its current runtime state.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads runtime per-table mirroring STATUS, not the static definition.

Choose Fabric 464 when: per-table replication progress is the question.
Choose this operation when: the structured configuration content itself is needed.

### Fabric 465 — Mirroring_StartMirroring

This sibling is a start-mirroring action, not a definition read.

Choose Fabric 465 when: the mirroring process needs to be started.
Choose this operation when: only reading the current definition is intended, with no action taken.

### Fabric 466 — Mirroring_StopMirroring

This sibling is a stop-mirroring action, not a definition read.

Choose Fabric 466 when: the mirroring process needs to be stopped.
Choose this operation when: only reading the current definition is intended, with no action taken.
