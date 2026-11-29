---
plane: Fabric
spotultra_id: "177"
operation_id: Items_DeleteCosmosDBDatabase
capability: databases/cosmos-db-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 177 — Items_DeleteCosmosDBDatabase

## 1. Cleaning up a decommissioned project's database

A project has wrapped up and its Cosmos DB database is no longer needed. Deleting the database (using the default soft delete) removes it from active use in the workspace while leaving the option to recover it if that turns out to be premature.

## 2. Removing a test database permanently

An engineer created a Cosmos DB database for a quick test and wants it gone for good, with no chance of it lingering in a recoverable state. Deleting the database with hard delete removes it permanently and immediately.

## 3. Tidying up after a naming mistake

Someone created a Cosmos DB database with the wrong display name and needs it removed so a correctly named one can be created in its place. Deleting the mistaken database by its item ID clears the way.
