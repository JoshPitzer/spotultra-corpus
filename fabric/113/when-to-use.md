---
plane: Fabric
spotultra_id: "113"
operation_id: Workspaces_GetWorkspace
capability: workspaces-folders/workspaces/get
method: GET
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 113 — Workspaces_GetWorkspace

## Use this when

- You know a Fabric workspace's ID and want to see its current display name, description, and type.
- You need to confirm which capacity and which domain a specific workspace is currently assigned to.
- You want to check whether a workspace's assignment to a capacity has completed, failed, or is still in progress.
- You need the OneLake blob or DFS endpoints for a workspace so you can reach data stored in it.
- You want the workspace-specific API and OneLake endpoints for a workspace that uses private-link access.
- You need to see the tags currently applied to a workspace.
- You want to look up a workspace's dedicated identity (its application ID and service principal ID) for automation that acts as the workspace.
