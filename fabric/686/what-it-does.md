---
plane: Fabric
spotultra_id: "686"
operation_id: Published_ListDatasourceElements
capability: agents/data-agent/published-list-datasource-elements
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 686 — Published_ListDatasourceElements

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/elements` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the schema elements — such as tables and columns — at one level of the
schema tree for a datasource in the published (live) configuration of the specified DataAgent.
An optional `rootId` selects which level of the tree to list; omitting it lists the top level.

## What it returns or changes

The response body carries a `value` array of schema element summaries plus
`continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one published datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

This reflects only the published schema snapshot. The service enforces a rate limit; when
exceeded, it returns HTTP 429 with a `Retry-After` header.
