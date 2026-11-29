---
plane: Fabric
spotultra_id: "312"
operation_id: Git_Disconnect
capability: deployment-lifecycle/git-connection/disconnect
method: POST
path: /v1/workspaces/{workspaceId}/git/disconnect
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 312 — Git_Disconnect

## Commonly confused with

### Fabric 310 — Git_Connect

Sibling 310 connects a workspace to a Git repository and branch, the reverse action of this operation.

Choose Fabric 310 when: you want to create a new Git connection for a workspace.
Choose this operation when: you want to remove an existing Git connection from a workspace.

### Fabric 311 — Git_GetConnection

Sibling 311 retrieves the workspace's current Git connection details without changing anything.

Choose Fabric 311 when: you want to see whether and how a workspace is currently connected to Git, without changing anything.
Choose this operation when: you want to remove the workspace's existing Git connection.

### Fabric 313 — Git_InitializeConnection

Sibling 313 initializes a newly-created Git connection, reconciling initial state, rather than removing a connection.

Choose Fabric 313 when: a workspace is already connected to Git and you need to initialize or reconcile the sync state.
Choose this operation when: you want to remove the workspace's Git connection entirely.
