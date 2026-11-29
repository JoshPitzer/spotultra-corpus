---
plane: Fabric
spotultra_id: "175"
operation_id: Items_ListCosmosDBDatabases
capability: databases/cosmos-db-database/list
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 175 — Items_ListCosmosDBDatabases

## Spec source

`tools/sources/authoring/databases/actions/cosmos-db-database.json` — the operation located by `"x-spotultra-spotultra-id": "175"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/cosmos-db-database.json` (spec record)

"Returns a list of Cosmos DB databases from the specified workspace." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases"]["get"].summary`)
"The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid), `recursive` (query, boolean, optional — "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases"]["get"].parameters[1].description`)), `rootFolderId` (query, uuid, optional — "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases"]["get"].parameters[2].description`)), `continuationToken` (query, string, optional — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/cosmosDbDatabases"]["get"].parameters[3].description`)).
Response 200 OK returns a `CosmosDBDatabases` object: a `value` array of `CosmosDBDatabase` items, plus `continuationToken` and `continuationUri` for paging ("The token for the next result set batch. If there are no more records, it's removed from the response." (`definitions["common.PaginatedResponse"].properties.continuationToken.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/cosmosdbdatabase/items/list-cosmos-db-databases

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Each `CosmosDBDatabase` item carries `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (`serverFqdn`, `databaseName`).
429 response returns a `Retry-After` header for rate limiting. Default error codes include `InvalidItemType - Invalid item type.`

## Upstream change

The spec copy was brought to `cosmosDbDatabase/swagger.json` paths["/workspaces/{workspaceId}/cosmosDbDatabases"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
