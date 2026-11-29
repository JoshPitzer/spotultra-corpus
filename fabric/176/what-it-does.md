---
plane: Fabric
spotultra_id: "176"
operation_id: Items_CreateCosmosDBDatabase
capability: databases/cosmos-db-database/create
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 176 — Items_CreateCosmosDBDatabase

## Operation

POST `/v1/workspaces/{workspaceId}/cosmosDbDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Cosmos DB database item inside a specified Fabric workspace. The caller supplies a display name and, optionally, a description, a structural definition (containers, indexing policy, partition key, and related settings), and sensitivity label settings; Fabric provisions a new Cosmos DB database item accordingly.

Because provisioning a Cosmos DB database can take time, this operation is a long-running operation: the call may complete immediately with the new item, or it may return an in-progress response that the caller tracks to completion using the returned operation status URL.

## What it returns or changes

This is a write operation: it adds a new Cosmos DB database item to the target workspace. On immediate success it returns the created `CosmosDBDatabase` object, including its assigned item ID, display name, description, type, workspace ID, and Cosmos DB database properties (`serverFqdn` and `databaseName`, the latter set automatically from the display name). If provisioning takes longer, the response indicates the operation is in progress and provides a `Location` URL, an `x-ms-operation-id`, and a `Retry-After` interval for polling until provisioning finishes. Supplying a `definition` at creation time sets the new database's container and indexing structure; supplying `sensitivityLabelSettings` applies a sensitivity label to the new item.

## Who can call it and at what scope

The effect is scoped to the specified workspace: the caller must hold at least a *contributor* workspace role on that workspace. The required delegated scope is `Item.ReadWrite.All`. The API supports both user identities and service principal / managed identity callers.

## Limitations

To create a Cosmos DB database, the workspace must be on a supported Fabric capacity. The service enforces a rate limit; when exceeded, a 429 response is returned with a `Retry-After` header. The display name must be unique within its scope, or creation fails with `ItemDisplayNameAlreadyInUse`.
