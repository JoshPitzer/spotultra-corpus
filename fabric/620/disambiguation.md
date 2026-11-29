---
plane: Fabric
spotultra_id: "620"
operation_id: Items_UpdateSQLDatabase
capability: sql/sql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 620 — Items_UpdateSQLDatabase

## Commonly confused with

### Fabric 619 — Items_GetSQLDatabase

Reads a database's properties rather than changing them.

Choose Fabric 619 when: you only need to see the database's current description or other properties.
Choose this operation when: the database's description itself needs to change.

### Fabric 615 — Items_ListSQLDatabases

Lists databases rather than updating one.

Choose Fabric 615 when: you want to see what databases exist in the workspace.
Choose this operation when: you already know which database's description needs changing.

### Fabric 616 — Items_CreateSQLDatabase

Creates a new database, rather than modifying an existing one's description.

Choose Fabric 616 when: no matching database exists yet.
Choose this operation when: the database already exists and only its description needs to change.

### Fabric 618 — Items_DeleteSQLDatabase

Removes a database rather than changing its description.

Choose Fabric 618 when: the database should no longer exist.
Choose this operation when: the database should keep existing, just with a different description.

### Fabric 621 — Items_GetSQLDatabaseDefinition

Retrieves the database's schema definition rather than changing its description metadata.

Choose Fabric 621 when: you need the database's dacpac/sqlproj definition content.
Choose this operation when: you only need to change the database's description text.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Replaces the database's schema definition, a different and much larger change than editing the description field this operation covers.

Choose Fabric 627 when: the database's actual schema/definition content needs to be overridden.
Choose this operation when: only the database's description metadata needs to change.

### Fabric 622 — Items_RevalidateCMK

Re-checks the database's encryption key rather than editing its description.

Choose Fabric 622 when: the database's customer-managed key needs revalidation.
Choose this operation when: the database's description text needs to change.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists deleted databases rather than updating an active one's description.

Choose Fabric 617 when: you're looking at databases that have already been deleted.
Choose this operation when: the database is active and its description needs to change.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring on a database rather than editing its description.

Choose Fabric 625 when: the database's mirroring needs to be turned on.
Choose this operation when: only the database's description needs to change.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring on a database rather than editing its description.

Choose Fabric 626 when: the database's mirroring needs to be turned off.
Choose this operation when: only the database's description needs to change.
