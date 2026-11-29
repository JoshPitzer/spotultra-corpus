---
plane: Fabric
spotultra_id: "705"
operation_id: Items_ListDatamarts
capability: datamarts/datamarts/list-datamarts
method: GET
path: /v1/workspaces/{workspaceId}/datamarts
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 705 — Items_ListDatamarts

## Operation

GET `/v1/workspaces/{workspaceId}/datamarts` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a paginated list of datamarts in the specified workspace. Datamarts are
self-service analytical data stores; this is the only datamart operation Microsoft currently
publishes for the Fabric REST API — there is no publicly documented create, get, update, or
delete for this item type, so this list is the corpus's only datamart operation.

## What it returns or changes

The response body carries a `value` array of datamart summaries (`id`, `displayName`,
`description`, `type`, `workspaceId`, `folderId`, tags, default identity, sensitivity label)
plus `continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace; results can optionally be narrowed to one folder via
`rootFolderId`, or limited to that folder alone (non-recursive) via `recursive: false`. Only a
signed-in user identity is supported for this operation; a service principal or managed identity
is not.

## Limitations

Microsoft's REST API does not currently publish a get, create, update, or delete operation for
datamarts; only this list read is available. The service enforces a rate limit; when exceeded,
it returns HTTP 429 with a `Retry-After` header.
