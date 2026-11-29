---
plane: Fabric
spotultra_id: "620"
operation_id: Items_UpdateSQLDatabase
capability: sql/sql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 620 — Items_UpdateSQLDatabase

## 1. Documenting a database's purpose

A database was created without a clear description, and a teammate now needs to understand what it's for at a glance. Updating the database's description with a short explanation of its purpose makes that clear the next time anyone looks at it.

## 2. Refreshing an outdated description

A database's description still describes an old project it was originally created for, but its purpose has since changed. Updating the description to reflect the database's current use keeps the workspace's item listing accurate.

## 3. Standardizing descriptions across a workspace

A team is cleaning up its workspace and wants every SQL database's description to follow a consistent format. Updating each database's description one at a time brings it in line with the new standard.
