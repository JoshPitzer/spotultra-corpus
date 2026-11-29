---
plane: Fabric
spotultra_id: "702"
operation_id: Staging_DeleteAllDatasourceFewshots
capability: agents/data-agent/delete-all-datasource-fewshots
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/deleteAll
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 702 — Staging_DeleteAllDatasourceFewshots

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/deleteAll` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes every fewshot in the staging (draft) configuration of the specified
datasource, in one call.

## What it returns or changes

The response carries no body on success; all fewshots for the datasource are removed from
staging.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, and one staging datasource within it.
Both user identities and service principal or managed identities are supported.

## Limitations

This removes fewshots only from staging, and removes all of them — there is no selective bulk
delete. The service enforces a rate limit; when exceeded, it returns HTTP 429 with a
`Retry-After` header.
