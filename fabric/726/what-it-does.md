---
plane: Fabric
spotultra_id: "726"
operation_id: Workspaces_AssignWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/assign-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/assign
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 726 — Workspaces_AssignWorkspaceEncryption

## Operation

POST `/v1/workspaces/{workspaceId}/encryption/assign` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation assigns a Customer-Managed Key (CMK) to a workspace, configuring it to use that
key for encryption.

## What it returns or changes

On success the response reflects the assignment; the encryption status can then be polled via
the get operation.

## Who can call it and at what scope

The request is scoped to one workspace; the caller must have appropriate administrative
permission. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
