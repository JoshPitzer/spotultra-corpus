---
plane: Fabric
spotultra_id: "280"
operation_id: Items_DeleteEventhouse
capability: eventhouse/eventhouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 280 — Items_DeleteEventhouse

## Operation

DELETE `/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes a specific eventhouse, identified by its item ID, from a workspace. Once removed, the eventhouse and the connection endpoints it exposed are no longer available in that workspace. By default the removal is a soft delete when the item type supports it, meaning the item may be recoverable through the tenant's soft-deletion handling; the caller can instead request a hard delete, which permanently removes the item with no recovery path.

## What it returns or changes

A successful call removes the named eventhouse item from the workspace; there is no response body on success. The `hardDelete` query parameter controls the deletion mode: `true` permanently deletes the item with no recovery, while `false` or omitting the parameter performs a soft delete if the item type supports it. Any KQL databases or other dependents tied to the eventhouse are affected by its removal, since the eventhouse it depended on no longer exists.

## Who can call it and at what scope

The effect is scoped to the single eventhouse item named in the request, within the workspace named in the request — it does not affect other items or other workspaces. The caller must have *write* permissions for the eventhouse, and the request must carry the Eventhouse.ReadWrite.All or Item.ReadWrite.All delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The endpoint is subject to the service's rate limiting: exceeding it returns a 429 response with a `Retry-After` header. The soft-deletion path can fail if the feature isn't available, isn't supported for this item type, has been disabled by the tenant admin, or if the item or its parent item isn't in a valid state for soft deletion. The call also fails if the requested item can't be found or if the caller lacks sufficient workspace role.
