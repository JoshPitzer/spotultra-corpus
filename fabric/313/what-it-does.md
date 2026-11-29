---
plane: Fabric
spotultra_id: "313"
operation_id: Git_InitializeConnection
capability: deployment-lifecycle/git-connection/initialize-connection
method: POST
path: /v1/workspaces/{workspaceId}/git/initializeConnection
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 313 — Git_InitializeConnection

## Operation

POST `/v1/workspaces/{workspaceId}/git/initializeConnection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation initializes a Git connection for a workspace that has already been connected to a repository and branch via the Connect operation. Connecting a workspace only establishes the link; it does not reconcile content. Initializing the connection is the next step: it compares what is in the workspace with what is on the remote Git branch, works out what must happen to bring the two in sync, and reports the follow-up action that is required.

If content exists on both sides and they diverge, the caller can supply an initialization strategy — PreferRemote to favor the branch's content, or PreferWorkspace to favor the workspace's existing content — to guide reconciliation. The response tells the caller whether no further action is needed, whether the workspace needs to be updated from Git, or whether the workspace's content needs to be committed to Git, so that one of those two sync operations can be called next to complete the process. This API supports long-running operations: a call that cannot complete synchronously returns a 202 Accepted with a Location header and operation id to poll for the eventual result.

Before calling this, the caller's own Git credentials must be configured; that configuration can be checked in advance and set up separately from this call.

## What it returns or changes

This is a write operation: it changes the workspace's Git connection state, moving it toward ConnectedAndInitialized, and it may change the sync state (workspaceHead) recorded for the connection. On synchronous completion (200 OK), the response is an `InitializeGitConnectionResponse` with requiredAction (None, UpdateFromGit, or CommitToGit), workspaceHead (the full SHA the workspace is synced to), and remoteCommitHash (the remote branch's full SHA). On asynchronous completion (202 Accepted), the response carries a Location header, an x-ms-operation-id, and a Retry-After header for polling the operation's status.

The notable optional request field is `initializationStrategy`, which controls how conflicting content between the workspace and the remote branch is resolved.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `workspaceId` — not tenant-wide. The caller must have an admin role for that workspace, and the caller's own Git credentials must be configured beforehand. The required delegated scope is Workspace.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

Calling it on a workspace not connected to Git returns a WorkspaceNotConnectedToGit error. A workspace with no capacity assigned returns WorkspaceHasNoCapacityAssigned. Missing an initialization policy when one is required returns MissingInitializationPolicy. This API supports long-running operations, so a caller may need to poll the returned operation id rather than receiving an immediate result.
