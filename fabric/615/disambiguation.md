---
plane: Fabric
spotultra_id: "615"
operation_id: Items_ListSQLDatabases
capability: sql/sql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 615 — Items_ListSQLDatabases

## Commonly confused with

### Fabric 616 — Items_CreateSQLDatabase

Creates a brand-new SQL database in the workspace rather than listing the ones that already exist.

Choose Fabric 616 when: no SQL database exists yet for what you need, and one has to be provisioned first.
Choose this operation when: you want to see the SQL databases that already exist in the workspace.

### Fabric 619 — Items_GetSQLDatabase

Retrieves the full properties of one specific SQL database, identified by its ID, rather than every database in the workspace.

Choose Fabric 619 when: you already know which database you want and need its complete, current properties.
Choose this operation when: you don't yet know which database you need, or you want all of them at once.

### Fabric 620 — Items_UpdateSQLDatabase

Changes an existing SQL database's description rather than reading the list of databases.

Choose Fabric 620 when: a specific database's description needs to change.
Choose this operation when: you're only looking, not changing anything.

### Fabric 618 — Items_DeleteSQLDatabase

Removes an existing SQL database rather than listing the databases in the workspace.

Choose Fabric 618 when: a specific database needs to be permanently or soft removed.
Choose this operation when: you want to see what databases exist, not remove any of them.

### Fabric 621 — Items_GetSQLDatabaseDefinition

Retrieves one database's public definition (its dacpac or sqlproj content) rather than the list of databases and their basic properties.

Choose Fabric 621 when: you need the actual schema/definition payload of one specific database.
Choose this operation when: you only need each database's identity and basic properties, not its definition content.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Overrides one database's public definition rather than listing databases.

Choose Fabric 627 when: a specific database's schema definition needs to be replaced.
Choose this operation when: you're browsing what databases exist, not changing any database's definition.

### Fabric 622 — Items_RevalidateCMK

Re-checks the customer-managed key configured on one specific database rather than listing the workspace's databases.

Choose Fabric 622 when: you need to confirm a specific database's encryption key is still valid and accessible.
Choose this operation when: you want the roster of databases in the workspace, not an encryption-key check.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists databases that have been deleted but can still be restored, rather than the databases currently active in the workspace.

Choose Fabric 617 when: you're looking for a database that was already deleted and might be recoverable.
Choose this operation when: you want the databases that currently exist and are active in the workspace.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring an existing database to OneLake rather than listing databases.

Choose Fabric 625 when: a specific database's mirroring needs to be turned on.
Choose this operation when: you're enumerating the workspace's databases, not changing any database's mirroring state.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring an existing database to OneLake rather than listing databases.

Choose Fabric 626 when: a specific database's mirroring needs to be turned off.
Choose this operation when: you're enumerating the workspace's databases, not changing any database's mirroring state.
