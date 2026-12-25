---
plane: Fabric
spotultra_id: "700"
operation_id: Staging_CreateDatasource
capability: agents/data-agent/create-datasource
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 700 — Staging_CreateDatasource

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new datasource in the staging (draft) configuration of the specified
DataAgent, pointing at a Fabric item or specific lakehouse tables.

## What it returns or changes

On success (201) the response body is the newly created staging datasource. Its ID is in `Id`, and
`Type` is a number: 0 for a Fabric item, 1 for a lakehouse in tables-only mode.

## Who can call it and at what scope

The request is scoped to one workspace and one DataAgent within it. Both user identities and
service principal or managed identities are supported.

## Limitations

This adds the datasource only to staging; it has no effect on end users until published. The
service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
