---
plane: Fabric
spotultra_id: "684"
operation_id: Published_ListDatasources
capability: agents/data-agent/published-list-datasources
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 684 — Published_ListDatasources

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a paginated list of the datasources currently in the published (live)
configuration of the specified DataAgent — the data sources end users' questions are actually
run against, as opposed to the draft staging configuration.

## What it returns or changes

The response body carries a `value` array of datasource summaries plus
`continuationToken`/`continuationUri` for paging through a large list.

## Who can call it and at what scope

The request is scoped to one workspace and one DataAgent within it. Both user identities and
service principal or managed identities are supported.

## Limitations

This reflects only the published state; changes made in staging are invisible here until
published. The data agent must have been published at least once (Fabric 703): for one that never was, the service answers 404 `DataAgentNotPublished` ("The data agent has not been published yet"). The service enforces a rate limit; when exceeded, it returns HTTP 429 with a
`Retry-After` header.
