---
plane: Fabric
spotultra_id: "692"
operation_id: Staging_ListDatasourceElements
capability: agents/data-agent/staging-list-datasource-elements
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 692 — Staging_ListDatasourceElements

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the schema elements at one level of the schema tree for a datasource in
the staging (draft) configuration of the specified DataAgent. An optional `rootId` selects which
level of the tree to list.

## What it returns or changes

The response body carries a `value` array of schema element summaries plus
`continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one staging datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

This reflects only the staging schema snapshot. The service enforces a rate limit; when
exceeded, it returns HTTP 429 with a `Retry-After` header.
