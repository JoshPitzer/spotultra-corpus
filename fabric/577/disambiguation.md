---
plane: Fabric
spotultra_id: "577"
operation_id: Workspaces_DeleteWorkspaceRoleAssignment
capability: user-access/workspace-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

## Commonly confused with

### Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

Lists all role assignments on this workspace, rather than removing one.

Choose Fabric 575 when: the need is only to see who currently has access, for example to find the assignment to remove.
Choose this operation when: the specific assignment to remove is already known.

### Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

Creates a new role assignment, rather than removing an existing one.

Choose Fabric 576 when: the need is to grant a principal access to the workspace.
Choose this operation when: the need is to revoke a principal's existing access to the workspace.

### Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

Reads the role assignment's properties, rather than removing it.

Choose Fabric 578 when: the need is only to view the assignment's details.
Choose this operation when: the decision has already been made to remove the assignment.

### Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

Changes the role assignment's role, rather than removing it entirely.

Choose Fabric 579 when: the principal should keep access to the workspace, just at a different role.
Choose this operation when: the principal should lose access to the workspace entirely.
