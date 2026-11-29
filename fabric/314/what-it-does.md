---
plane: Fabric
spotultra_id: "314"
operation_id: Git_GetMyGitCredentials
capability: deployment-lifecycle/git-credentials/get
method: GET
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 314 — Git_GetMyGitCredentials

## Operation

GET `/v1/workspaces/{workspaceId}/git/myGitCredentials` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the calling user's own Git credentials configuration for a workspace connected to Git. It indicates how that user's credentials are obtained when Fabric accesses the Git provider on their behalf: automatically, through a configured connection, or not configured at all. It makes no changes to tenant or workspace state — it is a read-only lookup of the caller's personal credentials source for this workspace.

## What it returns or changes

The response reports the `source` of the caller's Git credentials: `Automatic` (credentials are obtained automatically by the system, using default credentials if available), `ConfiguredConnection` (credentials are obtained through a configured connection, in which case the response also includes the `connectionId` of that connection), or `None` (the caller's credentials aren't configured for this workspace). Nothing is written or altered by this call.

## Who can call it and at what scope

This operation is scoped to the calling user — it returns that specific caller's own Git credentials configuration for the named workspace, not the credentials of other users in the workspace, since each user configures their own Git credentials independently. The caller must hold a contributor or higher role in the workspace, and the required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

None stated.
