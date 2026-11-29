---
plane: Fabric
spotultra_id: "464"
operation_id: Mirroring_GetTablesMirroringStatus
capability: mirroring/mirrored-database/get-tables-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 464 — Mirroring_GetTablesMirroringStatus

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists all mirrored database items in a workspace, not per-table status.

Choose Fabric 457 when: the mirrored database's ID isn't known yet.
Choose this operation when: the ID is known and per-table replication status is needed.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates a mirrored database rather than reading table status.

Choose Fabric 458 when: no mirrored database exists yet.
Choose this operation when: the item already exists and its tables' mirroring progress needs checking.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes a mirrored database rather than reading table status.

Choose Fabric 459 when: the item should be deleted.
Choose this operation when: the item should remain, with only its tables' status being checked.

### Fabric 460 — Items_GetMirroredDatabase

This sibling reads basic item properties, not per-table mirroring status.

Choose Fabric 460 when: the item's display name, description, or SQL endpoint details are needed.
Choose this operation when: per-table replication state and metrics are needed.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling writes basic metadata rather than reading table status.

Choose Fabric 461 when: the item's display name or description needs to change.
Choose this operation when: only per-table mirroring status needs checking, with no change intended.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling reads the static definition, not per-table runtime status.

Choose Fabric 462 when: the structured mirroring configuration content is needed.
Choose this operation when: the current per-table replication progress is needed.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling writes the definition rather than reading table status.

Choose Fabric 467 when: the mirroring configuration itself needs to be replaced.
Choose this operation when: only per-table status needs to be checked.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads the OVERALL mirroring status, a coarser view than this operation's PER-TABLE status.

Choose Fabric 463 when: only the single overall status of the whole mirrored database is needed.
Choose this operation when: table-by-table replication progress and metrics are needed.

### Fabric 465 — Mirroring_StartMirroring

This sibling starts mirroring — changes the status this operation reads, rather than reading it.

Choose Fabric 465 when: mirroring needs to actually be started.
Choose this operation when: the goal is only to check per-table status, with no action taken.

### Fabric 466 — Mirroring_StopMirroring

This sibling stops mirroring — also changes the status this operation reads.

Choose Fabric 466 when: mirroring needs to actually be stopped.
Choose this operation when: the goal is only to check per-table status, with no action taken.
