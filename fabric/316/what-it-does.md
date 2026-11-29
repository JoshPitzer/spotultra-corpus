---
plane: Fabric
spotultra_id: "316"
operation_id: Git_GetStatus
capability: deployment-lifecycle/git-sync/get-status
method: GET
path: /v1/workspaces/{workspaceId}/git/status
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 316 — Git_GetStatus

## Operation

GET `/v1/workspaces/{workspaceId}/git/status` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current Git synchronization status of a Fabric workspace: which items have changes that can be committed to Git, which have changes that exist on the remote branch but aren't yet in the workspace, and whether any item has been modified on both sides at once, creating a conflict. It reflects everything that has changed since the workspace and its connected remote branch were last synced. The caller's Git credentials must already be configured before this operation can be used, and it should not be called while an update-from-Git operation is in progress on the same workspace. The operation runs as a long-running operation, so the status check may be processed asynchronously.

## What it returns or changes

This is a read-only operation; it changes nothing. On completion (200), it returns a GitStatusResponse containing `workspaceHead` (the full SHA hash the workspace is currently synced to), `remoteCommitHash` (the full SHA hash of the latest commit on the remote branch), and `changes` — a list of item-level changes. Each entry in `changes` names the item, its workspace-side change (added, deleted, or modified), its remote-side change if any, and a conflict indicator: none, a genuine conflict (different changes on each side), or matching changes made independently on both sides. When accepted for asynchronous processing, the response is 202 with a Location header, an x-ms-operation-id, and a Retry-After value.

## Who can call it and at what scope

This operation is scoped to the calling workspace, not tenant-wide: it reports only that workspace's own sync state against its own connected Git repository. The caller must hold a contributor role or higher on the workspace. The required delegated scope is Workspace.GitUpdate.All or Workspace.GitCommit.All.

Supported Microsoft Entra identities: both a user identity and a service principal or managed identity are fully supported.

## Limitations

None stated.
