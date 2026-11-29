---
plane: Fabric
spotultra_id: "681"
operation_id: Staging_DeleteDatasource
capability: agents/data-agent/delete-datasource
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 681 — Staging_DeleteDatasource

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a datasource from the staging (draft) configuration of the specified
DataAgent. It does not affect the published, live configuration until a publish is performed.

## What it returns or changes

The response carries no body on success; the datasource is removed from the staging
configuration.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one staging datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

The caller must have write permission on the DataAgent. The service enforces a rate limit; when
exceeded, it returns HTTP 429 with a `Retry-After` header.
