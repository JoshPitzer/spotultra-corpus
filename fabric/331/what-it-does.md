---
plane: Fabric
spotultra_id: "331"
operation_id: Items_DeleteGraphQLApi
capability: graphql-api/graphql-api/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 331 — Items_DeleteGraphQLApi

## Operation

DELETE `/v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}` — fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a specific API for GraphQL item, identified by its workspace ID and item ID.

By default the item is soft-deleted when the item type supports soft deletion, meaning it may remain recoverable for a period afterward. Passing `hardDelete=true` instead permanently deletes the item so it cannot be recovered.

The caller must hold write permissions for the specific item being deleted, and the request fails with an ItemNotFound error if the item does not exist.

## What it returns or changes

Returns 200 OK with no response body on success. It changes tenant state by removing the specified API for GraphQL item from the workspace — soft-deleted (recoverable, where supported) or permanently deleted, depending on the `hardDelete` parameter.

## Who can call it and at what scope

The effect is caller-scoped to the target item: the caller must have write permissions for that specific GraphQLApi item, and the removal is confined to that one item within the workspace, not tenant-wide. The required delegated scope is GraphQLApi.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Soft deletion may be unavailable (FeatureNotAvailable), unsupported for this item type (UnsupportedItemType), or disabled by tenant policy (TenantSwitchDisabled). The item or its parent item may be in a state that blocks soft deletion (InvalidTargetItemStateForSoftDeletion, InvalidParentItemStateForSoftDeletion). The service may return 429 Too Many Requests with a `Retry-After` header. Errors ItemNotFound and InsufficientWorkspaceRole can also occur.
