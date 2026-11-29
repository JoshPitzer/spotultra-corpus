---
plane: Fabric
spotultra_id: "461"
operation_id: Items_UpdateMirroredDatabase
capability: mirroring/mirrored-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 461 — Items_UpdateMirroredDatabase

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists mirrored databases rather than modifying one.

Choose Fabric 457 when: the goal is to find which mirrored database needs updating.
Choose this operation when: the mirrored database is already identified and its display name or description needs to change.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates a NEW item rather than modifying an EXISTING one.

Choose Fabric 458 when: the mirrored database doesn't exist yet.
Choose this operation when: the mirrored database already exists and only its metadata needs to change.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes a mirrored database rather than modifying it.

Choose Fabric 459 when: the mirrored database should no longer exist.
Choose this operation when: the mirrored database should remain, with only its display name or description changed.

### Fabric 460 — Items_GetMirroredDatabase

This sibling reads a mirrored database's properties without changing them.

Choose Fabric 460 when: only the current values need to be checked, with no change intended.
Choose this operation when: the display name or description needs to actually be changed.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling retrieves the definition payload rather than updating basic metadata; the definition (mirroring pipeline parts and format) is a resource this operation's request body — limited to `displayName` and `description` — does not touch at all.

Choose Fabric 462 when: the mirroring pipeline's structured definition content needs to be read.
Choose this operation when: only the item's display name or description needs to change.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling replaces the definition payload rather than the basic metadata.

Choose Fabric 467 when: the mirroring pipeline's definition itself needs to be replaced.
Choose this operation when: only the item's display name or description needs to change, not its mirroring configuration.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads mirroring status, and doesn't change basic metadata.

Choose Fabric 463 when: the goal is to check whether mirroring is running, paused, or stopped.
Choose this operation when: the goal is to change the item's display name or description.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads per-table mirroring status, and doesn't change basic metadata.

Choose Fabric 464 when: table-level replication progress needs to be checked.
Choose this operation when: the item's display name or description needs to change.

### Fabric 465 — Mirroring_StartMirroring

This sibling starts mirroring — a lifecycle action rather than a metadata edit.

Choose Fabric 465 when: the mirroring process itself needs to start running.
Choose this operation when: only the item's display name or description needs to change.

### Fabric 466 — Mirroring_StopMirroring

This sibling stops mirroring — a lifecycle action rather than a metadata edit.

Choose Fabric 466 when: the mirroring process needs to stop running.
Choose this operation when: only the item's display name or description needs to change.
