---
plane: Fabric
spotultra_id: "616"
operation_id: Items_CreateSQLDatabase
capability: sql/sql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 616 — Items_CreateSQLDatabase

## Commonly confused with

### Fabric 615 — Items_ListSQLDatabases

Lists the SQL databases that already exist in a workspace rather than creating a new one.

Choose Fabric 615 when: you want to see the databases already in the workspace, for example to check whether one already exists.
Choose this operation when: no suitable database exists yet and a new one needs to be provisioned.

### Fabric 619 — Items_GetSQLDatabase

Reads the properties of one existing database rather than creating a new one.

Choose Fabric 619 when: the database already exists and you just need its current properties.
Choose this operation when: the database doesn't exist yet and needs to be provisioned.

### Fabric 620 — Items_UpdateSQLDatabase

Changes the description of an existing database rather than provisioning a new one.

Choose Fabric 620 when: a database already exists and only its description needs to change.
Choose this operation when: a new database needs to be brought into existence.

### Fabric 618 — Items_DeleteSQLDatabase

Removes an existing database — the inverse of provisioning a new one.

Choose Fabric 618 when: an existing database is no longer needed and should be removed.
Choose this operation when: a new database needs to be added to the workspace.

### Fabric 621 — Items_GetSQLDatabaseDefinition

Retrieves the definition of a database that already exists rather than creating one.

Choose Fabric 621 when: you need the schema/definition of an existing database.
Choose this operation when: a database doesn't exist yet and needs to be created, optionally seeded with a definition at creation time.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Overrides the definition of a database that already exists rather than creating a new database.

Choose Fabric 627 when: an existing database's schema definition needs to be replaced.
Choose this operation when: the database itself doesn't exist yet.

### Fabric 622 — Items_RevalidateCMK

Re-checks the customer-managed key of an existing database rather than creating a new one.

Choose Fabric 622 when: an existing database's encryption key needs to be revalidated.
Choose this operation when: a new database needs to be provisioned.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists databases that were deleted and can still be restored; it does not by itself create anything.

Choose Fabric 617 when: you need to find the name of a deleted database before restoring it.
Choose this operation when: you're ready to actually create the new database — including one that restores a deleted database once you have its name.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring on a database that already exists rather than creating a new database.

Choose Fabric 625 when: an existing database's mirroring to OneLake needs to be turned on.
Choose this operation when: the database itself doesn't exist yet and needs to be provisioned first.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring on a database that already exists rather than creating a new database.

Choose Fabric 626 when: an existing database's mirroring needs to be turned off.
Choose this operation when: the database itself doesn't exist yet and needs to be provisioned first.
