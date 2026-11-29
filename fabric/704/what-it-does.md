---
plane: Fabric
spotultra_id: "704"
operation_id: Staging_Reset
capability: agents/data-agent/reset
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/reset
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 704 — Staging_Reset

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/reset` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reverts the staging (draft) configuration of the specified DataAgent back to
match its currently published (live) configuration, discarding any unpublished staging changes.

## What it returns or changes

The response carries no body on success; staging now mirrors the published configuration.

## Who can call it and at what scope

The request is scoped to one workspace and one DataAgent within it; the caller must have write
permission. Both user identities and service principal or managed identities are supported.

## Limitations

This discards all staging changes; it cannot selectively revert one change while keeping others.
The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
