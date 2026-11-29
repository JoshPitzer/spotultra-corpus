---
plane: Fabric
spotultra_id: "683"
operation_id: Staging_DeleteDatasourceFewshot
capability: agents/data-agent/delete-datasource-fewshot
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 683 — Staging_DeleteDatasourceFewshot

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific fewshot, identified by its ID, from the staging (draft)
configuration of a datasource.

## What it returns or changes

The response carries no body on success; the fewshot is removed from the staging configuration.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, one staging datasource, and one fewshot
within it. Both user identities and service principal or managed identities are supported.

## Limitations

The caller must have write permission on the DataAgent. The service enforces a rate limit; when
exceeded, it returns HTTP 429 with a `Retry-After` header.
