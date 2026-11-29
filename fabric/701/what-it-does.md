---
plane: Fabric
spotultra_id: "701"
operation_id: Staging_CreateDatasourceFewshot
capability: agents/data-agent/create-datasource-fewshot
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 701 — Staging_CreateDatasourceFewshot

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new fewshot — an example question paired with its correct query — in
the staging (draft) configuration of a datasource.

## What it returns or changes

On success (201) the response body is the newly created fewshot, including its validation
status.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one staging datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

This adds the example only to staging. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
