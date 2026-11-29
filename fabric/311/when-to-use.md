---
plane: Fabric
spotultra_id: "311"
operation_id: Git_GetConnection
capability: deployment-lifecycle/git-connection/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/git/connection
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 311 — Git_GetConnection

## Use this when

- You want to check whether a workspace is connected to a Git repository.
- You need to know which repository, branch, and directory a workspace is linked to.
- You want to see whether a workspace's Git connection has been fully initialized or is only partially set up.
- You need the last synced commit hash and the time of the most recent sync for a workspace.
- You're troubleshooting Git integration and need to confirm the workspace's current connection state before taking further action.
- You want to know whether a workspace syncs its entire branch or only a selective set of items.
