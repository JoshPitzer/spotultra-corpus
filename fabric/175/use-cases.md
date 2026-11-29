---
plane: Fabric
spotultra_id: "175"
operation_id: Items_ListCosmosDBDatabases
capability: databases/cosmos-db-database/list
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 175 — Items_ListCosmosDBDatabases

## 1. Taking stock of a workspace's Cosmos DB databases

A workspace viewer wants a full picture of what Cosmos DB databases exist in a given workspace before deciding what needs cleanup or documentation. Listing all Cosmos DB databases in the workspace, including those in nested folders, gives them the complete inventory in one call.

## 2. Scoping a review to one folder

Someone organizing a workspace by folder wants to check only the Cosmos DB databases that live directly inside a particular folder, without pulling in databases from other folders in the same workspace. Setting the root folder and turning off recursive listing narrows the result to just that folder's contents.

## 3. Finding a database's ID by its name

A person knows the display name of a Cosmos DB database but not its item ID, and needs the ID to perform a later lookup or operation. Listing the workspace's Cosmos DB databases and matching on `displayName` or `databaseName` in the results surfaces the ID they need.
