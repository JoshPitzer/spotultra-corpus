---
plane: Fabric
spotultra_id: "617"
operation_id: Items_ListRestorableDeletedDatabases
capability: sql/sql-database/list-restorable-deleted
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 617 — Items_ListRestorableDeletedDatabases

## Commonly confused with

### Fabric 615 — Items_ListSQLDatabases

Lists the databases currently active in the workspace, not ones that have been deleted.

Choose Fabric 615 when: you want the databases that exist and are usable right now.
Choose this operation when: you're looking for a database that was already deleted and might still be recoverable.

### Fabric 616 — Items_CreateSQLDatabase

Creates a database — including, when restoring a deleted one, the step that actually brings it back — rather than just listing what can be restored.

Choose Fabric 616 when: you already have the restorable deleted database's name and are ready to restore it into a new database.
Choose this operation when: you first need to find that name and confirm the database is still recoverable.

### Fabric 619 — Items_GetSQLDatabase

Retrieves one active database's properties by ID, not a deleted database's restore information.

Choose Fabric 619 when: the database you need is active, not deleted.
Choose this operation when: the database was deleted and you need its restore details.

### Fabric 620 — Items_UpdateSQLDatabase

Updates an active database's description; it has nothing to do with deleted, restorable databases.

Choose Fabric 620 when: an active database's description needs to change.
Choose this operation when: you're checking on databases that were deleted.

### Fabric 618 — Items_DeleteSQLDatabase

Deletes an active database — the action that produces the deleted databases this operation later lists.

Choose Fabric 618 when: an active database needs to be removed.
Choose this operation when: you want to see databases that have already been removed and might still be restorable.

### Fabric 621 — Items_GetSQLDatabaseDefinition

Retrieves an active database's schema definition, not information about deleted databases.

Choose Fabric 621 when: you need the definition content of a database that currently exists.
Choose this operation when: the database in question has been deleted.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Overrides an active database's schema definition; unrelated to deleted-database recovery.

Choose Fabric 627 when: an existing database's definition needs to be replaced.
Choose this operation when: you're checking what deleted databases can still be restored.

### Fabric 622 — Items_RevalidateCMK

Re-checks the encryption key of an active database, not a deleted one.

Choose Fabric 622 when: an active database's customer-managed key needs revalidation.
Choose this operation when: you're looking at databases that have been deleted.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring on an active database; a deleted database has no mirroring to start.

Choose Fabric 625 when: an active database's mirroring needs to be turned on.
Choose this operation when: you're checking on deleted databases, not mirroring state.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring on an active database; a deleted database has no mirroring to stop.

Choose Fabric 626 when: an active database's mirroring needs to be turned off.
Choose this operation when: you're checking on deleted databases, not mirroring state.
