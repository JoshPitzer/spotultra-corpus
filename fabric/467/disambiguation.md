---
plane: Fabric
spotultra_id: "467"
operation_id: Items_UpdateMirroredDatabaseDefinition
capability: mirroring/mirrored-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 467 — Items_UpdateMirroredDatabaseDefinition

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists mirrored databases rather than updating a definition.

Choose Fabric 457 when: the mirrored database's ID isn't known yet.
Choose this operation when: the ID is known and its mirroring definition needs to be replaced.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates a new item rather than updating an existing one's definition.

Choose Fabric 458 when: the mirrored database doesn't exist yet.
Choose this operation when: the mirrored database already exists and only its definition needs replacing.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes a mirrored database rather than updating its definition.

Choose Fabric 459 when: the item should be removed entirely.
Choose this operation when: the item should remain, with a new definition applied.

### Fabric 460 — Items_GetMirroredDatabase

This sibling reads basic properties rather than replacing the definition.

Choose Fabric 460 when: only the item's name, description, or SQL endpoint details need checking.
Choose this operation when: the mirroring configuration itself needs to be replaced.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling writes changes to basic metadata rather than the full definition.

Choose Fabric 461 when: only the display name or description needs to change.
Choose this operation when: the mirroring configuration content itself needs to be replaced.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling reads the CURRENT definition without changing it.

Choose Fabric 462 when: the current definition needs to be inspected or exported, with no change intended.
Choose this operation when: the definition needs to actually be replaced with new content.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads runtime status, not the definition.

Choose Fabric 463 when: whether mirroring is currently running, paused, or stopped is the question.
Choose this operation when: the mirroring configuration itself needs to be replaced.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads runtime per-table status, not the definition.

Choose Fabric 464 when: table-level replication progress is the question.
Choose this operation when: the structured mirroring configuration needs to be replaced.

### Fabric 465 — Mirroring_StartMirroring

This sibling is a start-mirroring action, not a definition write.

Choose Fabric 465 when: mirroring needs to start running under its current configuration.
Choose this operation when: the configuration itself needs to change first.

### Fabric 466 — Mirroring_StopMirroring

This sibling is a stop-mirroring action, not a definition write.

Choose Fabric 466 when: the running mirroring process needs to stop.
Choose this operation when: the definition needs to be replaced, independent of whether mirroring is running.
