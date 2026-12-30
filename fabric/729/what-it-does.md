---
plane: Fabric
spotultra_id: "729"
operation_id: RecoverableItems_RecoverItem
capability: workspaces-folders/recoverable-items/recover-item
method: POST
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}/recover
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 729 — RecoverableItems_RecoverItem

## Operation

POST `/v1/workspaces/{workspaceId}/recoverableItems/{itemId}/recover` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation recovers a soft-deleted Fabric item back to the Active state in the specified
workspace. If the item has child items, all of them are recovered as well. The operation
supports partial success: if a child item fails to recover, that child and its descendants stay
soft-deleted while unaffected items are still recovered. It supports long-running operations.

## What it returns or changes

The call is accepted with 202 (`Location`, `x-ms-operation-id`, `Retry-After`) and the recovery
completes in the background; the outcome is then read through the long-running operation APIs
(fabric/91 for the state, fabric/92 for the result). The result is a JSON array with one entry
per recovered item: the item itself and each child item recovered with it, each with `id`,
`type`, `displayName`, `description` and `workspaceId`. The contract reads a synchronous 200,
which was not seen live, as the same array.

## Who can call it and at what scope

The request is scoped to one workspace and one recoverable item (and its descendants) within it;
the caller must have Admin, Member, or Contributor workspace role. A signed-in user identity is
supported. This corpus conservatively routes the generic operation through delegated identity
because Microsoft makes service-principal and managed-identity support conditional on the
recovered item type; this is application policy, not a claim of Microsoft application-identity
non-support.

## Limitations

A paginated report cannot be recovered: deleting it (fabric/675) is permanent. Whether service-principal or managed-identity callers can invoke this depends on the specific
item type being recovered — check the corresponding item-type API to confirm support. A child
item that fails to recover, and its descendants, remain soft-deleted even when the rest of the
recovery succeeds.
