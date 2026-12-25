---
plane: Fabric
spotultra_id: "330"
operation_id: Items_CreateGraphQLApi
capability: graphql-api/graphql-api/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 330 — Items_CreateGraphQLApi

## Spec source

`tools/sources/authoring/graphql-api/actions/graphql-api.json` — the operation located by `"x-spotultra-spotultra-id": "330"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graphql-api/actions/graphql-api.json` (spec record)

Creates a API for GraphQL item in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["post"].description`)
Permissions: The caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["post"].description`)
Required Delegated Scopes: GraphQLApi.ReadWrite.All or Item.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["post"].description`)
Limitations: To create a GraphQLApi the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/graphQLApis"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqlapi/items/create-graphqlapi

To create a GraphQLApi item with a public definition, refer to the GraphQLApi definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body fields: `displayName` (required) — the display name, must follow naming rules for the item type; `description` — maximum length 256 characters; `folderId` — if not specified or null, the item is created with the workspace as its folder; `definition` — the API for GraphQL public definition (format and parts); `sensitivityLabelSettings` — the sensitivity label settings for the item.
Responses: 201 Created returns the created GraphQLApi object. 202 Accepted means the GraphQLApi is provisioning, and returns headers Location (the URL of the operation status), x-ms-operation-id (used with long running operations APIs to track state), and Retry-After (seconds to wait before retrying).
429 Too Many Requests: rate limit exceeded, with a `Retry-After` header.
Other status codes error codes: InvalidItemType - Item type is invalid; ItemDisplayNameAlreadyInUse - Item display name is already used; CorruptedPayload - The provided payload is corrupted; WorkspaceItemsLimitExceeded - Workspace item limit exceeded.

## Upstream change

The spec copy was brought to `graphQLApi/swagger.json` paths["/workspaces/{workspaceId}/graphQLApis"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
