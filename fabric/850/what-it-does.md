---
plane: Fabric
spotultra_id: "850"
operation_id: Staging_UploadDatasourceTopic
capability: agents/data-agent/staging-upload-datasource-topic
method: PUT
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 850 — Staging_UploadDatasourceTopic

## Operation

PUT `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Uploads a topic file to a datasource in the staging (draft) configuration of a data agent, creating it or replacing an existing file with the same name. The content must be markdown and may start with YAML frontmatter holding `name` and `description`.

## What it returns or changes

The `fileName` query parameter names the topic file (for example `company-policies.md`) and must end with `.md`. The request body is the markdown content. An optional `If-Match` header with the file's ETag (in quotes) makes the upload succeed only if the file has not changed; otherwise `PreconditionFailed` is returned. Returns 200 with an `ETag` header for the updated file. The published configuration changes only after the staging configuration is published with fabric/703.

## Who can call it and at what scope

The change is scoped to one datasource of one data agent's staging configuration. The caller must have contributor or higher permissions for the DataAgent. Required delegated scopes: Item.ReadWrite.All or DataAgent.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

Data Agent configuration management is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
