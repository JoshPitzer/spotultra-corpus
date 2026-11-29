---
plane: Fabric
spotultra_id: "724"
operation_id: Workspaces_GetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/get-inbound-external-data-shares-policy
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 724 — Workspaces_GetInboundExternalDataSharesPolicy

## Operation

GET `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the inbound External Data Shares bypass policy for the specified
workspace: whether External Data Shares traffic is allowed to bypass the workspace's inbound
networking restrictions.

## What it returns or changes

The response body carries the policy's current value, with an `ETag` header for optimistic
concurrency on a subsequent update.

## Who can call it and at what scope

The request is scoped to one workspace; the caller must have viewer-level or higher workspace
role. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
