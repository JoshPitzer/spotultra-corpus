---
plane: Fabric
spotultra_id: "694"
operation_id: Staging_GetDatasourceFewshot
capability: agents/data-agent/staging-get-datasource-fewshot
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 694 — Staging_GetDatasourceFewshot

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns one specific fewshot, identified by its ID, from the staging (draft)
configuration of a datasource.

## What it returns or changes

The response body is the fewshot's content: its example question, the corresponding query, and
its validation status.

## Who can call it and at what scope

The request is scoped to one workspace, one DataAgent, one staging datasource, and one fewshot
within it. Both user identities and service principal or managed identities are supported.

## Limitations

This reflects only the staging fewshot. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
