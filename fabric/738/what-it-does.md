---
plane: Fabric
spotultra_id: "738"
operation_id: Staging_DeleteDatasourceTopic
capability: agents/data-agent/staging-delete-datasource-topic
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 738 — Staging_DeleteDatasourceTopic

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes one topic file from a datasource in the staging (draft) configuration of a data agent. The published configuration is not changed until the staging configuration is published.

## What it returns or changes

The `fileName` query parameter names the topic file (for example `company-policies.md`) and must end with `.md`. An optional `If-Match` header with the file's ETag (in quotes) makes the delete succeed only if the file has not changed since it was read; otherwise `PreconditionFailed` is returned. A successful call returns 200 with no body. `ItemNotFound` is returned when the data agent, datasource or file is not found.

## Who can call it and at what scope

The change is scoped to one datasource of one data agent's staging configuration. The caller must have contributor or higher permissions for the DataAgent. Required delegated scopes: Item.ReadWrite.All or DataAgent.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

Data Agent configuration management is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
