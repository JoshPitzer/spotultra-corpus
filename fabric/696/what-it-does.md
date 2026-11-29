---
plane: Fabric
spotultra_id: "696"
operation_id: Staging_UpdateDatasource
capability: agents/data-agent/update-datasource
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 696 — Staging_UpdateDatasource

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates metadata for a specific datasource in the staging (draft) configuration
of the specified DataAgent.

## What it returns or changes

On success the response is the updated datasource's staging metadata.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one staging datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

This changes only the staging draft; it takes effect for end users only after a publish. The
service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
