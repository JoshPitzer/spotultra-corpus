---
plane: Fabric
spotultra_id: "821"
operation_id: Staging_FormatDatasourceTopic
capability: agents/data-agent/staging-format-datasource-topic
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/format
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 821 — Staging_FormatDatasourceTopic

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/format` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns a formatted version of a staging topic file's content, with YAML frontmatter (`name` and `description`) and structured markdown. If the file has no frontmatter, a name and description are generated from the content. The stored file is not changed.

## What it returns or changes

The `fileName` query parameter names the topic file (for example `company-policies.md`) and must end with `.md`. Returns 200 with the formatted markdown content and an `ETag` header for the topic file. The call can be long-running and may return 202 while formatting is in progress, to be followed through the long-running operation APIs. To apply the formatting, the caller uploads the returned content with fabric/850. `InvalidRequest` is returned when `fileName` is missing or does not end with `.md`.

## Who can call it and at what scope

The call is scoped to one datasource of one data agent's staging configuration and does not change it. The caller must have read permissions for the DataAgent. Required delegated scopes: Item.Read.All, Item.ReadWrite.All, DataAgent.Read.All or DataAgent.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

Data Agent configuration management is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
