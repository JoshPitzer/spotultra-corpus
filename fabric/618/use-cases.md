---
plane: Fabric
spotultra_id: "618"
operation_id: Items_DeleteSQLDatabase
capability: sql/sql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 618 — Items_DeleteSQLDatabase

## 1. Cleaning up a database after a project ends

A project has wrapped up and its dedicated SQL database is no longer needed. Deleting the database by its ID removes it from the workspace, using the default soft-delete behavior so it remains recoverable for a period in case it's needed again.

## 2. Removing a database created by mistake

A developer accidentally created a SQL database with the wrong name or settings and wants it gone for good, not sitting in a recoverable state. Calling delete with `hardDelete=true` permanently removes the database immediately, with no restore option afterward.

## 3. Tearing down temporary test databases

A QA team spins up SQL databases for test runs and needs to remove them once testing finishes to keep the workspace tidy. Deleting each test database by ID after the run completes clears it from the workspace's active item list.
