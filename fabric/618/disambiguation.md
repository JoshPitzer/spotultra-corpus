---
plane: Fabric
spotultra_id: "618"
operation_id: Items_DeleteSQLDatabase
capability: sql/sql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 618 — Items_DeleteSQLDatabase

## Commonly confused with

### Fabric 619 — Items_GetSQLDatabase

Reads a database's properties rather than removing it.

Choose Fabric 619 when: you just need to see a database's current properties.
Choose this operation when: the database needs to be removed from the workspace.

### Fabric 615 — Items_ListSQLDatabases

Lists the databases in a workspace rather than removing one.

Choose Fabric 615 when: you want to see what databases exist before deciding what to remove.
Choose this operation when: you already know which database to remove.

### Fabric 616 — Items_CreateSQLDatabase

Creates a new database — the inverse of removing one.

Choose Fabric 616 when: a new database needs to be provisioned.
Choose this operation when: an existing database needs to be permanently or temporarily removed.

### Fabric 620 — Items_UpdateSQLDatabase

Changes a database's description in place rather than removing the database.

Choose Fabric 620 when: the database should keep existing but its description needs to change.
Choose this operation when: the database itself should no longer exist in the workspace.

### Fabric 621 — Items_GetSQLDatabaseDefinition

Retrieves a database's schema definition rather than removing the database.

Choose Fabric 621 when: you need the definition content of a database that still exists.
Choose this operation when: the database should be removed.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Overrides a database's definition rather than removing the database entirely.

Choose Fabric 627 when: the database should keep existing but with a replaced schema definition.
Choose this operation when: the whole database item should be removed.

### Fabric 622 — Items_RevalidateCMK

Re-checks a database's encryption key rather than removing the database.

Choose Fabric 622 when: an existing database's key needs revalidating.
Choose this operation when: the database itself needs to be removed.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists databases that have already been deleted and remain restorable — the aftermath this operation can produce, not the removal action itself.

Choose Fabric 617 when: you want to check what deleted databases can still be restored.
Choose this operation when: you're about to remove a database that currently exists.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring on a database that continues to exist, rather than removing it.

Choose Fabric 625 when: an existing database's mirroring needs to be turned on.
Choose this operation when: the database itself needs to be removed.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring on a database that continues to exist, rather than removing it.

Choose Fabric 626 when: an existing database's mirroring needs to be turned off.
Choose this operation when: the database itself needs to be removed.
