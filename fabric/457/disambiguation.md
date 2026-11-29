---
plane: Fabric
spotultra_id: "457"
operation_id: Items_ListMirroredDatabases
capability: mirroring/mirrored-database/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 457 — Items_ListMirroredDatabases

## Commonly confused with

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates a new mirrored database rather than listing existing ones.

Choose Fabric 458 when: a new mirrored database needs to be provisioned in the workspace.
Choose this operation when: the goal is to see what mirrored databases already exist.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes an existing mirrored database rather than listing them.

Choose Fabric 459 when: a specific mirrored database needs to be deleted.
Choose this operation when: the goal is to enumerate mirrored databases, not remove one.

### Fabric 460 — Items_GetMirroredDatabase

This sibling retrieves one specific mirrored database's properties rather than listing all of them.

Choose Fabric 460 when: the mirrored database's ID is already known and only its own properties are needed.
Choose this operation when: the full set of mirrored databases in the workspace needs to be enumerated.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling updates an item's metadata rather than listing.

Choose Fabric 461 when: an existing mirrored database's display name or description needs to change.
Choose this operation when: no change is intended — only a listing of what exists.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling retrieves one item's full mirroring definition payload rather than the basic list.

Choose Fabric 462 when: the detailed pipeline/definition content of one specific mirrored database is needed.
Choose this operation when: only the basic inventory of mirrored databases is needed, not their definitions.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling replaces an item's full definition rather than listing.

Choose Fabric 467 when: a mirrored database's definition needs to be overwritten.
Choose this operation when: no definition change is intended — only enumeration of existing items.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads the current overall mirroring status of one item rather than listing all items.

Choose Fabric 463 when: whether one specific mirrored database is running, paused, or stopped needs to be known.
Choose this operation when: the goal is to find which mirrored databases exist, not their runtime status.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads per-table mirroring status of one item rather than listing all items.

Choose Fabric 464 when: table-by-table replication progress for one mirrored database is needed.
Choose this operation when: only the inventory of mirrored databases is needed.

### Fabric 465 — Mirroring_StartMirroring

This sibling starts the mirroring process for one item rather than listing all items.

Choose Fabric 465 when: a specific mirrored database's replication needs to be started.
Choose this operation when: the goal is to find out what mirrored databases exist, not to start anything.

### Fabric 466 — Mirroring_StopMirroring

This sibling stops the mirroring process for one item rather than listing all items.

Choose Fabric 466 when: a specific mirrored database's replication needs to be stopped.
Choose this operation when: the goal is only to enumerate mirrored databases, not to stop anything.
