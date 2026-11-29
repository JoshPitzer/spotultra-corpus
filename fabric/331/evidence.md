---
plane: Fabric
spotultra_id: "331"
operation_id: Items_DeleteGraphQLApi
capability: graphql-api/graphql-api/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 331 — Items_DeleteGraphQLApi

## Spec source

`tools/sources/authoring/graphql-api/actions/graphql-api.json` — the operation located by `"x-spotultra-spotultra-id": "331"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graphql-api/actions/graphql-api.json` (spec record)

Deletes the specified API for GraphQL. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["delete"].summary`)
Permissions: The caller must have *write* permissions for the GraphQLApi. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["delete"].description`)
Required Delegated Scopes: GraphQLApi.ReadWrite.All or Item.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqlapi/items/delete-graphqlapi

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Query parameter `hardDelete`: Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it.
Responses: 200 OK — Request completed successfully (no response body shown in the examples).
429 Too Many Requests: rate limit exceeded, with a `Retry-After` header.
Other status codes error codes: ItemNotFound - The requested item was not found; InsufficientWorkspaceRole - User doesn't have sufficient workspace role; FeatureNotAvailable - This could be due to the soft deletion feature not being available; UnsupportedItemType - This could be due to the soft deletion feature not supported by the requested item type; TenantSwitchDisabled - This could be due to the soft deletion feature being disabled by the tenant admin; InvalidTargetItemStateForSoftDeletion - The item is in invalid states for soft deletion; InvalidParentItemStateForSoftDeletion - The item's parent item is not in Active state.
