---
plane: Fabric
spotultra_id: "178"
operation_id: Items_GetCosmosDBDatabase
capability: databases/cosmos-db-database/get
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 178 — Items_GetCosmosDBDatabase

## Spec source

`tools/sources/authoring/databases/actions/cosmos-db-database.json` — the operation located by `"x-spotultra-spotultra-id": "178"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/cosmos-db-database.json` (spec record)

"Returns properties of the specified Cosmos DB database." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["get"].summary`)
"The caller must have *read* permissions for the Cosmos DB database." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/cosmosdbdatabase/items/get-cosmos-db-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid), `cosmosDbDatabaseId` (path, required, uuid).
Response 200 OK returns a `CosmosDBDatabase` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (`serverFqdn`, `databaseName`).
Default error codes: `ItemNotFound - The requested item was not found.`
429 response returns a `Retry-After` header for rate limiting.

## Upstream change

The spec copy was brought to `cosmosDbDatabase/swagger.json` paths["/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
