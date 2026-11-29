---
plane: Fabric
spotultra_id: "621"
operation_id: Items_GetSQLDatabaseDefinition
capability: sql/sql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 621 — Items_GetSQLDatabaseDefinition

## Commonly confused with

### Fabric 619 — Items_GetSQLDatabase

Retrieves the database's basic properties and metadata (connection string, description, restore points) rather than its schema definition content.

Choose Fabric 619 when: you need a database's connection string, description, or other basic properties.
Choose this operation when: you need the actual dacpac/sqlproj schema definition content.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Writes a new definition to the database rather than reading its current one.

Choose Fabric 627 when: the database's schema definition needs to be replaced.
Choose this operation when: you want to read the database's current definition, not change it.

### Fabric 615 — Items_ListSQLDatabases

Lists databases rather than retrieving one's definition.

Choose Fabric 615 when: you want to see which databases exist in the workspace.
Choose this operation when: you already have one database's ID and want its schema definition.

### Fabric 616 — Items_CreateSQLDatabase

Creates a new database, optionally seeded with a definition, rather than reading an existing one's definition.

Choose Fabric 616 when: the database doesn't exist yet.
Choose this operation when: the database already exists and you want its current definition.

### Fabric 618 — Items_DeleteSQLDatabase

Removes the database rather than reading its definition.

Choose Fabric 618 when: the database should be removed.
Choose this operation when: the database should stay, and you want its schema definition content.

### Fabric 620 — Items_UpdateSQLDatabase

Changes the database's description metadata, not its schema definition.

Choose Fabric 620 when: only the description text needs to change.
Choose this operation when: you need the database's actual schema/definition content.

### Fabric 622 — Items_RevalidateCMK

Re-checks the database's encryption key rather than retrieving its schema definition.

Choose Fabric 622 when: the database's customer-managed key needs revalidation.
Choose this operation when: you need the database's schema definition content.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists databases that have been deleted, not the definition of an active database.

Choose Fabric 617 when: you're checking on databases that no longer exist.
Choose this operation when: the database is active and you want its definition.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring on the database rather than reading its schema definition.

Choose Fabric 625 when: the database's mirroring needs to be turned on.
Choose this operation when: you need the database's definition content.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring on the database rather than reading its schema definition.

Choose Fabric 626 when: the database's mirroring needs to be turned off.
Choose this operation when: you need the database's definition content.
