---
plane: Fabric
spotultra_id: "703"
operation_id: Items_PublishDataAgent
capability: agents/data-agent/publish-data-agent
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/publish
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 703 — Items_PublishDataAgent

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/publish` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation publishes the staging (draft) configuration of the specified DataAgent, making it
the new published (live) configuration that end users' questions are run against.

## What it returns or changes

On success the response body reflects the publish outcome for the DataAgent.

## Who can call it and at what scope

The request is scoped to one workspace and one DataAgent within it; the caller must have write
permission. Both user identities and service principal or managed identities are supported.

## Limitations

This publishes the entire current staging state; there is no selective per-datasource publish.
The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
