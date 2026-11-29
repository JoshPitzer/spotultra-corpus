---
plane: Fabric
spotultra_id: "312"
operation_id: Git_Disconnect
capability: deployment-lifecycle/git-connection/disconnect
method: POST
path: /v1/workspaces/{workspaceId}/git/disconnect
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 312 — Git_Disconnect

## Use this when

- You want to remove a workspace's link to its Git repository and branch entirely.
- You're decommissioning source control for a workspace.
- You need to unlink a workspace from the wrong repository before reconnecting it to the correct one.
- You're cleaning up a workspace's Git integration as part of retiring or repurposing it.
- You want to stop a workspace from tracking a particular branch going forward, without deleting the workspace's content or the repository.
