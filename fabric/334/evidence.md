---
plane: Fabric
spotultra_id: "334"
operation_id: Items_GetGraphQLApiDefinition
capability: graphql-api/graphql-api/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 334 — Items_GetGraphQLApiDefinition

## Spec source

`tools/sources/authoring/graphql-api/actions/graphql-api.json` — the operation located by `"x-spotultra-spotultra-id": "334"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graphql-api/actions/graphql-api.json` (spec record)

Returns the specified GraphQLApi public definition. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition"]["post"].description`)
When you get a GraphQLApi public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition"]["post"].description`)
Permissions: The caller must have *read and write* permissions for the GraphQLApi. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition"]["post"].description`)
Required Delegated Scopes: GraphQLApi.ReadWrite.All or Item.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition"]["post"].description`)
Limitations: This API is blocked for a with an encrypted sensitivity label. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqlapi/items/get-graphqlapi-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Query parameter `format`: The format of the GraphQLApi public definition.
Responses: 200 OK returns a GraphQLApiDefinitionResponse containing `definition` (a GraphQLApiPublicDefinition with `format` and `parts`, each part having `path`, `payload`, and `payloadType`). 202 Accepted means retrieving the definition is in progress, and returns headers Location, x-ms-operation-id, and Retry-After.
429 Too Many Requests: rate limit exceeded, with a `Retry-After` header.
Other status codes error code: OperationNotSupportedForItem - Operation not supported for requested item.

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
