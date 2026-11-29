---
plane: Fabric
spotultra_id: "311"
operation_id: Git_GetConnection
capability: deployment-lifecycle/git-connection/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/git/connection
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 311 — Git_GetConnection

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-connection.json` — the operation located by `"x-spotultra-spotultra-id": "311"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-connection.json` (spec record)

Returns git connection details for the specified workspace. (`paths["/v1/workspaces/{workspaceId}/git/connection"]["get"].summary`)
Permissions: the caller must have a contributor or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/git/connection"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/git/connection"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/get-connection

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/git/connection`.
Response type on 200 OK is `GitConnection`, carrying gitProviderDetails (AzureDevOpsDetails or GitHubDetails), gitSyncDetails (head commit SHA and lastSyncTime), gitConnectionState (NotConnected, Connected, or ConnectedAndInitialized), and gitConnectionType (Full — all items in the branch sync to the workspace — or Selective — only user-selected items sync). A sample response shows that for a workspace not connected to Git, gitProviderDetails and gitSyncDetails are null and gitConnectionState is NotConnected.
429 Too Many Requests returns a `Retry-After` header. Other error codes include UnknownError and InsufficientPrivileges.
