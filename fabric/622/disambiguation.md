---
plane: Fabric
spotultra_id: "622"
operation_id: Items_RevalidateCMK
capability: sql/sql-database/revalidate-cmk
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 622 — Items_RevalidateCMK

## Commonly confused with

### Fabric 619 — Items_GetSQLDatabase

Reads the database's general properties rather than checking its encryption key.

Choose Fabric 619 when: you want the database's connection string, description, or other general properties.
Choose this operation when: you specifically need to re-check whether the database's customer-managed key is still valid.

### Fabric 620 — Items_UpdateSQLDatabase

Changes the database's description rather than checking its encryption key.

Choose Fabric 620 when: only the description text needs to change.
Choose this operation when: the database's customer-managed key needs revalidating.

### Fabric 621 — Items_GetSQLDatabaseDefinition

Retrieves the database's schema definition rather than checking its encryption key.

Choose Fabric 621 when: you need the database's dacpac/sqlproj definition content.
Choose this operation when: you need to confirm the database's encryption key is still accessible and valid.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Overrides the database's schema definition rather than checking its encryption key.

Choose Fabric 627 when: the database's schema definition needs to be replaced.
Choose this operation when: the database's customer-managed key needs revalidating.

### Fabric 615 — Items_ListSQLDatabases

Lists databases rather than checking one database's encryption key.

Choose Fabric 615 when: you want to see what databases exist in the workspace.
Choose this operation when: you already know which database's key needs revalidating.

### Fabric 616 — Items_CreateSQLDatabase

Creates a new database rather than revalidating an existing one's key.

Choose Fabric 616 when: no matching database exists yet.
Choose this operation when: an existing database's key needs to be re-checked.

### Fabric 618 — Items_DeleteSQLDatabase

Removes the database rather than checking its encryption key.

Choose Fabric 618 when: the database should be removed entirely.
Choose this operation when: the database should stay, and its key just needs re-validating.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists databases that have been deleted, not the key status of an active database.

Choose Fabric 617 when: you're checking on databases that no longer exist.
Choose this operation when: the database is active and its encryption key needs checking.

### Fabric 625 — Mirroring_StartMirroring

Starts mirroring on the database rather than checking its encryption key.

Choose Fabric 625 when: the database's mirroring needs to be turned on.
Choose this operation when: the database's customer-managed key needs revalidating.

### Fabric 626 — Mirroring_StopMirroring

Stops mirroring on the database rather than checking its encryption key.

Choose Fabric 626 when: the database's mirroring needs to be turned off.
Choose this operation when: the database's customer-managed key needs revalidating.
