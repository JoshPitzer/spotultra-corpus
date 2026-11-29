---
plane: Fabric
spotultra_id: "180"
operation_id: Items_GetCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 180 — Items_GetCosmosDBDatabaseDefinition

## Spec source

`tools/sources/authoring/databases/actions/cosmos-db-database.json` — the operation located by `"x-spotultra-spotultra-id": "180"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/cosmos-db-database.json` (spec record)

"Returns the specified Cosmos DB database public definition. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition"]["post"].description`)
"When you get a Cosmos DB database's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition"]["post"].description`)
"The caller must have *read and write* permissions for the CosmosDBDatabase." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition"]["post"].description`)
Limitations: "This API is blocked for a notebook with an encrypted sensitivity label." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition"]["post"].description`)
URI parameters: `workspaceId` (path, required, uuid), `cosmosDbDatabaseId` (path, required, uuid), `format` (query, string, optional — "The format of the Cosmos DB database public definition." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition"]["post"].parameters[2].description`)).
Responses: 200 OK returns a `CosmosDBDatabaseDefinitionResponse` containing a `definition` object made of `parts` (each part has a `path`, a `payload`, and a `payloadType` such as `InlineBase64`). 202 Accepted means "Retrieving the definition is in progress," (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.

### https://learn.microsoft.com/en-us/rest/api/fabric/cosmosdbdatabase/items/get-cosmos-db-database-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Default error codes: `OperationNotSupportedForItem - Operation not supported for requested item.`
429 response returns a `Retry-After` header for rate limiting.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
