---
plane: Fabric
spotultra_id: "801"
operation_id: Git_UpdateConnectionSettings
capability: deployment-lifecycle/git-connection/update-connection-settings
method: PATCH
path: /v1/workspaces/{workspaceId}/git/connectionSettings
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 801 — Git_UpdateConnectionSettings

## Use this when

- I want members and contributors to be able to switch the workspace's connected Git branch, not only admins.
- I want to restrict branch changes back to workspace admins only.
- I am standardising the branch-change policy across many Git-connected workspaces.
- I am automating workspace setup and need to set the Git connection settings right after connecting to Git.
