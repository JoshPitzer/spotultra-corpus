---
plane: Fabric
spotultra_id: "177"
operation_id: Items_DeleteCosmosDBDatabase
capability: databases/cosmos-db-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 177 — Items_DeleteCosmosDBDatabase

## Operation

DELETE `/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a specific Cosmos DB database identified by its item ID within a specified workspace. It targets exactly one already-identified item — the caller must know the Cosmos DB database's ID before calling it.

By default, the item is soft-deleted if the item type supports soft deletion; the optional `hardDelete` parameter, when set to `true`, permanently deletes the item so it cannot be recovered.

## What it returns or changes

This is a write operation: it removes the specified Cosmos DB database item from the workspace, either soft-deleting it (recoverable, subject to the type and tenant supporting the feature) or hard-deleting it (permanent, unrecoverable) depending on the `hardDelete` parameter. On success the response body is empty; the operation simply confirms completion.

## Who can call it and at what scope

The effect is scoped to the single named Cosmos DB database and its containing workspace, not tenant-wide: the caller must have *write* permissions for that Cosmos DB database. The required delegated scope is `Item.ReadWrite.All`. The API supports both user identities and service principal / managed identity callers.

## Limitations

Deletion can fail if the item isn't found, if the caller lacks sufficient workspace role, if soft deletion isn't available or isn't supported for the item type, if the tenant has soft deletion switching disabled, or if the item or its parent item is in a state that doesn't permit soft deletion. The service enforces a rate limit; when exceeded, a 429 response is returned with a `Retry-After` header.
