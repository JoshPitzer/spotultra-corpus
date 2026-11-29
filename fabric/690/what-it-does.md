---
plane: Fabric
spotultra_id: "690"
operation_id: Staging_ListDatasources
capability: agents/data-agent/staging-list-datasources
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 690 — Staging_ListDatasources

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a paginated list of the datasources currently in the staging (draft)
configuration of the specified DataAgent — the editable working area used before a publish makes
changes live.

## What it returns or changes

The response body carries a `value` array of datasource summaries plus
`continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace and one DataAgent within it. Both user identities and
service principal or managed identities are supported.

## Limitations

This reflects only the staging draft, not what end users currently experience. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
