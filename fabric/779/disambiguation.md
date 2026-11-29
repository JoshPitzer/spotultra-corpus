---
plane: Fabric
spotultra_id: "779"
operation_id: Git_GetConnectionSettings
capability: deployment-lifecycle/git-connection/get-connection-settings
method: GET
path: /v1/workspaces/{workspaceId}/git/connectionSettings
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 779 — Git_GetConnectionSettings

## Commonly confused with

### Fabric 801 — Git_UpdateConnectionSettings

fabric/801 changes the same setting; this operation only reads it.

Choose Fabric 801 when: you need to allow or stop members and contributors changing the connected branch.

### Fabric 311 — Git_GetConnection

fabric/311 returns the Git connection itself (provider, repository, branch and directory details and connection state), not the branch-change policy.

Choose Fabric 311 when: you need to know whether and to what repository and branch the workspace is connected.

### Fabric 314 — Git_GetMyGitCredentials

fabric/314 returns the calling user's own Git credentials configuration for the workspace, not a workspace-wide setting about roles.

Choose Fabric 314 when: you need to see which Git credentials the caller uses for this workspace.

### Fabric 316 — Git_GetStatus

fabric/316 reports the Git status of the workspace items (changes and conflicts against the remote branch), not connection settings.

Choose Fabric 316 when: you need to see what has changed between the workspace and the connected branch.
