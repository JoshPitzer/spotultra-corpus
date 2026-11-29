---
plane: Fabric
spotultra_id: "333"
operation_id: Items_UpdateGraphQLApi
capability: graphql-api/graphql-api/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 333 — Items_UpdateGraphQLApi

## Operation

PATCH `/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of an existing API for GraphQL item, identified by its workspace ID and item ID.

The caller can change the item's display name and/or its description; the display name must follow the naming rules for the item type, and the description is limited to 256 characters.

It does not touch the item's GraphQL schema or definition content — changing that is a separate operation.

## What it returns or changes

Returns the updated GraphQLApi item reflecting the new displayName and/or description, along with its id, type, workspaceId, and sensitivityLabel when set. It changes tenant state by modifying the display name and/or description of the targeted item; the item's identity, its GraphQL schema, and other items in the workspace are unaffected.

## Who can call it and at what scope

The effect is caller-scoped to the target item, not tenant-wide: the caller must have read and write permissions for that specific GraphQLApi item. The required delegated scope is GraphQLApi.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The service may return 429 Too Many Requests with a `Retry-After` header. Errors: ItemNotFound if the item does not exist, InvalidRequest for an invalid update request. The description is capped at 256 characters.
