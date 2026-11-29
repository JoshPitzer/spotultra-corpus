---
plane: Fabric
spotultra_id: "506"
operation_id: Workspaces_GetGitOutboundPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 506 — Workspaces_GetGitOutboundPolicy

## Operation

GET `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the Git outbound policy for one Fabric workspace: whether Git integration is permitted to reach outbound from the workspace. This setting only becomes meaningful once a workspace's overall outbound access is restricted — in that case a workspace administrator must separately allow Git integration to keep using it, since the general outbound restriction would otherwise block it too.

The response is a single default action rather than a rule list, distinguishing this operation from the other outbound rule sets (cloud connections, gateways) which return arrays of specific allowed targets.

## What it returns or changes

The response body is a `NetworkRules` object containing a single `defaultAction` property, set to `Allow` or `Deny`, indicating whether Git integration is currently permitted outbound for the workspace. The response also carries an `ETag` header for use in a later conditional update.

## Who can call it and at what scope

Results are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *viewer* or higher role in that workspace, with delegated scope `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying. No preview flag, pagination, or plan restriction is stated for this operation.
