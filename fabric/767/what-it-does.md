---
plane: Fabric
spotultra_id: "767"
operation_id: Published_ListDatasourceTopics
capability: agents/data-agent/published-list-datasource-topics
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 767 — Published_ListDatasourceTopics

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the topic files of a datasource in the published (live) configuration of a data agent. It returns file names only; content is downloaded separately with fabric/768.

## What it returns or changes

Returns 200 with a `value` array of topics, each with a `fileName`. The list is paginated with `continuationToken` and `continuationUri`. `ItemNotFound` is returned when the data agent or datasource is not found.

## Who can call it and at what scope

The read is scoped to one datasource of one data agent's published configuration. The caller must have read permissions for the DataAgent. Required delegated scopes: Item.Read.All, Item.ReadWrite.All, DataAgent.Read.All or DataAgent.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

Data Agent configuration management is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded. Results are paginated.
