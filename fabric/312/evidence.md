---
plane: Fabric
spotultra_id: "312"
operation_id: Git_Disconnect
capability: deployment-lifecycle/git-connection/disconnect
method: POST
path: /v1/workspaces/{workspaceId}/git/disconnect
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 312 — Git_Disconnect

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-connection.json` — the operation located by `"x-spotultra-spotultra-id": "312"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-connection.json` (spec record)

Disconnect a specific workspace from the Git repository and branch it is connected to. (`paths["/v1/workspaces/{workspaceId}/git/disconnect"]["post"].summary`)
Permissions: the caller must have an admin workspace role. (`paths["/v1/workspaces/{workspaceId}/git/disconnect"]["post"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/git/disconnect"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/disconnect

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/git/disconnect`.
No request body. Response: 200 OK on success with no body. 429 Too Many Requests returns a `Retry-After` header. Other error codes include UnknownError, WorkspaceNotConnectedToGit, and InsufficientPrivileges.
