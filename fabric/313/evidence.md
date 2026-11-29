---
plane: Fabric
spotultra_id: "313"
operation_id: Git_InitializeConnection
capability: deployment-lifecycle/git-connection/initialize-connection
method: POST
path: /v1/workspaces/{workspaceId}/git/initializeConnection
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 313 — Git_InitializeConnection

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-connection.json` — the operation located by `"x-spotultra-spotultra-id": "313"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-connection.json` (spec record)

Permissions: the caller must have an admin workspace role. (`paths["/v1/workspaces/{workspaceId}/git/initializeConnection"]["post"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/git/initializeConnection"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/initialize-connection

Initialize a connection for a workspace that's connected to Git. This API supports long running operations (LRO). To use this API, the caller's Git credentials must be configured using the Update My Git Credentials API; the Get My Git Credentials API can be used to check the Git credentials configuration. This API should be called after a successful call to the Connect API. To complete a full sync of the workspace, use the Required Action operation to call the relevant sync operation, either Commit To Git or Update From Git.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/git/initializeConnection`.
Request body: `initializationStrategy` (optional) — None, PreferRemote (prefer remote Git side content), or PreferWorkspace (prefer workspace side content); used only when content exists on both the remote side and the workspace side.
Responses: 200 OK returns an `InitializeGitConnectionResponse` with requiredAction (None, UpdateFromGit, or CommitToGit), workspaceHead, and remoteCommitHash. 202 Accepted indicates the initialize connection is in progress and returns Location, x-ms-operation-id, and Retry-After headers for tracking via long-running-operation APIs. 429 Too Many Requests returns a `Retry-After` header. Other error codes include WorkspaceNotConnectedToGit, WorkspaceHasNoCapacityAssigned, MissingInitializationPolicy, InsufficientPrivileges, and PrincipalTypeNotSupported.
