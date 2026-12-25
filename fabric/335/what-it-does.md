---
plane: Fabric
spotultra_id: "335"
operation_id: Items_UpdateGraphQLApiDefinition
capability: graphql-api/graphql-api/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 335 — Items_UpdateGraphQLApiDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the public definition — the GraphQL schema content — of an existing API for GraphQL item, identified by its workspace ID and item ID.

The caller supplies a new definition made up of one or more parts, each with a path, a base64-encoded payload, and a payload type. The supplied definition replaces the item's existing definition entirely. For a table, an action left out is stored as `Enabled`, so an update can switch on a mutation that was disabled: send every disabled action again.

When the optional `updateMetadata` parameter is set to true and a `.platform` file is included among the supplied parts, the item's metadata (such as its display name) is refreshed from that file's contents at the same time.

Updating the definition does not affect the item's sensitivity label. Because the update can take time, it may complete synchronously with a 200 OK response, or return 202 Accepted with a Location header, an x-ms-operation-id, and a Retry-After value that the caller uses to poll the long-running operation until it finishes.

## What it returns or changes

Returns 200 OK with no response body on synchronous completion, or 202 Accepted with operation-tracking headers. It changes tenant state by replacing the targeted item's GraphQL definition content; when `updateMetadata` is set and a `.platform` file is supplied, the item's metadata may also change. The item's sensitivity label is left unaffected.

## Who can call it and at what scope

The effect is caller-scoped to the target item, not tenant-wide: the caller must have read and write permissions for that specific GraphQLApi item. The required delegated scope is GraphQLApi.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The service may return 429 Too Many Requests with a `Retry-After` header. Errors: OperationNotSupportedForItem if the operation is not supported for the requested item, CorruptedPayload if the provided payload is corrupted.
