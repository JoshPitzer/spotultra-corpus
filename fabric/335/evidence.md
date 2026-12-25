---
plane: Fabric
spotultra_id: "335"
operation_id: Items_UpdateGraphQLApiDefinition
capability: graphql-api/graphql-api/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 335 — Items_UpdateGraphQLApiDefinition

## Spec source

`tools/sources/authoring/graphql-api/actions/graphql-api.json` — the operation located by `"x-spotultra-spotultra-id": "335"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graphql-api/actions/graphql-api.json` (spec record)

Overrides the definition for the specified API for GraphQL. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition"]["post"].description`)
Updating the GraphQLApi's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition"]["post"].description`)
Permissions: The caller must have *read and write* permissions for the GraphQLApi. (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: GraphQLApi.ReadWrite.All or Item.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqlapi/items/update-graphqlapi-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Query parameter `updateMetadata`: When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file.
Request body field: `definition` (required) — a GraphQLApiPublicDefinition object (format and parts, each with path, payload, payloadType).
Responses: 200 OK — Request completed successfully (no response body). 202 Accepted — Update definition is in progress, with headers Location, x-ms-operation-id, and Retry-After.
429 Too Many Requests: rate limit exceeded, with a `Retry-After` header.
Other status codes error codes: OperationNotSupportedForItem - Operation not supported for requested item; CorruptedPayload - The provided payload is corrupted.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, an API with every action but Query disabled was updated with only Query enabled and Delete disabled. Query_by_pk, Create and Update, which were left out, were stored as `Enabled`.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
