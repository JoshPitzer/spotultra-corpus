---
plane: Fabric
spotultra_id: "176"
operation_id: Items_CreateCosmosDBDatabase
capability: databases/cosmos-db-database/create
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 176 — Items_CreateCosmosDBDatabase

## Use this when

- You need to provision a brand-new Cosmos DB database inside a Fabric workspace.
- You want to stand up a Cosmos DB database with a specific display name and description as part of setting up a workspace.
- You're creating a Cosmos DB database and already have a structural definition (containers, indexing policy, partition key) that the new database should start with.
- You want a newly created Cosmos DB database to carry a specific sensitivity label from the moment it's created.
- You're automating environment setup and need to add a Cosmos DB database as one of the resources in a workspace.
