---
plane: Fabric
spotultra_id: "698"
operation_id: Staging_UpdateDatasourceFewshot
capability: agents/data-agent/update-datasource-fewshot
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 698 — Staging_UpdateDatasourceFewshot

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the content of one specific fewshot, identified by its ID, in the staging
(draft) configuration of a datasource.

## What it returns or changes

On success the response is the updated fewshot, including its refreshed validation status.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, one staging datasource, and one fewshot
within it. Both user identities and service principal or managed identities are supported.

## Limitations

This changes only the staging draft. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
