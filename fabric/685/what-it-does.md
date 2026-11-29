---
plane: Fabric
spotultra_id: "685"
operation_id: Published_GetDatasource
capability: agents/data-agent/published-get-datasource
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 685 — Published_GetDatasource

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns metadata for one specific datasource in the published (live)
configuration of the specified DataAgent, identified by its ID.

## What it returns or changes

The response body is the datasource's metadata: its type, state, and connection details for the
underlying Fabric item or lakehouse tables it represents.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one datasource within its published
configuration. Both user identities and service principal or managed identities are supported.

## Limitations

This reflects only the published state. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
