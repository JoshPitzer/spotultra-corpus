---
plane: Fabric
spotultra_id: "730"
operation_id: Workspaces_SetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/set-inbound-external-data-shares-policy
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 730 — Workspaces_SetInboundExternalDataSharesPolicy

## Operation

PUT `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the inbound External Data Shares bypass policy for the specified workspace,
allowing or denying External Data Shares traffic to bypass the workspace's inbound networking
restrictions. This feature is currently in preview.

## What it returns or changes

On success the response reflects the updated policy.

## Who can call it and at what scope

The request is scoped to one workspace; the caller must have appropriate administrative
permission, and may need to supply the current `ETag` (from the get operation) via `If-Match`
for optimistic concurrency. Both user identities and service principal or managed identities are
supported.

## Limitations

This feature is currently in preview. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
