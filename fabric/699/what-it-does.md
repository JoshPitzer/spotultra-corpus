---
plane: Fabric
spotultra_id: "699"
operation_id: Staging_UpdateSettings
capability: agents/data-agent/update-settings
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/settings
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 699 — Staging_UpdateSettings

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/settings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the staging (draft) settings of the specified DataAgent, such as its
instructions.

## What it returns or changes

On success the response is the updated staging settings object.

## Who can call it and at what scope

The request is scoped to one workspace and one DataAgent within it. Both user identities and
service principal or managed identities are supported.

## Limitations

This changes only the staging draft; it has no effect on the published DataAgent until publish
is called. The service enforces a rate limit; when exceeded, it returns HTTP 429 with a
`Retry-After` header.
