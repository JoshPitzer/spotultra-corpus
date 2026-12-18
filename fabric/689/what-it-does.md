---
plane: Fabric
spotultra_id: "689"
operation_id: Published_GetSettings
capability: agents/data-agent/published-get-settings
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/settings
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 689 — Published_GetSettings

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/settings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the published (live) settings of the specified DataAgent, such as its
instructions and other behavior-shaping configuration end users are currently subject to.

## What it returns or changes

The response body is the DataAgent's settings object.

## Who can call it and at what scope

The request is scoped to one workspace and one DataAgent within it. Both user identities and
service principal or managed identities are supported.

## Limitations

This reflects only the published settings. The data agent must have been published at least once (Fabric 703): for one that never was, the service answers 404 `DataAgentNotPublished` ("The data agent has not been published yet"). The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
