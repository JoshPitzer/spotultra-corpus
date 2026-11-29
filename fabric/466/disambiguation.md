---
plane: Fabric
spotultra_id: "466"
operation_id: Mirroring_StopMirroring
capability: mirroring/mirrored-database/stop-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 466 — Mirroring_StopMirroring

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists mirrored databases rather than stopping mirroring.

Choose Fabric 457 when: the mirrored database's ID isn't known yet.
Choose this operation when: the ID is known and its active mirroring needs to be stopped.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates the item rather than stopping its mirroring.

Choose Fabric 458 when: the mirrored database doesn't exist yet.
Choose this operation when: the item already exists and is actively mirroring, and that mirroring needs to stop.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes the item rather than merely stopping its mirroring.

Choose Fabric 459 when: the mirrored database itself should no longer exist.
Choose this operation when: the item should remain, with only its replication paused.

### Fabric 460 — Items_GetMirroredDatabase

This sibling reads basic properties rather than stopping mirroring.

Choose Fabric 460 when: only the item's name, description, or SQL endpoint details are needed.
Choose this operation when: the mirroring process itself needs to be stopped.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling writes basic metadata rather than stopping mirroring.

Choose Fabric 461 when: the item's display name or description needs to change.
Choose this operation when: the mirroring process needs to be stopped, with no metadata change intended.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling reads the definition rather than stopping mirroring.

Choose Fabric 462 when: the mirroring configuration content needs to be inspected.
Choose this operation when: the active mirroring process itself needs to be stopped.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling writes the definition rather than stopping mirroring.

Choose Fabric 467 when: the mirroring configuration needs to change.
Choose this operation when: the configuration should stay as-is and only active replication needs to halt.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads the status this operation changes, rather than changing it.

Choose Fabric 463 when: the goal is only to check the current mirroring status, with no action taken.
Choose this operation when: mirroring needs to actually be stopped, moving it toward a `Stopped` state.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads per-table status rather than stopping mirroring.

Choose Fabric 464 when: table-level replication progress needs to be checked.
Choose this operation when: the mirroring process itself needs to be stopped.

### Fabric 465 — Mirroring_StartMirroring

This sibling STARTS mirroring, the inverse lifecycle action of this stop.

Choose Fabric 465 when: a stopped or initialized mirrored database needs its replication started.
Choose this operation when: an actively mirroring database needs to have its replication halted.
