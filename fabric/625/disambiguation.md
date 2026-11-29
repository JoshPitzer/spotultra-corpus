---
plane: Fabric
spotultra_id: "625"
operation_id: Mirroring_StartMirroring
capability: sql/sql-database-mirroring/start
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 625 — Mirroring_StartMirroring

## Commonly confused with

### Fabric 626 — Mirroring_StopMirroring

Turns mirroring off rather than on — the opposite action on the same database.

Choose Fabric 626 when: mirroring needs to be paused, for example to perform a schema change that can't happen while mirroring is running.
Choose this operation when: mirroring was stopped and now needs to resume.

### Fabric 619 — Items_GetSQLDatabase

Reads the database's general properties rather than changing its mirroring state.

Choose Fabric 619 when: you want to see the database's connection string or other properties.
Choose this operation when: the database's mirroring needs to be turned on.

### Fabric 620 — Items_UpdateSQLDatabase

Changes the database's description rather than its mirroring state.

Choose Fabric 620 when: only the database's description text needs to change.
Choose this operation when: the database's mirroring needs to be started.

### Fabric 616 — Items_CreateSQLDatabase

Creates a brand-new database rather than changing the mirroring state of an existing one.

Choose Fabric 616 when: the database doesn't exist yet.
Choose this operation when: the database already exists and its mirroring needs to be turned on.

### Fabric 618 — Items_DeleteSQLDatabase

Removes the database entirely rather than changing its mirroring state.

Choose Fabric 618 when: the database itself should be removed.
Choose this operation when: the database should keep existing, just with mirroring turned on.

### Fabric 615 — Items_ListSQLDatabases

Lists databases in the workspace rather than changing one database's mirroring state.

Choose Fabric 615 when: you want to see what databases exist in the workspace.
Choose this operation when: you already know which database's mirroring needs to be started.

### Fabric 621 — Items_GetSQLDatabaseDefinition

Retrieves the database's schema definition rather than changing its mirroring state.

Choose Fabric 621 when: you need the database's schema/definition content.
Choose this operation when: the database's mirroring needs to be turned on.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

Overrides the database's schema definition rather than changing its mirroring state.

Choose Fabric 627 when: the database's schema definition needs to be replaced.
Choose this operation when: the database's mirroring needs to be turned on.

### Fabric 622 — Items_RevalidateCMK

Re-checks the database's encryption key rather than changing its mirroring state.

Choose Fabric 622 when: the database's customer-managed key needs revalidation.
Choose this operation when: the database's mirroring needs to be turned on.

### Fabric 617 — Items_ListRestorableDeletedDatabases

Lists databases that have already been deleted; a deleted database has no mirroring to start.

Choose Fabric 617 when: you're checking on databases that no longer exist.
Choose this operation when: the database is active and its mirroring needs to be turned on.
