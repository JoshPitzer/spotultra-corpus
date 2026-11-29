---
plane: Fabric
spotultra_id: "458"
operation_id: Items_CreateMirroredDatabase
capability: mirroring/mirrored-database/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 458 — Items_CreateMirroredDatabase

## Commonly confused with

### Fabric 457 — Items_ListMirroredDatabases

This sibling lists existing mirrored databases rather than creating a new one.

Choose Fabric 457 when: the goal is to see what mirrored databases already exist in the workspace.
Choose this operation when: a new mirrored database needs to be provisioned.

### Fabric 459 — Items_DeleteMirroredDatabase

This sibling deletes an existing mirrored database — the inverse of create.

Choose Fabric 459 when: an existing mirrored database needs to be permanently or soft-deleted.
Choose this operation when: a new mirrored database needs to be brought into existence.

### Fabric 460 — Items_GetMirroredDatabase

This sibling retrieves an existing item rather than creating one.

Choose Fabric 460 when: a mirrored database already exists and its current properties need to be read.
Choose this operation when: the mirrored database does not yet exist and needs to be created.

### Fabric 461 — Items_UpdateMirroredDatabase

This sibling updates an EXISTING item's metadata rather than creating a NEW one.

Choose Fabric 461 when: an already-existing mirrored database's display name or description needs to change.
Choose this operation when: the mirrored database doesn't exist yet.

### Fabric 462 — Items_GetMirroredDatabaseDefinition

This sibling retrieves an existing item's definition rather than creating one.

Choose Fabric 462 when: the definition of an already-created mirrored database needs to be read.
Choose this operation when: no mirrored database exists yet to read a definition from.

### Fabric 467 — Items_UpdateMirroredDatabaseDefinition

This sibling replaces an existing item's definition rather than creating a new item.

Choose Fabric 467 when: an already-existing mirrored database's definition needs to be replaced.
Choose this operation when: the item itself does not exist yet.

### Fabric 463 — Mirroring_GetMirroringStatus

This sibling reads the mirroring status of an existing item rather than creating one.

Choose Fabric 463 when: an existing mirrored database's current mirroring status needs to be checked.
Choose this operation when: the mirrored database item hasn't been created yet.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

This sibling reads table-level mirroring status of an existing item rather than creating one.

Choose Fabric 464 when: per-table replication progress is needed for an already-existing mirrored database.
Choose this operation when: the item still needs to be created.

### Fabric 465 — Mirroring_StartMirroring

This sibling starts mirroring on an existing item — a lifecycle action, not creation of the item itself.

Choose Fabric 465 when: a mirrored database item already exists and its mirroring process needs to start.
Choose this operation when: the mirrored database item itself doesn't exist yet.

### Fabric 466 — Mirroring_StopMirroring

This sibling stops mirroring on an existing item — a lifecycle action, not creation of the item itself.

Choose Fabric 466 when: an existing mirrored database's active mirroring needs to be stopped.
Choose this operation when: the goal is to bring a new mirrored database item into existence.
