---
plane: Fabric
spotultra_id: "801"
operation_id: Git_UpdateConnectionSettings
capability: deployment-lifecycle/git-connection/update-connection-settings
method: PATCH
path: /v1/workspaces/{workspaceId}/git/connectionSettings
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 801 — Git_UpdateConnectionSettings

## Commonly confused with

### Fabric 779 — Git_GetConnectionSettings

fabric/779 reads the same setting without changing it.

Choose Fabric 779 when: you only need to see which roles can currently change the branch.

### Fabric 310 — Git_Connect

fabric/310 is the call that links a workspace with a Git repository and branch in the first place; this operation only changes settings for a workspace whose Git connection already exists.

Choose Fabric 310 when: the workspace is not yet connected to Git.

### Fabric 315 — Git_UpdateMyGitCredentials

fabric/315 changes the calling user's own Git credentials for the workspace, not a workspace-wide policy about roles.

Choose Fabric 315 when: you need to change which Git credentials you use for this workspace.

### Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

fabric/579 changes a principal's workspace role; this operation changes what an existing role is allowed to do with the Git branch.

Choose Fabric 579 when: you need to give a person or group a different workspace role.
