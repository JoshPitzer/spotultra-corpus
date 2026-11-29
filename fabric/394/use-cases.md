---
plane: Fabric
spotultra_id: "394"
operation_id: Items_DeleteKQLDatabase
capability: kql/kql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 394 — Items_DeleteKQLDatabase

## 1. Cleaning up a decommissioned data source

A team retires a data pipeline and no longer needs the KQL database that stored its output. Deleting the database by its ID removes it from the workspace, freeing its display name and reducing clutter.

## 2. Removing a test database after development

A developer created a KQL database to try out a new schema and no longer needs it. Deleting it, soft-deleted by default, removes it from active use while leaving a recovery option open for a period afterward.

## 3. Permanently purging a database for compliance

An administrator needs a KQL database's data to be irrecoverably gone, not merely hidden. Deleting it with `hardDelete` set to true permanently removes the database so it cannot be recovered afterward.
