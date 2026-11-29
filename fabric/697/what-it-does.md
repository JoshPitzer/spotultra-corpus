---
plane: Fabric
spotultra_id: "697"
operation_id: Staging_UpdateDatasourceElement
capability: agents/data-agent/update-datasource-element
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 697 — Staging_UpdateDatasourceElement

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the configuration of one schema element, selected by its `id` query
parameter, for a staging datasource.

## What it returns or changes

On success the response is the updated schema element.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one staging datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

The target element must already exist in the schema tree; this does not add new elements. The
service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
