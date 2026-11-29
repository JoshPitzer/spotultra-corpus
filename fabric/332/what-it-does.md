---
plane: Fabric
spotultra_id: "332"
operation_id: Items_GetGraphQLApi
capability: graphql-api/graphql-api/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 332 — Items_GetGraphQLApi

## Operation

GET `/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single API for GraphQL item, identified by its workspace ID and item ID.

The returned properties include the item's id, display name, description, item type, and workspace ID, along with its folder ID, tags, default identity, and sensitivity label when those are set.

It is used when the specific item's identifier is already known and its current details are needed, rather than browsing the workspace's full set of items.

## What it returns or changes

Returns a single GraphQLApi object with the item's id, displayName, description, type, workspaceId, and — when applicable — folderId, tags, defaultIdentity, and sensitivityLabel. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

Results are caller-scoped to the target item, not tenant-wide: the caller must have read permissions for that specific GraphQLApi item. The required delegated scope is GraphQLApi.Read.All or GraphQLApi.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The service may return 429 Too Many Requests with a `Retry-After` header. The error code ItemNotFound occurs if the specified item does not exist. None stated beyond these.
