---
plane: Fabric
spotultra_id: "181"
operation_id: Items_UpdateCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

## Spec source

`tools/sources/authoring/databases/actions/cosmos-db-database.json` — the operation located by `"x-spotultra-spotultra-id": "181"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/cosmos-db-database.json` (spec record)

"Overrides the definition for the specified Cosmos DB database. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition"]["post"].description`)
"Updating the Cosmos DB database's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition"]["post"].description`)
"The caller must have *read and write* permissions for the CosmosDBDatabase." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition"]["post"].description`)
URI parameters: `workspaceId` (path, required, uuid), `cosmosDbDatabaseId` (path, required, uuid), `updateMetadata` (query, boolean, optional — "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file. NOTE: The CosmosDBDatabase item type does not support renaming via the .platform file." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition"]["post"].parameters[2].description`)).
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition"]["post"].responses["200"].description`) 202 Accepted — "Update definition is in progress," (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.

### https://learn.microsoft.com/en-us/rest/api/fabric/cosmosdbdatabase/items/update-cosmos-db-database-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body: `definition` (required `CosmosDBDatabaseDefinition`, made of `parts`, each with `path`, `payload`, and `payloadType`).
Default error codes: `OperationNotSupportedForItem - Operation not supported for requested item.`, `CorruptedPayload - The provided payload is corrupted.`
429 response returns a `Retry-After` header for rate limiting.

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, an update that held one of two containers left the other in place with its document. A default time to live, a vector policy, a full-text policy and an indexing policy left out of a container that was sent were cleared or went back to the default. Changing or leaving out the partition key, and changing, adding or leaving out unique keys, was refused with `ContainerOperationFailure`.
