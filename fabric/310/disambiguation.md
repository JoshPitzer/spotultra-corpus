---
plane: Fabric
spotultra_id: "310"
operation_id: Git_Connect
capability: deployment-lifecycle/git-connection/connect
method: POST
path: /v1/workspaces/{workspaceId}/git/connect
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 310 — Git_Connect

## Commonly confused with

### Fabric 311 — Git_GetConnection

Sibling 311 retrieves the workspace's current Git connection details rather than establishing a new connection.

Choose Fabric 311 when: you want to see whether and how a workspace is already connected to Git, without changing anything.
Choose this operation when: you need to establish a new link between a workspace and a Git repository and branch.

### Fabric 312 — Git_Disconnect

Sibling 312 disconnects a workspace from its Git repository, reversing the link this operation creates.

Choose Fabric 312 when: you want to remove an existing Git connection from a workspace.
Choose this operation when: you want to create a new Git connection for a workspace.

### Fabric 313 — Git_InitializeConnection

Sibling 313 initializes an already-created Git connection, reconciling initial state between the workspace and the branch, and is called only after a connection already exists.

Choose Fabric 313 when: a workspace is already connected to Git and you need to initialize or reconcile the sync state.
Choose this operation when: the workspace is not yet connected to Git and you need to create the connection first.
