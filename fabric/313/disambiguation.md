---
plane: Fabric
spotultra_id: "313"
operation_id: Git_InitializeConnection
capability: deployment-lifecycle/git-connection/initialize-connection
method: POST
path: /v1/workspaces/{workspaceId}/git/initializeConnection
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 313 — Git_InitializeConnection

## Commonly confused with

### Fabric 310 — Git_Connect

Sibling 310 establishes the initial link between a workspace and a Git repository and branch; this operation is called only after that link already exists.

Choose Fabric 310 when: the workspace is not yet connected to Git and you need to create the connection first.
Choose this operation when: a workspace is already connected to Git and you need to initialize or reconcile the sync state.

### Fabric 311 — Git_GetConnection

Sibling 311 retrieves the workspace's current Git connection details without changing anything.

Choose Fabric 311 when: you want to read the workspace's current Git connection details without changing anything.
Choose this operation when: a workspace is already connected to Git and you need to initialize or reconcile the sync state.

### Fabric 312 — Git_Disconnect

Sibling 312 disconnects a workspace from its Git repository, the opposite direction from initializing a connection.

Choose Fabric 312 when: you want to remove an existing Git connection from a workspace.
Choose this operation when: a workspace is already connected to Git and you need to initialize or reconcile the sync state.
