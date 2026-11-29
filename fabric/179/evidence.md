---
plane: Fabric
spotultra_id: "179"
operation_id: Items_UpdateCosmosDBDatabase
capability: databases/cosmos-db-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 179 — Items_UpdateCosmosDBDatabase

## Spec source

`tools/sources/authoring/databases/actions/cosmos-db-database.json` — the operation located by `"x-spotultra-spotultra-id": "179"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/cosmos-db-database.json` (spec record)

"Updates the properties of the specified Cosmos DB database." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["patch"].summary`)
"The caller must have *read and write* permissions for the Cosmos DB database." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["patch"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["patch"].description`)
Request body (`UpdateCosmosDBDatabaseRequest`): `description` (optional string — "The Cosmos DB database description. Maximum length is 256 characters." (`definitions["cosmosDbDatabase.CreateCosmosDBDatabaseRequest"].properties.description.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/cosmosdbdatabase/items/update-cosmos-db-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid), `cosmosDbDatabaseId` (path, required, uuid).
Response 200 OK returns the updated `CosmosDBDatabase` object.
Default error codes: `ItemNotFound - The requested item was not found.`, `InvalidRequest - Invalid update request.`
429 response returns a `Retry-After` header for rate limiting.

## Upstream change

The spec copy was brought to `cosmosDbDatabase/swagger.json` paths["/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
