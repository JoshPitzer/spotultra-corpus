---
plane: Fabric
spotultra_id: "725"
operation_id: RecoverableItems_ListRecoverableItems
capability: workspaces-folders/recoverable-items/list-recoverable-items
method: GET
path: /v1/workspaces/{workspaceId}/recoverableItems
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 725 — RecoverableItems_ListRecoverableItems

## Operation

GET `/v1/workspaces/{workspaceId}/recoverableItems` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a paginated list of recoverable (soft-deleted) items in the specified
workspace, each still within its retention window and therefore eligible to be recovered or
permanently deleted.

## What it returns or changes

The response body carries a `value` array of recoverable item summaries (`id`, `displayName`,
`type`, `workspaceId`, `parentItemId`, `retentionExpirationDateTime`, tags) plus
`continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace; results can be filtered by item `type` and by
`recoverableByMe`. Both user identities and service principal or managed identities are
supported.

## Limitations

Only items still within their retention window appear; once retention expires, an item is gone
regardless of this list. A paginated report is deleted for good and never appears here. The service enforces a rate limit; when exceeded, it returns HTTP 429
with a `Retry-After` header.
