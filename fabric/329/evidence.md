---
plane: Fabric
spotultra_id: "329"
operation_id: Items_ListGraphQLApis
capability: graphql-api/graphql-api/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 329 — Items_ListGraphQLApis

## Spec source

`tools/sources/authoring/graphql-api/actions/graphql-api.json` — the operation located by `"x-spotultra-spotultra-id": "329"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graphql-api/actions/graphql-api.json` (spec record)

Returns a list of API for GraphQL items from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["get"].summary`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["get"].description`)
Permissions: The caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqlapi/items/list-graphqlapis

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Query parameter `recursive`: Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true.
Query parameter `rootFolderId`: This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder.
Query parameter `continuationToken`: A token for retrieving the next page of results.
Response 200 (GraphQLApis object) fields: `value` (array of GraphQLApi items), `continuationToken` (the token for the next result set batch; removed from the response when there are no more records), `continuationUri` (the URI of the next result set batch; removed from the response when there are no more records).
Each GraphQLApi item can include: id, displayName, description, type, workspaceId, folderId, tags, defaultIdentity, sensitivityLabel.
429 Too Many Requests: The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests.
Other status codes error code: InvalidItemType - Invalid item type.

## Upstream change

The spec copy was brought to `graphQLApi/swagger.json` paths["/workspaces/{workspaceId}/graphQLApis"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
