---
plane: Fabric
spotultra_id: "615"
operation_id: Items_ListSQLDatabases
capability: sql/sql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 615 — Items_ListSQLDatabases

## 1. Building an inventory of a workspace's databases

A workspace administrator wants a complete picture of every SQL database that lives in a workspace, including each one's connection string and server name. Calling this operation returns the full list in one pass (paging through with the continuation token if there are many), giving the administrator the inventory without opening each database individually.

## 2. Finding a database's ID before acting on it

Someone needs to update, delete, or fetch the definition of a specific SQL database but only knows it by its display name. Listing the workspace's SQL databases surfaces each one's `id` alongside its `displayName`, so the correct database can be identified before the follow-up call is made.

## 3. Confirming a newly created database appears

After creating a SQL database in a workspace, a developer wants to confirm it shows up alongside the workspace's other databases and that its properties look correct. Listing the workspace's SQL databases returns the new entry with its `databaseName`, `serverFqdn`, and `connectionString`, confirming it was provisioned as expected.
