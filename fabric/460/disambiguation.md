---
plane: Fabric
spotultra_id: "460"
operation_id: Items_GetMirroredDatabase
capability: mirroring/mirrored-database/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 460 — Items_GetMirroredDatabase

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists ALL mirrored databases in a workspace rather than retrieving ONE.

Choose Fabric 457 when: the mirrored database's ID is not yet known and the full set needs enumerating.
Choose this operation when: the ID is already known and only that one item's properties are needed.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates a mirrored database rather than retrieving one.

Choose Fabric 458 when: the mirrored database does not exist yet.
Choose this operation when: the mirrored database already exists and its properties need reading.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes a mirrored database rather than reading it.

Choose Fabric 459 when: the mirrored database should be permanently or soft-deleted.
Choose this operation when: the item should be inspected, not removed.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling modifies a mirrored database's metadata rather than only reading it.

Choose Fabric 461 when: the display name or description needs to change.
Choose this operation when: no change is intended — only reading current properties.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling retrieves the DEFINITION payload specifically, a different, more detailed resource than this operation's basic properties.

Choose Fabric 462 when: the mirroring pipeline's structured definition content is needed.
Choose this operation when: only the item's basic metadata and properties block are needed.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling writes changes to the definition rather than reading basic properties.

Choose Fabric 467 when: the mirroring definition itself needs to be replaced.
Choose this operation when: only a read of the current basic properties is needed.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads the item's MIRRORING STATUS specifically, a different resource than this operation's basic properties.

Choose Fabric 463 when: whether mirroring is currently running, paused, or stopped is the question.
Choose this operation when: the question is about the item's name, description, folder, or SQL endpoint properties.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads per-table mirroring status, a different resource.

Choose Fabric 464 when: table-by-table replication progress is needed.
Choose this operation when: only the item's basic properties are needed, not per-table status.

### Fabric 465 — Mirroring_StartMirroring

This sibling starts mirroring, an action rather than a read of basic properties.

Choose Fabric 465 when: the mirroring process itself needs to be started.
Choose this operation when: no action is intended — only reading the item's current properties.

### Fabric 466 — Mirroring_StopMirroring

This sibling stops mirroring, an action rather than a read.

Choose Fabric 466 when: the mirroring process needs to be stopped.
Choose this operation when: only reading the item's properties is needed, with no change intended.
