---
plane: Fabric
spotultra_id: "536"
operation_id: Items_DeleteOperationsAgent
capability: agents/operations-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 536 — Items_DeleteOperationsAgent

## Operation

DELETE `/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific, already-identified OperationsAgent item from a Fabric workspace. An OperationsAgent is a Fabric item (currently in Preview) that can be configured to monitor conditions and trigger responses; this operation removes that item itself, not just its configuration.

By default, the item is soft-deleted if the item type supports soft deletion — meaning it is removed from active use but recoverable, and it still counts toward the workspace's item limit while in that state. The caller can instead request a hard delete by setting the `hardDelete` query parameter to `true`, which permanently removes the item and makes it unrecoverable.

Both the workspace and the specific OperationsAgent to delete are identified by ID in the request path — this operation does not search for or list items; the caller must already know which item to remove.

## What it returns or changes

On success, this operation removes the specified OperationsAgent item from the workspace: soft-deleted by default, or permanently and unrecoverably deleted if `hardDelete=true` is passed. A successful call returns a 200 status with no response body.

The one notable optional parameter is `hardDelete` (boolean, query): when omitted or `false`, the item is soft-deleted (if the item type supports it); when `true`, the item is permanently deleted and cannot be recovered.

## Who can call it and at what scope

Effects are scoped to the single workspace and single item identified in the request — this operation deletes exactly one OperationsAgent in one workspace and does not affect other items, workspaces, or the tenant as a whole. The caller must have *write* permissions for the OperationsAgent to perform a (default) soft delete; performing a hard/permanent delete additionally requires the caller to hold the workspace *Admin* role. The required delegated scope is Item.ReadWrite.All. It supports calls made by a user identity; service principals and managed identities are not supported for this operation.

## Limitations

OperationsAgent is currently in Preview. Requests are subject to service rate limiting, which returns a 429 response with a `Retry-After` header. Soft deletion may not be available for every item state or configuration: documented failure conditions include the item not being found, the caller lacking sufficient workspace role, the soft-deletion feature not being available or not supported for this item type, the tenant admin having disabled the soft-deletion feature, and the target item or its parent item being in an invalid state for soft deletion.
