---
plane: Fabric
spotultra_id: "334"
operation_id: Items_GetGraphQLApiDefinition
capability: graphql-api/graphql-api/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 334 — Items_GetGraphQLApiDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full public definition — the underlying GraphQL schema content — of a specific API for GraphQL item, identified by its workspace ID and item ID.

The definition is returned as one or more parts, each with a path, a base64-encoded payload, and a payload type. An optional `format` query parameter can be used to select the definition's format.

The item's sensitivity label is not included in the returned definition, and the call is blocked when the item carries an encrypted sensitivity label.

Because retrieving a definition can take time, the operation may complete synchronously with a 200 OK response, or return 202 Accepted with a Location header, an x-ms-operation-id, and a Retry-After value that the caller uses to poll the long-running operation until it finishes.

## What it returns or changes

Returns a GraphQLApiDefinitionResponse containing the item's definition — its format and an array of parts (path, payload, payloadType). This is a read-only operation; retrieving the definition changes no tenant state.

## Who can call it and at what scope

The returned content is caller-scoped to the target item, not tenant-wide: the caller must have read and write permissions for that specific GraphQLApi item. The required delegated scope is GraphQLApi.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The operation is blocked when the item has an encrypted sensitivity label. The service may return 429 Too Many Requests with a `Retry-After` header. The error code OperationNotSupportedForItem occurs if the operation is not supported for the requested item.
