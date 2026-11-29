---
plane: Fabric
spotultra_id: "311"
operation_id: Git_GetConnection
capability: deployment-lifecycle/git-connection/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/git/connection
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 311 — Git_GetConnection

## Operation

GET `/v1/workspaces/{workspaceId}/git/connection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current Git connection details for a specified workspace. It reports whether the workspace is connected to a Git repository at all, and if so, which repository, branch, and directory it is linked to, the current sync state, and the type of connection.

If the workspace has never been connected, the response indicates a NotConnected state with the provider and sync detail fields returned as null. If it has been connected but not yet initialized, the state is Connected. Once a full sync has completed via Initialize Connection and a subsequent Commit To Git or Update From Git call, the state becomes ConnectedAndInitialized, and the sync details report the last synced commit hash and the time of the last sync.

## What it returns or changes

The response is a `GitConnection` object with: gitProviderDetails (the Azure DevOps or GitHub repository, branch, and directory the workspace is linked to, or null if not connected), gitSyncDetails (the head commit SHA and lastSyncTime, or null if not connected), gitConnectionState (NotConnected, Connected, or ConnectedAndInitialized), and gitConnectionType (Full, meaning every item in the branch syncs to the workspace, or Selective, meaning only user-selected items sync).

There are no optional parameters beyond the required `workspaceId` path parameter, and this call changes no state — it is read-only.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId` — not tenant-wide. The caller must hold a contributor or higher role on that workspace. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

None stated beyond the standard service rate limit: a 429 Too Many Requests response includes a `Retry-After` header indicating how long to wait before retrying.
