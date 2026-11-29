---
plane: Fabric
spotultra_id: "465"
operation_id: Mirroring_StartMirroring
capability: mirroring/mirrored-database/start-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 465 — Mirroring_StartMirroring

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists mirrored databases rather than starting mirroring.

Choose Fabric 457 when: the mirrored database's ID isn't known yet.
Choose this operation when: the ID is known and its mirroring process needs to be started.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates the item, a prerequisite step before mirroring can start.

Choose Fabric 458 when: the mirrored database doesn't exist yet.
Choose this operation when: the item already exists and its mirroring needs to be started.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes the item rather than starting its mirroring.

Choose Fabric 459 when: the mirrored database should be deleted.
Choose this operation when: the mirrored database should remain and begin actively replicating.

### Fabric 460 — Items_GetMirroredDatabase

This sibling reads basic properties rather than starting mirroring.

Choose Fabric 460 when: only the item's name, description, or SQL endpoint details are needed.
Choose this operation when: the mirroring process itself needs to be started.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling writes basic metadata rather than starting mirroring.

Choose Fabric 461 when: the item's display name or description needs to change.
Choose this operation when: the mirroring process needs to be started, with no metadata change intended.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling reads the definition rather than starting mirroring.

Choose Fabric 462 when: the mirroring configuration content needs to be inspected.
Choose this operation when: the mirroring process itself needs to be started under its current configuration.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling writes the definition rather than starting mirroring.

Choose Fabric 467 when: the mirroring configuration needs to change before mirroring starts.
Choose this operation when: the configuration is already correct and mirroring simply needs to begin.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads the status this operation changes, rather than changing it.

Choose Fabric 463 when: the goal is only to check the current mirroring status, with no action taken.
Choose this operation when: mirroring needs to actually be started, moving it toward a `Running` state.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads per-table status rather than starting mirroring.

Choose Fabric 464 when: table-level replication progress needs to be checked.
Choose this operation when: the mirroring process itself needs to be started.

### Fabric 466 — Mirroring_StopMirroring

This sibling STOPS mirroring, the inverse lifecycle action of this start.

Choose Fabric 466 when: an actively mirroring database needs to have its replication halted.
Choose this operation when: a stopped or initialized mirrored database needs its replication started.
