---
plane: Fabric
spotultra_id: "463"
operation_id: Mirroring_GetMirroringStatus
capability: mirroring/mirrored-database/get-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 463 — Mirroring_GetMirroringStatus

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists all items in a workspace rather than one item's status.

Choose Fabric 457 when: the mirrored database's ID isn't known yet.
Choose this operation when: the ID is known and its current overall mirroring status is needed.

### Fabric 458 — Items_CreateMirroredDatabase

This sibling creates a mirrored database rather than reading its status.

Choose Fabric 458 when: the mirrored database doesn't exist yet.
Choose this operation when: the item already exists and its runtime status needs checking.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling removes a mirrored database rather than reading its status.

Choose Fabric 459 when: the item should be deleted.
Choose this operation when: the item should remain, with only its status being checked.

### Fabric 460 — Items_GetMirroredDatabase

This sibling reads basic properties, not runtime mirroring status specifically.

Choose Fabric 460 when: the item's display name, description, or SQL endpoint details are needed.
Choose this operation when: whether mirroring is running, paused, or stopped is the question.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling writes basic metadata, and doesn't read status.

Choose Fabric 461 when: the item's display name or description needs to change.
Choose this operation when: only the current mirroring status needs to be checked, with no change intended.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling reads the static DEFINITION, not the runtime mirroring STATUS.

Choose Fabric 462 when: the structured mirroring configuration content is needed.
Choose this operation when: the current runtime state of mirroring — running, paused, stopped — is needed.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling writes the definition, and doesn't read status.

Choose Fabric 467 when: the mirroring configuration itself needs to be replaced.
Choose this operation when: only the current runtime status needs to be checked.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads PER-TABLE mirroring status, a more granular view than this operation's OVERALL status.

Choose Fabric 464 when: table-by-table replication progress and metrics are needed.
Choose this operation when: only the single overall status of the mirrored database is needed.

### Fabric 465 — Mirroring_StartMirroring

This sibling starts mirroring — an action that changes the status this operation reads, rather than reading it.

Choose Fabric 465 when: mirroring needs to actually be started.
Choose this operation when: the goal is only to check the current status, with no action taken.

### Fabric 466 — Mirroring_StopMirroring

This sibling stops mirroring — also changes the status rather than reading it.

Choose Fabric 466 when: mirroring needs to actually be stopped.
Choose this operation when: the goal is only to check the current status, with no action taken.
