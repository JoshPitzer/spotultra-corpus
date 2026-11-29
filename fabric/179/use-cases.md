---
plane: Fabric
spotultra_id: "179"
operation_id: Items_UpdateCosmosDBDatabase
capability: databases/cosmos-db-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 179 — Items_UpdateCosmosDBDatabase

## 1. Correcting a stale description

A Cosmos DB database's description no longer reflects what it's actually used for, and a team member wants it corrected so others browsing the workspace aren't misled. Updating the item's description with accurate text fixes this without touching anything else about the database.

## 2. Documenting a database's purpose after the fact

A Cosmos DB database was created quickly without a description, and now the team wants to record what it's for. Updating the item to add a clear description makes its purpose discoverable to anyone who looks at it later.

## 3. Aligning descriptions with a documentation standard

An organization adopts a standard format for item descriptions across its workspace and needs to bring an existing Cosmos DB database's description in line with that format. Updating the description field applies the new standard to that item.
