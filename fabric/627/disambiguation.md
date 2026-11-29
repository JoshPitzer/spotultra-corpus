---
plane: Fabric
spotultra_id: "627"
operation_id: Items_UpdateSQLDatabasesDefinition
capability: sql/sql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 627 — Items_UpdateSQLDatabasesDefinition

## Commonly confused with

### Fabric 621 — Items_GetSQLDatabaseDefinition

Reads the database's current definition rather than replacing it.

Choose Fabric 621 when: you want to see the database's current schema/definition content.
Choose this operation when: you need to replace that content with a new definition.

### Fabric 620 — Items_UpdateSQLDatabase

Changes the database's description metadata, a much smaller and different change than replacing the schema definition.

Choose Fabric 620 when: only the description text needs to change.
Choose this operation when: the database's actual schema definition needs to be overridden.

### Fabric 619 — Items_GetSQLDatabase

Reads the database's basic properties rather than replacing its schema definition.

Choose Fabric 619 when: you want the database's connection string or other basic properties.
Choose this operation when: the database's schema definition needs to be replaced.

### Fabric 616 — Items_CreateSQLDatabase

Creates a brand-new database, optionally seeded with a definition, rather than replacing an existing database's definition.

Choose Fabric 616 when: the database doesn't exist yet.
Choose this operation when: the database already exists and its definition needs to be overridden.

### Fabric 618 — Items_DeleteSQLDatabase

Removes the database rather than replacing its definition.

Choose Fabric 618 when: the database should no longer exist.
Choose this operation when: the database should keep existing, with a new definition applied.

### Fabric 615 — Items_ListSQLDatabases

Lists databases rather than replacing one database's definition.

Choose Fabric 615 when: you want to see what databases exist in the workspace.
Choose this operation when: you already know which database's definition needs replacing.

### Fabric 622 — Items_RevalidateCMK

Re-checks the database's encryption key rather than replacing its schema definition.

Choose Fabric 622 when: the database's customer-managed key needs revalidation.
Choose this operation when: the database's schema definition needs to be replaced.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists databases that have been deleted, not the definition of an active database.

Choose Fabric 617 when: you're checking on databases that no longer exist.
Choose this operation when: the database is active and its definition needs replacing.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring on the database rather than replacing its schema definition.

Choose Fabric 625 when: the database's mirroring needs to be turned on.
Choose this operation when: the database's schema definition needs to be replaced.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring on the database rather than replacing its schema definition.

Choose Fabric 626 when: the database's mirroring needs to be turned off.
Choose this operation when: the database's schema definition needs to be replaced.
