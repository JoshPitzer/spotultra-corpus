---
plane: Fabric
spotultra_id: "459"
operation_id: Items_DeleteMirroredDatabase
capability: mirroring/mirrored-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 459 — Items_DeleteMirroredDatabase

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists mirrored databases rather than deleting one.

Choose Fabric 457 when: the goal is to see what mirrored databases exist, perhaps to find the one to delete.
Choose this operation when: a specific mirrored database's ID is known and it needs to be removed.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates a mirrored database — the inverse of delete.

Choose Fabric 458 when: a new mirrored database needs to be brought into existence.
Choose this operation when: an existing mirrored database needs to be removed.

### Fabric 460 — Items_GetMirroredDatabase

This sibling reads a mirrored database's properties without deleting it.

Choose Fabric 460 when: the goal is only to inspect a mirrored database's current properties.
Choose this operation when: the mirrored database should be removed, not merely inspected.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling modifies a mirrored database's metadata in place rather than removing it.

Choose Fabric 461 when: the mirrored database should keep existing but with a changed display name or description.
Choose this operation when: the mirrored database itself should no longer exist.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling retrieves a mirrored database's definition rather than deleting it.

Choose Fabric 462 when: the current mirroring definition needs to be read.
Choose this operation when: the item should be removed entirely, not read.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling replaces a mirrored database's definition rather than deleting it.

Choose Fabric 467 when: the mirroring configuration needs to change but the item should remain.
Choose this operation when: the item itself should be removed.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads the status of an item rather than deleting it.

Choose Fabric 463 when: whether the mirroring is currently running, paused, or stopped needs to be checked.
Choose this operation when: the item should be permanently or soft-deleted, regardless of its current status.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads table status rather than deleting.

Choose Fabric 464 when: per-table replication progress needs to be checked before deciding what to do with the item.
Choose this operation when: the decision has already been made to remove the item.

### Fabric 465 — Mirroring_StartMirroring

This sibling starts mirroring on the item rather than deleting it.

Choose Fabric 465 when: the mirrored database should keep running and its replication needs to start.
Choose this operation when: the mirrored database item should be removed from the workspace.

### Fabric 466 — Mirroring_StopMirroring

This sibling stops mirroring rather than deleting the item.

Choose Fabric 466 when: replication should pause but the item itself should remain in the workspace.
Choose this operation when: the item itself should be removed, not just paused.
