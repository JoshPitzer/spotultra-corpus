---
plane: Fabric
spotultra_id: "578"
operation_id: Workspaces_GetWorkspaceRoleAssignment
capability: user-access/workspace-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

## Commonly confused with

### Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

Lists all role assignments on this workspace, rather than retrieving one by id.

Choose Fabric 575 when: the assignment id is not already known, or every assignment on the workspace needs to be seen.
Choose this operation when: the specific assignment id is already known and only that one assignment's details are needed.

### Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

Creates a new role assignment, rather than retrieving an existing one.

Choose Fabric 576 when: the need is to grant a role to a principal that does not yet have one.
Choose this operation when: the need is only to view an assignment that already exists.

### Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

Changes the role assignment's properties, rather than just reading them.

Choose Fabric 579 when: the need is to change the role a principal holds.
Choose this operation when: the need is only to view the assignment's current role, not change it.

### Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

Removes the role assignment entirely, rather than reading its properties.

Choose Fabric 577 when: the need is to revoke the principal's access entirely.
Choose this operation when: the need is only to inspect the assignment, not remove it.
