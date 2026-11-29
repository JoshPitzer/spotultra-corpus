---
plane: Fabric
spotultra_id: "177"
operation_id: Items_DeleteCosmosDBDatabase
capability: databases/cosmos-db-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 177 — Items_DeleteCosmosDBDatabase

## Spec source

`tools/sources/authoring/databases/actions/cosmos-db-database.json` — the operation located by `"x-spotultra-spotultra-id": "177"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/cosmos-db-database.json` (spec record)

"Deletes the specified Cosmos DB database." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["delete"].summary`)
"The caller must have *write* permissions for the Cosmos DB database." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["delete"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["delete"].description`)
URI parameters: `workspaceId` (path, required, uuid), `cosmosDbDatabaseId` (path, required, uuid), `hardDelete` (query, boolean, optional — "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["delete"].parameters[2].description`)).
Response 200 OK: "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["delete"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/cosmosdbdatabase/items/delete-cosmos-db-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Default error codes: `ItemNotFound - The requested item was not found.`, `InsufficientWorkspaceRole - User doesn't have sufficient workspace role.`, `FeatureNotAvailable - This could be due to the soft deletion feature not being available.`, `UnsupportedItemType - This could be due to the soft deletion feature not supported by the requested item type.`, `TenantSwitchDisabled - This could be due to the soft deletion feature being disabled by the tenant admin.`, `InvalidTargetItemStateForSoftDeletion - The item is in invalid states for soft deletion.`, `InvalidParentItemStateForSoftDeletion - The item's parent item is not in Active state.`
429 response returns a `Retry-After` header for rate limiting.
