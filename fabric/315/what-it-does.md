---
plane: Fabric
spotultra_id: "315"
operation_id: Git_UpdateMyGitCredentials
capability: deployment-lifecycle/git-credentials/update
method: PATCH
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 315 — Git_UpdateMyGitCredentials

## Operation

PATCH `/v1/workspaces/{workspaceId}/git/myGitCredentials` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the calling user's own Git credentials configuration for a workspace connected to Git. Each user in the workspace maintains their own separate Git credentials configuration, and this call sets how the caller's credentials are obtained the next time Fabric accesses the Git provider on their behalf: automatically, through a configured connection, or set to none.

## What it returns or changes

The request body sets the `source` to one of three values: `Automatic` (credentials obtained automatically by the system, using default credentials if available), `ConfiguredConnection` (credentials obtained through a named connection, requiring a `connectionId`), or `None` (credentials not configured). The change takes effect for the caller's own Git operations in that workspace. The response echoes back the resulting `GitCredentialsConfigurationResponse` with the new `source` (and `connectionId` when applicable). When using the Automatic credentials source, this update is blocked for the GitHub provider and for service principal callers.

## Who can call it and at what scope

This operation is scoped to the calling user — it changes only the caller's own Git credentials configuration for the named workspace, not any other user's. The caller must hold a contributor or higher role in the workspace; when setting credentials to a configured connection, the caller must also have permission for that connection. The required delegated scope is Workspace.ReadWrite.All. User identities are fully supported; service principal and managed identities are supported only when the source is ConfiguredConnection or None.

## Limitations

When using Automatic credentials source, this API is blocked for GitHub provider and for Service Principal.
