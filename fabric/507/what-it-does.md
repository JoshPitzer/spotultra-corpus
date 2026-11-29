---
plane: Fabric
spotultra_id: "507"
operation_id: Workspaces_SetGitOutboundPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 507 — Workspaces_SetGitOutboundPolicy

## Operation

PUT `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the Git outbound policy for one Fabric workspace: whether Git integration is permitted to reach outbound from the workspace when the workspace's overall outbound access is restricted. When a workspace restricts outbound public access, a workspace administrator uses this operation to specifically allow Git integration to keep functioning; without it, the general outbound restriction would also block Git.

This operation only has an effect when the workspace's outbound policy is set to Deny. If there is no outbound restriction on the workspace, calling this operation to change the setting fails and does not impact the Git integration setting. If `defaultAction` is left out of the request body, it defaults to `Allow`, which can unintentionally permit Git integration even when outbound access should otherwise be restricted.

## What it returns or changes

The request body sets a single `defaultAction` property to `Allow` or `Deny`, controlling whether Git integration can reach outbound from the workspace. An optional `If-Match` header lets the caller supply the ETag obtained from a prior read, so the update only succeeds if the policy has not changed since it was read. On success it returns HTTP 200 with a new `ETag` header.

## Who can call it and at what scope

Effects are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *admin* workspace role, with delegated scope `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This call has effect, and succeeds in changing anything, only when the workspace's outbound policy is already restricted (set to Deny); if there is no outbound restriction, the call fails without impacting the Git integration setting. Omitting `defaultAction` from the request body silently defaults to `Allow`. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying.
