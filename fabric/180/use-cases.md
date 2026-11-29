---
plane: Fabric
spotultra_id: "180"
operation_id: Items_GetCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 180 — Items_GetCosmosDBDatabaseDefinition

## 1. Exporting a database's structure for version control

An engineer wants to check a Cosmos DB database's full container and indexing configuration into source control so changes to its structure can be tracked over time. Retrieving the database's definition returns the complete structural payload to save.

## 2. Backing up a database's configuration before making changes

Before modifying a Cosmos DB database's structure, a team wants a copy of its current definition in case they need to revert. Getting the definition captures the existing containers, indexing policy, and partition key exactly as they stand.

## 3. Comparing structures across environments

Someone maintaining parallel Cosmos DB databases across environments (for example, staging and production) wants to confirm both have the same container and indexing structure. Retrieving each database's definition gives the structural payloads needed to compare them.
