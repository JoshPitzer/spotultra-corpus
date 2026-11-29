---
plane: Fabric
spotultra_id: "311"
operation_id: Git_GetConnection
capability: deployment-lifecycle/git-connection/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/git/connection
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 311 — Git_GetConnection

## Commonly confused with

### Fabric 310 — Git_Connect

Sibling 310 connects a workspace to a Git repository and branch, changing the workspace's connection state rather than reading it.

Choose Fabric 310 when: the workspace is not yet connected to Git and you need to create the connection.
Choose this operation when: you want to read the workspace's current Git connection details without changing anything.

### Fabric 312 — Git_Disconnect

Sibling 312 disconnects a workspace from its Git repository, changing the workspace's connection state rather than reading it.

Choose Fabric 312 when: you want to remove an existing Git connection from a workspace.
Choose this operation when: you want to read the workspace's current Git connection details without changing anything.

### Fabric 313 — Git_InitializeConnection

Sibling 313 initializes an existing Git connection, reconciling initial sync state, which changes the workspace's connection state rather than only reading it.

Choose Fabric 313 when: a workspace is already connected to Git and you need to initialize or reconcile the sync state.
Choose this operation when: you want to read the workspace's current Git connection details without changing anything.
