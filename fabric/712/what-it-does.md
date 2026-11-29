---
plane: Fabric
spotultra_id: "712"
operation_id: Items_ListPlans
capability: plans/plans/list-plans
method: GET
path: /v1/workspaces/{workspaceId}/plans
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 712 — Items_ListPlans

## Operation

GET `/v1/workspaces/{workspaceId}/plans` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a paginated list of plans from the specified workspace.

## What it returns or changes

The response body carries a `value` array of plan summaries (`id`, `displayName`, `description`,
`type`, `workspaceId`, `folderId`, tags, default identity, sensitivity label) plus
`continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace; results can optionally be narrowed to one folder via
`rootFolderId`, or limited to that folder alone (non-recursive) via `recursive: false`. Both
user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
