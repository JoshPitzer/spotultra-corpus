---
plane: Fabric
spotultra_id: "720"
operation_id: Workspaces_GetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/get-workspace-encryption
method: GET
path: /v1/workspaces/{workspaceId}/encryption
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 720 — Workspaces_GetWorkspaceEncryption

## Operation

GET `/v1/workspaces/{workspaceId}/encryption` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the Customer-Managed Key (CMK) encryption settings and status for the
specified workspace.

## What it returns or changes

The response body carries the encryption details and status. If encryption is currently being
applied, the response includes a `Retry-After` header indicating how long to wait before
checking again.

## Who can call it and at what scope

The request is scoped to one workspace; the caller must have viewer-level or higher permission.
Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
