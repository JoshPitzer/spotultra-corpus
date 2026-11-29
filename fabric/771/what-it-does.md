---
plane: Fabric
spotultra_id: "771"
operation_id: Staging_ListDatasourceTopics
capability: agents/data-agent/staging-list-datasource-topics
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 771 — Staging_ListDatasourceTopics

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the topic files of a datasource in the staging (draft) configuration of a data agent. It returns file names only; content is downloaded with fabric/772.

## What it returns or changes

Returns 200 with a `value` array of topics, each with a `fileName`. The list is paginated with `continuationToken` and `continuationUri`. `ItemNotFound` is returned when the data agent or datasource is not found.

## Who can call it and at what scope

The read is scoped to one datasource of one data agent's staging configuration. The caller must have read permissions for the DataAgent. Required delegated scopes: Item.Read.All, Item.ReadWrite.All, DataAgent.Read.All or DataAgent.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

Data Agent configuration management is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded. Results are paginated.
