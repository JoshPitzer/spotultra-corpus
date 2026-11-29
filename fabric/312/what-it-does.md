---
plane: Fabric
spotultra_id: "312"
operation_id: Git_Disconnect
capability: deployment-lifecycle/git-connection/disconnect
method: POST
path: /v1/workspaces/{workspaceId}/git/disconnect
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 312 — Git_Disconnect

## Operation

POST `/v1/workspaces/{workspaceId}/git/disconnect` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation disconnects a workspace from the Git repository and branch it is currently connected to. It severs the link entirely: the workspace's gitProviderDetails, gitSyncDetails, and connection state revert to not-connected, and the workspace no longer tracks any repository or branch. It takes no request body — the workspace to disconnect is identified solely by the path parameter.

This does not delete or modify any Fabric items in the workspace, nor does it delete or modify anything in the Git repository itself; it only removes the link between the two.

## What it returns or changes

This is a write operation: it changes the workspace's Git connection state from connected (or connected-and-initialized) back to not-connected. A successful call returns a 200 OK with no response body. There are no optional parameters that alter its behavior.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `workspaceId` — it does not affect any other workspace's Git connection, and it has no effect on the underlying Git repository or branch. The caller must have an admin role for that workspace. The required delegated scope is Workspace.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

Calling it on a workspace that is not currently connected to Git returns a WorkspaceNotConnectedToGit error.
