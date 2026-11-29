---
plane: Fabric
spotultra_id: "779"
operation_id: Git_GetConnectionSettings
capability: deployment-lifecycle/git-connection/get-connection-settings
method: GET
path: /v1/workspaces/{workspaceId}/git/connectionSettings
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 779 — Git_GetConnectionSettings

## Use this when

- I want to know whether members and contributors are allowed to switch the Git branch of a workspace, or only admins.
- I am auditing Git-connected workspaces and need each one's branch-change policy.
- I am about to change the branch-change policy and want to record the current value first.
- A contributor reports they cannot switch branches and I want to check the workspace setting.
