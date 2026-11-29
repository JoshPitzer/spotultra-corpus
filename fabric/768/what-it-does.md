---
plane: Fabric
spotultra_id: "768"
operation_id: Published_DownloadDatasourceTopic
capability: agents/data-agent/published-download-datasource-topic
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics/content
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 768 — Published_DownloadDatasourceTopic

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics/content` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Downloads the content of one topic file from a datasource in the published (live) configuration of a data agent. The content is raw markdown.

## What it returns or changes

The `fileName` query parameter names the topic file (for example `company-policies.md`) and must end with `.md`. Returns 200 with the raw markdown content of the file and an `ETag` header for it. `ItemNotFound` is returned when the data agent, datasource or file is not found.

## Who can call it and at what scope

The read is scoped to one datasource of one data agent's published configuration. The caller must have read permissions for the DataAgent. Required delegated scopes: Item.Read.All, Item.ReadWrite.All, DataAgent.Read.All or DataAgent.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

Data Agent configuration management is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
