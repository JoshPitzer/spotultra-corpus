---
plane: Fabric
spotultra_id: "619"
operation_id: Items_GetSQLDatabase
capability: sql/sql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 619 — Items_GetSQLDatabase

## Commonly confused with

### Fabric 615 — Items_ListSQLDatabases

Lists every database in the workspace rather than reading one specific database.

Choose Fabric 615 when: you don't yet know which database you need, or you want all of them.
Choose this operation when: you already know the database's ID and want just its properties.

### Fabric 616 — Items_CreateSQLDatabase

Creates a new database rather than reading an existing one.

Choose Fabric 616 when: the database doesn't exist yet.
Choose this operation when: the database already exists and you want its properties.

### Fabric 620 — Items_UpdateSQLDatabase

Changes a database's description rather than only reading it.

Choose Fabric 620 when: the database's description needs to change.
Choose this operation when: you only need to see the database's current properties, not change them.

### Fabric 618 — Items_DeleteSQLDatabase

Removes a database rather than reading it.

Choose Fabric 618 when: the database needs to be removed.
Choose this operation when: you just want to see the database's properties.

### Fabric 621 — Items_GetSQLDatabaseDefinition

Retrieves the database's public definition (its dacpac/sqlproj schema content), a different and more detailed resource than this operation's basic properties.

Choose Fabric 621 when: you need the actual schema/definition payload of the database.
Choose this operation when: you only need identifying and configuration properties like the connection string, description, or restore points, not the schema content.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Overrides the database's definition rather than reading its properties.

Choose Fabric 627 when: the database's schema definition needs to be replaced.
Choose this operation when: you just want to read the database's current properties.

### Fabric 622 — Items_RevalidateCMK

Triggers a check of the database's customer-managed key rather than reading its general properties.

Choose Fabric 622 when: you need to confirm the database's encryption key is still valid.
Choose this operation when: you want the database's general properties, such as its connection string and description.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists databases that have been deleted, not the properties of an active database.

Choose Fabric 617 when: the database you're interested in has already been deleted.
Choose this operation when: the database is active and you want its current properties.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring on the database rather than reading its properties.

Choose Fabric 625 when: the database's mirroring needs to be turned on.
Choose this operation when: you just want to see the database's current properties.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring on the database rather than reading its properties.

Choose Fabric 626 when: the database's mirroring needs to be turned off.
Choose this operation when: you just want to see the database's current properties.
