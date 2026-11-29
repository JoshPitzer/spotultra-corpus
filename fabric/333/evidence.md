---
plane: Fabric
spotultra_id: "333"
operation_id: Items_UpdateGraphQLApi
capability: graphql-api/graphql-api/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 333 — Items_UpdateGraphQLApi

## Spec source

`tools/sources/authoring/graphql-api/actions/graphql-api.json` — the operation located by `"x-spotultra-spotultra-id": "333"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graphql-api/actions/graphql-api.json` (spec record)

Updates the properties of the specified API for GraphQL. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["patch"].summary`)
Permissions: The caller must have *read and write* permissions for the GraphQLApi. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["patch"].description`)
Required Delegated Scopes: GraphQLApi.ReadWrite.All or Item.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqlapi/items/update-graphqlapi

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body fields: `displayName` — the API for GraphQL display name, must follow naming rules for the item type; `description` — maximum length 256 characters.
Response 200 returns the updated GraphQLApi object.
429 Too Many Requests: rate limit exceeded, with a `Retry-After` header.
Other status codes error codes: ItemNotFound - The requested item was not found; InvalidRequest - Invalid update request.

## Upstream change

The spec copy was brought to `graphQLApi/swagger.json` paths["/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
