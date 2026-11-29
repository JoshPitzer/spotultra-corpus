---
plane: Fabric
spotultra_id: "707"
operation_id: MaterializedLakeViews_ListMlvExecutionDefinitions
capability: lakehouse/materialized-lake-view-execution-definitions/list-mlv-execution-definitions
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 707 — MaterializedLakeViews_ListMlvExecutionDefinitions

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a paginated list of the materialized lake view execution definitions
configured on the specified lakehouse.

## What it returns or changes

The response body carries a `value` array of execution definition summaries plus
`continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace and one lakehouse within it. Both user identities and
service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
