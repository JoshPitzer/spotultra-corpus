---
plane: Fabric
spotultra_id: "695"
operation_id: Staging_GetSettings
capability: agents/data-agent/staging-get-settings
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/settings
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 695 — Staging_GetSettings

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/settings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the staging (draft) settings of the specified DataAgent — the editable
working copy of its instructions and other behavior-shaping configuration, prior to being
published live.

## What it returns or changes

The response body is the DataAgent's draft settings object.

## Who can call it and at what scope

The request is scoped to one workspace and one DataAgent within it. Both user identities and
service principal or managed identities are supported.

## Limitations

This reflects only the staging settings. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
