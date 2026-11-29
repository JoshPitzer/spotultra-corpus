---
plane: Fabric
spotultra_id: "727"
operation_id: Workspaces_ResetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/reset-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/reset
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 727 — Workspaces_ResetWorkspaceEncryption

## Operation

POST `/v1/workspaces/{workspaceId}/encryption/reset` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation resets a workspace's encryption by removing its Customer-Managed Key (CMK)
configuration.

## What it returns or changes

On success the response reflects the reset; the encryption status can then be polled via the get
operation.

## Who can call it and at what scope

The request is scoped to one workspace; the caller must have appropriate administrative
permission. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
