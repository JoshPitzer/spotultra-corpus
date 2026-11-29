---
plane: Fabric
spotultra_id: "691"
operation_id: Staging_GetDatasource
capability: agents/data-agent/staging-get-datasource
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 691 — Staging_GetDatasource

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns metadata for one specific datasource in the staging (draft) configuration
of the specified DataAgent, identified by its ID.

## What it returns or changes

The response body is the datasource's metadata: its type, state, and connection details.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one staging datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

This reflects only the staging draft. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
