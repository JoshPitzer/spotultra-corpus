---
plane: Fabric
spotultra_id: "332"
operation_id: Items_GetGraphQLApi
capability: graphql-api/graphql-api/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 332 — Items_GetGraphQLApi

## Spec source

`tools/sources/authoring/graphql-api/actions/graphql-api.json` — the operation located by `"x-spotultra-spotultra-id": "332"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graphql-api/actions/graphql-api.json` (spec record)

Returns properties of the specified API for GraphQL. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["get"].summary`)
Permissions: The caller must have *read* permissions for the GraphQLApi. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["get"].description`)
Required Delegated Scopes: GraphQLApi.Read.All or GraphQLApi.ReadWrite.All or Item.Read.All or Item.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqlapi/items/get-graphqlapi

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response 200 (GraphQLApi object) fields: id, displayName, description, type, workspaceId, and, when set, folderId, tags, defaultIdentity, sensitivityLabel.
429 Too Many Requests: rate limit exceeded, with a `Retry-After` header.
Other status codes error code: ItemNotFound - The requested item was not found.

## Upstream change

The spec copy was brought to `graphQLApi/swagger.json` paths["/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
