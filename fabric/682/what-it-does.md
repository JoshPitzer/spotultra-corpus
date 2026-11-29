---
plane: Fabric
spotultra_id: "682"
operation_id: Staging_DeleteDatasourceElement
capability: agents/data-agent/delete-datasource-element
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 682 — Staging_DeleteDatasourceElement

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one schema element, identified by its `id`, that is no longer present in
the live source schema from a staging datasource's schema tree.

## What it returns or changes

The response carries no body on success; the element is removed from the staging schema tree.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one staging datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

This is for elements no longer present in the live schema; it does not refresh or resync the
schema tree itself. The service enforces a rate limit; when exceeded, it returns HTTP 429 with a
`Retry-After` header.
