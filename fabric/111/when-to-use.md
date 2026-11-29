---
plane: Fabric
spotultra_id: "111"
operation_id: Workspaces_DeleteWorkspace
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 111 — Workspaces_DeleteWorkspace

## Use this when

- You want to permanently remove a Fabric workspace, including every item stored inside it.
- A project or team workspace has run its course and you want it and its contents cleaned up rather than left behind.
- You need to tear down a workspace that was created for testing or a temporary purpose once it's no longer needed.
- You're decommissioning a workspace as part of offboarding a team or retiring a solution built on Fabric.
- You hold the admin role on a workspace and want to delete it as part of automated cleanup of workspaces you manage.
- You want to remove a workspace entirely rather than deleting individual items or changing who has access to it.
