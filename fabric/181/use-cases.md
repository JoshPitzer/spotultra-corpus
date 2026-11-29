---
plane: Fabric
spotultra_id: "181"
operation_id: Items_UpdateCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

## 1. Rolling out a revised indexing policy

A team has decided to change a Cosmos DB database's indexing policy to improve query performance and has prepared the updated definition. Applying the new definition replaces the database's structure with the revised indexing configuration.

## 2. Restoring a database's structure from a saved definition

A Cosmos DB database's structure was changed unexpectedly and a team wants to restore it to a known-good state from a previously exported definition. Submitting the saved definition overrides the current structure with the restored one.

## 3. Keeping environments structurally in sync

A team manages the same Cosmos DB database structure across multiple environments as source-controlled configuration and wants to push an updated definition to one of them after making a change elsewhere. Applying the definition to the target database brings its structure in line with the source of truth.
