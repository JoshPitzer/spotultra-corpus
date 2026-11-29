---
plane: Fabric
spotultra_id: "177"
operation_id: Items_DeleteCosmosDBDatabase
capability: databases/cosmos-db-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 177 — Items_DeleteCosmosDBDatabase

## Use this when

- You have identified a specific Cosmos DB database and want it removed from the workspace.
- You're cleaning up unused or obsolete Cosmos DB databases and want them soft-deleted so they can still be recovered if needed.
- You need to permanently remove a Cosmos DB database with no possibility of recovery.
- You're decommissioning a workspace's resources and one of the items to remove is a Cosmos DB database.
- You created a Cosmos DB database by mistake or for testing and want it deleted.
