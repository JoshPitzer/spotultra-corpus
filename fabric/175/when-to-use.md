---
plane: Fabric
spotultra_id: "175"
operation_id: Items_ListCosmosDBDatabases
capability: databases/cosmos-db-database/list
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 175 — Items_ListCosmosDBDatabases

## Use this when

- You want to see every Cosmos DB database that exists in a workspace.
- You need to check whether a workspace has any Cosmos DB databases at all before deciding what to do next.
- You're building an inventory or catalog of the Cosmos DB databases across a workspace, including ones tucked into subfolders.
- You want to list only the Cosmos DB databases sitting directly in one specific folder, without pulling in items from other folders.
- You need to page through a large set of Cosmos DB databases in a workspace, one batch at a time.
- You want to confirm a Cosmos DB database's server address or database name but don't yet know its item ID, so you need the full list to find it.
