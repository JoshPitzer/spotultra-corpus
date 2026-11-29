---
plane: Fabric
spotultra_id: "687"
operation_id: Published_ListDatasourceFewshots
capability: agents/data-agent/published-list-datasource-fewshots
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 687 — Published_ListDatasourceFewshots

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/fewshots` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a paginated list of the fewshots — example question-and-query pairs used
to guide the DataAgent's natural-language-to-query translation — in the published (live)
configuration of a datasource.

## What it returns or changes

The response body carries a `value` array of fewshot summaries plus
`continuationToken`/`continuationUri` for paging.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one published datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

This reflects only the published fewshots. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
