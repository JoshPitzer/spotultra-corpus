---
plane: Fabric
spotultra_id: "317"
operation_id: Git_UpdateFromGit
capability: deployment-lifecycle/git-sync/update-from-git
method: POST
path: /v1/workspaces/{workspaceId}/git/updateFromGit
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 317 — Git_UpdateFromGit

## Operation

POST `/v1/workspaces/{workspaceId}/git/updateFromGit` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates a Fabric workspace with the commits that have been pushed to its connected remote Git branch. The caller specifies the remote commit hash to update to; normally the update only touches the workspace items that were actually changed in those commits, but if this is the first update after connecting and initializing the Git connection, it performs a full update of the entire workspace instead. The caller's Git credentials must already be configured before this operation can be used. The operation runs as a long-running operation, so Fabric may process the update asynchronously.

## What it returns or changes

On synchronous completion the response is 200 OK with no body. When accepted for asynchronous processing, the response is 202 with a Location header, an x-ms-operation-id, and a Retry-After value used to track the update through completion. The effect on tenant state is that the workspace's items are created, modified, or removed to match the content of the specified remote commit.

Notable optional parameters: `workspaceHead` supplies the full SHA hash the workspace is currently synced to — it may be left null only immediately after initializing the Git connection, and otherwise is validated against the head the system already knows; `conflictResolution` states how to resolve items that are in conflict, and if conflicts exist without a resolution specified, the update does not start; `options.allowOverrideItems` (default `false`) is the caller's explicit consent to override incoming items during the update — if incoming items would be affected and this isn't set to `true`, the update does not start. An optional `beta` query parameter turns on Beta features when set to `true`, among them deployment plans supplied through `options.deploymentPlan`; if it is omitted or `false`, only generally available behavior applies and a deployment plan in the body is rejected.

## Who can call it and at what scope

This operation is scoped to the calling workspace, not tenant-wide: its effect is updating that workspace's own items from its own connected Git repository. The caller must hold a contributor role or higher on the workspace. The required delegated scope is Workspace.GitUpdate.All.

Supported Microsoft Entra identities: a user identity is fully supported. A service principal or managed identity is supported only when every item involved in the operation supports service principals.

## Limitations

None stated.
